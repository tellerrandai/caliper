use crate::{Action, Cli, Store, dispatch, ui::Monitor};
use anyhow::{Context, Result, bail, ensure};
use axum::{
    Json, Router,
    extract::{DefaultBodyLimit, Request, State},
    http::{Method, StatusCode, header},
    middleware::{self, Next},
    response::{Html, IntoResponse, Response},
    routing::{get, post},
};
use clap::Parser;
use serde_json::{Value, json};
use std::sync::{Arc, Mutex};

#[derive(Clone)]
pub struct Dashboard {
    store: Store,
    monitor: Arc<Mutex<Monitor>>,
}

impl Dashboard {
    pub fn open(path: &std::path::Path) -> Result<Self> {
        Ok(Self::new(Store::open_at(path)?))
    }

    fn new(store: Store) -> Self {
        Self {
            monitor: Arc::new(Mutex::new(Monitor::new(store.clone()))),
            store,
        }
    }

    pub fn root(&self) -> &std::path::Path {
        &self.store.root
    }

    pub fn summary(&self) -> Result<Value> {
        let mut monitor = self
            .monitor
            .lock()
            .map_err(|_| anyhow::anyhow!("Monitor failed"))?;
        monitor.refresh();
        Ok(json!({
            "path": self.root(),
            "objective": monitor.plan.as_ref().map(|plan| plan.title.as_ref().unwrap_or(&plan.objective)),
            "status": monitor.run.status,
            "elapsed": monitor.elapsed(),
            "gain": monitor.gain()
        }))
    }

    pub fn snapshot(&self) -> Result<Value> {
        let mut monitor = self
            .monitor
            .lock()
            .map_err(|_| anyhow::anyhow!("Monitor failed"))?;
        monitor.refresh();
        if self.store.file("run.json").exists() && monitor.plan.is_none() {
            self.store.state()?;
            self.store.plan()?;
        }
        Ok(json!({
            "project": self.store.root.file_name().unwrap_or_default().to_string_lossy(),
            "activity": crate::activity::recent(&self.store), "run": monitor.run, "plan": monitor.plan, "records": monitor.records,
            "action": monitor.action(), "elapsed": monitor.elapsed(), "gain": monitor.gain()
        }))
    }
}

fn command(args: Vec<String>) -> Result<Action> {
    let cli = Cli::try_parse_from(std::iter::once("looper".to_owned()).chain(args))?;
    Ok(match cli.command.context("Missing command")? {
        Action::Web { .. } | Action::Tui => bail!("Use a terminal for interactive commands"),
        Action::Events { follow: true, .. } => bail!("Use the CLI to follow event streams"),
        Action::Approve { digest: None } => bail!("Review the plan first"),
        Action::Apply { expected: None } => bail!("Review the diff first"),
        Action::Start { digest, .. } => Action::Start {
            background: true,
            digest,
        },
        Action::Run { .. } => Action::Run { background: true },
        Action::Resume { .. } => Action::Resume { background: true },
        action => action,
    })
}

async fn blocking(task: impl FnOnce() -> Result<Value> + Send + 'static) -> Response {
    match tokio::task::spawn_blocking(task).await {
        Ok(Ok(value)) => Json(value).into_response(),
        Ok(Err(error)) => (
            StatusCode::BAD_REQUEST,
            Json(json!({"error": format!("{error:#}")})),
        )
            .into_response(),
        Err(_) => StatusCode::INTERNAL_SERVER_ERROR.into_response(),
    }
}

async fn execute(State(app): State<Dashboard>, Json(args): Json<Vec<String>>) -> Response {
    blocking(move || app.execute(args)).await
}

