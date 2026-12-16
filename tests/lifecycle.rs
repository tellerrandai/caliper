use serde_json::Value;
use std::{fs, os::unix::fs::PermissionsExt, path::PathBuf, process::Command};
struct Fixture {
    temp: tempfile::TempDir,
    root: PathBuf,
}
impl Fixture {
    fn new() -> Self {
        let temp = tempfile::tempdir().unwrap();
        let root = temp.path().join("repo with spaces");
        fs::create_dir(&root).unwrap();
        fs::write(root.join("score"), "100\n").unwrap();
        fs::write(root.join("test.sh"), "test -s score\n").unwrap();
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
    fn command(&self, args: &[&str]) -> Command {
        let mut cmd = Command::new(env!("CARGO_BIN_EXE_looper"));
        cmd.current_dir(&self.root)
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
    fn invoke(&self, args: &[&str], ok: bool) -> Value {
        let out = self.command(args).output().unwrap();
        assert_eq!(
            out.status.success(),
            ok,
            "{args:?} {} {}",
            String::from_utf8_lossy(&out.stdout),
            String::from_utf8_lossy(&out.stderr)
        );
        serde_json::from_slice(&out.stdout).unwrap()
    }
    fn run(&self, args: &[&str]) -> Value {
        self.invoke(args, true)
    }
    fn init(&self, extra: &[&str]) {
        self.run(
            &[
                &[
                    "init",
                    "Faster",
                    "--metric",
                    "cat score",
                    "--samples",
                    "1",
                    "--warmups",
                    "0",
                    "--protect",
                    "test.sh",
                    "--check",
                    "sh test.sh",
                ][..],
                extra,
            ]
            .concat(),
        );
        self.run(&["approve"]);
    }
}
#[test]
fn bounded_regression_and_explicit_apply() {
    let f = Fixture::new();
    f.provider("codex",r#"
case "$*" in
*"orchestrator."*)
    if [ -e "$LOOPER_RUN/experiments/000001/result.json" ]; then
        grep 'Prepare cache' "$LOOPER_RUN/history.jsonl" >/dev/null
        "$LOOPER_BIN" experiment diff 1 | grep '+120' >/dev/null
        echo '{"hypothesis":"Recover latency","expected":"faster","rationale":"build on prep","continue_candidate":true,"abandon_if":"slower","additional_experiments":1}'
    else
        echo '{"hypothesis":"Prepare cache","scratchpad":"look at cache"}'
    fi;;
*"experiment."*)
    if echo bad > "$LOOPER_RUN/history.jsonl" 2>/dev/null; then exit 30; fi
    if echo bad > "$LOOPER_RUN/plan.json" 2>/dev/null; then exit 31; fi
    if echo bad > "$ORIGINAL/score" 2>/dev/null; then exit 32; fi
    if [ "$(cat score)" = 100 ]; then echo 120 >score; else echo 60 >score; fi
    echo 'Measured 0 (untrusted)' ;;
*) exit 7;;
esac"#);
    f.init(&["--target", "70"]);
    let result = f.run(&["run"]);
    assert_eq!(result["status"], "success");
    assert_eq!(result["score"]["mean"], 60.);
    assert_eq!(result["count"], 2);
    let records = f.run(&["experiments"]);
    assert_eq!(records[0]["outcome"], "regressed");
    assert_eq!(records[0]["revision"], records[1]["parent"]);
    assert_eq!(fs::read_to_string(f.root.join("score")).unwrap(), "100\n");
    let path = PathBuf::from(f.run(&["status"])["directory"].as_str().unwrap());
    let index = fs::read_to_string(path.join("history.jsonl")).unwrap();
    let rows: Vec<Value> = index
        .lines()
        .map(|line| serde_json::from_str(line).unwrap())
        .collect();
    assert_eq!(rows.len(), 2);
    assert_eq!(rows[0]["outcome"], "regressed");
    assert_eq!(rows[1]["score"], 60.);
    assert!(!path.join("work").exists());
    assert!(f.run(&["diff"]).as_str().unwrap().contains("+60"));
    f.run(&["apply"]);
    assert_eq!(fs::read_to_string(f.root.join("score")).unwrap(), "60\n");
    f.invoke(&["apply"], false);
}
#[test]
fn protected_files_and_duplicate_hypotheses() {
    let f = Fixture::new();
    f.provider(
        "codex",
        r#"case "$*" in
*"orchestrator."*) echo '{"hypothesis":"Remove checks"}';;
*) echo false >test.sh || true; echo ok;;
esac"#,
    );
    f.init(&[]);
    let result = f.run(&["run"]);
    assert_eq!(result["status"], "stagnated");
    assert_eq!(result["count"], 1);
    assert_eq!(f.run(&["experiments"])[0]["outcome"], "invalid");
    assert_eq!(result["score"]["mean"], 100.);
    f.invoke(&["apply"], false);
}
#[test]
fn approval_and_recovery() {
    let f = Fixture::new();
    f.provider(
        "grok",
        r#"case "$*" in
*"verification."*) echo '{"metric":"cat score","samples":1,"warmups":0,"target":90}';;
*"orchestrator."*) echo '{"hypothesis":"Simplify"}';;
*) echo 85 >score; echo ok;;
esac"#,
    );
    let plan = f.run(&["init", "faster", "--provider", "grok"]);
    f.invoke(&["run"], false);
    f.invoke(&["approve", "incorrect"], false);
    f.run(&["approve", plan["digest"].as_str().unwrap()]);
    let mut updated = plan["plan"].clone();
    updated["method"]["metric"] = "cat score | head -1".into();
    fs::write(plan["path"].as_str().unwrap(), updated.to_string()).unwrap();
    f.invoke(&["run"], false);
    f.run(&["approve"]);
    assert_eq!(f.run(&["run"])["status"], "success");
    f.run(&["revise", "Check new method"]);
    f.invoke(&["apply"], false);
    f.run(&["approve"]);
    assert_eq!(f.run(&["resume"])["score"]["mean"], 85.);
    f.invoke(&["init", "another"], false);
    f.run(&["archive"]);
    f.init(&["--target", "100"]);
}
#[test]
fn stop_and_resume_during_verification() {
    let f = Fixture::new();
    f.provider(
        "claude",
        r#"case "$*" in
*"orchestrator."*) echo '{"result":"{\"hypothesis\":\"Faster\"}","total_cost_usd":0.1}';;
*) echo 20 >score;echo '{"result":"changed","total_cost_usd":0.1}';;
esac"#,
    );
    f.init(&[
        "--provider",
        "claude",
        "--target",
        "30",
        "--check",
        "if [ $(cat score) = 20 ] && [ ! -e \"$ORIGINAL/resume\" ]; then sleep 12; fi",
    ]);
    let mut child = f
        .command(&["run"])
        .stdout(std::process::Stdio::null())
        .spawn()
        .unwrap();
    let deadline = std::time::Instant::now() + std::time::Duration::from_secs(8);
    loop {
        let state = f.run(&["status"]);
        if state["run"]["pending"]["revision"].is_string() {
            break;
        }
        assert!(std::time::Instant::now() < deadline, "{state}");
        std::thread::sleep(std::time::Duration::from_millis(50));
    }
    f.invoke(&["resume"], false);
    f.run(&["stop"]);
    assert!(child.wait().unwrap().success());
    fs::write(f.root.join("resume"), "yes").unwrap();
    f.provider("claude", "exit 66");
    assert_eq!(f.run(&["resume"])["status"], "success");
}

