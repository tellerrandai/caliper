use looper::{
    AgentPatch, BudgetOverrides, ConfigFile, Provider, RoleOverrides, Scope, ScopeUpdate,
    load_settings, save_config, save_instructions, update_settings,
};
use serde_json::Value;
use std::{
    fs,
    os::unix::fs::PermissionsExt,
    path::{Path, PathBuf},
    process::Command,
};

struct Fixture {
    temp: tempfile::TempDir,
    root: PathBuf,
    home: PathBuf,
}

impl Fixture {
    fn new() -> Self {
        let temp = tempfile::tempdir().unwrap();
        let root = temp.path().join("repo with spaces");
        let home = temp.path().join("looper-home");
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
        Self { temp, root, home }
    }

    fn provider(&self, name: &str, body: &str) {
        let exe = self.temp.path().join(name);
        fs::write(&exe, format!("#!/bin/sh\nset -eu\n{body}")).unwrap();
        fs::set_permissions(exe, fs::Permissions::from_mode(0o755)).unwrap();
    }

    fn command(&self, args: &[&str]) -> Command {
        let mut cmd = Command::new(env!("CARGO_BIN_EXE_looper"));
        cmd.current_dir(&self.root)
            .env("LOOPER_HOME", &self.home)
            .env_remove("CALIPER_HOME")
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

    fn project_dir(&self, home: &Path) -> PathBuf {
        let out = Command::new("git")
            .current_dir(&self.root)
            .args(["rev-parse", "--path-format=absolute", "--git-common-dir"])
            .output()
            .unwrap();
        assert!(out.status.success());
        let common = PathBuf::from(String::from_utf8(out.stdout).unwrap().trim())
            .canonicalize()
            .unwrap();
        // Reuse looper's own path resolution indirectly via a probe if needed; here derive via status or open.
        // We compute the same 16-hex prefix using `load_settings` or read projects dir directly.
        let projects = home.join("projects");
        if projects.is_dir()
            && let Some(entry) = fs::read_dir(&projects)
                .unwrap()
                .filter_map(Result::ok)
                .find(|entry| entry.file_name().to_string_lossy().starts_with("path--"))
        {
            return entry.path().join("v1");
        }
        // Fallback: open via `looper status` (may fail with no init, but creates project dir).
        let _ = self.command(&["status"]).output().unwrap();
        let entry = fs::read_dir(home.join("projects"))
            .unwrap()
            .filter_map(Result::ok)
            .find(|entry| entry.file_name().to_string_lossy().starts_with("path--"))
            .unwrap_or_else(|| panic!("Missing project dir for {}", common.display()));
        entry.path().join("v1")
    }

    fn repo_entries(&self) -> Vec<String> {
        let mut names = fs::read_dir(&self.root)
            .unwrap()
            .map(|entry| entry.unwrap().file_name().to_string_lossy().into_owned())
            .collect::<Vec<_>>();
        names.sort();
        names
    }
}

#[test]
fn layered_config_and_instructions_drive_roles_and_prompts_without_touching_repo() {
    let f = Fixture::new();
    let project_dir = f.project_dir(&f.home);

    fs::create_dir_all(&f.home).unwrap();
    fs::write(
        f.home.join("config.toml"),
        r#"
provider = "claude"
model = "claude-sonnet-4-5"
effort = "high"

[roles.orchestrator]
model = "claude-opus-4-6"

[budget]
experiments = 7
"#,
    )
    .unwrap();
    fs::write(f.home.join("instructions.md"), "GLOBAL_GUIDE").unwrap();

    fs::create_dir_all(&project_dir).unwrap();
    fs::write(
        project_dir.join("config.toml"),
        r#"
[roles.experiment]
provider = "codex"
model = "gpt-5.3-codex"
effort = "medium"

[roles.verification]
effort = "low"
"#,
    )
    .unwrap();
    fs::write(project_dir.join("instructions.md"), "PROJECT_GUIDE").unwrap();

    // Fake claude handles verification (with low effort + sonnet) and orchestrator (with high effort + opus).
    f.provider(
        "claude",
        r###"
case "$*" in
*"You are Looper's verification."*)
    case "$*" in
    *"--model claude-sonnet-4-5 --effort low -p "*) ;;
    *) exit 41;;
    esac
    case "$*" in
    *"## Global instructions"*"GLOBAL_GUIDE"*"## Project instructions"*"PROJECT_GUIDE"*) ;;
    *) exit 42;;
    esac
    echo '{"result":"{\"metric\":\"cat score\",\"samples\":1,\"warmups\":0,\"target\":80}"}'
    ;;