impl Dashboard {
    pub fn execute(&self, args: Vec<String>) -> Result<Value> {
        if let [action, page] = args.as_slice()
            && action == "activity-page"
        {
            return Ok(json!({"activity": crate::activity::older(&self.store, page.parse()?)?}));
        }
        if let [action, expected, payload] = args.as_slice()
            && action == "save-plan"
        {
            let _lock = self.store.lock()?;
            let run = self.store.state()?;
            ensure!(
                run.started_ms == 0 && run.pending.is_none(),
                "Finish the active experiment before editing the plan"
            );
            let previous = self.store.plan()?;
            ensure!(
                crate::engine::signature(&previous)? == *expected,
                "Plan changed since review. Reopen the plan before editing."
            );
            let next: crate::model::Plan = serde_json::from_str(payload).context("Invalid plan")?;
            next.validate()?;
            ensure!(
                next.budget.experiments >= run.count,
                "Iteration limit cannot be below the completed count"
            );
            if run.version > 0
                && (next.objective != previous.objective
                    || serde_json::to_value(&next.method)?
                        != serde_json::to_value(&previous.method)?)
            {
                ensure!(
                    !next.method.rationale.trim().is_empty(),
                    "Explain the evaluation changes in Rationale"
                );
            }
            let digest = crate::engine::signature(&next)?;
            crate::store::write(&self.store.file("plan.json"), &next)?;
            crate::agent_cli::record_plan_revised(
                &self.store,
                &run.status,
                &digest,
                "Edited in dashboard",
            );
            return Ok(json!({"plan": next, "digest":digest}));
        }
        let action = command(args)?;
        if matches!(action, Action::Diff) {
            let run = self.store.state()?;
            let patch = self.store.diff(&run.baseline, &run.best)?;
            return Ok(json!({"revision":run.best, "patch": String::from_utf8_lossy(&patch)}));
        }
        dispatch(&self.store, action)
    }
}

pub fn serve(store: Store, port: u16) -> Result<()> {
    tokio::runtime::Builder::new_multi_thread()
        .worker_threads(2)
        .enable_all()
        .build()?
        .block_on(listen(store, port))
}

async fn listen(store: Store, port: u16) -> Result<()> {
    let listener = tokio::net::TcpListener::bind(("127.0.0.1", port))
        .await
        .with_context(|| format!("Cannot bind port {port}. Try looper web --port 0"))?;
    let address = listener.local_addr()?;
    let app =
        Router::new()
            .route(
                "/geist.woff2",
                get(|| async {
                    (
                        [(header::CONTENT_TYPE, "font/woff2")],
                        include_bytes!("../web/dist/geist.woff2").as_slice(),
                    )
                }),
            )
            .route(
                "/Geist-LICENSE",
                get(|| async { include_str!("../web/dist/Geist-LICENSE") }),
            )
            .route(
                "/",
                get(|| async { Html(include_str!("../web/index.html")) }),
            )
            .route(
                "/app.js",
                get(|| async {
                    (
                        [(header::CONTENT_TYPE, "text/javascript")],
                        include_str!("../web/dist/app.js"),
                    )
                }),
            )
            .route(
                "/style.css",
                get(|| async {
                    (
                        [(header::CONTENT_TYPE, "text/css")],
                        include_str!("../web/style.css"),
                    )
                }),
            )
            .route(
                "/api/state",
                get(|State(app): State<Dashboard>| async move {
                    blocking(move || app.snapshot()).await
                }),
            )
            .route("/api/models/opencode", model_route("opencode"))
            .route("/api/models/t3", model_route("t3"))
            .route("/api/models/codex", model_route("codex"))
            .route("/api/models/grok", model_route("grok"))
            .route("/api/models/antigravity", model_route("antigravity"))
            .route("/api/models/claude", model_route("claude"))
            .route("/api/command", post(execute))
            .layer(DefaultBodyLimit::max(64 * 1024))
            .layer(middleware::from_fn_with_state(
                [address.to_string(), format!("localhost:{}", address.port())],
                local_only,
            ))
            .with_state(Dashboard::new(store));
    println!("Looper  http://{address}");
    axum::serve(listener, app).await?;
    Ok(())
}

