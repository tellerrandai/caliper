use serde_json::Value;
use std::{
    fs,
    os::unix::fs::PermissionsExt,
    path::{Path, PathBuf},
    process::{Command, Output, Stdio},
    time::{Duration, Instant},
};

struct Harness {
    temp: tempfile::TempDir,
    root: PathBuf,
}

impl Harness {
    fn new() -> Self {
        let temp = tempfile::tempdir().unwrap();
        let root = temp.path().join("repo");
        fs::create_dir(&root).unwrap();
        fs::write(root.join("score"), "100\n").unwrap();
        fs::write(root.join("check.sh"), "test -s score\n").unwrap();
        for args in [
            vec!["init", "-q"],
            vec!["add", "."],
            vec![
                "-c",
                "user.name=test",
                "-c",
                "user.email=test@example.com",
                "-c",
                "commit.gpgsign=false",
                "commit",
                "-qm",
                "initial",
            ],
        ] {
            assert!(
                Command::new("git")
                    .current_dir(&root)
                    .args(args)
                    .status()
                    .unwrap()
                    .success()
            );
        }
        Self { temp, root }
    }

    fn provider(&self, name: &str, body: &str) {
        let exe = self.temp.path().join(name);
        fs::write(&exe, format!("#!/bin/sh\nset -eu\n{body}")).unwrap();
        fs::set_permissions(exe, fs::Permissions::from_mode(0o755)).unwrap();
    }

    fn cmd_in(&self, dir: &Path, args: &[&str]) -> Command {
        let mut cmd = Command::new(env!("CARGO_BIN_EXE_looper"));
        cmd.current_dir(dir)
            .stdin(Stdio::null())
            .env("LOOPER_HOME", self.temp.path().join("state"))
            .env("ORIGINAL", &self.root)
            .env(
                "PATH",
                format!(
                    "{}:/bin:/usr/bin:/opt/homebrew/bin",
                    self.temp.path().display()
                ),
            )
            .arg("--json")
            .args(args);
        cmd
    }

    fn raw(&self, args: &[&str]) -> Output {
        self.cmd_in(&self.root, args).output().unwrap()
    }

    fn ok(&self, args: &[&str]) -> Value {
        let out = self.raw(args);
        assert!(
            out.status.success(),
            "expected success for {args:?}, got {:?}\nstdout: {}\nstderr: {}",
            out.status.code(),
            String::from_utf8_lossy(&out.stdout),
            String::from_utf8_lossy(&out.stderr)
        );
        serde_json::from_slice(&out.stdout).unwrap()
    }

    fn err(&self, args: &[&str]) -> (i32, Value) {
        let out = self.raw(args);
        assert!(
            !out.status.success(),
            "expected failure for {args:?}, got success\nstdout: {}",
            String::from_utf8_lossy(&out.stdout)
        );
        let code = out.status.code().unwrap_or(-1);
        let value: Value = serde_json::from_slice(&out.stdout).unwrap_or_else(|e| {
            panic!(
                "expected machine-readable JSON error for {args:?}: {e}\nstdout: {}\nstderr: {}",
                String::from_utf8_lossy(&out.stdout),
                String::from_utf8_lossy(&out.stderr)
            )
        });
        assert_eq!(value["exit_code"].as_i64(), Some(code as i64));
        (code, value)
    }

    fn init_metric(&self, extra: &[&str]) -> Value {
        let args = [
            &[
                "init",
                "Lower score",
                "--metric",
                "cat score",
                "--unit",
                "ms",
                "--samples",
                "1",
                "--warmups",
                "0",
                "--protect",
                "check.sh",
                "--check",
                "sh check.sh",
            ][..],
            extra,
        ]
        .concat();
        self.ok(&args)
    }
}