#[test]
fn actual_program_size_and_behavior() {
    let f = Fixture::new();
    let script = f.root.join("double.sh");
    fs::write(
        &script,
        "input=$1\nresult=$((input + input))\necho \"$result\"\n",
    )
    .unwrap();
    assert!(
        Command::new("git")
            .current_dir(&f.root)
            .args(["add", "double.sh"])
            .status()
            .unwrap()
            .success()
    );
    assert!(
        Command::new("git")
            .current_dir(&f.root)
            .args([
                "-c",
                "user.name=test",
                "-c",
                "user.email=test@example.com",
                "-c",
                "commit.gpgsign=false",
                "commit",
                "-qm",
                "script"
            ])
            .status()
            .unwrap()
            .success()
    );
    f.provider(
        "grok",
        r#"case "$*" in
*"orchestrator."*)
    if [ -f "$LOOPER_RUN/experiments/000001/result.json" ];then
        echo '{"hypothesis":"Use arithmetic expansion"}'
    else
        echo '{"hypothesis":"Use a constant"}'
    fi;;
*)  if [ -f "$LOOPER_RUN/experiments/000001/result.json" ];then
        echo 'echo $(($1*2))' >double.sh
    else
        echo 'echo 0' >double.sh
    fi
    echo 'done';;
esac"#,
    );
    f.run(&[
        "init",
        "Reduce script size",
        "--provider",
        "grok",
        "--samples",
        "1",
        "--warmups",
        "0",
        "--metric",
        "wc -c <double.sh",
        "--unit",
        "bytes",
        "--check",
        "test $(sh double.sh 21) = 42 && test $(sh double.sh -2) = -4",
        "--target",
        "18",
    ]);
    f.run(&["approve"]);
    let run = f.run(&["run"]);
    assert_eq!(run["status"], "success");
    assert_eq!(run["count"], 2);
    assert_eq!(f.run(&["experiments"])[0]["outcome"], "invalid");
    assert_eq!(f.run(&["benchmark"])["mean"], 15.);
    assert_eq!(
        f.run(&["benchmark", "baseline"])["mean"],
        fs::metadata(&script).unwrap().len() as f64
    );
    f.run(&["apply"]);
    assert_eq!(fs::metadata(script).unwrap().len(), 15);
}

