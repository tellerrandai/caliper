mod errors;
mod events;
use crate::{
    engine,
    model::*,
    store::{Store, save},
};
use anyhow::Result;
pub use errors::{CliError, clap_error, classify_error};
use events::append_event;
pub use events::*;
use serde_json::{Value, json};
use std::{
    fs, thread,
    time::{Duration, Instant},
};
pub fn stop_signal_status(store: &Store) -> &'static str {
    match fs::read_to_string(store.file("stop")) {
        Ok(content) if content.trim() == "stop" => "stopped",
        _ => "paused",
    }
}

fn is_active(store: &Store, run: &Run) -> bool {
    run.status == "running" && store.lock().is_err()
}

fn ensure_approved(run: &Run, current_digest: &str) -> Result<()> {
    if run.approved != current_digest {
        return Err(CliError::approval_required(current_digest, &run.approved, &run.status).into());
    }
    Ok(())
}

fn next_action(run: &Run, approved: bool, running: bool, can_apply: bool) -> &'static str {
    if running {
        return "pause";
    }
    if !approved {
        return "approve";
    }
    match run.status.as_str() {
        "ready" => "start",
        "paused" | "stopped" | "interrupted" | "blocked" => "resume",
        "success" | "exhausted" | "stagnated" if can_apply => "diff",
        "success" | "exhausted" | "stagnated" => "results",
        _ => "status",
    }
}

pub fn status(store: &Store) -> Result<Value> {
    let mut run = store.state()?;
    let running = is_active(store, &run);
    if run.status == "running" && !running {
        run.recover();
    }
    let plan = store.plan().ok();
    let plan_digest = plan.as_ref().and_then(|p| engine::signature(p).ok());
    let approved = plan_digest
        .as_ref()
        .is_some_and(|digest| !run.approved.is_empty() && digest == &run.approved);
    let improved = run.has_verified_improvement();
    let can_start = approved && !running && run.status == "ready";
    let can_resume = approved
        && !running
        && matches!(
            run.status.as_str(),
            "paused" | "stopped" | "interrupted" | "blocked"
        );
    let applied = run.applied_revision.as_ref() == Some(&run.best);
    let can_apply = approved && !running && improved && !applied;
    let action = next_action(&run, approved, running, can_apply);
    let elapsed_ms = run.elapsed();
    let event_seq = latest_event_seq(store);
    Ok(json!({
        "status": run.status,
        "running": running,
        "approved": approved,
        "plan_digest": plan_digest,
        "approved_digest": (!run.approved.is_empty()).then_some(&run.approved),
        "can_start": can_start,
        "can_resume": can_resume,
        "applied": applied,
        "can_apply": can_apply,
        "next_action": action,
        "event_seq": event_seq,
        "elapsed_ms": elapsed_ms,
        "directory": store.dir,
        "run": run,
    }))
}

pub fn start(store: &Store, background: bool, expected_digest: Option<String>) -> Result<Value> {
    let run = store.state()?;
    if is_active(store, &run) {
        return Err(CliError::already_running(run.worker).into());
    }
    let lock = store.lock()?;
    let mut run = store.state()?;
    let plan = store.plan()?;
    let current_digest = engine::signature(&plan)?;
    ensure_approved(&run, &current_digest)?;
    if let Some(digest) = expected_digest.as_deref()
        && digest != current_digest
    {
        return Err(CliError::plan_digest_mismatch(digest, &current_digest).into());
    }
    if run.status != "ready" {
        return Err(CliError::invalid_state(
            format!("Cannot start run in '{}' state", run.status),
            &run.status,
            Some("Inspect looper status for the next action.".into()),
        )
        .into());
    }
    if background {
        drop(lock);
        let launched = crate::launch(store, &["start", "--digest", &current_digest])?;
        return Ok(json!({
            "action":"start","mode":"background","status":store.state()?.status,
            "applied":false,"digest":current_digest,"directory":store.dir,
            "worker":launched["worker"],"log":launched["log"]
        }));
    }
    engine::run(store, &mut run, &plan)?;
    Ok(json!({
        "action": "start",
        "mode": "foreground",
        "status": run.status,
        "applied": false,
        "digest": current_digest,
        "directory": store.dir,
        "run": run,
    }))
}