#[test]
fn noninteractive_start_enforces_explicit_approval_and_no_auto_apply() {
    let h = Harness::new();
    h.provider(
        "codex",
        r#"case "$*" in
*"orchestrator."*) echo '{"hypothesis":"Drop score to 60"}';;
*"experiment."*) echo 60 > score; echo 'Reduced score from 100 to 60';;
*) exit 7;;
esac"#,
    );

    let plan = h.init_metric(&["--target", "70"]);
    let digest = plan["digest"].as_str().unwrap().to_owned();

    let st = h.ok(&["status"]);
    assert_eq!(st["status"], "draft");
    assert_eq!(st["approved"], false);
    assert_eq!(st["can_start"], false);
    assert_eq!(st["next_action"], "approve");
    assert_eq!(st["plan_digest"], digest);

    // Must never implicitly approve, even if --digest matches.
    let (code, err) = h.err(&["start"]);
    assert_eq!(code, 3);
    assert_eq!(err["code"], "approval_required");
    assert_eq!(err["retryable"], false);

    let (code, err) = h.err(&["start", "--digest", &digest]);
    assert_eq!(code, 3);
    assert_eq!(err["code"], "approval_required");

    // Wrong digest rejected on approve.
    let (code, err) = h.err(&["approve", "bad-digest"]);
    assert_eq!(code, 3);
    assert_eq!(err["code"], "plan_digest_mismatch");

    // Explicit approval unlocks start.
    h.ok(&["approve", &digest]);
    let st = h.ok(&["status"]);
    assert_eq!(st["status"], "ready");
    assert_eq!(st["approved"], true);
    assert_eq!(st["can_start"], true);
    assert_eq!(st["next_action"], "start");

    // Wrong pinned digest rejected on start.
    let (code, err) = h.err(&["start", "--digest", "wrong-digest"]);
    assert_eq!(code, 3);
    assert_eq!(err["code"], "plan_digest_mismatch");

    // Noninteractive start runs cleanly without touching working tree.
    let started = h.ok(&["start", "--digest", &digest]);
    assert_eq!(started["action"], "start");
    assert_eq!(started["mode"], "foreground");
    assert_eq!(started["status"], "success");
    assert_eq!(started["applied"], false);
    assert_eq!(started["run"]["count"], 1);
    assert_eq!(fs::read_to_string(h.root.join("score")).unwrap(), "100\n");

    // Starting again after completion fails with invalid_state.
    let (code, err) = h.err(&["start"]);
    assert_eq!(code, 4);
    assert_eq!(err["code"], "invalid_state");

    // Structured results include metrics, diff, and report without auto-applying.
    let results = h.ok(&["results", "--include-diff", "--include-reports"]);
    assert_eq!(results["status"], "success");
    assert_eq!(results["applied"], false);
    assert_eq!(results["can_apply"], true);
    assert_eq!(results["baseline"]["reading"]["mean"], 100.0);
    assert_eq!(results["best"]["reading"]["mean"], 60.0);
    assert_eq!(results["best"]["improved"], true);
    assert_eq!(results["best"]["experiment_id"], 1);
    assert_eq!(results["best"]["gain"], 40.0);
    assert_eq!(results["best"]["gain_percent"], 40.0);
    assert_eq!(results["method"]["target_reached"], true);
    assert_eq!(results["summary"]["experiments_total"], 1);
    assert_eq!(results["summary"]["improved"], 1);
    assert!(results["diff"].as_str().unwrap().contains("+60"));
    assert!(
        results["experiments"][0]["report"]
            .as_str()
            .unwrap()
            .contains("Reduced score")
    );
    assert_eq!(fs::read_to_string(h.root.join("score")).unwrap(), "100\n");

    // Editing plan.json invalidates approval for both start and apply.
    let mut updated = plan["plan"].clone();
    updated["method"]["unit"] = "us".into();
    fs::write(plan["path"].as_str().unwrap(), updated.to_string()).unwrap();

    let (code, err) = h.err(&["apply"]);
    assert_eq!(code, 3);
    assert_eq!(err["code"], "approval_required");

    let (code, err) = h.err(&["start"]);
    assert_eq!(code, 3);
    assert_eq!(err["code"], "approval_required");
}