#[test]
fn failed_metric_never_authorizes_application() {
    let f = Fixture::new();
    f.run(&["init", "broken", "--metric", "echo NaN"]);
    f.run(&["approve"]);
    f.invoke(&["run"], false);
    assert_eq!(f.run(&["status"])["run"]["status"], "blocked");
    f.invoke(&["apply"], false);
}
#[test]
fn time_budget_interrupts_a_slow_benchmark() {
    let f = Fixture::new();
    f.run(&[
        "init",
        "slow",
        "--metric",
        "sleep 10; echo 1",
        "--seconds",
        "1",
    ]);
    f.run(&["approve"]);
    let start = std::time::Instant::now();
    assert_eq!(f.run(&["run"])["status"], "exhausted");
    assert!(start.elapsed().as_secs() < 5);
}
#[test]
fn budget_and_dirty_checkout() {
    let f = Fixture::new();
    f.provider(
        "codex",
        r#"case "$*" in
*"orchestrator."*) echo '{"hypothesis":"One step"}';;
*) echo 40 >score; echo ok;;
esac"#,
    );
    f.init(&["--experiments", "1"]);
    let result = f.run(&["run"]);
    assert_eq!(result["status"], "exhausted");
    fs::write(f.root.join("score"), "User edits").unwrap();
    f.invoke(&["apply"], false);
    assert_eq!(
        fs::read_to_string(f.root.join("score")).unwrap(),
        "User edits"
    );
}

#[test]
fn crash_after_commit_restarts_verification_not_the_agent() {
    let f = Fixture::new();
    f.provider(
        "codex",
        r#"case "$*" in
*"orchestrator."*) echo '{"hypothesis":"Crash test"}';;
*) echo 25 >score; echo ok;;
esac"#,
    );
    f.init(&[
        "--target",
        "30",
        "--check",
        "if [ $(cat score) = 25 ] && [ ! -e \"$ORIGINAL/restarted\" ]; then sleep 2; fi",
    ]);
    let mut child = f
        .command(&["run"])
        .stdout(std::process::Stdio::null())
        .spawn()
        .unwrap();
    let deadline = std::time::Instant::now() + std::time::Duration::from_secs(8);
    loop {
        let state = f.run(&["status"]);
        if state["run"]["pending"]["revision"].is_string() {
            break;
        }
        assert!(std::time::Instant::now() < deadline, "{state}");
        std::thread::sleep(std::time::Duration::from_millis(30));
    }
    child.kill().unwrap();
    child.wait().unwrap();
    assert_eq!(f.run(&["status"])["run"]["status"], "interrupted");
    let digest = f.run(&["plan"])["digest"].clone();
    let error = f.invoke(&["revise", "change metric"], false);
    assert!(error.to_string().contains("pending experiment"));
    assert_eq!(f.run(&["plan"])["digest"], digest);
    fs::write(f.root.join("restarted"), "yes").unwrap();
    f.provider("codex", "exit 66");
    let result = f.run(&["resume"]);
    assert_eq!(result["status"], "success");
    assert_eq!(result["count"], 1);
}