*"You are Looper's orchestrator."*)
    case "$*" in
    *"--model claude-opus-4-6 --effort high -p "*) ;;
    *) exit 43;;
    esac
    case "$*" in
    *"GLOBAL_GUIDE"*"PROJECT_GUIDE"*"LOOP_GUIDE"*) ;;
    *) exit 44;;
    esac
    echo '{"result":"{\"hypothesis\":\"Optimize score\"}"}'
    ;;
*) exit 45;;
esac
"###,
    );

    // Fake codex handles experiment (with gpt-5.3-codex + medium reasoning effort + all 3 instruction layers).
    f.provider(
        "codex",
        r#"
case "$*" in
*"--model gpt-5.3-codex -c model_reasoning_effort=\"medium\""*) ;;
*) exit 51;;
esac
case "$*" in
*"GLOBAL_GUIDE"*"PROJECT_GUIDE"*"LOOP_GUIDE"*) ;;
*) exit 52;;
esac
echo 75 > score
echo "Applied improvement"
"#,
    );

    let plan = f.run(&["init", "Lower score"]);
    assert_eq!(plan["plan"]["budget"]["experiments"], 7);
    assert_eq!(plan["plan"]["agents"]["orchestrator"]["provider"], "claude");
    assert_eq!(
        plan["plan"]["agents"]["orchestrator"]["model"],
        "claude-opus-4-6"
    );
    assert_eq!(plan["plan"]["agents"]["orchestrator"]["effort"], "high");
    assert_eq!(plan["plan"]["agents"]["experiment"]["provider"], "codex");
    assert_eq!(
        plan["plan"]["agents"]["experiment"]["model"],
        "gpt-5.3-codex"
    );
    assert_eq!(plan["plan"]["agents"]["experiment"]["effort"], "medium");
    assert_eq!(plan["plan"]["agents"]["verification"]["provider"], "claude");
    assert_eq!(
        plan["plan"]["agents"]["verification"]["model"],
        "claude-sonnet-4-5"
    );
    assert_eq!(plan["plan"]["agents"]["verification"]["effort"], "low");

    // Add loop-level instructions after init; approval digest must stay unchanged!
    let digest_before = plan["digest"].as_str().unwrap().to_owned();
    let loop_dir = project_dir.join("current");
    fs::write(loop_dir.join("instructions.md"), "LOOP_GUIDE").unwrap();
    f.run(&["approve", &digest_before]);

    let run = f.run(&["run"]);
    assert_eq!(run["status"], "success");
    assert_eq!(run["score"]["mean"], 75.);

    // No config or instruction files were ever written inside the target repository.
    assert_eq!(f.repo_entries(), vec![".git", "score", "test.sh"]);

    // Archiving removes the loop instructions with the archive, while preserving project config/instructions.
    f.run(&["archive"]);
    assert!(project_dir.join("config.toml").is_file());
    assert!(project_dir.join("instructions.md").is_file());
    assert!(!loop_dir.exists());
}

