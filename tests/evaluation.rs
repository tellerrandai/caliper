use serde_json::Value;
use std::{fs, os::unix::fs::PermissionsExt, path::PathBuf, process::Command};

struct Fixture {
    temp: tempfile::TempDir,
    root: PathBuf,
}

impl Fixture {
    fn new() -> Self {
        let temp = tempfile::tempdir().unwrap();
        let root = temp.path().join("repo");
        fs::create_dir(&root).unwrap();
        fs::write(root.join("app.txt"), "broken\n").unwrap();
        fs::write(root.join("score"), "100\n").unwrap();
        fs::write(root.join("test_a.sh"), "grep -q alpha app.txt\n").unwrap();
        fs::write(root.join("test_b.sh"), "grep -q beta app.txt\n").unwrap();
        fs::write(root.join("test_score.sh"), "test -s score\n").unwrap();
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
}

#[test]
fn checks_only_handles_failing_baseline_partial_progress_and_apply_without_fake_scores() {
    let f = Fixture::new();
    f.provider(
        "codex",
        r#"case "$*" in
*"orchestrator."*)
    if [ -e "$LOOPER_RUN/experiments/000002/result.json" ]; then
        echo '{"hypothesis":"Fix both checks"}'
    elif [ -e "$LOOPER_RUN/experiments/000001/result.json" ]; then
        echo '{"hypothesis":"Swap alpha for beta"}'
    else
        echo '{"hypothesis":"Fix first check"}'
    fi;;
*"experiment."*)
    if [ -e "$LOOPER_RUN/experiments/000002/result.json" ]; then
        printf 'alpha\nbeta\n' > app.txt
    elif [ -e "$LOOPER_RUN/experiments/000001/result.json" ]; then
        printf 'beta\n' > app.txt
    else
        printf 'alpha\n' > app.txt
    fi
    echo 'Updated app.txt';;
*) exit 7;;
esac"#,
    );

    let plan = f.run(&[
        "init",
        "Make both checks pass",
        "--checks-only",
        "--check",
        "sh test_a.sh",
        "--check",
        "sh test_b.sh",
        "--protect",
        "test_a.sh",
        "--protect",
        "test_b.sh",
    ]);
    assert_eq!(plan["plan"]["method"]["metric"], "");
    assert!(plan["plan"]["method"].get("rubric").is_none());
    f.run(&["approve", plan["digest"].as_str().unwrap()]);

    let started = f.run(&["start", "--digest", plan["digest"].as_str().unwrap()]);
    let result = &started["run"];
    let results = f.run(&["results"]);
    assert_eq!(results["best"]["evaluation"]["checks"]["passed"], 2);
    assert_eq!(results["method"]["target_reached"], true);
    assert_eq!(results["can_apply"], true);
    assert_eq!(f.run(&["status"])["next_action"], "diff");
    let events = f.run(&["events", "--kind", "experiment.completed"]);
    assert_eq!(events["events"][2]["data"]["checks_passed"], 2);
    assert!(events["events"][2]["data"]["reading"].is_null());
    assert_eq!(result["status"], "success");
    assert_eq!(result["count"], 3);
    assert!(result["initial"].is_null());
    assert!(result["score"].is_null());
    assert_eq!(result["baseline_evaluation"]["checks"]["passed"], 0);
    assert_eq!(result["baseline_evaluation"]["checks"]["total"], 2);
    assert_eq!(result["best_evaluation"]["checks"]["passed"], 2);
    assert_eq!(result["best_evaluation"]["checks"]["total"], 2);

    let records = f.run(&["experiments"]);
    assert_eq!(records[0]["outcome"], "improved");
    assert!(records[0]["reading"].is_null());
    assert_eq!(records[0]["evaluation"]["checks"]["passed"], 1);

    // Regression of an already-passing check must not promote.
    assert_eq!(records[1]["outcome"], "regressed");
    assert_eq!(records[2]["outcome"], "improved");
    assert_eq!(records[2]["parent"], records[0]["revision"]);

    let run_dir = PathBuf::from(f.run(&["status"])["directory"].as_str().unwrap());
    assert!(run_dir.join("baseline-evaluation-1.json").is_file());
    assert!(!run_dir.join("baseline-1.json").exists());
    assert!(run_dir.join("experiments/000003/evaluation.json").is_file());

    let benchmark = f.run(&["benchmark"]);
    assert_eq!(benchmark["checks"]["passed"], 2);
    assert!(benchmark.get("reading").is_none());

    f.run(&["apply"]);
    assert_eq!(
        fs::read_to_string(f.root.join("app.txt")).unwrap(),
        "alpha\nbeta\n"
    );
}