async fn local_only(State(hosts): State<[String; 2]>, request: Request, next: Next) -> Response {
    let headers = request.headers();
    let host = headers
        .get(header::HOST)
        .and_then(|v| v.to_str().ok())
        .unwrap_or_default();
    let same_origin = match headers.get(header::ORIGIN) {
        Some(origin) => *origin == format!("http://{host}"),
        None => request.method() != Method::POST,
    };
    if !same_origin || !hosts.iter().any(|name| name == host) {
        return StatusCode::FORBIDDEN.into_response();
    }
    let mut response = next.run(request).await;
    let headers = response.headers_mut();
    headers.insert(header::CACHE_CONTROL, "no-store".parse().unwrap());
    headers.insert(
        header::CONTENT_SECURITY_POLICY,
        "default-src 'self'; img-src 'self' data:; frame-ancestors 'none'; base-uri 'none'; form-action 'none'"
            .parse()
            .unwrap(),
    );
    headers.insert(header::X_CONTENT_TYPE_OPTIONS, "nosniff".parse().unwrap());
    response
}

pub async fn discover_models(provider: &str) -> Vec<Value> {
    match provider {
        "codex" => tokio::task::spawn_blocking(codex_models)
            .await
            .ok()
            .and_then(Result::ok)
            .unwrap_or_default(),
        "t3" => t3_models().await.unwrap_or_default(),
        "claude" => claude_models().await,
        "grok" => grok_models().await,
        "antigravity" => antigravity_models().await,
        "opencode" => model_list("opencode")
            .await
            .lines()
            .map(str::trim)
            .filter(|id| crate::agents::opencode_model(id))
            .map(|id| json!({"id":id}))
            .collect(),
        _ => Vec::new(),
    }
}

fn model_route(provider: &'static str) -> axum::routing::MethodRouter<Dashboard> {
    use std::time::{Duration, Instant};
    let cache = Arc::new(tokio::sync::Mutex::new(None::<(Instant, Vec<Value>)>));
    let load = move || {
        let cache = cache.clone();
        async move {
            let mut slot = cache.lock().await;
            if let Some((expires, entries)) = slot.as_ref()
                && Instant::now() < *expires
            {
                return Json(entries.clone());
            }
            let entries = discover_models(provider).await;
            let ttl = if entries.is_empty() {
                Duration::from_secs(10)
            } else {
                Duration::from_secs(900)
            };
            *slot = Some((Instant::now() + ttl, entries.clone()));
            Json(entries)
        }
    };
    tokio::spawn(load());
    get(load)
}

async fn t3_models() -> Result<Vec<Value>> {
    let home = std::env::var_os("T3CODE_HOME")
        .map(std::path::PathBuf::from)
        .or_else(|| std::env::home_dir().map(|home| home.join(".t3")))
        .context("No T3 home")?;
    let directory = home.join("userdata");
    let database = directory.join("statev2.sqlite");
    let (settings, client, cache, has_database) = tokio::task::spawn_blocking(move || {
        let read = |file: &str| -> Option<Value> {
            serde_json::from_slice(&std::fs::read(directory.join(file)).ok()?).ok()
        };
        (
            read("settings.json").unwrap_or_default(),
            read("client-settings.json").unwrap_or_default(),
            read("model-manifest.json").unwrap_or_default(),
            directory.join("statev2.sqlite").is_file(),
        )
    })
    .await?;
    let favorites = settings["favorites"]
        .as_array()
        .or_else(|| client["favorites"].as_array());
    let recent = if has_database {
        recent_t3_models(&database).await.unwrap_or_default()
    } else {
        Vec::new()
    };
    let mut ranked = std::collections::HashMap::new();
    for entry in favorites.into_iter().flatten().chain(&recent) {
        if let (Some(driver), Some(slug)) = (entry["provider"].as_str(), entry["model"].as_str())
            && matches!(driver, "codex" | "claudeAgent" | "cursor" | "antigravity")
            && !slug.is_empty()
            && !slug.starts_with('-')
            && !slug.contains(char::is_whitespace)
        {
            let rank = ranked.len();
            ranked.entry(format!("{driver}/{slug}")).or_insert(rank);
        }
    }
    let mut entries = Vec::new();
    let mut seen = std::collections::HashSet::new();
    for driver in ["codex", "claudeAgent", "cursor", "antigravity"] {
        let hidden = &settings["providerModelPreferences"][driver]["hiddenModels"];
        for slug in hidden
            .as_array()
            .into_iter()
            .flatten()
            .filter_map(Value::as_str)
        {
            seen.insert(format!("{driver}/{slug}"));
        }
        let models = &cache["manifest"]["providers"][driver]["models"];
        for model in models.as_array().into_iter().flatten() {
            if let Some(slug) = model["slug"].as_str()
                && !slug.is_empty()
            {
                let id = format!("{driver}/{slug}");
                if seen.insert(id.clone()) && model["status"] == "current" {
                    entries.push(json!({"id":id,"name":model["name"].as_str()}));
                }
            }
        }
    }
    for id in ranked.keys().filter(|id| !seen.contains(*id)) {
        entries.push(json!({"id":id}));
    }
    entries.sort_by_key(|entry| {
        ranked
            .get(entry["id"].as_str().unwrap_or_default())
            .copied()
            .unwrap_or(usize::MAX)
    });
    let selection = &settings["defaultModelSelection"];
    if let (Some(driver), Some(model)) = (
        selection["instanceId"].as_str(),
        selection["model"].as_str(),
    ) && matches!(driver, "codex" | "claudeAgent" | "cursor" | "antigravity")
        && !model.is_empty()
        && !model.starts_with('-')
        && !model.contains(char::is_whitespace)
    {
        mark_default(&mut entries, &format!("{driver}/{model}"));
    }
    Ok(entries)
}