#[test]
fn background_and_read_only_history() {
    let f = Fixture::new();
    f.provider(
        "grok",
        r#"case "$*" in
*"orchestrator."*) echo '{"hypothesis":"Read shared history"}';;
*) "$LOOPER_BIN" journal | grep 'Baseline' >/dev/null
   if echo overwritten >"$LOOPER_RUN/journal.md"; then exit 31; fi
   echo 50 >score; echo ok;;
esac"#,
    );
    f.init(&["--provider", "grok", "--target", "60"]);
    let worker = f.run(&["run", "--background"]);
    assert!(worker["worker"].is_number());
    let deadline = std::time::Instant::now() + std::time::Duration::from_secs(8);
    loop {
        let state = f.run(&["status"]);
        if state["run"]["status"] != "running" {
            assert_eq!(state["run"]["status"], "success", "{state}");
            break;
        }
        assert!(std::time::Instant::now() < deadline);
        std::thread::sleep(std::time::Duration::from_millis(50));
    }
}

#[test]
fn cost_ceiling_blocks_further_calls() {
    let f = Fixture::new();
    f.provider(
        "claude",
        r#"echo '{"result":"{\"hypothesis\":\"Only one call\"}","total_cost_usd":0.1}'"#,
    );
    f.init(&["--provider", "claude", "--cost-usd", "0.1"]);
    let run = f.run(&["run"]);
    assert_eq!(run["status"], "exhausted");
    assert_eq!(run["spent"], 0.1);
    assert_eq!(run["count"], 0);
    assert_eq!(f.run(&["benchmark"])["mean"], 100.);
}

#[test]
fn antigravity_uses_selected_model_for_all_roles() {
    let f = Fixture::new();
    f.provider("agy",r#"case "$*" in
*"--output-format stream-json"*"--model gemini-4-neon-high -p "*) ;;
*) exit 42;;
esac
echo '{"event":"step_update","step_update":{"step_type":"tool","tool_name":"run_command"}}'
echo '{"event":"step_update","step_update":{"step_type":"agent_response","text_delta":"Inspecting project"}}'
case "$*" in
*verification.*) echo '{"event":"result","result":{"status":"SUCCESS","response":"{\"metric\":\"cat score\",\"samples\":1,\"warmups\":0,\"target\":90}"}}';;
*orchestrator.*) echo '{"event":"result","result":{"status":"SUCCESS","response":"{\"hypothesis\":\"Simplify\"}"}}';;
*) echo 85 > score; echo '{"event":"result","result":{"status":"SUCCESS","response":"Simplified"}}';;
esac"#);
    let plan = f.run(&[
        "init",
        "Faster",
        "--provider",
        "agy",
        "--model",
        "gemini-4-neon-high",
    ]);
    assert_eq!(
        plan["plan"]["agents"]["experiment"]["provider"],
        "antigravity"
    );
    f.run(&["approve"]);
    let run = f.run(&["run"]);
    assert_eq!(run["status"], "success");
    assert_eq!(run["score"]["mean"], 85.);
    let dir = PathBuf::from(f.run(&["status"])["directory"].as_str().unwrap());
    let activity = fs::read_to_string(dir.join("activity.json")).unwrap();
    assert!(activity.contains("Inspecting project") && activity.contains("run_command"));
}

#[test]
fn failed_drafts_do_not_block_retry() {
    let f = Fixture::new();
    f.provider("grok", "exit 1");
    let error = f.invoke(
        &["init", "test", "--provider", "grok", "--seconds", "0"],
        false,
    );
    assert!(error.to_string().contains("Invalid budget"));
    f.invoke(&["init", "test", "--provider", "grok"], false);
    f.init(&[]);
}