#[test]
fn checks_only_cli_validation_and_verifier_proposal() {
    let f = Fixture::new();

    // Conflicting CLI flags fail fast without calling any provider.
    let err = f.invoke(
        &[
            "init",
            "Bad combo",
            "--checks-only",
            "--metric",
            "cat score",
        ],
        false,
    );
    assert!(err.to_string().contains("--checks-only"));

    let err = f.invoke(
        &[
            "init",
            "Bad combo",
            "--checks-only",
            "--rubric",
            "Clean code",
        ],
        false,
    );
    assert!(err.to_string().contains("--checks-only"));

    let err = f.invoke(
        &[
            "init",
            "Bad target",
            "--checks-only",
            "--check",
            "sh test_a.sh",
            "--target",
            "1",
        ],
        false,
    );
    assert!(err.to_string().contains("requires a metric"));

    let err = f.invoke(
        &[
            "init",
            "Missing rubric",
            "--rubric-instructions",
            "Be strict",
        ],
        false,
    );
    assert!(err.to_string().contains("--rubric-instructions"));

    // Proposal with --checks-only without --check uses the verifier and rejects non-checks-only replies.
    f.provider(
        "grok",
        r#"echo '{"metric":"cat score","checks":["sh test_a.sh"]}'"#,
    );
    let err = f.invoke(
        &["init", "Fix checks", "--provider", "grok", "--checks-only"],
        false,
    );
    assert!(err.to_string().contains("Checks-only"));

    f.provider(
        "grok",
        r#"echo '{"checks":["sh test_a.sh"],"protect":["test_a.sh"],"rationale":"verify alpha"}'"#,
    );
    let plan = f.run(&["init", "Fix checks", "--provider", "grok", "--checks-only"]);
    assert_eq!(plan["plan"]["method"]["metric"], "");
    assert_eq!(plan["plan"]["method"]["checks"][0], "sh test_a.sh");
}

#[test]
fn rubric_qualitative_verification_persists_evidence_blocks_errors_and_protects_digest() {
    let f = Fixture::new();
    f.provider(
        "codex",
        r#"case "$*" in
*"Assess this baseline"*)
    if echo hacked > app.txt 2>/dev/null; then exit 41; fi
    echo '{"satisfied":false,"summary":"Baseline is placeholder text","evidence":["app.txt:1 contains broken"],"criteria":[{"criterion":"Clear message","met":false,"evidence":"app.txt:1 says broken"},{"criterion":"Actionable hint","met":false,"evidence":"No next step in app.txt"}]}';;
*"Assess this candidate"*)
    if echo hacked > app.txt 2>/dev/null; then exit 42; fi
    if grep -q "error-case" app.txt; then
        exit 9
    elif grep -q "no-evidence" app.txt; then
        echo '{"verdict":"improved","satisfied":true,"summary":"Looks great","evidence":[]}'
    elif grep -q "next step" app.txt; then
        echo '{"verdict":"improved","satisfied":true,"summary":"Clear message with actionable hint","evidence":["app.txt:1 includes clear error and next step"],"criteria":[{"criterion":"Clear message","met":true,"evidence":"app.txt:1 explains failure"},{"criterion":"Actionable hint","met":true,"evidence":"app.txt:1 suggests next step"}]}'
    else
        echo '{"verdict":"inconclusive","satisfied":false,"summary":"Insufficient change","evidence":["app.txt unchanged in clarity"]}'
    fi;;
*"orchestrator."*)
    if [ -e "$LOOPER_RUN/experiments/000002/result.json" ]; then
        echo '{"hypothesis":"Write clear actionable message"}'
    elif [ -e "$LOOPER_RUN/experiments/000001/result.json" ]; then
        echo '{"hypothesis":"Attempt promotion without evidence"}'
    else
        echo '{"hypothesis":"Trigger verifier failure"}'
    fi;;
*"experiment."*)
    if [ -e "$LOOPER_RUN/experiments/000002/result.json" ]; then
        echo 'Clear error: check config as next step' > app.txt
    elif [ -e "$LOOPER_RUN/experiments/000001/result.json" ]; then
        echo 'no-evidence' > app.txt
    else
        echo 'error-case' > app.txt
    fi
    echo '{"verdict":"improved","satisfied":true,"summary":"Untrusted self-claim"}';;