#[test]
fn pause_stop_resume_and_structured_events_lifecycle() {
    let h = Harness::new();
    h.provider(
        "codex",
        r#"case "$*" in
*"orchestrator."*) echo '{"hypothesis":"Cut score to 20"}';;
*"experiment."*) echo 20 > score; echo 'Cut score to 20';;
*) exit 7;;
esac"#,
    );

    let plan = h.init_metric(&[
        "--target",
        "30",
        "--check",
        "if [ \"$(cat score)\" = 20 ] && [ ! -e \"$ORIGINAL/release\" ]; then sleep 10; fi",
    ]);
    h.ok(&["approve", plan["digest"].as_str().unwrap()]);

    let bg = h.ok(&["start", "--background"]);
    assert_eq!(bg["action"], "start");
    assert_eq!(bg["mode"], "background");
    assert_eq!(bg["applied"], false);
    assert!(bg["worker"].is_number());

    // Wait for experiment commit so worker is actively blocked in verification check.
    let deadline = Instant::now() + Duration::from_secs(6);
    loop {
        let st = h.ok(&["status"]);
        if st["running"] == true && st["run"]["pending"]["revision"].is_string() {
            break;
        }
        assert!(
            Instant::now() < deadline,
            "worker did not reach verification: {st}"
        );
        std::thread::sleep(Duration::from_millis(25));
    }

    // Concurrent start must fail with already_running.
    let (code, err) = h.err(&["start"]);
    assert_eq!(code, 4);
    assert_eq!(err["code"], "already_running");
    assert_eq!(err["retryable"], true);

    // Pause cleanly and wait for checkpoint settlement.
    let paused = h.ok(&["pause", "--wait", "--timeout-ms", "5000"]);
    assert_eq!(paused["action"], "pause");
    assert_eq!(paused["requested"], true);
    assert_eq!(paused["settled"], true);
    assert_eq!(paused["status"], "paused");

    let st = h.ok(&["status"]);
    assert_eq!(st["status"], "paused");
    assert_eq!(st["running"], false);
    assert_eq!(st["can_resume"], true);
    assert_eq!(st["next_action"], "resume");

    // Inspect structured events, filtering, pagination and NDJSON output.
    let ev = h.ok(&["events"]);
    let items = ev["events"].as_array().unwrap();
    let types: Vec<&str> = items.iter().map(|e| e["type"].as_str().unwrap()).collect();
    assert!(types.contains(&"plan.initialized"), "{types:?}");
    assert!(types.contains(&"plan.approved"), "{types:?}");
    assert!(types.contains(&"run.started"), "{types:?}");
    assert!(types.contains(&"baseline.measured"), "{types:?}");
    assert!(types.contains(&"experiment.started"), "{types:?}");
    assert!(types.contains(&"experiment.committed"), "{types:?}");
    assert!(types.contains(&"run.pause_requested"), "{types:?}");
    assert!(types.contains(&"run.paused"), "{types:?}");
    for pair in items.windows(2) {
        assert!(pair[0]["seq"].as_u64().unwrap() < pair[1]["seq"].as_u64().unwrap());
    }

    let page1 = h.ok(&["events", "--since", "0", "--limit", "2"]);
    assert_eq!(page1["count"], 2);
    let cursor = page1["next_seq"].as_u64().unwrap();
    let page2 = h.ok(&["events", "--since", &cursor.to_string(), "--limit", "2"]);
    assert_eq!(page2["count"], 2);
    assert!(
        page2["events"][0]["seq"].as_u64().unwrap() > cursor,
        "pagination must advance past cursor"
    );

    let exp_only = h.ok(&["events", "--kind", "experiment."]);
    assert_eq!(exp_only["count"], 2);

    let ndjson = h.raw(&["events", "--ndjson"]);
    assert!(ndjson.status.success());
    let lines: Vec<Value> = String::from_utf8(ndjson.stdout)
        .unwrap()
        .lines()
        .map(|line| serde_json::from_str(line).unwrap())
        .collect();
    assert_eq!(lines.len(), items.len());

    // Stopping a paused run transitions it cleanly to stopped.
    let stopped = h.ok(&["stop"]);
    assert_eq!(stopped["action"], "stop");
    assert_eq!(stopped["settled"], true);
    assert_eq!(stopped["status"], "stopped");

    let after_stop_seq = h.ok(&["status"])["event_seq"].as_u64().unwrap();

    // Release gate and disable provider to prove resume only runs pending verification.
    fs::write(h.root.join("release"), "go").unwrap();
    h.provider("codex", "exit 66");
    h.ok(&["resume", "--background"]);

    // Follow events until background worker settles.
    let followed = h.raw(&[
        "events",
        "--since",
        &after_stop_seq.to_string(),
        "--follow",
        "--timeout-ms",
        "6000",
    ]);
    assert!(
        followed.status.success(),
        "{} {}",
        String::from_utf8_lossy(&followed.stdout),
        String::from_utf8_lossy(&followed.stderr)
    );
    let stream_types: Vec<String> = String::from_utf8(followed.stdout)
        .unwrap()
        .lines()
        .map(|line| {
            serde_json::from_str::<Value>(line).unwrap()["type"]
                .as_str()
                .unwrap()
                .to_owned()
        })
        .collect();
    assert!(
        stream_types.iter().any(|t| t == "run.resumed"),
        "{stream_types:?}"
    );
    assert!(
        stream_types.iter().any(|t| t == "experiment.completed"),
        "{stream_types:?}"
    );
    assert!(
        stream_types.iter().any(|t| t == "run.finished"),
        "{stream_types:?}"
    );

    let results = h.ok(&["results"]);
    assert_eq!(results["status"], "success");
    assert_eq!(results["best"]["reading"]["mean"], 20.0);
    assert_eq!(fs::read_to_string(h.root.join("score")).unwrap(), "100\n");
}

