use super::{CliError, is_active};
use crate::{model::*, process::INTERRUPTED, store::Store};
use anyhow::Result;
use serde::{Deserialize, Serialize};
use serde_json::{Value, json};
use std::{
    fs::File,
    io::{BufRead, BufReader, Read, Seek, SeekFrom, Write},
    sync::atomic::Ordering,
    thread,
    time::{Duration, Instant},
};
const EVENTS_FILE: &str = "events.jsonl";
const EVENTS_LOCK: &str = "events.lock";

#[derive(Debug, Clone, Serialize, Deserialize, PartialEq)]
pub struct Event {
    pub seq: u64,
    pub ts_ms: u64,
    #[serde(rename = "type")]
    pub kind: String,
    pub status: String,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub phase: Option<String>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub experiment_id: Option<usize>,
    pub data: Value,
}

pub(super) fn append_event(
    store: &Store,
    kind: &str,
    status: &str,
    phase: Option<&str>,
    experiment_id: Option<usize>,
    data: Value,
) -> Result<Event> {
    if !store.dir.is_dir() {
        anyhow::bail!("Run directory does not exist");
    }
    let lock = File::options()
        .create(true)
        .truncate(false)
        .write(true)
        .open(store.file(EVENTS_LOCK))?;
    lock.lock()?;
    let path = store.file(EVENTS_FILE);
    let mut file = File::options()
        .create(true)
        .append(true)
        .read(true)
        .open(&path)?;
    let (previous, end) = event_tail(&mut file)?;
    file.set_len(end)?;
    let seq = previous + 1;
    let event = Event {
        seq,
        ts_ms: now(),
        kind: kind.into(),
        status: status.into(),
        phase: phase.filter(|p| !p.is_empty()).map(str::to_owned),
        experiment_id,
        data,
    };
    let mut line = serde_json::to_vec(&event)?;
    line.push(b'\n');
    file.write_all(&line)?;
    file.sync_data()?;
    Ok(event)
}

// Only newline-terminated events are committed. Ignore a torn final write.
fn event_tail(file: &mut File) -> Result<(u64, u64)> {
    let len = file.metadata()?.len();
    let mut window = 4096;
    loop {
        let start = len.saturating_sub(window);
        file.seek(SeekFrom::Start(start))?;
        let mut bytes = Vec::new();
        file.take(len - start).read_to_end(&mut bytes)?;
        if let Some(end) = bytes.iter().rposition(|&b| b == b'\n') {
            let previous = bytes[..end].iter().rposition(|&b| b == b'\n');
            if previous.is_some() || start == 0 {
                let event: Event =
                    serde_json::from_slice(&bytes[previous.map_or(0, |i| i + 1)..end])?;
                return Ok((event.seq, start + end as u64 + 1));
            }
        }
        if start == 0 {
            return Ok((0, 0));
        }
        window *= 2;
    }
}

pub fn read_events(store: &Store) -> Result<Vec<Event>> {
    let path = store.file(EVENTS_FILE);
    let Ok(file) = File::open(&path) else {
        return Ok(Vec::new());
    };
    let mut events = Vec::new();
    for line in BufReader::new(file).lines() {
        let line = line?;
        let trimmed = line.trim();
        if trimmed.is_empty() {
            continue;
        }
        if let Ok(event) = serde_json::from_str::<Event>(trimmed) {
            events.push(event);
        }
    }
    Ok(events)
}

pub fn latest_event_seq(store: &Store) -> u64 {
    File::open(store.file(EVENTS_FILE))
        .ok()
        .and_then(|mut file| event_tail(&mut file).ok())
        .map_or(0, |(seq, _)| seq)
}

fn matches_kind(event: &Event, filter: Option<&str>) -> bool {
    filter.is_none_or(|prefix| event.kind == prefix || event.kind.starts_with(prefix))
}

fn filter_events(
    events: Vec<Event>,
    since: u64,
    kind: Option<&str>,
    limit: Option<usize>,
) -> Vec<Event> {
    let iter = events
        .into_iter()
        .filter(|event| event.seq > since && matches_kind(event, kind));
    match limit {
        Some(limit) => iter.take(limit).collect(),
        None => iter.collect(),
    }
}

