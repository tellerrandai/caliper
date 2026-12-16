use serde_json::Value;
use std::{
    env, fs,
    os::unix::fs::PermissionsExt,
    path::{Path, PathBuf},
    process::Command,
};

struct Fixture {
    temp: tempfile::TempDir,
    root: PathBuf,
    outside: PathBuf,
}

impl Fixture {
    fn new() -> Self {
        let temp = tempfile::tempdir().unwrap();
        let root = temp.path().join("repo");
        let outside = temp.path().join("outside");
        fs::create_dir(&root).unwrap();
        fs::create_dir(&outside).unwrap();
        Self {
            temp,
            root,
            outside,
        }
    }

    fn git_commit_all(&self, message: &str) {
        if !self.root.join(".git").exists() {
            assert!(
                Command::new("git")
                    .current_dir(&self.root)
                    .args(["init", "-q"])
                    .status()
                    .unwrap()
                    .success()
            );
        }
        for args in [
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
                message,
            ],
        ] {
            assert!(
                Command::new("git")
                    .current_dir(&self.root)
                    .args(args)
                    .status()
                    .unwrap()
                    .success()
            );
        }
    }

    fn provider(&self, name: &str, body: &str) {
        let bin = self.temp.path().join("bin");
        fs::create_dir_all(&bin).unwrap();
        let exe = bin.join(name);
        fs::write(&exe, format!("#!/bin/sh\nset -eu\n{body}")).unwrap();
        fs::set_permissions(exe, fs::Permissions::from_mode(0o755)).unwrap();
    }

    fn command(&self, args: &[&str], inherit_path: bool) -> Command {
        let mut cmd = Command::new(env!("CARGO_BIN_EXE_looper"));
        let bin = self.temp.path().join("bin");
        let path = if inherit_path {
            let existing = env::var("PATH").unwrap_or_default();
            format!("{}:{existing}", bin.display())
        } else {
            format!("{}:/bin:/usr/bin:/opt/homebrew/bin", bin.display())
        };
        cmd.current_dir(&self.root)
            .env("LOOPER_HOME", self.temp.path().join("state"))
            .env("ORIGINAL", &self.root)
            .env("OUTSIDE_HOST", &self.outside)
            .env("PATH", path)
            .arg("--json")
            .args(args);
        cmd
    }

    fn run_with(&self, args: &[&str], inherit_path: bool, extra_env: &[(&str, &str)]) -> Value {
        let mut cmd = self.command(args, inherit_path);
        for (k, v) in extra_env {
            cmd.env(k, v);
        }
        let out = cmd.output().unwrap();
        assert!(
            out.status.success(),
            "{args:?}\nstdout: {}\nstderr: {}",
            String::from_utf8_lossy(&out.stdout),
            String::from_utf8_lossy(&out.stderr)
        );
        serde_json::from_slice(&out.stdout).unwrap()
    }
}

fn dir_is_empty(path: &Path) -> bool {
    fs::read_dir(path).unwrap().next().is_none()
}