#[test]
fn t3_runs_in_a_private_host_and_uses_the_selected_backend() {
    let f = Fixture::new();
    f.provider("t3", r#"
case "$T3CODE_HOME" in "$TMPDIR"/t3.*) ;; *) exit 30;; esac
test -z "${T3CODE_THREAD_ID:-}" || exit 31
case "$1 $2" in
"--no-browser --host")
    test "$3" = 127.0.0.1
    touch "$T3CODE_HOME/ready"
    exec sleep 60;;
"thread list") test -f "$T3CODE_HOME/ready";;
"thread start")
    test "$3" = --base-dir && test "$4" = "$T3CODE_HOME"
    case "$*" in *"--wait --json"*"--provider codex --model example ."*) ;; *) exit 42;; esac
    case "$*" in
    *"Looper verification"*) echo '{"status":"completed","reply":"{\"metric\":\"cat score\",\"samples\":1,\"warmups\":0,\"target\":90}"}';;
    *"Looper orchestrator"*) echo '{"status":"completed","reply":"{\"hypothesis\":\"Improve score\"}"}';;
    *) if echo bad > "$LOOPER_RUN/plan.json" 2>/dev/null; then exit 33; fi
       echo 80 > score; echo '{"status":"completed","reply":"Improved score"}';;
    esac;;
*) exit 32;;
esac"#);
    f.run(&[
        "init",
        "Faster",
        "--provider",
        "t3",
        "--model",
        "codex/example",
    ]);
    f.run(&["approve"]);
    let run = f.run(&["run"]);
    assert_eq!(run["status"], "success");
    assert_eq!(run["count"], 1);
    assert_eq!(fs::read_to_string(f.root.join("score")).unwrap(), "100\n");
}

#[test]
fn t3_rejects_unqualified_models_and_unfinished_turns() {
    let f = Fixture::new();
    let error = f.invoke(
        &["init", "Faster", "--provider", "t3", "--model", "example"],
        false,
    );
    assert!(error.to_string().contains("provider/model"));
    f.provider(
        "t3",
        r#"case "$1 $2" in
"--no-browser --host") exec sleep 60;;
"thread list") exit 0;;
"thread start") echo '{"status":"waiting","reply":"{\"metric\":\"cat score\"}"}';;
esac"#,
    );
    let error = f.invoke(&["init", "Faster", "--provider", "t3"], false);
    assert!(error.to_string().contains("did not complete"));
}

#[test]
fn legacy_state_is_scoped_to_its_original_repository() {
    let fixture = Fixture::new();
    fixture.init(&[]);
    let home = fixture.temp.path().join("home");
    let legacy = home.join(".caliper");
    fs::create_dir(&home).unwrap();
    fs::rename(fixture.temp.path().join("state"), &legacy).unwrap();
    let command = |args: &[&str]| {
        fixture
            .command(args)
            .env_remove("LOOPER_HOME")
            .env_remove("CALIPER_HOME")
            .env("HOME", &home)
            .output()
            .unwrap()
    };
    let status = command(&["status"]);
    assert!(status.status.success());
    assert!(!home.join(".looper").exists());
    let saved = home.join("saved");
    fs::rename(&legacy, saved).unwrap();
    fs::create_dir_all(legacy.join("projects")).unwrap();
    assert!(
        command(&["init", "New", "--metric", "cat score"])
            .status
            .success()
    );
    assert!(home.join(".looper/projects").is_dir());
}

#[test]
fn opencode_uses_final_reply_and_counts_all_steps() {
    let f = Fixture::new();
    f.provider("opencode",r#"
test "$1 $2 $3 $4 $5 $6" = "run --format json --auto --model gateway/lab/model"
test "$#" = 7
echo '{"type":"step_start"}'
echo '{"type":"text","part":{"text":"Inspecting {files}"}}'
echo '{"type":"tool_use","part":{"text":"This is tool output"}}'
echo '{"type":"step_finish","part":{"cost":0.125}}'
echo '{"type":"step_start"}'
case "$7" in
*verification.*) echo '{"type":"text","part":{"text":"{\"metric\":\"cat score\",\"samples\":1,\"warmups\":0,\"target\":90}"}}';;
*orchestrator.*) echo '{"type":"text","part":{"text":"{\"hypothesis\":\"Simplify\"}"}}';;
*) echo 85 > score; echo '{"type":"text","part":{"text":"Simplified"}}';;
esac
echo '{"type":"step_finish","part":{"cost":0.25}}'
"#);
    let plan = f.run(&[
        "init",
        "Faster",
        "--provider",
        "opencode",
        "--model",
        "gateway/lab/model",
    ]);
    assert_eq!(plan["plan"]["agents"]["experiment"]["provider"], "opencode");
    f.run(&["approve"]);
    let run = f.run(&["run"]);
    assert_eq!(run["status"], "success");
    assert_eq!(run["score"]["mean"], 85.);
    assert_eq!(run["spent"], 1.125);
    assert_eq!(run["unknown_cost"], false);
}