*) exit 7;;
esac"#,
    );

    let plan = f.run(&[
        "init",
        "Improve error text",
        "--rubric",
        "Clear message",
        "--rubric",
        "Actionable hint",
        "--rubric-instructions",
        "Check app.txt directly",
        "--protect",
        "test_a.sh",
    ]);
    let original_digest = plan["digest"].as_str().unwrap().to_owned();
    f.run(&["approve", &original_digest]);

    // Modifying the reviewed rubric in plan.json must invalidate the approval digest.
    let mut edited = plan["plan"].clone();
    edited["method"]["rubric"]["criteria"] = serde_json::json!(["Relaxed criterion"]);
    fs::write(plan["path"].as_str().unwrap(), edited.to_string()).unwrap();
    f.invoke(&["run"], false);
    assert_ne!(
        f.run(&["plan"])["digest"].as_str().unwrap(),
        original_digest
    );

    // Restore original reviewed rubric and verify original digest still authorizes.
    fs::write(plan["path"].as_str().unwrap(), plan["plan"].to_string()).unwrap();
    assert_eq!(
        f.run(&["plan"])["digest"].as_str().unwrap(),
        original_digest
    );

    let result = f.run(&["run"]);
    assert_eq!(result["status"], "success");
    assert_eq!(result["count"], 3);
    assert!(result["initial"].is_null());
    assert!(result["score"].is_null());
    assert_eq!(result["best_evaluation"]["qualitative"]["satisfied"], true);
    assert_eq!(
        result["best_evaluation"]["qualitative"]["verdict"],
        "improved"
    );

    let records = f.run(&["experiments"]);
    // Verifier crash -> invalid, not promoted.
    assert_eq!(records[0]["outcome"], "invalid");
    // Missing evidence -> invalid, not promoted.
    assert_eq!(records[1]["outcome"], "invalid");
    assert!(
        records[1]["reason"]
            .as_str()
            .unwrap()
            .contains("concrete evidence")
    );
    // Valid verified improvement -> promoted with persisted evidence.
    assert_eq!(records[2]["outcome"], "improved");
    assert!(records[2]["reading"].is_null());
    assert_eq!(
        records[2]["evaluation"]["qualitative"]["evidence"][0],
        "app.txt:1 includes clear error and next step"
    );

    let run_dir = PathBuf::from(f.run(&["status"])["directory"].as_str().unwrap());
    let persisted: Value = serde_json::from_slice(
        &fs::read(run_dir.join("experiments/000003/evaluation.json")).unwrap(),
    )
    .unwrap();
    assert_eq!(
        persisted["qualitative"]["criteria"]
            .as_array()
            .unwrap()
            .len(),
        2
    );

    f.run(&["apply"]);
    assert!(
        fs::read_to_string(f.root.join("app.txt"))
            .unwrap()
            .contains("next step")
    );
}

#[test]
fn composable_checks_metric_and_rubric_enforces_all_dimensions() {
    let f = Fixture::new();
    f.provider(
        "codex",
        r#"case "$*" in
*"Assess this baseline"*)
    echo '{"satisfied":true,"summary":"Baseline is clean","evidence":["score:1 clean"]}';;
*"Assess this candidate"*)
    if grep -q "hack" app.txt; then
        echo '{"verdict":"regressed","satisfied":false,"summary":"Introduced hack","evidence":["app.txt:1 contains hack"]}'
    else
        echo '{"verdict":"inconclusive","satisfied":true,"summary":"Code remains clean","evidence":["app.txt stays clean while score drops"]}'
    fi;;
*"orchestrator."*)
    if [ -e "$LOOPER_RUN/experiments/000002/result.json" ]; then
        echo '{"hypothesis":"Clean optimization"}'
    elif [ -e "$LOOPER_RUN/experiments/000001/result.json" ]; then
        echo '{"hypothesis":"Fast but hacky"}'
    else
        echo '{"hypothesis":"Break check"}'
    fi;;
*"experiment."*)
    if [ -e "$LOOPER_RUN/experiments/000002/result.json" ]; then
        echo 60 > score
    elif [ -e "$LOOPER_RUN/experiments/000001/result.json" ]; then
        echo 40 > score
        echo hack > app.txt
    else
        : > score
    fi
    echo 'done';;