#[test]
fn home_defaults_and_caliper_home_override_are_honored() {
    let f = Fixture::new();
    let fake_home = f.temp.path().join("user-home");
    let dot_looper = fake_home.join(".looper");
    fs::create_dir_all(&dot_looper).unwrap();
    fs::write(
        dot_looper.join("config.toml"),
        "provider = \"grok\"\nmodel = \"grok-default\"\n",
    )
    .unwrap();

    let out = f
        .command(&["init", "From home", "--metric", "cat score"])
        .env_remove("LOOPER_HOME")
        .env_remove("CALIPER_HOME")
        .env("HOME", &fake_home)
        .output()
        .unwrap();
    assert!(
        out.status.success(),
        "{} {}",
        String::from_utf8_lossy(&out.stdout),
        String::from_utf8_lossy(&out.stderr)
    );
    let plan: Value = serde_json::from_slice(&out.stdout).unwrap();
    assert_eq!(plan["plan"]["agents"]["experiment"]["provider"], "grok");
    assert_eq!(
        plan["plan"]["agents"]["experiment"]["model"],
        "grok-default"
    );

    // CALIPER_HOME is honored when LOOPER_HOME is unset.
    let caliper_home = f.temp.path().join("caliper-override");
    fs::create_dir_all(&caliper_home).unwrap();
    fs::write(
        caliper_home.join("config.toml"),
        "provider = \"claude\"\nmodel = \"claude-legacy-home\"\n",
    )
    .unwrap();
    let out = f
        .command(&["init", "From caliper home", "--metric", "cat score"])
        .env_remove("LOOPER_HOME")
        .env("CALIPER_HOME", &caliper_home)
        .env("HOME", &fake_home)
        .output()
        .unwrap();
    assert!(
        out.status.success(),
        "{} {}",
        String::from_utf8_lossy(&out.stdout),
        String::from_utf8_lossy(&out.stderr)
    );
    let plan: Value = serde_json::from_slice(&out.stdout).unwrap();
    assert_eq!(plan["plan"]["agents"]["experiment"]["provider"], "claude");
    assert_eq!(
        plan["plan"]["agents"]["experiment"]["model"],
        "claude-legacy-home"
    );
}

#[test]
fn preserves_agents_json_cli_overrides_and_existing_plan_approval() {
    let f = Fixture::new();
    fs::create_dir_all(&f.home).unwrap();
    fs::write(
        f.home.join("config.toml"),
        r#"
provider = "claude"
model = "claude-sonnet-4-5"
effort = "high"

[budget]
experiments = 12
"#,
    )
    .unwrap();

    // 1. --agents JSON takes full precedence over config.toml.
    let agents_json = f.temp.path().join("agents.json");
    fs::write(
        &agents_json,
        r#"{
            "orchestrator": { "provider": "grok", "model": "grok-orch", "effort": "low" },
            "experiment": { "provider": "codex", "model": "codex-exp", "effort": "high" },
            "verification": { "provider": "claude", "model": "claude-ver" }
        }"#,
    )
    .unwrap();
    let plan = f.run(&[
        "init",
        "With agents JSON",
        "--metric",
        "cat score",
        "--samples",
        "1",
        "--warmups",
        "0",
        "--target",
        "90",
        "--agents",
        agents_json.to_str().unwrap(),
        "--experiments",
        "4",
    ]);
    assert_eq!(plan["plan"]["agents"]["orchestrator"]["provider"], "grok");
    assert_eq!(plan["plan"]["agents"]["orchestrator"]["model"], "grok-orch");
    assert_eq!(plan["plan"]["agents"]["experiment"]["provider"], "codex");
    assert_eq!(plan["plan"]["agents"]["experiment"]["effort"], "high");
    assert_eq!(plan["plan"]["agents"]["verification"]["provider"], "claude");
    assert_eq!(plan["plan"]["budget"]["experiments"], 4);

    // Approve, then mutate global config.toml: existing approved plan must remain valid and unchanged.
    f.run(&["approve", plan["digest"].as_str().unwrap()]);
    fs::write(
        f.home.join("config.toml"),
        "provider = \"opencode\"\nmodel = \"openai/gpt-5\"\n",
    )
    .unwrap();
    f.provider(
        "grok",
        r#"echo '{"hypothesis":"Keep approved plan agents"}'"#,
    );
    f.provider("codex", "echo 85 > score\necho done\n");
    let run = f.run(&["run"]);
    assert_eq!(run["status"], "success");
    assert_eq!(run["score"]["mean"], 85.);

    // 2. Archive and initialize with CLI --provider switching away from config.toml clears stale model/effort.
    f.run(&["archive"]);
    fs::write(
        f.home.join("config.toml"),
        "provider = \"claude\"\nmodel = \"claude-sonnet-4-5\"\neffort = \"high\"\n",
    )
    .unwrap();
    let switched = f.run(&[
        "init",
        "CLI switch",
        "--metric",
        "cat score",
        "--provider",
        "codex",
    ]);
    assert_eq!(
        switched["plan"]["agents"]["experiment"]["provider"],
        "codex"
    );
    assert!(switched["plan"]["agents"]["experiment"]["model"].is_null());
    assert!(switched["plan"]["agents"]["experiment"]["effort"].is_null());
}

