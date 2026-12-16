use crate::{model::*, store::*};
use anyhow::{Context, Result, bail, ensure};
use std::{
    env,
    ffi::OsStr,
    fs,
    io::{Read, Seek, SeekFrom},
    os::unix::{fs::DirBuilderExt, process::CommandExt},
    path::{Path, PathBuf},
    process::{Command, Stdio},
    sync::atomic::{AtomicBool, Ordering},
    thread,
    time::{Duration, Instant},
};

pub static INTERRUPTED: AtomicBool = AtomicBool::new(false);
const MAX_OUTPUT: u64 = 256 * 1024;
const PNPM_ENV_DIRS: &[(&str, &str)] = &[
    ("store_dir", "store"),
    ("cache_dir", "cache"),
    ("state_dir", "state"),
    ("global_dir", "global"),
    ("global_bin_dir", "global-bin"),
    ("global_virtual_store_dir", "global-virtual-store"),
];

fn is_overridden_pnpm_env(key: &OsStr) -> bool {
    let Some(name) = key.to_str() else {
        return false;
    };
    let lower = name.to_ascii_lowercase();
    let Some(suffix) = lower
        .strip_prefix("pnpm_config_")
        .or_else(|| lower.strip_prefix("npm_config_"))
    else {
        return false;
    };
    let normalized = suffix.replace('-', "_");
    normalized == "virtual_store_dir"
        || PNPM_ENV_DIRS
            .iter()
            .any(|(setting, _)| *setting == normalized)
}

fn configure_sandbox_env(command: &mut Command, temp: &Path) -> Result<()> {
    let runtime = temp.join("runtime");
    fs::DirBuilder::new()
        .recursive(true)
        .mode(0o700)
        .create(&runtime)?;
    ensure!(
        runtime.symlink_metadata()?.is_dir(),
        "Invalid runtime directory"
    );
    let pnpm = temp.join("pnpm");
    for (key, _) in env::vars_os() {
        if is_overridden_pnpm_env(&key) {
            command.env_remove(key);
        }
    }
    command
        .env("XDG_RUNTIME_DIR", &runtime)
        .env("PNPM_HOME", pnpm.join("home"));
    for (setting, dir) in PNPM_ENV_DIRS {
        command.env(format!("pnpm_config_{setting}"), pnpm.join(dir));
    }
    Ok(())
}
#[cfg(target_os = "macos")]
fn sandbox(program: &str, paths: &[PathBuf], protected: &[PathBuf]) -> Result<Command> {
    let mut profile = String::from(
        "(version 1)(allow default)(deny file-write*)(allow file-write* (literal \"/dev/null\") (literal \"/dev/tty\")",
    );
    for path in paths {
        profile.push_str(&format!(
            " (subpath {})",
            serde_json::to_string(&path.canonicalize()?)?
        ));
    }
    profile.push(')');
    for path in protected {
        profile.push_str(&format!(
            "(deny file-write* (subpath {}))",
            serde_json::to_string(path)?
        ));
    }
    let mut command = Command::new("/usr/bin/sandbox-exec");
    command.args(["-p", &profile, program]);
    Ok(command)
}
#[cfg(target_os = "linux")]
fn sandbox(program: &str, paths: &[PathBuf], _protected: &[PathBuf]) -> Result<Command> {
    use landlock::{
        ABI, AccessFs, CompatLevel, Compatible, Ruleset, RulesetAttr, RulesetCreatedAttr,
        RulesetStatus, path_beneath_rules,
    };
    let rights = AccessFs::from_write(ABI::V3);
    let rules = Ruleset::default()
        .set_compatibility(CompatLevel::HardRequirement)
        .handle_access(rights)?
        .create()?
        .add_rules(path_beneath_rules(
            paths.iter().cloned().chain([PathBuf::from("/dev/null")]),
            rights,
        ))?;
    let mut command = Command::new(program);
    let mut rules = Some(rules);
    // Apply the already prepared ruleset only in the child, before exec.
    unsafe {
        command.pre_exec(move || match rules.take().unwrap().restrict_self() {
            Ok(status) if status.ruleset == RulesetStatus::FullyEnforced => Ok(()),
            _ => Err(std::io::Error::from_raw_os_error(libc::EPERM)),
        });
    }
    Ok(command)
}
pub fn stopped(store: &Store) -> bool {
    INTERRUPTED.load(Ordering::Relaxed) || store.file("stop").exists()
}