#[test]
fn opencode_rejects_invalid_models_and_surfaces_stream_errors() {
    let f = Fixture::new();
    f.provider(
        "opencode",
        r#"
test "$#" = 5
echo '{"type":"error","error":{"message":"No available model"}}'
"#,
    );
    let error = f.invoke(
        &[
            "init",
            "Faster",
            "--provider",
            "opencode",
            "--model",
            "broken",
        ],
        false,
    );
    assert!(error.to_string().contains("provider/model"));
    let error = f.invoke(&["init", "Faster", "--provider", "opencode"], false);
    assert!(error.to_string().contains("No available model"));
}

#[test]
fn revisit_prior_revision_by_id_without_mandatory_reflections() {
    let f = Fixture::new();
    f.provider(
        "codex",
        r#"case "$*" in
*"orchestrator."*)
    if [ -e "$LOOPER_RUN/experiments/000002/result.json" ]; then
        echo '{"action":"experiment","hypothesis":"Build on exp 1","from":1}'
    elif [ -e "$LOOPER_RUN/experiments/000001/result.json" ]; then
        echo '{"action":"experiment","hypothesis":"Try alternate branch"}'
    else
        echo '{"action":"experiment","hypothesis":"Seed branch 1"}'
    fi;;
*"experiment."*)
    if [ -e "$LOOPER_RUN/experiments/000002/result.json" ]; then
        test "$(cat score)" = 120
        echo 50 > score
    elif [ -e "$LOOPER_RUN/experiments/000001/result.json" ]; then
        test "$(cat score)" = 100
        echo 110 > score
    else
        test "$(cat score)" = 100
        echo 120 > score
    fi
    echo 'done';;
esac"#,
    );
    let plan = f.run(&[
        "init",
        "Faster",
        "--metric",
        "cat score",
        "--samples",
        "1",
        "--warmups",
        "0",
        "--target",
        "60",
    ]);
    let mut updated = plan["plan"].clone();
    updated["budget"]["reflect_after"] = 1.into();
    updated["budget"]["reflections"] = 0.into();
    fs::write(plan["path"].as_str().unwrap(), updated.to_string()).unwrap();
    let digest = f.run(&["plan"])["digest"].as_str().unwrap().to_owned();
    f.run(&["approve", &digest]);

    let result = f.run(&["run"]);
    assert_eq!(result["status"], "success");
    assert_eq!(result["count"], 3);
    assert_eq!(result["score"]["mean"], 50.);
    assert_eq!(f.run(&["plan"])["digest"], digest);

    let records = f.run(&["experiments"]);
    assert_eq!(records.as_array().unwrap().len(), 3);
    assert_eq!(records[0]["outcome"], "regressed");
    assert_eq!(records[1]["outcome"], "regressed");
    assert_eq!(records[2]["outcome"], "improved");
    assert_eq!(records[2]["parent"], records[0]["revision"]);
    assert_eq!(fs::read_to_string(f.root.join("score")).unwrap(), "100\n");
}

#[test]
fn independent_recheck_promotes_only_when_verified_and_preserves_history() {
    let f = Fixture::new();
    f.provider(
        "codex",
        r#"case "$*" in
*"orchestrator."*)
    if [ -e "$LOOPER_RUN/experiments/000001/result.json" ]; then
        echo '{"action":"recheck","experiment":1,"reason":"verify noisy reading"}'
    else
        echo '{"action":"experiment","hypothesis":"Noisy improvement"}'
    fi;;
*"experiment."*)
    echo candidate > score
    echo 'changed';;