#[test]
fn desktop_settings_api_manages_global_project_and_loop_scopes() {
    let mut f = Fixture::new();
    let Some(home) = std::env::var_os("LOOPER_TEST_SETTINGS_HOME") else {
        let result = Command::new(std::env::current_exe().unwrap())
            .args([
                "--exact",
                "desktop_settings_api_manages_global_project_and_loop_scopes",
            ])
            .env("LOOPER_HOME", &f.home)
            .env("LOOPER_TEST_SETTINGS_HOME", &f.home)
            .status()
            .unwrap();
        assert!(result.success());
        assert!(f.home.join("config.toml").is_file());
        return;
    };
    assert_eq!(std::env::var_os("LOOPER_HOME").as_ref(), Some(&home));
    f.home = home.into();

    // Without a repository selected, desktop can read and save global settings.
    let initial = load_settings(None).unwrap();
    assert!(!initial.global.config_exists);
    assert!(initial.project.is_none());
    assert!(initial.loop_scope.is_none());

    save_config(
        None,
        Scope::Global,
        &ConfigFile {
            provider: Some(Provider::Claude),
            model: Some("claude-sonnet-4-5".into()),
            effort: Some("high".into()),
            roles: RoleOverrides::default(),
            budget: BudgetOverrides {
                experiments: Some(15),
                ..BudgetOverrides::default()
            },
        },
    )
    .unwrap();
    save_instructions(None, Scope::Global, "Global desktop note").unwrap();

    // With a repository selected before init, project settings work while loop settings are rejected.
    let project_snapshot = update_settings(
        Some(&f.root),
        ScopeUpdate {
            scope: Scope::Project,
            config: Some(ConfigFile {
                roles: RoleOverrides {
                    experiment: Some(AgentPatch {
                        provider: Some(Provider::Codex),
                        model: Some("gpt-5.3-codex".into()),
                        effort: None,
                    }),
                    ..RoleOverrides::default()
                },
                ..ConfigFile::default()
            }),
            config_toml: None,
            instructions: Some("Project desktop note".into()),
        },
    )
    .unwrap();
    assert!(!project_snapshot.paths.loop_active);
    assert!(project_snapshot.loop_scope.is_none());
    assert_eq!(
        project_snapshot.effective.agents.orchestrator.provider,
        Provider::Claude
    );
    assert_eq!(
        project_snapshot.effective.agents.experiment.provider,
        Provider::Codex
    );
    assert_eq!(project_snapshot.effective.budget.experiments, 15);
    assert!(save_instructions(Some(&f.root), Scope::Loop, "Too early").is_err());

    // Initialize via CLI: it picks up the settings saved through the desktop API.
    let plan = f.run(&["init", "From desktop settings", "--metric", "cat score"]);
    assert_eq!(plan["plan"]["agents"]["orchestrator"]["provider"], "claude");
    assert_eq!(plan["plan"]["agents"]["experiment"]["provider"], "codex");
    assert_eq!(
        plan["plan"]["agents"]["experiment"]["model"],
        "gpt-5.3-codex"
    );
    assert_eq!(plan["plan"]["budget"]["experiments"], 15);

    // Now that a loop is active, desktop API can read and write loop scope too.
    let loop_snapshot = update_settings(
        Some(&f.root),
        ScopeUpdate {
            scope: Scope::Loop,
            config: None,
            config_toml: Some("[roles.verification]\neffort = \"low\"\n".into()),
            instructions: Some("Loop desktop note".into()),
        },
    )
    .unwrap();
    assert!(loop_snapshot.paths.loop_active);
    assert!(loop_snapshot.loop_scope.as_ref().unwrap().config_exists);
    assert_eq!(
        loop_snapshot
            .effective
            .agents
            .verification
            .effort
            .as_deref(),
        Some("low")
    );
    assert_eq!(loop_snapshot.effective.instruction_layers.len(), 3);
    assert_eq!(f.repo_entries(), vec![".git", "score", "test.sh"]);
}