#[test]
fn sandbox_isolates_pnpm_runtime_caches_and_preserves_write_boundaries() {
    let f = Fixture::new();
    fs::write(f.root.join("README.md"), "sandbox test\n").unwrap();
    f.git_commit_all("initial");

    let setup = r#"
        test -d "$XDG_RUNTIME_DIR"
        case "$XDG_RUNTIME_DIR" in "$TMPDIR"/runtime) ;; *) echo "bad runtime: $XDG_RUNTIME_DIR" >&2; exit 10 ;; esac
        case "$(ls -ld "$XDG_RUNTIME_DIR" | awk '{print $1}')" in drwx------*) ;; *) echo "bad runtime mode" >&2; exit 11 ;; esac
        case "$PNPM_HOME" in "$TMPDIR"/pnpm/home) ;; *) echo "bad PNPM_HOME: $PNPM_HOME" >&2; exit 12 ;; esac
        case "$pnpm_config_store_dir" in "$TMPDIR"/pnpm/store) ;; *) echo "bad store_dir: $pnpm_config_store_dir" >&2; exit 13 ;; esac
        case "$pnpm_config_cache_dir" in "$TMPDIR"/pnpm/cache) ;; *) echo "bad cache_dir: $pnpm_config_cache_dir" >&2; exit 14 ;; esac
        case "$pnpm_config_state_dir" in "$TMPDIR"/pnpm/state) ;; *) echo "bad state_dir: $pnpm_config_state_dir" >&2; exit 15 ;; esac
        case "$pnpm_config_global_dir" in "$TMPDIR"/pnpm/global) ;; *) echo "bad global_dir: $pnpm_config_global_dir" >&2; exit 16 ;; esac
        case "$pnpm_config_global_bin_dir" in "$TMPDIR"/pnpm/global-bin) ;; *) echo "bad global_bin_dir: $pnpm_config_global_bin_dir" >&2; exit 17 ;; esac
        case "$pnpm_config_global_virtual_store_dir" in "$TMPDIR"/pnpm/global-virtual-store) ;; *) echo "bad gvs_dir: $pnpm_config_global_virtual_store_dir" >&2; exit 18 ;; esac
        test -z "${PNPM_CONFIG_STORE_DIR:-}"
        test -z "${NPM_CONFIG_STORE_DIR:-}"
        test -z "${npm_config_store_dir:-}"
        test -z "${PNPM_CONFIG_VIRTUAL_STORE_DIR:-}"
        test -z "${pnpm_config_virtual_store_dir:-}"
        test -z "${npm_config_virtual_store_dir:-}"
        test "$pnpm_config_registry" = "https://registry.example.test/"
        mkdir -p "$XDG_RUNTIME_DIR/pnpm-store-operation-locks" "$pnpm_config_store_dir" "$pnpm_config_cache_dir" "$pnpm_config_global_virtual_store_dir"
        printf 'lock-ok\n' > "$XDG_RUNTIME_DIR/pnpm-store-operation-locks/all-stores.lock"
        printf 'store-ok\n' > "$pnpm_config_store_dir/marker"
    "#;

    let check = r#"
        test "$(cat "$XDG_RUNTIME_DIR/pnpm-store-operation-locks/all-stores.lock")" = "lock-ok"
        test "$(cat "$pnpm_config_store_dir/marker")" = "store-ok"
        if ( : > "$OUTSIDE_HOST/escape" ) 2>/dev/null; then
            echo "sandbox allowed outside host write" >&2
            exit 20
        fi
        if ( : > "$LOOPER_RUN/escape" ) 2>/dev/null; then
            echo "sandbox allowed LOOPER_RUN write" >&2
            exit 21
        fi
        if ( : > "/tmp/looper-pnpm-sandbox-escape-$$" ) 2>/dev/null; then
            rm -f "/tmp/looper-pnpm-sandbox-escape-$$"
            echo "sandbox allowed global /tmp write" >&2
            exit 22
        fi
    "#;

    let outside = f.outside.to_str().unwrap().to_owned();
    let hostile_env: Vec<(&str, &str)> = vec![
        ("XDG_RUNTIME_DIR", &outside),
        ("PNPM_HOME", &outside),
        ("PNPM_CONFIG_STORE_DIR", &outside),
        ("NPM_CONFIG_STORE_DIR", &outside),
        ("npm_config_store_dir", &outside),
        ("PNPM_CONFIG_CACHE_DIR", &outside),
        ("PNPM_CONFIG_STATE_DIR", &outside),
        ("PNPM_CONFIG_GLOBAL_DIR", &outside),
        ("PNPM_CONFIG_GLOBAL_BIN_DIR", &outside),
        ("PNPM_CONFIG_GLOBAL_VIRTUAL_STORE_DIR", &outside),
        ("PNPM_CONFIG_VIRTUAL_STORE_DIR", &outside),
        ("pnpm_config_virtual_store_dir", &outside),
        ("npm_config_virtual_store_dir", &outside),
        ("pnpm_config_registry", "https://registry.example.test/"),
    ];

    let plan = f.run_with(
        &[
            "init",
            "Verify pnpm sandbox isolation",
            "--setup",
            setup,
            "--checks-only",
            "--check",
            check,
        ],
        false,
        &hostile_env,
    );
    f.run_with(
        &["approve", plan["digest"].as_str().unwrap()],
        false,
        &hostile_env,
    );
    let benchmark = f.run_with(&["benchmark"], false, &hostile_env);
    assert_eq!(benchmark["checks"]["passed"], 1, "{benchmark}");
    assert_eq!(benchmark["checks"]["total"], 1, "{benchmark}");
    assert!(
        dir_is_empty(&f.outside),
        "sandbox must not write to outside host dir"
    );
}

fn has_real_pnpm() -> bool {
    let dir = tempfile::tempdir().unwrap();
    Command::new("pnpm")
        .current_dir(dir.path())
        .arg("--version")
        .output()
        .is_ok_and(|out| out.status.success())
}