pub fn record_plan_initialized(store: &Store, objective: &str, digest: &str) {
    let _ = append_event(
        store,
        "plan.initialized",
        "draft",
        None,
        None,
        json!({ "objective": objective, "digest": digest }),
    );
}

pub fn record_plan_revised(store: &Store, status: &str, digest: &str, reason: &str) {
    let _ = append_event(
        store,
        "plan.revised",
        status,
        None,
        None,
        json!({ "digest": digest, "reason": reason }),
    );
}

pub fn record_plan_approved(store: &Store, run: &Run) {
    let _ = append_event(
        store,
        "plan.approved",
        &run.status,
        None,
        None,
        json!({
            "version": run.version,
            "method_version": run.method_version,
            "digest": run.approved,
        }),
    );
}

pub fn record_run_started(store: &Store, run: &Run, resumed: bool) {
    let kind = if resumed {
        "run.resumed"
    } else {
        "run.started"
    };
    let _ = append_event(
        store,
        kind,
        &run.status,
        Some(&run.phase),
        run.pending.as_ref().map(|p| p.id),
        json!({
            "worker": run.worker,
            "version": run.version,
            "method_version": run.method_version,
            "count": run.count,
        }),
    );
}

pub fn record_baseline(store: &Store, run: &Run, initial: &Evaluation) {
    let _ = append_event(
        store,
        "baseline.measured",
        &run.status,
        Some(&run.phase),
        None,
        json!({
            "revision": run.baseline,
            "method_version": run.method_version,
            "reading": initial.reading,
            "checks_passed": initial.checks.as_ref().map(|checks| checks.passed),
            "satisfied": initial.qualitative.as_ref().map(|review| review.satisfied),
        }),
    );
}

pub fn record_experiment_started(store: &Store, run: &Run, pending: &Pending) {
    let _ = append_event(
        store,
        "experiment.started",
        &run.status,
        Some(&run.phase),
        Some(pending.id),
        json!({
            "hypothesis": pending.idea.hypothesis,
            "parent": pending.parent,
            "continue_candidate": pending.idea.continue_candidate,
        }),
    );
}

pub fn record_experiment_committed(store: &Store, run: &Run, pending: &Pending) {
    let _ = append_event(
        store,
        "experiment.committed",
        &run.status,
        Some(&run.phase),
        Some(pending.id),
        json!({
            "parent": pending.parent,
            "revision": pending.revision,
        }),
    );
}

pub fn record_experiment_completed(store: &Store, run: &Run, record: &Record) {
    let _ = append_event(
        store,
        "experiment.completed",
        &run.status,
        Some(&run.phase),
        Some(record.id),
        json!({
            "hypothesis": record.hypothesis,
            "outcome": record.outcome,
            "promoted": record.outcome == Outcome::Improved,
            "revision": record.revision,
            "reading": record.reading,
            "checks_passed": record.evaluation.as_ref().and_then(|eval| eval.checks.as_ref()).map(|checks|checks.passed),
            "satisfied": record.evaluation.as_ref().and_then(|eval|eval.qualitative.as_ref()).map(|review|review.satisfied),
            "reason": record.reason,
        }),
    );
}

pub fn record_run_settled(store: &Store, run: &Run) {
    let kind = match run.status.as_str() {
        "paused" => "run.paused",
        "stopped" => "run.stopped",
        "blocked" => "run.blocked",
        _ => "run.finished",
    };
    let _ = append_event(
        store,
        kind,
        &run.status,
        None,
        run.pending.as_ref().map(|p| p.id),
        json!({
            "status": run.status,
            "message": run.message,
            "count": run.count,
            "elapsed_ms": run.elapsed(),
            "best": run.best,
            "score": run.score,
        }),
    );
}

pub fn record_run_applied(store: &Store, run: &Run) {
    let _ = append_event(
        store,
        "run.applied",
        &run.status,
        None,
        None,
        json!({
            "baseline": run.baseline,
            "best": run.best,
        }),
    );
}

pub fn record_run_archived(store: &Store, run: &Run) {
    let _ = append_event(
        store,
        "run.archived",
        &run.status,
        None,
        None,
        json!({
            "count": run.count,
            "best": run.best,
        }),
    );
}

