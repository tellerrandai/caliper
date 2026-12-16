use crate::model::*;
use anyhow::{Context, Result, bail, ensure};
use serde::{Serialize, de::DeserializeOwned};
use sha2::{Digest, Sha256};
use std::{
    env,
    fs::{self, File},
    io::Write,
    path::{Path, PathBuf},
    process::Command,
};

pub fn digest(bytes: impl AsRef<[u8]>) -> String {
    format!("{:x}", Sha256::digest(bytes))
}
pub fn save(path: &Path, content: impl AsRef<[u8]>) -> Result<()> {
    let dir = path.parent().context("missing parent")?;
    fs::create_dir_all(dir)?;
    let mut temp = tempfile::NamedTempFile::new_in(dir)?;
    temp.write_all(content.as_ref())?;
    temp.as_file().sync_all()?;
    temp.persist(path)?;
    Ok(())
}
pub fn write(path: &Path, value: &impl Serialize) -> Result<()> {
    save(path, serde_json::to_vec_pretty(value)?)
}
pub fn read<T: DeserializeOwned>(path: &Path) -> Result<T> {
    serde_json::from_slice(
        &fs::read(path).with_context(|| format!("Cannot read {}", path.display()))?,
    )
    .with_context(|| format!("Invalid JSON in {}", path.display()))
}
pub fn global_home() -> Result<PathBuf> {
    let path = match env::var_os("LOOPER_HOME")
        .filter(|value| !value.is_empty())
        .or_else(|| env::var_os("CALIPER_HOME").filter(|value| !value.is_empty()))
    {
        Some(path) => PathBuf::from(path),
        None => PathBuf::from(env::var_os("HOME").context("HOME unset")?).join(".looper"),
    };
    Ok(std::path::absolute(path)?)
}
fn project_from_run_dir(dir: &Path) -> PathBuf {
    let Some(parent) = dir.parent() else {
        return dir.to_path_buf();
    };
    if parent
        .file_name()
        .and_then(|name| name.to_str())
        .is_some_and(|name| name.starts_with(".tmp"))
        && let Some(grandparent) = parent.parent()
    {
        return grandparent.to_path_buf();
    }
    parent.to_path_buf()
}
fn git(dir: &Path, args: &[&str]) -> Result<Vec<u8>> {
    let out = Command::new("git")
        .current_dir(dir)
        .env_remove("GIT_DIR")
        .env_remove("GIT_INDEX_FILE")
        .env_remove("GIT_WORK_TREE")
        .env("GIT_TERMINAL_PROMPT", "0")
        .args([
            "-c",
            "core.hooksPath=/dev/null",
            "-c",
            "core.fsmonitor=false",
            "-c",
            "commit.gpgsign=false",
            "-c",
            "user.name=Looper",
            "-c",
            "user.email=looper@localhost",
        ])
        .args(args)
        .output()?;
    ensure!(
        out.status.success(),
        "git {}: {}",
        args.first().unwrap_or(&""),
        String::from_utf8_lossy(&out.stderr).trim()
    );
    Ok(out.stdout)
}
fn line(dir: &Path, args: &[&str]) -> Result<String> {
    Ok(String::from_utf8(git(dir, args)?)?.trim_end().to_owned())
}
#[derive(Clone, Debug)]
pub struct Store {
    pub root: PathBuf,
    pub dir: PathBuf,
    pub project: PathBuf,
    pub home: PathBuf,
}
impl Store {
    pub fn open() -> Result<Self> {
        Self::open_at(&env::current_dir()?)
    }
    pub fn open_at(cwd: &Path) -> Result<Self> {
        let root = PathBuf::from(
            line(cwd, &["rev-parse", "--show-toplevel"])
                .context("Run Looper inside a Git repository")?,
        )
        .canonicalize()?;
        let home = global_home()?;
        if let Some(path) = env::var_os("LOOPER_RUN") {
            let dir = PathBuf::from(path);
            if dir.join("work") == root && dir.join("run.json").is_file() {
                let project = project_from_run_dir(&dir);
                return Ok(Self {
                    root,
                    dir,
                    project,
                    home,
                });
            }
        }
        let common = PathBuf::from(line(
            &root,
            &["rev-parse", "--path-format=absolute", "--git-common-dir"],
        )?)
        .canonicalize()?;
        let id = digest(common.as_os_str().as_encoded_bytes());
        let project_rel = format!("projects/path--{}/v1", &id[..16]);
        let target = match env::var_os("LOOPER_HOME")
            .filter(|value| !value.is_empty())
            .or_else(|| env::var_os("CALIPER_HOME").filter(|value| !value.is_empty()))
        {
            Some(_) => home.join(&project_rel),
            None => {
                let preferred = home.join(&project_rel);
                let legacy = PathBuf::from(env::var_os("HOME").context("HOME unset")?)
                    .join(".caliper")
                    .join(&project_rel);
                if !preferred.try_exists()?
                    && legacy.try_exists()?
                    && fs::read_dir(&legacy)?.next().transpose()?.is_some()
                {
                    legacy
                } else {
                    preferred
                }
            }
        };
        let target = std::path::absolute(target)?;
        ensure!(
            !target.starts_with(&root) && !home.starts_with(&root),
            "Select LOOPER_HOME outside the repository"
        );
        crate::config::ensure_outside_repo(&target, &root)?;
        fs::create_dir_all(&target)?;
        let base = target.canonicalize()?;
        ensure!(
            !base.starts_with(&root),
            "Select LOOPER_HOME outside the repository"
        );
        let home = if home.exists() {
            let canonical_home = home.canonicalize()?;
            ensure!(
                !canonical_home.starts_with(&root),
                "Select LOOPER_HOME outside the repository"
            );
            canonical_home
        } else {
            home
        };
        Ok(Self {
            root,
            dir: base.join("current"),
            project: base,
            home,
        })
    }
    pub fn staged(&self, dir: PathBuf) -> Self {
        Self {
            root: self.root.clone(),
            dir,
            project: self.project.clone(),
            home: self.home.clone(),
        }
    }
    pub fn home_dir(&self) -> &Path {
        &self.home
    }
    pub fn project_dir(&self) -> &Path {
        &self.project
    }
    pub fn loop_dir(&self) -> &Path {
        &self.dir
    }
    pub fn has_loop(&self) -> bool {
        self.dir.is_dir() && self.file("run.json").is_file()
    }
    pub fn lock(&self) -> Result<File> {
        let lock = File::options()
            .create(true)
            .truncate(false)
            .write(true)
            .open(self.dir.with_file_name("lock"))?;
        lock.try_lock()
            .context("Another Looper operation is active")?;
        Ok(lock)
    }
    pub fn file(&self, name: &str) -> PathBuf {
        self.dir.join(name)
    }
    pub fn state(&self) -> Result<Run> {
        let mut run: Run =
            read(&self.file("run.json")).context("Initialize with looper init first")?;
        if run.method_version == 0 && run.version > 0 {
            run.method_version = run.version
        }
        Ok(run)
    }
    pub fn plan(&self) -> Result<Plan> {
        let plan: Plan = read(&self.file("plan.json"))?;
        plan.validate()?;
        Ok(plan)
    }
    pub fn persist(&self, run: &Run) -> Result<()> {
        write(&self.file("run.json"), run)
    }
    pub fn experiment(&self, id: usize) -> PathBuf {
        self.file(&format!("experiments/{id:06}"))
    }
    pub fn record(&self, id: usize) -> Result<Record> {
        read(&self.experiment(id).join("result.json"))
    }
    pub fn records(&self, run: &Run) -> Result<Vec<Record>> {
        (1..=run.count).map(|id| self.record(id)).collect()
    }
    pub fn journal(&self, entry: &str) -> Result<()> {
        let mut file = File::options()
            .append(true)
            .create(true)
            .open(self.file("journal.md"))?;
        writeln!(file, "\n- {} {entry}", now())?;
        file.sync_data()?;
        Ok(())
    }
    pub fn archive(&self) -> Result<()> {
        if self.dir.exists() {
            fs::rename(
                &self.dir,
                self.dir.with_file_name(format!("archive-{}", now())),
            )?
        }
        Ok(())
    }
    pub fn init(&self) -> Result<Run> {
        ensure!(
            !self.dir.exists(),
            "An objective already exists. Use looper archive before initializing another."
        );
        let baseline = line(&self.root, &["rev-parse", "--verify", "HEAD"])?;
        let repo = self.file("history.git");
        fs::create_dir_all(&repo)?;
        git(&repo, &["init", "--bare", "-q"])?;
        git(
            &repo,
            &[
                "fetch",
                "-q",
                "--no-tags",
                "--depth=1",
                self.root.to_str().context("Invalid root")?,
                &format!("{baseline}:refs/heads/baseline"),
            ],
        )?;
        save(&self.file("scratchpad.md"), "# Scratchpad\n")?;
        self.journal(&format!("Baseline `{baseline}`"))?;
        Ok(Run {
            best: baseline.clone(),
            baseline,
            status: "draft".into(),
            ..Run::default()
        })
    }
    pub fn clean(&self) -> Result<()> {
        let repo = self.file("history.git");
        let work = self.file("work");
        if work.exists() {
            fs::remove_dir_all(&work)?;
        }
        if repo.join("worktrees").is_dir() {
            git(&repo, &["worktree", "prune", "--expire", "now"])?;
        }
        let tmp = self.file("temp");
        if tmp.exists() {
            fs::remove_dir_all(tmp)?;
        }
        Ok(())
    }
    pub fn checkout(&self, revision: &str) -> Result<PathBuf> {
        self.clean()?;
        let work = self.file("work");
        git(
            &self.file("history.git"),
            &[
                "worktree",
                "add",
                "--quiet",
                "--detach",
                work.to_str().context("Invalid path")?,
                revision,
            ],
        )?;
        save(&self.file("worktree-pointer"), fs::read(work.join(".git"))?)?;
        Ok(work)
    }
    fn validate_pointer(&self) -> Result<()> {
        let work = self.file("work");
        let pointer = work.join(".git");
        ensure!(
            work.symlink_metadata()?.is_dir()
                && pointer.symlink_metadata()?.is_file()
                && fs::read(&pointer)? == fs::read(self.file("worktree-pointer"))?,
            "Worktree metadata changed"
        );
        Ok(())
    }
    pub fn validate_inputs(&self, method: &Method, baseline: &str) -> Result<()> {
        self.validate_pointer()?;
        if method.protect.is_empty() {
            return Ok(());
        }
        let mut args = vec![
            "--literal-pathspecs",
            "diff",
            "--name-only",
            "--no-ext-diff",
            baseline,
            "--",
        ];
        for path in &method.protect {
            args.push(path.to_str().context("Invalid protected path")?);
        }
        let work = self.file("work");
        ensure!(
            git(&work, &args)?.is_empty(),
            "Protected inputs differ from baseline"
        );
        let mut untracked = vec!["--literal-pathspecs", "ls-files", "--others", "--"];
        untracked.extend_from_slice(&args[6..]);
        ensure!(
            git(&work, &untracked)?.is_empty(),
            "Untracked files in protected inputs"
        );
        Ok(())
    }
    pub fn commit(&self, pending: &Pending, method: &Method) -> Result<String> {
        self.validate_pointer()?;
        let work = self.file("work");
        ensure!(
            line(&work, &["rev-parse", "HEAD"])? == pending.parent,
            "Unexpected worktree revision"
        );
        git(&work, &["add", "-A"])?;
        let changed = git(
            &work,
            &["diff", "--cached", "--name-only", "--no-renames", "-z"],
        )?;
        ensure!(!changed.is_empty(), "No changes");
        for name in changed.split(|b| *b == 0).filter(|s| !s.is_empty()) {
            let file = Path::new(std::str::from_utf8(name)?);
            ensure!(
                !method
                    .protect
                    .iter()
                    .any(|path| file.starts_with(path) || path.starts_with(file)),
                "Protected path changed: {}",
                file.display()
            );
        }
        git(
            &work,
            &["commit", "-qm", &format!("Experiment {}", pending.id)],
        )?;
        let revision = line(&work, &["rev-parse", "HEAD"])?;
        git(
            &work,
            &[
                "update-ref",
                &format!("refs/looper/{}", pending.id),
                &revision,
            ],
        )?;
        Ok(revision)
    }
    pub fn diff(&self, base: &str, revision: &str) -> Result<Vec<u8>> {
        git(
            &self.file("history.git"),
            &[
                "diff",
                "--binary",
                "--no-ext-diff",
                "--no-textconv",
                base,
                revision,
                "--",
            ],
        )
    }
    pub fn apply(&self, run: &Run) -> Result<()> {
        ensure!(run.has_verified_improvement(), "No verified improvement");
        ensure!(
            line(&self.root, &["rev-parse", "HEAD"])? == run.baseline,
            "HEAD moved since initialization"
        );
        ensure!(
            git(&self.root, &["status", "--porcelain"])?.is_empty(),
            "Working tree must be clean"
        );
        let patch = self.file("best.patch");
        save(&patch, self.diff(&run.baseline, &run.best)?)?;
        let path = patch.to_str().context("Invalid path")?;
        git(&self.root, &["apply", "--check", path])?;
        git(&self.root, &["apply", path])?;
        Ok(())
    }
    pub fn check_space(&self, budget: &Budget) -> Result<()> {
        let usage = Command::new("du").arg("-sk").arg(&self.dir).output()?;
        if !usage.status.success() {
            bail!("Cannot measure storage")
        }
        let kb = std::str::from_utf8(&usage.stdout)?
            .split_whitespace()
            .next()
            .context("du output")?
            .parse::<u64>()?;
        ensure!(
            kb / 1024 < budget.disk_mb,
            "Disk budget reached. Increase budget or archive this objective."
        );
        Ok(())
    }
}