fn mark_default(entries: &mut Vec<Value>, id: &str) {
    if let Some(entry) = entries.iter_mut().find(|entry| entry["id"] == id) {
        entry["isDefault"] = json!(true);
    } else {
        entries.push(json!({"id":id,"isDefault":true}));
    }
}

async fn recent_t3_models(database: &std::path::Path) -> Option<Vec<Value>> {
    let mut command = tokio::process::Command::new("sqlite3");
    command
        .args([
            "-readonly",
            "-batch",
            "-init",
            "/dev/null",
            "-cmd",
            ".timeout 1000",
            "-json",
        ])
        .arg(database)
        .arg(
            "WITH recent AS (
            SELECT provider_thread_id, started_at, json_extract(payload_json, '$.model') AS slug
            FROM orchestration_v2_projection_provider_turns ORDER BY rowid DESC LIMIT 2000
        )
        SELECT driver AS provider, slug AS model
        FROM recent JOIN orchestration_v2_projection_provider_threads USING(provider_thread_id)
        WHERE slug IS NOT NULL GROUP BY driver, slug ORDER BY MAX(started_at) DESC, driver, slug",
        )
        .kill_on_drop(true);
    let output = tokio::time::timeout(std::time::Duration::from_secs(5), command.output())
        .await
        .ok()?
        .ok()?;
    if !output.status.success() {
        return None;
    }
    serde_json::from_slice(&output.stdout).ok()
}

fn codex_models() -> Result<Vec<Value>> {
    let home = std::env::var_os("CODEX_HOME")
        .map(std::path::PathBuf::from)
        .or_else(|| std::env::home_dir().map(|home| home.join(".codex")))
        .context("No Codex home")?;
    let cache: Value = std::fs::read(home.join("models_cache.json"))
        .ok()
        .and_then(|bytes| serde_json::from_slice(&bytes).ok())
        .unwrap_or_default();
    let visible = cache["models"]
        .as_array()
        .into_iter()
        .flatten()
        .filter(|model| model["visibility"] == "list");
    let configured = std::fs::read_to_string(home.join("config.toml"))
        .ok()
        .and_then(|text| toml::from_str::<toml::Table>(&text).ok());
    let default = configured
        .as_ref()
        .and_then(|config| config.get("model")?.as_str())
        .filter(|id| !id.is_empty())
        .or_else(|| {
            visible
                .clone()
                .filter_map(|model| Some((model["priority"].as_i64()?, model["slug"].as_str()?)))
                .min_by_key(|(priority, _)| *priority)
                .map(|(_, slug)| slug)
        });
    let mut entries = visible
        .filter_map(|model| model["slug"].as_str())
        .map(|id| json!({"id":id}))
        .collect();
    if let Some(id) = default {
        mark_default(&mut entries, id);
    }
    Ok(entries)
}