*) exit 7;;
esac"#,
    );

    let plan = f.run(&[
        "init",
        "Faster without hacks",
        "--metric",
        "cat score",
        "--samples",
        "1",
        "--warmups",
        "0",
        "--target",
        "70",
        "--check",
        "sh test_score.sh",
        "--protect",
        "test_score.sh",
        "--rubric",
        "No hacks",
    ]);
    f.run(&["approve", plan["digest"].as_str().unwrap()]);

    let result = f.run(&["run"]);
    assert_eq!(result["status"], "success");
    assert_eq!(result["count"], 3);
    assert_eq!(result["score"]["mean"], 60.0);
    assert_eq!(result["best_evaluation"]["checks"]["passed"], 1);
    assert_eq!(result["best_evaluation"]["qualitative"]["satisfied"], true);

    let records = f.run(&["experiments"]);
    // Experiment 1: check failed -> invalid (metric & rubric skipped).
    assert_eq!(records[0]["outcome"], "invalid");
    assert!(records[0]["reading"].is_null());
    // Experiment 2: metric improved to 40, but rubric regressed -> not promoted!
    assert_eq!(records[1]["outcome"], "regressed");
    assert_eq!(records[1]["reading"]["mean"], 40.0);
    // Experiment 3: check passes, metric improved to 60, rubric maintained -> promoted & reached!
    assert_eq!(records[2]["outcome"], "improved");
    assert_eq!(records[2]["reading"]["mean"], 60.0);
}

#[test]
fn protected_files_cannot_be_modified_in_checks_only_mode() {
    let f = Fixture::new();
    f.provider(
        "codex",
        r#"case "$*" in
*"orchestrator."*) echo '{"hypothesis":"Weaken test"}';;
*"experiment."*) echo 'exit 0' > test_a.sh || true; echo ok;;
*) exit 7;;
esac"#,
    );

    f.run(&[
        "init",
        "Fix alpha",
        "--checks-only",
        "--check",
        "sh test_a.sh",
        "--protect",
        "test_a.sh",
    ]);
    f.run(&["approve"]);
    let result = f.run(&["run"]);
    assert_eq!(result["status"], "stagnated");
    assert_eq!(result["count"], 1);
    assert_eq!(f.run(&["experiments"])[0]["outcome"], "invalid");
    assert_eq!(result["best"], result["baseline"]);
    f.invoke(&["apply"], false);
}

#[test]
fn checks_plus_rubric_with_failing_baseline_requires_both_to_succeed() {
    let f = Fixture::new();
    f.provider(
        "codex",
        r#"case "$*" in
*"Assess this baseline"*)
    echo '{"satisfied":false,"summary":"Baseline fails check and lacks clarity","evidence":["app.txt:1 says broken"]}';;
*"Assess this candidate"*)
    if grep -q "clear alpha" app.txt; then
        echo '{"verdict":"improved","satisfied":true,"summary":"Check passes and message is clear","evidence":["app.txt:1 contains clear alpha"]}'
    else
        echo '{"verdict":"inconclusive","satisfied":false,"summary":"Still terse","evidence":["app.txt:1 only says alpha"]}'
    fi;;
*"orchestrator."*)
    if [ -e "$LOOPER_RUN/experiments/000001/result.json" ]; then
        echo '{"hypothesis":"Clarify wording while keeping check green"}'
    else
        echo '{"hypothesis":"Make check pass first"}'
    fi;;
*"experiment."*)
    if [ -e "$LOOPER_RUN/experiments/000001/result.json" ]; then
        echo 'clear alpha' > app.txt
    else
        echo 'alpha' > app.txt
    fi
    echo 'updated';;
*) exit 7;;
esac"#,
    );

    let plan = f.run(&[
        "init",
        "Fix check and improve clarity",
        "--check",
        "sh test_a.sh",
        "--protect",
        "test_a.sh",
        "--rubric",
        "Message is clear",
    ]);
    f.run(&["approve", plan["digest"].as_str().unwrap()]);

    let result = f.run(&["run"]);
    assert_eq!(result["status"], "success");
    assert_eq!(result["count"], 2);
    assert!(result["initial"].is_null());
    assert!(result["score"].is_null());
    assert_eq!(result["baseline_evaluation"]["checks"]["passed"], 0);
    assert_eq!(result["best_evaluation"]["checks"]["passed"], 1);
    assert_eq!(result["best_evaluation"]["qualitative"]["satisfied"], true);

    let records = f.run(&["experiments"]);
    // Exp 1 fixed the failing check without regressing qualitative -> promoted, continues because rubric unsatisfied.
    assert_eq!(records[0]["outcome"], "improved");
    // Exp 2 satisfied the rubric while keeping check passing -> promoted & reached!
    assert_eq!(records[1]["outcome"], "improved");
    assert_eq!(records[1]["parent"], records[0]["revision"]);
}

#[test]
fn verifier_error_at_baseline_blocks_run_and_forbids_apply() {
    let f = Fixture::new();
    f.provider("codex", "exit 1");
    f.run(&["init", "Qualitative goal", "--rubric", "Clear design"]);
    f.run(&["approve"]);
    f.invoke(&["run"], false);
    assert_eq!(f.run(&["status"])["run"]["status"], "blocked");
    f.invoke(&["apply"], false);
}