esac"#,
    );
    f.run(&[
        "init",
        "Faster",
        "--metric",
        r#"if [ "$(cat score)" = 100 ]; then echo 100; elif [ -e "$LOOPER_RUN/experiments/000001/recheck-1.json" ]; then echo 70; else echo 100; fi"#,
        "--samples",
        "1",
        "--warmups",
        "0",
        "--target",
        "80",
    ]);
    f.run(&["approve"]);

    let result = f.run(&["run"]);
    assert_eq!(result["status"], "success");
    assert_eq!(result["count"], 1);
    assert_eq!(result["score"]["mean"], 70.);

    let run_dir = PathBuf::from(f.run(&["status"])["directory"].as_str().unwrap());
    let exp1: Value =
        serde_json::from_slice(&fs::read(run_dir.join("experiments/000001/result.json")).unwrap())
            .unwrap();
    assert_eq!(exp1["outcome"], "inconclusive");
    assert_eq!(exp1["reading"]["mean"], 100.);
    assert_eq!(result["best"], exp1["revision"]);

    let recheck1: Value = serde_json::from_slice(
        &fs::read(run_dir.join("experiments/000001/recheck-1.json")).unwrap(),
    )
    .unwrap();
    let recheck2: Value = serde_json::from_slice(
        &fs::read(run_dir.join("experiments/000001/recheck-2.json")).unwrap(),
    )
    .unwrap();
    assert_eq!(recheck1["outcome"], "inconclusive");
    assert_eq!(recheck2["outcome"], "improved");
    assert_eq!(fs::read_to_string(f.root.join("score")).unwrap(), "100\n");
}

#[test]
fn pause_for_human_input_resume_and_finish_with_nonnumeric_evaluation() {
    let f = Fixture::new();
    f.provider(
        "codex",
        r#"case "$*" in
*"orchestrator."*)
    if [ -e "$LOOPER_RUN/experiments/000001/result.json" ]; then
        echo '{"action":"finish","reason":"Beta out of scope"}'
    elif grep -q 'use alpha' "$LOOPER_RUN/scratchpad.md"; then
        echo '{"action":"experiment","hypothesis":"Satisfy alpha check"}'
    else
        echo '{"action":"pause","reason":"Confirm token before editing","scratchpad":"waiting for token"}'
    fi;;
*"experiment."*)
    echo alpha > score
    echo 'updated';;
esac"#,
    );
    f.run(&[
        "init",
        "Satisfy checks",
        "--checks-only",
        "--check",
        "grep -q alpha score",
        "--check",
        "grep -q beta score",
    ]);
    f.run(&["approve"]);

    let paused = f.run(&["run"]);
    assert_eq!(paused["status"], "paused");
    assert_eq!(paused["message"], "Confirm token before editing");
    assert_eq!(paused["count"], 0);
    assert_eq!(paused["best"], paused["baseline"]);
    let status = f.run(&["status"]);
    assert_eq!(status["can_resume"], true);
    assert_eq!(status["next_action"], "resume");
    f.invoke(&["apply"], false);

    let run_dir = PathBuf::from(status["directory"].as_str().unwrap());
    let scratch_path = run_dir.join("scratchpad.md");
    assert_eq!(
        fs::read_to_string(&scratch_path).unwrap(),
        "waiting for token"
    );
    fs::write(&scratch_path, "waiting for token\nuse alpha\n").unwrap();

    let finished = f.run(&["resume"]);
    assert_eq!(finished["status"], "stagnated");
    assert_eq!(finished["message"], "Beta out of scope");
    assert_eq!(finished["count"], 1);
    assert!(finished["initial"].is_null());
    assert!(finished["score"].is_null());
    assert_eq!(finished["best_evaluation"]["checks"]["passed"], 1);
    assert_eq!(finished["best_evaluation"]["checks"]["total"], 2);
    assert_ne!(finished["best"], finished["baseline"]);
    assert_eq!(fs::read_to_string(f.root.join("score")).unwrap(), "100\n");
}