#[test]
fn stop_wait_and_machine_readable_error_codes() {
    let h = Harness::new();

    // Outside git repo -> not_in_repo.
    let non_git = h.temp.path().join("plain");
    fs::create_dir(&non_git).unwrap();
    let out = h.cmd_in(&non_git, &["status"]).output().unwrap();
    assert_eq!(out.status.code(), Some(2));
    let err: Value = serde_json::from_slice(&out.stdout).unwrap();
    assert_eq!(err["code"], "not_in_repo");

    // Uninitialized repo -> not_initialized.
    let (code, err) = h.err(&["status"]);
    assert_eq!(code, 4);
    assert_eq!(err["code"], "not_initialized");

    // Invalid CLI arguments -> invalid_arguments.
    let (code, err) = h.err(&["start", "--not-a-real-flag"]);
    assert_eq!(code, 2);
    assert_eq!(err["code"], "invalid_arguments");

    // Interactive commands rejected under --json.
    let (code, err) = h.err(&["tui"]);
    assert_eq!(code, 2);
    assert_eq!(err["code"], "interactive_unsupported");

    let (code, err) = h.err(&["web"]);
    assert_eq!(code, 2);
    assert_eq!(err["code"], "interactive_unsupported");

    h.provider(
        "codex",
        r#"case "$*" in
*"orchestrator."*) echo '{"hypothesis":"Hold in check"}';;
*"experiment."*) echo 40 > score; echo 'Updated';;
*) exit 7;;
esac"#,
    );
    let plan = h.init_metric(&[
        "--target",
        "50",
        "--check",
        "if [ \"$(cat score)\" = 40 ]; then sleep 10; fi",
    ]);
    h.ok(&["approve", plan["digest"].as_str().unwrap()]);

    // Pause / stop when idle -> not_running.
    let (code, err) = h.err(&["pause"]);
    assert_eq!(code, 4);
    assert_eq!(err["code"], "not_running");

    let (code, err) = h.err(&["stop"]);
    assert_eq!(code, 4);
    assert_eq!(err["code"], "not_running");

    // Results before any experiment completes remain valid and read-only.
    let pre = h.ok(&["results", "--limit", "1"]);
    assert_eq!(pre["status"], "ready");
    assert_eq!(pre["can_apply"], false);
    assert_eq!(pre["summary"]["experiments_total"], 0);

    // Active worker stopped with --wait transitions directly to stopped.
    h.ok(&["start", "--background"]);
    let deadline = Instant::now() + Duration::from_secs(6);
    loop {
        let st = h.ok(&["status"]);
        if st["running"] == true && st["run"]["pending"]["revision"].is_string() {
            break;
        }
        assert!(Instant::now() < deadline, "{st}");
        std::thread::sleep(Duration::from_millis(25));
    }

    let stopped = h.ok(&["stop", "--wait", "--timeout-ms", "5000"]);
    assert_eq!(stopped["action"], "stop");
    assert_eq!(stopped["settled"], true);
    assert_eq!(stopped["status"], "stopped");

    let (code, err) = h.err(&["stop"]);
    assert_eq!(code, 4);
    assert_eq!(err["code"], "not_running");

    // Existing explicit apply error classification (dirty checkout vs no improvement).
    let (code, err) = h.err(&["apply"]);
    assert_eq!(code, 6);
    assert_eq!(err["code"], "no_improvement");
}

#[test]
fn existing_explicit_apply_and_archive_emit_events_and_guard_dirty_tree() {
    let h = Harness::new();
    h.provider(
        "codex",
        r#"case "$*" in
*"orchestrator."*) echo '{"hypothesis":"Improve to 50"}';;
*"experiment."*) echo 50 > score; echo 'done';;
*) exit 7;;
esac"#,
    );
    let plan = h.init_metric(&["--target", "60"]);
    h.ok(&["approve", plan["digest"].as_str().unwrap()]);
    let run = h.ok(&["run"]);
    assert_eq!(run["status"], "success");
    let best = run["best"].as_str().unwrap().to_owned();

    // Dirty tree blocks explicit apply with structured dirty_working_tree error.
    fs::write(h.root.join("score"), "manual edit\n").unwrap();
    let (code, err) = h.err(&["apply", "--expected", &best]);
    assert_eq!(code, 6);
    assert_eq!(err["code"], "dirty_working_tree");

    // Restore clean tree, then explicit apply succeeds and emits run.applied.
    fs::write(h.root.join("score"), "100\n").unwrap();
    h.ok(&["apply", "--expected", &best]);
    assert_eq!(fs::read_to_string(h.root.join("score")).unwrap(), "50\n");

    assert_eq!(h.ok(&["results"])["applied"], true);
    assert_eq!(h.ok(&["status"])["can_apply"], false);
    let ev = h.ok(&["events", "--kind", "run.applied"]);
    assert_eq!(ev["count"], 1);
    assert_eq!(ev["events"][0]["data"]["best"], best);

    h.ok(&["archive"]);
    let (code, err) = h.err(&["status"]);
    assert_eq!(code, 4);
    assert_eq!(err["code"], "not_initialized");
}