fn write_pnpm_fixture(f: &Fixture, target_answer: u32, global_virtual_store: bool) {
    let pkg_stage = f.temp.path().join("pkg-stage");
    let pkg_dir = pkg_stage.join("package");
    fs::create_dir_all(&pkg_dir).unwrap();
    fs::write(
        pkg_dir.join("package.json"),
        r#"{"name":"tiny-dep","version":"1.0.0","main":"index.js"}"#,
    )
    .unwrap();
    fs::write(pkg_dir.join("index.js"), "module.exports = { base: 40 };\n").unwrap();
    assert!(
        Command::new("tar")
            .args([
                "-czf",
                f.root.join("tiny-dep-1.0.0.tgz").to_str().unwrap(),
                "-C",
                pkg_stage.to_str().unwrap(),
                "package",
            ])
            .status()
            .unwrap()
            .success()
    );

    fs::write(
        f.root.join("index.js"),
        format!(
            "const dep = require('tiny-dep');\nmodule.exports = {{ value: dep.base + {} }};\n",
            target_answer - 40
        ),
    )
    .unwrap();
    fs::write(
        f.root.join("package.json"),
        r#"{
  "name": "looper-pnpm-fixture",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "test": "node -e \"const m = require('./index.js'); if (m.value !== 42) process.exit(1); console.log('pnpm-ok');\""
  },
  "dependencies": {
    "tiny-dep": "file:./tiny-dep-1.0.0.tgz"
  }
}
"#,
    )
    .unwrap();
    fs::write(f.root.join(".gitignore"), "node_modules/\n").unwrap();
    if global_virtual_store {
        fs::write(
            f.root.join("pnpm-workspace.yaml"),
            "virtualStoreType: global\n",
        )
        .unwrap();
    }

    let seed = f.temp.path().join("seed-pnpm");
    let seed_runtime = seed.join("runtime");
    fs::create_dir_all(&seed_runtime).unwrap();
    fs::set_permissions(&seed_runtime, fs::Permissions::from_mode(0o700)).unwrap();
    let out = Command::new("pnpm")
        .current_dir(&f.root)
        .env("XDG_RUNTIME_DIR", &seed_runtime)
        .env("PNPM_HOME", seed.join("home"))
        .env("pnpm_config_store_dir", seed.join("store"))
        .env("pnpm_config_cache_dir", seed.join("cache"))
        .env("pnpm_config_state_dir", seed.join("state"))
        .env("pnpm_config_global_dir", seed.join("global"))
        .env("pnpm_config_global_bin_dir", seed.join("global-bin"))
        .env(
            "pnpm_config_global_virtual_store_dir",
            seed.join("global-virtual-store"),
        )
        .env_remove("PNPM_CONFIG_STORE_DIR")
        .env_remove("PNPM_CONFIG_VIRTUAL_STORE_DIR")
        .env_remove("pnpm_config_virtual_store_dir")
        .args(["install", "--lockfile-only"])
        .output()
        .unwrap();
    assert!(
        out.status.success(),
        "lockfile generation failed: {} {}",
        String::from_utf8_lossy(&out.stdout),
        String::from_utf8_lossy(&out.stderr)
    );
    f.git_commit_all("initial pnpm project");
}

#[test]
fn real_pnpm_frozen_lockfile_setup_and_checks_succeed_in_sandbox() {
    if !has_real_pnpm() {
        return;
    }

    for global_virtual_store in [false, true] {
        let f = Fixture::new();
        write_pnpm_fixture(&f, 41, global_virtual_store);

        f.provider(
            "codex",
            r#"case "$*" in
*"orchestrator."*)
    echo '{"hypothesis":"Return 42 from index.js"}' ;;
*"experiment."*)
    printf "const dep = require('tiny-dep');\nmodule.exports = { value: dep.base + 2 };\n" > index.js
    echo 'Updated index.js' ;;
*) exit 7 ;;
esac"#,
        );

        let outside = f.outside.to_str().unwrap().to_owned();
        let hostile_env: Vec<(&str, &str)> = vec![
            ("XDG_RUNTIME_DIR", &outside),
            ("PNPM_HOME", &outside),
            ("PNPM_CONFIG_STORE_DIR", &outside),
            ("PNPM_CONFIG_CACHE_DIR", &outside),
            ("PNPM_CONFIG_STATE_DIR", &outside),
            ("PNPM_CONFIG_GLOBAL_VIRTUAL_STORE_DIR", &outside),
            ("PNPM_CONFIG_VIRTUAL_STORE_DIR", &outside),
        ];

        let plan = f.run_with(
            &[
                "init",
                "Fix pnpm check",
                "--setup",
                "pnpm install --frozen-lockfile",
                "--checks-only",
                "--check",
                "pnpm test",
                "--protect",
                "package.json",
                "--protect",
                "pnpm-lock.yaml",
            ],
            true,
            &hostile_env,
        );
        let digest = plan["digest"].as_str().unwrap();
        f.run_with(&["approve", digest], true, &hostile_env);

        let started = f.run_with(&["start", "--digest", digest], true, &hostile_env);
        assert_eq!(
            started["run"]["status"], "success",
            "global_virtual_store={global_virtual_store}: {started}"
        );
        assert_eq!(started["run"]["baseline_evaluation"]["checks"]["passed"], 0);
        assert_eq!(started["run"]["baseline_evaluation"]["checks"]["total"], 1);
        assert_eq!(started["run"]["best_evaluation"]["checks"]["passed"], 1);
        assert_eq!(started["run"]["best_evaluation"]["checks"]["total"], 1);

        let benchmark = f.run_with(&["benchmark"], true, &hostile_env);
        assert_eq!(benchmark["checks"]["passed"], 1, "{benchmark}");
        assert_eq!(benchmark["checks"]["total"], 1, "{benchmark}");
        assert!(
            dir_is_empty(&f.outside),
            "pnpm must not write to outside host dir (global_virtual_store={global_virtual_store})"
        );
    }
}
