mod activity;
mod agent_cli;
mod agents;
mod codex;
pub mod config;
mod engine;
mod evaluation;
mod history;
mod model;
mod process;
mod store;
mod t3;
mod ui;
mod web;
pub use config::{
    AgentPatch, BudgetOverrides, ConfigFile, ConfigPaths, InstructionLayer, ResolvedSettings,
    RoleOverrides, Scope, ScopeSettings, ScopeUpdate, SettingsSnapshot, load_settings, save_config,
    save_config_toml, save_instructions, update_settings,
};
pub use model::{Agent, Budget, Provider, Roles};
pub use web::{Dashboard, discover_models};

use anyhow::{Context, Result, bail, ensure};
use clap::{Args, Parser, Subcommand, error::ErrorKind};
use model::*;
use process::{INTERRUPTED, Job};
use serde_json::{Value, json};
use std::{
    env, fs,
    os::unix::process::CommandExt,
    process::{Command, Stdio},
    sync::atomic::Ordering,
};
use store::*;

#[derive(Parser)]
#[command(
    version,
    about = "Optimize a Git revision against a protected benchmark"
)]
struct Cli {
    #[arg(long, global = true)]
    json: bool,
    #[command(subcommand)]
    command: Option<Action>,
}
#[derive(Subcommand)]
enum Action {
    /// Draft an evaluation with the verifier, or supply an explicit metric, checks or rubric
    Init(Box<Init>),
    /// Show external settings paths, resolved agent roles and budget defaults
    Config,
    /// Show the exact pending evaluation and its approval digest
    Plan,
    /// Ask the verification agent for a new methodology
    Revise {
        reason: String,
    },
    /// Approve the reviewed plan, optionally pinning the displayed digest
    Approve {
        digest: Option<String>,
    },
    /// Start an approved run noninteractively (never approves implicitly)
    Start {
        #[arg(long)]
        background: bool,
        /// Require the approved plan digest to match this hash
        #[arg(long)]
        digest: Option<String>,
    },
    /// Begin an approved run
    Run {
        #[arg(long)]
        background: bool,
    },
    /// Pause an active run cleanly at the next checkpoint
    Pause {
        /// Wait until the active worker exits and persists paused state
        #[arg(long)]
        wait: bool,
        /// Maximum wait duration in milliseconds when --wait is set
        #[arg(long, default_value_t = 10_000)]
        timeout_ms: u64,
    },
    /// Continue a paused, interrupted or extended run
    Resume {
        #[arg(long)]
        background: bool,
    },
    Status,
    /// Stop an active run (or transition a paused run to stopped)
    Stop {
        /// Wait until the active worker exits and persists stopped state
        #[arg(long)]
        wait: bool,
        /// Maximum wait duration in milliseconds when --wait is set
        #[arg(long, default_value_t = 10_000)]
        timeout_ms: u64,
    },
    /// Inspect structured results and metrics without applying changes
    Results {
        /// Include the cumulative unified diff from baseline to best
        #[arg(long)]
        include_diff: bool,
        /// Include experiment markdown reports
        #[arg(long)]
        include_reports: bool,
        /// Limit returned experiments to the most recent N entries
        #[arg(long)]
        limit: Option<usize>,
    },
    /// Read or stream structured lifecycle events
    Events {
        /// Return only events with sequence number greater than this cursor
        #[arg(long, default_value_t = 0)]
        since: u64,
        /// Return at most N matching events
        #[arg(long)]
        limit: Option<usize>,
        /// Filter events whose type equals or starts with this prefix
        #[arg(long, value_name = "PREFIX")]
        kind: Option<String>,
        /// Output newline-delimited JSON events
        #[arg(long)]
        ndjson: bool,
        /// Follow new events as NDJSON until the active worker settles
        #[arg(long)]
        follow: bool,
        /// Maximum wait duration in milliseconds when --follow is set (0 = unlimited)
        #[arg(long, default_value_t = 0)]
        timeout_ms: u64,
    },
    /// Apply the cumulative verified diff to a clean checkout
    Apply {
        /// Only apply if this is still the best revision
        #[arg(long)]
        expected: Option<String>,
    },
    Diff,
    Journal {
        query: Option<String>,
        search: Option<String>,
    },
    Scratchpad {
        #[arg(long)]
        set: Option<String>,
    },
    Experiments,
    Experiment {
        #[command(subcommand)]
        action: Inspection,
    },
    /// Independently measure an approved revision without promoting it
    Benchmark {
        #[arg(default_value = "best")]
        revision: String,
    },
    /// Retire the objective, keeping its history
    Archive,
    Tui,
    /// Serve the local dashboard for this repository
    #[command(visible_alias = "gui")]
    Web {
        #[arg(long, default_value_t = 4173)]
        port: u16,
    },
}
#[derive(Subcommand)]
enum Inspection {
    Show { id: usize },
    Diff { id: usize },
}
#[derive(Args)]
struct Init {
    objective: String,
    /// Shell command printing exactly one numeric result
    #[arg(long)]
    metric: Option<String>,
    /// Evaluate using checks only without a numeric metric or qualitative rubric
    #[arg(long)]
    checks_only: bool,
    /// Qualitative criterion assessed independently by the verification agent (repeatable)
    #[arg(long)]
    rubric: Vec<String>,
    /// Additional guidance for the qualitative rubric
    #[arg(long)]
    rubric_instructions: Option<String>,
    #[arg(long)]
    unit: Option<String>,
    #[arg(long, value_enum)]
    direction: Option<Direction>,
    #[arg(long, allow_hyphen_values = true)]
    target: Option<f64>,
    #[arg(long)]
    check: Vec<String>,
    #[arg(long)]
    protect: Vec<std::path::PathBuf>,
    #[arg(long)]
    setup: Option<String>,
    #[arg(long)]
    samples: Option<usize>,
    #[arg(long)]
    warmups: Option<usize>,
    #[arg(long)]
    min_gain: Option<f64>,
    /// Maximum experiments (defaults to config.toml or 20)
    #[arg(long)]
    experiments: Option<usize>,
    /// Time limit in seconds (defaults to config.toml or 3600)
    #[arg(long)]
    seconds: Option<u64>,
    /// Maximum follow-up experiments per candidate (defaults to config.toml or 3)
    #[arg(long)]
    explore: Option<usize>,
    /// Disk budget in MiB (defaults to config.toml or 2048)
    #[arg(long)]
    disk_mb: Option<u64>,
    /// Stop after the provider reports this spend. Requires cost reporting.
    #[arg(long)]
    cost_usd: Option<f64>,
    /// Provider for agent roles (defaults to config.toml or codex)
    #[arg(long, value_enum)]
    provider: Option<Provider>,
    #[arg(long)]
    model: Option<String>,
    /// JSON file with orchestrator, experiment and verification role settings
    #[arg(long)]
    agents: Option<std::path::PathBuf>,
}
fn proposal(
    store: &Store,
    run: &mut Run,
    plan: &Plan,
    reason: &str,
    checks_only: bool,
) -> Result<(Method, Option<String>)> {
    let _ = fs::remove_file(store.file("stop"));
    let result = Job { store, run, plan }.propose(reason, checks_only);
    store.clean()?;
    run.phase.clear();
    store.persist(run)?;
    result
}
fn display_plan(store: &Store) -> Result<Value> {
    let plan = store.plan()?;
    Ok(json!({"plan":plan,"digest":engine::signature(&plan)?,"path":store.file("plan.json")}))
}
fn initialize(store: &Store, options: Init) -> Result<Value> {
    ensure!(
        !store.dir.exists(),
        "An objective already exists. Use looper archive before initializing another."
    );
    let staging = tempfile::tempdir_in(store.project_dir())?;
    let draft = store.staged(staging.path().join("current"));
    draft_plan(&draft, options)?;
    fs::rename(&draft.dir, &store.dir)?;
    let plan = store.plan()?;
    let digest = engine::signature(&plan)?;
    agent_cli::record_plan_initialized(store, &plan.objective, &digest);
    Ok(json!({"plan":plan,"digest":digest,"path":store.file("plan.json")}))
}
fn apply_init_overrides(method: &mut Method, options: &Init) {
    if let Some(value) = options.direction.clone() {
        method.direction = value;
    }
    if options.target.is_some() {
        method.target = options.target;
    }
    if let Some(value) = &options.unit {
        method.unit = value.clone();
    }
    if let Some(value) = &options.setup {
        method.setup = value.clone();
    }
    if let Some(value) = options.samples {
        method.samples = value;
    }
    if let Some(value) = options.warmups {
        method.warmups = value;
    }
    if let Some(value) = options.min_gain {
        method.min_gain = value;
    }
    if !options.rubric.is_empty() {
        method.rubric = Some(Rubric {
            criteria: options.rubric.clone(),
            instructions: options.rubric_instructions.clone().unwrap_or_default(),
        });
    }
    method.checks.extend(options.check.iter().cloned());
    method.protect.extend(options.protect.iter().cloned());
}
fn draft_plan(store: &Store, options: Init) -> Result<()> {
    if options.checks_only {
        ensure!(
            options.metric.is_none(),
            "Cannot combine --checks-only with --metric"
        );
        ensure!(
            options.rubric.is_empty() && options.rubric_instructions.is_none(),
            "Cannot combine --checks-only with --rubric"
        );
    }
    if options.rubric_instructions.is_some() {
        ensure!(
            !options.rubric.is_empty(),
            "--rubric-instructions requires at least one --rubric criterion"
        );
    }
    let resolved = config::resolve_for_store(store)?;
    let agents = if let Some(path) = &options.agents {
        read(path)?
    } else {
        config::apply_cli_agent_overrides(
            &resolved.default_agent,
            &resolved.agents,
            options.provider.clone(),
            options.model.clone(),
        )
    };
    let mut budget = resolved.budget;
    if let Some(seconds) = options.seconds {
        budget.seconds = seconds;
    }
    if let Some(experiments) = options.experiments {
        budget.experiments = experiments;
    }
    if let Some(explore) = options.explore {
        budget.explore = explore;
    }
    if let Some(disk_mb) = options.disk_mb {
        budget.disk_mb = disk_mb;
    }
    if options.cost_usd.is_some() {
        budget.cost_usd = options.cost_usd;
    }
    let mut plan = Plan {
        title: None,
        objective: options.objective.clone(),
        agents,
        budget,
        method: Method::default(),
    };
    plan.validate_request()?;
    let user_supplied = options.metric.is_some()
        || !options.rubric.is_empty()
        || (options.checks_only && !options.check.is_empty());
    if user_supplied {
        plan.method.metric = options.metric.clone().unwrap_or_default();
        plan.method.rationale = "User supplied".into();
        apply_init_overrides(&mut plan.method, &options);
        plan.validate()?;
    }
    let mut run = store.init()?;
    store.persist(&run)?;
    save(&store.file("objective.md"), &plan.objective)?;
    write(&store.file("plan.json"), &plan)?;
    if !user_supplied {
        let (mut method, title) = proposal(
            store,
            &mut run,
            &plan,
            "Initial proposal",
            options.checks_only,
        )?;
        apply_init_overrides(&mut method, &options);
        if options.checks_only {
            ensure!(
                method.is_checks_only(),
                "Checks-only plan must define checks without a metric or rubric"
            );
        }
        plan.title = title;
        plan.method = method;
        plan.validate()?;
        write(&store.file("plan.json"), &plan)?;
    }
    Ok(())
}
pub(crate) fn launch(store: &Store, args: &[&str]) -> Result<Value> {
    let log = fs::File::create(store.file("worker.log"))?;
    let mut command = Command::new(env::current_exe()?);
    command
        .args(args)
        .current_dir(&store.root)
        .stdin(Stdio::null())
        .stdout(log.try_clone()?)
        .stderr(log);
    // Detached runs must survive terminal or dashboard shutdown.
    unsafe {
        command.pre_exec(|| {
            if libc::setsid() == -1 {
                return Err(std::io::Error::last_os_error());
            }
            Ok(())
        });
    }
    let mut child = command.spawn()?;
    let deadline = std::time::Instant::now() + std::time::Duration::from_secs(5);
    while std::time::Instant::now() < deadline {
        if let Some(status) = child.try_wait()? {
            ensure!(
                status.success(),
                "Worker failed. See {}",
                store.file("worker.log").display()
            );
            break;
        }
        if store.state()?.worker == child.id() as i32 {
            break;
        }
        std::thread::sleep(std::time::Duration::from_millis(20));
    }
    let worker = child.id();
    std::thread::spawn(move || child.wait());
    Ok(json!({"worker":worker,"log":store.file("worker.log")}))
}
fn dispatch(store: &Store, action: Action) -> Result<Value> {
    match action {
        Action::Init(options) => {
            let _lock = store.lock()?;
            return initialize(store, *options);
        }
        Action::Archive => {
            let _lock = store.lock()?;
            if let Ok(run) = store.state() {
                agent_cli::record_run_archived(store, &run);
            }
            store.clean()?;
            store.archive()?;
            return Ok(json!("Archived"));
        }
        Action::Config => {
            let settings = config::load_settings_for_store(store)?;
            return Ok(json!({
                "paths": settings.paths,
                "agents": settings.effective.agents,
                "budget": settings.effective.budget,
            }));
        }
        Action::Plan => return display_plan(store),
        Action::Journal { query, search } => {
            let journal = fs::read_to_string(store.file("journal.md"))?;
            let query = match query.as_deref() {
                Some("search") => Some(search.context("Provide search text")?),
                Some("list") | None => None,
                _ => query,
            };
            return Ok(json!(if let Some(q) = query {
                journal
                    .lines()
                    .filter(|l| l.to_lowercase().contains(&q.to_lowercase()))
                    .collect::<Vec<_>>()
                    .join("\n")
            } else {
                journal
            }));
        }
        Action::Scratchpad { set } => {
            let path = store.file("scratchpad.md");
            if let Some(text) = set {
                let _lock = store.lock()?;
                store.state()?;
                save(&path, text)?;
            }
            return Ok(json!(fs::read_to_string(path)?));
        }
        Action::Status => return agent_cli::status(store),
        Action::Start { background, digest } => return agent_cli::start(store, background, digest),
        Action::Pause { wait, timeout_ms } => return agent_cli::pause(store, wait, timeout_ms),
        Action::Stop { wait, timeout_ms } => return agent_cli::stop(store, wait, timeout_ms),
        Action::Results {
            include_diff,
            include_reports,
            limit,
        } => return agent_cli::results(store, include_diff, include_reports, limit),
        Action::Events {
            since, limit, kind, ..
        } => return agent_cli::events_value(store, since, limit, kind.as_deref()),
        Action::Experiments => return Ok(json!(store.records(&store.state()?)?)),
        Action::Experiment { action } => {
            let id = match action {
                Inspection::Show { id } | Inspection::Diff { id } => id,
            };
            let path = store.experiment(id);
            return Ok(match action {
                Inspection::Show { .. } => {
                    json!({"result":store.record(id)?,"idea":read::<Pending>(&path.join("idea.json"))?,"report":fs::read_to_string(path.join("report.md")).unwrap_or_default()})
                }
                Inspection::Diff { .. } => json!(fs::read_to_string(path.join("changes.patch"))?),
            });
        }
        Action::Diff => {
            let run = store.state()?;
            return Ok(json!(String::from_utf8_lossy(
                &store.diff(&run.baseline, &run.best)?
            )));
        }
        Action::Run { background: true } | Action::Resume { background: true } => {
            engine::authorized(&store.state()?, &store.plan()?)?;
            drop(store.lock()?);
            return launch(
                store,
                if matches!(action, Action::Run { .. }) {
                    &["run"]
                } else {
                    &["resume"]
                },
            );
        }
        _ => (),
    }
    let _lock = store.lock()?;
    let mut run = store.state()?;
    if run.started_ms != 0 {
        run.recover();
    }
    if let Action::Revise { reason } = action {
        ensure!(
            run.pending.is_none(),
            "Resume the pending experiment before revising the benchmark"
        );
        let mut plan: Plan = read(&store.file("plan.json"))?;
        plan.method = proposal(store, &mut run, &plan, &reason, false)?.0;
        plan.validate()?;
        store.journal(&format!("Verification proposal: {reason}"))?;
        write(&store.file("plan.json"), &plan)?;
        let digest = engine::signature(&plan)?;
        agent_cli::record_plan_revised(store, &run.status, &digest, &reason);
        return Ok(json!({"plan":plan,"digest":digest,"path":store.file("plan.json")}));
    }
    let plan = store.plan()?;
    match action {
        Action::Approve { digest } => {
            if let Some(hash) = digest {
                ensure!(
                    hash == engine::signature(&plan)?,
                    "Plan changed since review"
                )
            }
            engine::approve(store, &mut run, &plan)?;
        }
        Action::Run { .. } | Action::Resume { .. } => engine::run(store, &mut run, &plan)?,
        Action::Apply { expected } => {
            ensure!(
                expected.is_none_or(|revision| revision == run.best),
                "Best revision changed. Review the diff again."
            );
            engine::authorized(&run, &plan)?;
            store.apply(&run)?;
            run.applied_revision = Some(run.best.clone());
            store
                .persist(&run)
                .context("Changes applied but failed to save application status")?;
            agent_cli::record_run_applied(store, &run);
            return Ok(json!("Applied to working tree"));
        }
        Action::Benchmark { revision } => {
            engine::authorized(&run, &plan)?;
            let mut probe = plan.clone();
            probe.budget.seconds = u64::MAX;
            probe.budget.cost_usd = None;
            let rev = match revision.as_str() {
                "best" => run.best.clone(),
                "baseline" => run.baseline.clone(),
                _ => store
                    .record(revision.parse()?)?
                    .revision
                    .context("No revision")?,
            };
            let _ = fs::remove_file(store.file("stop"));
            let measured = Job {
                store,
                run: &mut run,
                plan: &probe,
            }
            .evaluate(&rev, None, None, true);
            store.clean()?;
            run.phase.clear();
            store.persist(&run)?;
            let measured = measured?;
            if probe.method.has_metric() && !probe.method.has_rubric() {
                return Ok(json!(measured.reading.context("Missing metric reading")?));
            }
            return Ok(json!(measured));
        }
        _ => bail!("Unsupported action"),
    }
    Ok(json!(run))
}
pub fn run_cli() -> Result<()> {
    let json_flag = env::args_os().any(|arg| arg == "--json");
    let ndjson_flag = env::args_os().any(|arg| arg == "--ndjson");
    let cli = match Cli::try_parse() {
        Ok(cli) => cli,
        Err(error) => {
            if matches!(
                error.kind(),
                ErrorKind::DisplayHelp | ErrorKind::DisplayVersion
            ) {
                error.exit();
            }
            if json_flag || ndjson_flag {
                let structured = agent_cli::clap_error(&error);
                println!("{}", serde_json::to_string(&structured)?);
                std::process::exit(structured.exit_code);
            }
            error.exit();
        }
    };
    let structured_errors = cli.json || ndjson_flag;
    let result = (|| -> Result<()> {
        let action = cli.command.unwrap_or(if cli.json {
            Action::Status
        } else {
            Action::Tui
        });
        if cli.json {
            match &action {
                Action::Tui => {
                    return Err(agent_cli::CliError::interactive_unsupported("tui").into());
                }
                Action::Web { .. } => {
                    return Err(agent_cli::CliError::interactive_unsupported("web").into());
                }
                _ => (),
            }
        }
        let store = Store::open()?;
        match action {
            Action::Tui => return ui::terminal(store),
            Action::Web { port } => return web::serve(store, port),
            _ => (),
        }
        ctrlc::set_handler(|| INTERRUPTED.store(true, Ordering::Relaxed))?;
        if let Action::Events {
            since,
            limit,
            ref kind,
            ndjson,
            follow,
            timeout_ms,
        } = action
            && (ndjson || follow)
        {
            return agent_cli::stream_events(
                &store,
                since,
                limit,
                kind.as_deref(),
                follow,
                timeout_ms,
            );
        }
        let value = dispatch(&store, action)?;
        if cli.json {
            println!("{value}")
        } else if let Some(text) = value.as_str() {
            println!("{text}")
        } else {
            println!("{}", serde_json::to_string_pretty(&value)?)
        }
        Ok(())
    })();
    if structured_errors && let Err(error) = result {
        let structured = agent_cli::classify_error(&error);
        println!("{}", serde_json::to_string(&structured)?);
        std::process::exit(structured.exit_code);
    }
    result
}