pub fn events_value(
    store: &Store,
    since: u64,
    limit: Option<usize>,
    kind: Option<&str>,
) -> Result<Value> {
    let mut run = store.state()?;
    let running = is_active(store, &run);
    if run.status == "running" && !running {
        run.recover();
    }
    let filtered = filter_events(read_events(store)?, since, kind, limit);
    let next_seq = filtered.last().map_or(since, |event| event.seq);
    let count = filtered.len();
    Ok(json!({
        "events": filtered,
        "next_seq": next_seq,
        "count": count,
        "status": run.status,
        "running": running,
    }))
}

pub fn stream_events(
    store: &Store,
    since: u64,
    limit: Option<usize>,
    kind: Option<&str>,
    follow: bool,
    timeout_ms: u64,
) -> Result<()> {
    let _ = store.state()?;
    let mut stdout = std::io::stdout().lock();
    let mut offset = 0;
    let mut emitted = 0usize;
    let start = Instant::now();

    loop {
        let run = store.state()?;
        let active = is_active(store, &run);
        let path = store.file(EVENTS_FILE);
        if path.try_exists()? {
            let mut reader = BufReader::new(File::open(path)?);
            reader.seek(SeekFrom::Start(offset))?;
            let mut line = String::new();
            while limit.is_none_or(|max| emitted < max) {
                line.clear();
                let bytes = reader.read_line(&mut line)?;
                if !line.ends_with('\n') {
                    break;
                }
                offset += bytes as u64;
                let event: Event = serde_json::from_str(&line)?;
                if event.seq > since && matches_kind(&event, kind) {
                    stdout.write_all(line.as_bytes())?;
                    emitted += 1;
                }
            }
            stdout.flush()?;
        }
        if !follow
            || !active
            || limit.is_some_and(|max| emitted >= max)
            || INTERRUPTED.load(Ordering::Relaxed)
        {
            break;
        }
        if timeout_ms > 0 && start.elapsed() >= Duration::from_millis(timeout_ms) {
            return Err(CliError::wait_timeout(
                format!("Timed out after {timeout_ms}ms waiting for events"),
                Some(&run.status),
            )
            .into());
        }
        thread::sleep(Duration::from_millis(25));
    }

    Ok(())
}

#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn large_event_and_torn_tail_resume_without_losing_the_next_event() {
        let temp = tempfile::tempdir().unwrap();
        let store = Store {
            home: temp.path().into(),
            project: temp.path().into(),
            root: temp.path().into(),
            dir: temp.path().into(),
        };
        let payload = json!({"summary":"x".repeat(9000)});
        append_event(&store, "run.started", "running", None, None, payload).unwrap();
        let mut file = File::options()
            .append(true)
            .open(store.file(EVENTS_FILE))
            .unwrap();
        file.write_all(b"{").unwrap();
        assert_eq!(latest_event_seq(&store), 1);
        append_event(&store, "run.finished", "success", None, None, Value::Null).unwrap();
        let events = read_events(&store).unwrap();
        assert_eq!(events.len(), 2);
        assert_eq!(events[1].seq, 2);
    }
    #[test]
    fn filters_and_paginates_events_deterministically() {
        let events = vec![
            Event {
                seq: 1,
                ts_ms: 10,
                kind: "plan.initialized".into(),
                status: "draft".into(),
                phase: None,
                experiment_id: None,
                data: json!({}),
            },
            Event {
                seq: 2,
                ts_ms: 20,
                kind: "experiment.started".into(),
                status: "running".into(),
                phase: Some("orchestrator".into()),
                experiment_id: Some(1),
                data: json!({}),
            },
            Event {
                seq: 3,
                ts_ms: 30,
                kind: "experiment.completed".into(),
                status: "running".into(),
                phase: Some("verification".into()),
                experiment_id: Some(1),
                data: json!({}),
            },
        ];

        let exp = filter_events(events.clone(), 0, Some("experiment."), None);
        assert_eq!(exp.len(), 2);
        assert_eq!(exp[0].seq, 2);
        assert_eq!(exp[1].seq, 3);

        let page = filter_events(events, 1, None, Some(1));
        assert_eq!(page.len(), 1);
        assert_eq!(page[0].seq, 2);
    }
}