fn wait_until_settled(store: &Store, timeout_ms: u64) -> Result<Run> {
    let deadline = Instant::now() + Duration::from_millis(timeout_ms);
    loop {
        if let Ok(lock) = store.lock() {
            let mut run = store.state()?;
            if run.status == "running" {
                run.recover();
            }
            drop(lock);
            return Ok(run);
        }
        if Instant::now() >= deadline {
            let current = store.state().ok();
            return Err(CliError::wait_timeout(
                format!("Timed out after {timeout_ms}ms waiting for active worker to settle"),
                current.as_ref().map(|r| r.status.as_str()),
            )
            .into());
        }
        thread::sleep(Duration::from_millis(20));
    }
}

pub fn pause(store: &Store, wait: bool, timeout_ms: u64) -> Result<Value> {
    let mut run = store.state()?;
    if !is_active(store, &run) {
        if run.status == "running" {
            run.recover();
        }
        return Err(CliError::not_running(&run.status).into());
    }
    save(&store.file("stop"), "pause")?;
    let _ = append_event(
        store,
        "run.pause_requested",
        &run.status,
        Some(&run.phase),
        run.pending.as_ref().map(|p| p.id),
        json!({ "worker": run.worker }),
    );
    if wait {
        let settled = wait_until_settled(store, timeout_ms)?;
        return Ok(json!({
            "action": "pause",
            "requested": true,
            "settled": true,
            "status": settled.status,
            "worker": run.worker,
            "run": settled,
        }));
    }
    Ok(json!({
        "action": "pause",
        "requested": true,
        "settled": false,
        "status": "pausing",
        "worker": run.worker,
    }))
}

pub fn stop(store: &Store, wait: bool, timeout_ms: u64) -> Result<Value> {
    let mut run = store.state()?;
    if is_active(store, &run) {
        save(&store.file("stop"), "stop")?;
        let _ = append_event(
            store,
            "run.stop_requested",
            &run.status,
            Some(&run.phase),
            run.pending.as_ref().map(|p| p.id),
            json!({ "worker": run.worker }),
        );
        if wait {
            let settled = wait_until_settled(store, timeout_ms)?;
            return Ok(json!({
                "action": "stop",
                "requested": true,
                "settled": true,
                "status": settled.status,
                "worker": run.worker,
                "run": settled,
            }));
        }
        return Ok(json!({
            "action": "stop",
            "requested": true,
            "settled": false,
            "status": "stopping",
            "worker": run.worker,
        }));
    }

    if run.status == "paused" {
        let _lock = store.lock()?;
        let mut locked = store.state()?;
        if locked.status != "paused" {
            return Err(CliError::not_running(&locked.status).into());
        }
        let _ = fs::remove_file(store.file("stop"));
        locked.status = "stopped".into();
        locked.phase.clear();
        store.persist(&locked)?;
        store.journal("stopped ")?;
        record_run_settled(store, &locked);
        return Ok(json!({
            "action": "stop",
            "requested": true,
            "settled": true,
            "status": locked.status,
            "worker": 0,
            "run": locked,
        }));
    }

    if run.status == "running" {
        run.recover();
    }
    Err(CliError::not_running(&run.status).into())
}

fn gain_stats(
    method: &Method,
    initial: Option<&Reading>,
    score: Option<&Reading>,
) -> (Option<f64>, Option<f64>) {
    let (Some(before), Some(after)) = (initial, score) else {
        return (None, None);
    };
    let gain = method.gain(before.mean, after.mean);
    let pct = if before.mean != 0. {
        Some(100. * gain / before.mean.abs())
    } else {
        None
    };
    (Some(gain), pct)
}