#[test]
fn malformed_config_fails_loudly_and_revise_sees_loop_instructions() {
    let f = Fixture::new();
    fs::create_dir_all(&f.home).unwrap();
    fs::write(f.home.join("config.toml"), "unknown_setting = 123\n").unwrap();
    let error = f.invoke(&["init", "Should fail", "--metric", "cat score"], false);
    assert!(
        error.to_string().contains("Invalid config"),
        "unexpected error: {error}"
    );
    assert!(!f.project_dir(&f.home).join("current").exists());

    // Valid config + loop instructions injected during `revise`.
    fs::write(f.home.join("config.toml"), "provider = \"grok\"\n").unwrap();
    fs::write(f.home.join("instructions.md"), "GLOBAL_REV").unwrap();
    let project_dir = f.project_dir(&f.home);
    fs::write(project_dir.join("instructions.md"), "PROJECT_REV").unwrap();

    f.provider(
        "grok",
        r#"
case "$*" in
*"You are Looper's verification."*"GLOBAL_REV"*"PROJECT_REV"*"LOOP_REV"*)
    echo '{"metric":"cat score","samples":1,"warmups":0,"target":70,"rationale":"Tightened"}'
    ;;
*) exit 61;;
esac
"#,
    );

    f.run(&["init", "Revise test", "--metric", "cat score"]);
    fs::write(project_dir.join("current/instructions.md"), "LOOP_REV").unwrap();
    let revised = f.run(&["revise", "Tighten target"]);
    assert_eq!(revised["plan"]["method"]["target"], 70.);
    // Fresh approval is still required after revise.
    f.invoke(&["run"], false);
    f.run(&["approve", revised["digest"].as_str().unwrap()]);
}

#[test]
fn rejects_symlinked_home_before_creating_project_directories() {
    let f = Fixture::new();
    let alias = f.temp.path().join("alias");
    std::os::unix::fs::symlink(&f.root, &alias).unwrap();
    let output = f
        .command(&["config"])
        .env("LOOPER_HOME", alias.join("settings"))
        .output()
        .unwrap();
    assert!(!output.status.success());
    assert!(!f.root.join("settings").exists());
}

#[test]
fn config_shows_resolved_roles_and_paths_without_instruction_contents() {
    let f = Fixture::new();
    fs::create_dir_all(&f.home).unwrap();
    fs::write(f.home.join("instructions.md"), "private notes").unwrap();
    fs::write(
        f.home.join("config.toml"),
        "[roles.experiment]\nprovider = \"claude\"",
    )
    .unwrap();
    let result = f.run(&["config"]);
    assert_eq!(result["agents"]["experiment"]["provider"], "claude");
    assert_eq!(result["agents"]["orchestrator"]["provider"], "codex");
    assert!(
        result["paths"]["project_config"]
            .as_str()
            .unwrap()
            .ends_with("config.toml")
    );
    assert!(!result.to_string().contains("private notes"));
}