async fn model_list(program: &str) -> String {
    let mut command = tokio::process::Command::new(program);
    command.arg("models").kill_on_drop(true);
    match tokio::time::timeout(std::time::Duration::from_secs(12), command.output()).await {
        Ok(Ok(output)) if output.status.success() => {
            String::from_utf8_lossy(&output.stdout).into_owned()
        }
        _ => String::new(),
    }
}

async fn antigravity_models() -> Vec<Value> {
    model_list("agy")
        .await
        .lines()
        .filter_map(|line| {
            let (id, name) = line.trim().split_once('\t')?;
            let name = name.trim();
            (!id.is_empty() && !id.contains(char::is_whitespace) && !name.is_empty())
                .then(|| json!({"id":id,"name":name}))
        })
        .collect()
}

async fn grok_models() -> Vec<Value> {
    let output = model_list("grok").await;
    let default = output.lines().find_map(|line| {
        line.trim()
            .strip_prefix("Default model: ")?
            .split_whitespace()
            .next()
    });
    output
        .lines()
        .filter_map(|line| {
            let line = line.trim_start();
            let id = line.strip_prefix(['-', '*'])?.split_whitespace().next()?;
            let is_default = default.map_or_else(
                || line.ends_with("(default)") || line.starts_with('*'),
                |model| model == id,
            );
            (id != "default").then(|| json!({"id":id,"isDefault":is_default}))
        })
        .collect()
}

async fn claude_models() -> Vec<Value> {
    use std::process::Stdio;
    use tokio::io::AsyncWriteExt;
    let discover = async {
        let directory = tempfile::tempdir()?;
        let mut child = tokio::process::Command::new("claude")
            .current_dir(directory.path())
            .args([
                "-p",
                "--input-format",
                "stream-json",
                "--output-format",
                "stream-json",
                "--verbose",
                "--no-session-persistence",
                "--strict-mcp-config",
                "--tools",
                "",
            ])
            .kill_on_drop(true)
            .stdin(Stdio::piped())
            .stdout(Stdio::piped())
            .stderr(Stdio::null())
            .spawn()?;
        let request = json!({"type":"control_request","request_id":"looper","request":{"subtype":"initialize"}});
        child
            .stdin
            .take()
            .context("No Claude input")?
            .write_all(format!("{request}\n").as_bytes())
            .await?;
        let output = child.wait_with_output().await?;
        let mut models = Vec::new();
        for line in output.stdout.split(|byte| *byte == b'\n') {
            let Ok(event) = serde_json::from_slice::<Value>(line) else {
                continue;
            };
            let response = &event["response"];
            if response["request_id"] != "looper" {
                continue;
            }
            if let Some(entries) = response["response"]["models"].as_array() {
                let resolved = entries
                    .iter()
                    .find(|entry| entry["value"] == "default")
                    .and_then(|entry| entry["resolvedModel"].as_str());
                for entry in entries {
                    if let (Some(id), Some(name)) =
                        (entry["value"].as_str(), entry["displayName"].as_str())
                        && id != "default"
                        && !id.is_empty()
                    {
                        let is_default = resolved
                            .is_some_and(|model| entry["resolvedModel"] == model || id == model);
                        models.push(json!({"id":id,"name":name,"isDefault":is_default}));
                    }
                }
                if let Some(id) = resolved
                    && !models.iter().any(|entry| entry["isDefault"] == true)
                {
                    mark_default(&mut models, id);
                }
            }
        }
        Ok::<_, anyhow::Error>(models)
    };
    match tokio::time::timeout(std::time::Duration::from_secs(12), discover).await {
        Ok(Ok(models)) => models,
        _ => Vec::new(),
    }
}