pub fn results(
    store: &Store,
    include_diff: bool,
    include_reports: bool,
    limit: Option<usize>,
) -> Result<Value> {
    let mut run = store.state()?;
    let running = is_active(store, &run);
    if run.status == "running" && !running {
        run.recover();
    }
    let plan = store.plan().ok();
    let plan_digest = plan.as_ref().and_then(|p| engine::signature(p).ok());
    let approved = plan_digest
        .as_ref()
        .is_some_and(|digest| !run.approved.is_empty() && digest == &run.approved);
    let records = store.records(&run)?;

    let mut improved_count = 0usize;
    let mut regressed_count = 0usize;
    let mut inconclusive_count = 0usize;
    let mut invalid_count = 0usize;
    for record in &records {
        match record.outcome {
            Outcome::Improved => improved_count += 1,
            Outcome::Regressed => regressed_count += 1,
            Outcome::Inconclusive => inconclusive_count += 1,
            Outcome::Invalid => invalid_count += 1,
        }
    }

    let improved = run.has_verified_improvement();
    let applied = run.applied_revision.as_ref() == Some(&run.best);
    let can_apply = approved && !running && improved && !applied;
    let best_experiment_id = if improved {
        records
            .iter()
            .rev()
            .find(|r| r.revision.as_deref() == Some(run.best.as_str()))
            .map(|r| r.id)
    } else {
        None
    };

    let (gain, gain_percent, method_value) = if let Some(plan) = &plan {
        let (gain, gain_percent) =
            gain_stats(&plan.method, run.initial.as_ref(), run.score.as_ref());
        let target_reached = run
            .best_evaluation()
            .is_some_and(|evaluation| crate::evaluation::reached(&plan.method, &evaluation));
        (
            gain,
            gain_percent,
            json!({
                "direction": plan.method.has_metric().then_some(&plan.method.direction),
                "checks": plan.method.checks,
                "rubric": plan.method.rubric,
                "unit": plan.method.unit,
                "target": plan.method.target,
                "target_reached": target_reached,
                "min_gain": plan.method.min_gain,
            }),
        )
    } else {
        (None, None, Value::Null)
    };

    let slice = match limit {
        Some(limit) => {
            let skip = records.len().saturating_sub(limit);
            &records[skip..]
        }
        None => &records[..],
    };
    let experiments: Vec<Value> = slice
        .iter()
        .map(|record| {
            let mut item = serde_json::to_value(record).unwrap_or(Value::Null);
            if include_reports && let Some(obj) = item.as_object_mut() {
                let report = fs::read_to_string(store.experiment(record.id).join("report.md"))
                    .unwrap_or_default();
                obj.insert("report".into(), Value::String(report));
            }
            item
        })
        .collect();

    let mut payload = json!({
        "status": run.status,
        "running": running,
        "objective": plan.as_ref().map(|p| &p.objective),
        "directory": store.dir,
        "plan_digest": plan_digest,
        "approved": approved,
        "applied": applied,
        "can_apply": can_apply,
        "apply_command": can_apply.then(|| format!("looper apply --expected {}", run.best)),
        "baseline": {
            "revision": run.baseline,
            "reading": run.initial,
            "evaluation": run.baseline_evaluation,
        },
        "best": {
            "revision": run.best,
            "reading": run.score,
            "evaluation": run.best_evaluation,
            "experiment_id": best_experiment_id,
            "improved": improved,
            "gain": gain,
            "gain_percent": gain_percent,
        },
        "method": method_value,
        "summary": {
            "experiments_total": records.len(),
            "improved": improved_count,
            "regressed": regressed_count,
            "inconclusive": inconclusive_count,
            "invalid": invalid_count,
            "elapsed_ms": run.elapsed(),
            "spent_usd": run.spent,
            "unknown_cost": run.unknown_cost,
            "method_version": run.method_version,
            "event_seq": latest_event_seq(store),
        },
        "experiments": experiments,
    });

    if include_diff && let Some(obj) = payload.as_object_mut() {
        let diff = String::from_utf8_lossy(&store.diff(&run.baseline, &run.best)?).into_owned();
        obj.insert("diff".into(), Value::String(diff));
    }

    Ok(payload)
}

#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn gain_stats_handle_minimize_maximize_and_zero_baseline() {
        let min = Method {
            direction: Direction::Minimize,
            ..Method::default()
        };
        let before = Reading::new(vec![100.]).unwrap();
        let after = Reading::new(vec![75.]).unwrap();
        let (gain, pct) = gain_stats(&min, Some(&before), Some(&after));
        assert_eq!(gain, Some(25.));
        assert_eq!(pct, Some(25.));

        let max = Method {
            direction: Direction::Maximize,
            ..Method::default()
        };
        let (gain, pct) = gain_stats(&max, Some(&before), Some(&after));
        assert_eq!(gain, Some(-25.));
        assert_eq!(pct, Some(-25.));

        let zero = Reading::new(vec![0.]).unwrap();
        let (gain, pct) = gain_stats(&max, Some(&zero), Some(&after));
        assert_eq!(gain, Some(75.));
        assert_eq!(pct, None);
    }

    #[test]
    fn stop_signal_distinguishes_pause_from_stop() {
        let temp = tempfile::tempdir().unwrap();
        let store = Store {
            home: temp.path().into(),
            project: temp.path().into(),
            root: temp.path().to_path_buf(),
            dir: temp.path().join("current"),
        };
        fs::create_dir_all(&store.dir).unwrap();
        assert_eq!(stop_signal_status(&store), "paused");
        save(&store.file("stop"), "pause").unwrap();
        assert_eq!(stop_signal_status(&store), "paused");
        save(&store.file("stop"), "stop").unwrap();
        assert_eq!(stop_signal_status(&store), "stopped");
    }
}