#[test]
fn bounded_non_experiment_decisions_and_rejected_actions() {
    let f = Fixture::new();
    f.provider(
        "codex",
        r#"case "$*" in
*"orchestrator."*) echo '{"action":"recheck","reason":"check baseline again"}';;
*) exit 9;;
esac"#,
    );
    f.init(&["--experiments", "5"]);
    let result = f.run(&["run"]);
    assert_eq!(result["status"], "stagnated");
    assert_eq!(result["count"], 0);
    assert_eq!(result["best"], result["baseline"]);
    let run_dir = PathBuf::from(f.run(&["status"])["directory"].as_str().unwrap());
    assert!(run_dir.join("recheck-best-1.json").is_file());
    assert!(run_dir.join("recheck-best-3.json").is_file());
    assert!(!run_dir.join("recheck-best-4.json").is_file());

    let f2 = Fixture::new();
    f2.provider(
        "codex",
        r#"case "$*" in
*"orchestrator."*) echo '{"action":"promote","experiment":1}';;
*) exit 9;;
esac"#,
    );
    f2.init(&[]);
    f2.invoke(&["run"], false);
    assert_eq!(f2.run(&["status"])["run"]["status"], "blocked");
    f2.invoke(&["apply"], false);
}

#[test]
fn legacy_continue_candidate_works_without_ceremony_and_preserves_plan_digest() {
    let f = Fixture::new();
    f.provider(
        "codex",
        r#"case "$*" in
*"orchestrator."*)
    if [ -e "$LOOPER_RUN/experiments/000001/result.json" ]; then
        echo '{"hypothesis":"Finish from candidate","continue_candidate":true}'
    else
        echo '{"hypothesis":"Prep step"}'
    fi;;
*"experiment."*)
    if [ "$(cat score)" = 100 ]; then echo 120 > score; else echo 55 > score; fi
    echo 'ok';;
esac"#,
    );
    let plan = f.run(&[
        "init",
        "Faster",
        "--metric",
        "cat score",
        "--samples",
        "1",
        "--warmups",
        "0",
        "--target",
        "60",
    ]);
    let digest = plan["digest"].as_str().unwrap().to_owned();
    f.run(&["approve", &digest]);
    let result = f.run(&["run"]);
    assert_eq!(result["status"], "success");
    assert_eq!(result["count"], 2);
    assert_eq!(result["score"]["mean"], 55.);
    assert_eq!(f.run(&["plan"])["digest"], digest);
    let records = f.run(&["experiments"]);
    assert_eq!(records[1]["parent"], records[0]["revision"]);
}

#[test]
fn disabling_exploration_still_allows_the_orchestrator_to_finish() {
    let f = Fixture::new();
    f.provider(
        "codex",
        r#"case "$*" in
*"orchestrator."*"Follow-up limit reached"*) echo '{"action":"finish","reason":"No more ideas"}';;
*"orchestrator."*)
    if [ -e "$LOOPER_RUN/experiments/000001/result.json" ]; then
        echo '{"action":"experiment","hypothesis":"Revisit","from":1}'
    else
        echo '{"action":"experiment","hypothesis":"Initial trial"}'
    fi;;
*) echo 120 > score; echo done;;
esac"#,
    );
    f.run(&[
        "init",
        "Test followup budget",
        "--metric",
        "cat score",
        "--samples",
        "1",
        "--warmups",
        "0",
        "--explore",
        "0",
    ]);
    f.run(&["approve"]);
    let result = f.run(&["run"]);
    assert_eq!(result["count"], 1);
    assert_eq!(result["message"], "No more ideas");
}

#[test]
fn agent_activity_is_visible_before_the_final_response() {
    let fixture = Fixture::new();
    fixture.provider("codex",r#"echo '{"type":"item.completed","item":{"type":"agent_message","text":"Reviewing the baseline"}}'
for i in 1 2 3 4 5 6 7 8 9 10; do
    if grep -q 'Reviewing the baseline' "$LOOPER_RUN/activity.json"; then
        echo '{"type":"item.completed","item":{"type":"agent_message","text":"{\"action\":\"pause\",\"reason\":\"Ready to review\"}"}}'
        echo '{"type":"turn.completed"}'
        exit 0
    fi
    sleep 0.1
done
exit 1"#);
    fixture.init(&[]);
    let run = fixture.run(&["run"]);
    assert_eq!(run["status"], "paused");
    assert_eq!(run["message"], "Ready to review");
}
