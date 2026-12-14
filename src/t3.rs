use crate::{model::Agent, process::Job};
use anyhow::{Context, Result, bail, ensure};
use serde_json::Value;

pub fn config_dir(model: Option<&str>) -> Result<&'static str> {
    match model.map(|id| id.split('/').next().unwrap_or_default()) {
        None | Some("codex") => Ok(".codex"),
        Some("claudeAgent") => Ok(".claude"),
        Some("cursor") => Ok(".grok"),
        Some("antigravity") => Ok(".gemini/antigravity-cli"),
        _ => bail!("Unknown T3 provider. Use codex, claudeAgent, cursor or antigravity"),
    }
}

pub fn run(
    job: &mut Job<'_>,
    agent: &Agent,
    role: &str,
    prompt: String,
    writable: bool,
) -> Result<String> {
    let port = std::net::TcpListener::bind(("127.0.0.1", 0))?
        .local_addr()?
        .port();
    let mut args = vec![
        "-c".into(),
        include_str!("../scripts/t3.sh").into(),
        "looper-t3".into(),
        port.to_string(),
        "--title".into(),
        format!("Looper {role}"),
    ];
    if let Some(model) = &agent.model {
        let (driver, slug) = model
            .split_once('/')
            .context("T3 model must be provider/model, e.g. codex/gpt-6.3-astra")?;
        ensure!(
            !slug.trim().is_empty() && !slug.starts_with('-'),
            "Missing T3 model slug"
        );
        args.extend([
            "--provider".into(),
            driver.into(),
            "--model".into(),
            slug.into(),
        ]);
        if let Some(effort) = &agent.effort {
            let key = if driver == "codex" {
                "reasoningEffort"
            } else {
                "effort"
            };
            args.extend(["--option".into(), format!("{key}={effort}")]);
        }
    } else {
        ensure!(
            agent.effort.is_none(),
            "T3 effort requires an explicit provider/model"
        );
    }
    args.extend([".".into(), prompt]);
    let response = job.execute("/bin/sh", &args, writable, Some(agent))?;
    let result: Value = serde_json::from_str(&response).context("Invalid t3 thread response")?;
    ensure!(
        result["status"] == "completed",
        "T3 turn did not complete: {}",
        result["status"]
    );
    let reply = result["reply"]
        .as_str()
        .map(str::trim)
        .filter(|text| !text.is_empty())
        .context("T3 returned no reply")?;
    Ok(reply.to_owned())
}