pub struct Job<'a> {
    pub store: &'a Store,
    pub run: &'a mut Run,
    pub plan: &'a Plan,
}
impl Job<'_> {
    pub fn phase(&mut self, phase: &str) -> Result<()> {
        self.run.phase = phase.into();
        self.run.checkpoint_ms = now();
        self.store.persist(self.run)
    }
    pub fn check(&self) -> Result<()> {
        ensure!(!stopped(self.store), "Stopped");
        ensure!(
            self.run.elapsed() / 1000 < self.plan.budget.seconds,
            "Time budget exhausted"
        );
        if let Some(cap) = self.plan.budget.cost_usd {
            ensure!(
                !self.run.unknown_cost,
                "Provider did not report cost. Cannot enforce cost limit"
            );
            ensure!(self.run.spent < cap, "Cost budget exhausted");
        }
        Ok(())
    }
    pub fn execute(
        &mut self,
        program: &str,
        args: &[String],
        writable: bool,
        agent: Option<&Agent>,
    ) -> Result<String> {
        self.check()?;
        let temp = self.store.file("temp");
        fs::create_dir_all(&temp)?;
        let temp = temp.canonicalize()?;
        let work = self.store.file("work");
        let mut paths = vec![temp.clone()];
        if writable {
            paths.push(work.clone())
        }
        let mut overrides = Vec::new();
        if let Some(agent) = agent {
            let home = PathBuf::from(env::var_os("HOME").context("HOME unset")?);
            let configs = match agent.provider {
                Provider::OpenCode => [
                    ("XDG_DATA_HOME", ".local/share"),
                    ("XDG_STATE_HOME", ".local/state"),
                    ("XDG_CACHE_HOME", ".cache"),
                    ("XDG_CONFIG_HOME", ".config"),
                ]
                .into_iter()
                .filter_map(|(key, default)| {
                    let dir = env::var_os(key)
                        .map(PathBuf::from)
                        .unwrap_or_else(|| home.join(default))
                        .join("opencode");
                    if dir.is_dir() {
                        Some(dir)
                    } else {
                        overrides.push((key, temp.join(default)));
                        None
                    }
                })
                .collect(),
                Provider::T3 => vec![home.join(crate::t3::config_dir(agent.model.as_deref())?)],
                Provider::Codex => vec![home.join(".codex")],
                Provider::Claude => vec![home.join(".claude")],
                Provider::Grok => vec![home.join(".grok")],
                Provider::Antigravity => vec![home.join(".gemini/antigravity-cli")],
            };
            for config in configs.into_iter().filter(|dir| dir.is_dir()) {
                let canonical = config.canonicalize()?;
                ensure!(
                    canonical == config
                        && !self.store.root.starts_with(&canonical)
                        && !self.store.dir.starts_with(&canonical)
                        && !canonical.starts_with(&self.store.root)
                        && !canonical.starts_with(&self.store.dir),
                    "Provider home overlaps protected paths"
                );
                paths.push(canonical)
            }
        }
        let mut protected = vec![work.join(".git")];
        if writable {
            protected.extend(self.plan.method.protect.iter().map(|path| work.join(path)));
        }
        let mut command = sandbox(program, &paths, &protected)?;
        command.envs(overrides);
        configure_sandbox_env(&mut command, &temp)?;
        if matches!(agent.map(|agent| &agent.provider), Some(Provider::T3)) {
            for (key, _) in env::vars_os() {
                if key.as_encoded_bytes().starts_with(b"T3CODE_") {
                    command.env_remove(key);
                }
            }
        }
        let mut output = tempfile::tempfile()?;
        let mut errors = tempfile::tempfile()?;
        command
            .current_dir(&work)
            .args(args)
            .env("TMPDIR", &temp)
            .env("TMP", &temp)
            .env("TEMP", &temp)
            .env("LOOPER_RUN", &self.store.dir)
            .env("LOOPER_BIN", env::current_exe()?)
            .env("GIT_OPTIONAL_LOCKS", "0")
            .env_remove("GIT_DIR")
            .env_remove("GIT_INDEX_FILE")
            .env_remove("GIT_WORK_TREE")
            .stdin(Stdio::null())
            .stdout(output.try_clone()?)
            .stderr(errors.try_clone()?)
            .process_group(0);
        let mut feed =
            agent.map(|_| crate::activity::Feed::new(self.store, &self.run.phase, program));
        let start = Instant::now();
        let mut child = command
            .spawn()
            .with_context(|| format!("Launching {program}"))?;
        let group = child.id() as i32;
        let result = loop {
            match child.try_wait() {
                Ok(Some(status)) => break Ok(status),
                Err(err) => break Err(err.into()),
                Ok(None) => (),
            }
            if self.run.started_ms > 0 && now().saturating_sub(self.run.checkpoint_ms) > 5_000 {
                self.run.checkpoint_ms = now();
                if let Err(error) = self.store.persist(self.run) {
                    break Err(error);
                }
                if let Err(error) = self.store.check_space(&self.plan.budget) {
                    break Err(error);
                }
            }
            if let Err(err) = self.check() {
                break Err(err);
            }
            if start.elapsed().as_secs() >= self.plan.budget.step_seconds {
                break Err(anyhow::anyhow!("{program} timed out"));
            }
            if output
                .metadata()
                .map_or(true, |m| m.len() > 64 * 1024 * 1024)
                || errors
                    .metadata()
                    .map_or(true, |m| m.len() > 64 * 1024 * 1024)
            {
                break Err(anyhow::anyhow!("Tool output exceeded 64 MiB"));
            }
            if let Some(feed) = &mut feed {
                feed.sample(self.store, &output, false);
            }
            let poll_ms = match start.elapsed().as_millis() {
                0..=50 => 2,
                51..=500 => 10,
                _ => 80,
            };
            thread::sleep(Duration::from_millis(poll_ms));
        };
        // Terminate descendants left behind by a completed or cancelled tool.
        unsafe {
            libc::kill(-group, libc::SIGKILL);
        }
        let _ = child.wait();
        if let Some(feed) = &mut feed {
            feed.sample(self.store, &output, true);
        }
        let status = result?;
        if status.success() && agent.is_some() {
            ensure!(
                output.metadata()?.len() <= 64 * 1024 * 1024,
                "Tool output exceeded 64 MiB"
            );
            output.rewind()?;
            return Ok(std::io::read_to_string(output)?);
        }
        let stdout = tail(&mut output)?;
        if !status.success() {
            let stderr = tail(&mut errors)?;
            bail!(
                "{program} ({status}) {}",
                if stderr.trim().is_empty() {
                    stdout.trim()
                } else {
                    stderr.trim()
                }
            )
        }
        Ok(stdout.trim().to_owned())
    }
    pub fn shell(&mut self, script: &str) -> Result<String> {
        self.execute("/bin/sh", &["-ec".into(), script.into()], true, None)
    }
}
fn tail(file: &mut fs::File) -> Result<String> {
    file.seek(SeekFrom::Start(
        file.metadata()?.len().saturating_sub(MAX_OUTPUT),
    ))?;
    let mut bytes = Vec::new();
    file.take(MAX_OUTPUT).read_to_end(&mut bytes)?;
    Ok(String::from_utf8_lossy(&bytes).into_owned())
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn overridden_pnpm_env_matches_path_settings_case_insensitively() {
        for key in [
            "pnpm_config_store_dir",
            "PNPM_CONFIG_STORE_DIR",
            "npm_config_store_dir",
            "NPM_CONFIG_STORE_DIR",
            "pnpm_config_store-dir",
            "pnpm_config_cache_dir",
            "PNPM_CONFIG_STATE_DIR",
            "pnpm_config_global_dir",
            "PNPM_CONFIG_GLOBAL_BIN_DIR",
            "pnpm_config_global_virtual_store_dir",
            "PNPM_CONFIG_GLOBAL_VIRTUAL_STORE_DIR",
            "pnpm_config_virtual_store_dir",
            "PNPM_CONFIG_VIRTUAL_STORE_DIR",
            "npm_config_virtual_store_dir",
        ] {
            assert!(is_overridden_pnpm_env(OsStr::new(key)), "{key}");
        }

        for key in [
            "pnpm_config_registry",
            "PNPM_CONFIG__AUTH",
            "npm_config_registry",
            "npm_config_cafile",
            "pnpm_config_lockfile_dir",
            "pnpm_config_config_dir",
            "HOME",
            "PATH",
        ] {
            assert!(!is_overridden_pnpm_env(OsStr::new(key)), "{key}");
        }
    }
}
