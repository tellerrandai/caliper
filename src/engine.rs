use crate::{
    agents::{Base, Decision},
    evaluation,
    model::*,
    process::{Job, stopped},
    store::*,
};
use anyhow::{Context, Result, ensure};
use serde_json::json;
use std::{
    collections::{HashMap, HashSet},
    fs,
    path::{Path, PathBuf},
};

const MAX_CONSECUTIVE_NON_EXPERIMENTS: usize = 3;

fn next_recheck_path(dir: &Path, prefix: &str) -> PathBuf {
    let mut n = 1usize;
    loop {
        let path = dir.join(format!("{prefix}{n}.json"));
        if !path.exists() {
            return path;
        }
        n += 1;
    }
}

pub fn signature(plan: &Plan) -> Result<String> {
    Ok(digest(serde_json::to_vec(plan)?))
}
fn normalized(text: &str) -> String {
    text.chars()
        .filter(|c| c.is_alphanumeric())
        .collect::<String>()
        .to_lowercase()
}
impl Job<'_> {
    fn baseline(&mut self) -> Result<()> {
        if self.run.has_baseline() {
            return Ok(());
        }
        let baseline = self.run.baseline.clone();
        let initial = self
            .evaluate(&baseline, None, None, true)
            .context("Baseline evaluation")?;
        self.run.best = baseline;
        self.run.score = initial.reading.clone();
        self.run.best_evaluation = Some(initial.clone());

        if let Some(reading) = &initial.reading {
            write(
                &self
                    .store
                    .file(&format!("baseline-{}.json", self.run.method_version)),
                reading,
            )?;
        }
        write(
            &self.store.file(&format!(
                "baseline-evaluation-{}.json",
                self.run.method_version
            )),
            &initial,
        )?;
        if self.run.method_version > 1 {
            for record in self.store.records(self.run)? {
                if let Some(revision) = record.revision {
                    let best = self.run.best_evaluation().context("Missing best")?;
                    let best_revision = self.run.best.clone();
                    let result = self.evaluate(&revision, Some(&best), Some(&best_revision), false);
                    self.check()?;
                    let dir = self.store.experiment(record.id);
                    let eval_path = dir.join(format!(
                        "reevaluated-evaluation-{}.json",
                        self.run.method_version
                    ));
                    let reading_path =
                        dir.join(format!("reevaluated-{}.json", self.run.method_version));
                    match result {
                        Ok(eval) => {
                            if let Some(reading) = &eval.reading {
                                write(&reading_path, reading)?;
                            }
                            write(&eval_path, &eval)?;
                            if evaluation::classify(&self.plan.method, &best, &eval).0
                                == Outcome::Improved
                            {
                                self.run.score = eval.reading.clone();
                                self.run.best_evaluation = Some(eval);
                                self.run.best = revision;
                            }
                        }
                        Err(error) => {
                            let message = format!("{error:#}");
                            if self.plan.method.has_metric() {
                                write(&reading_path, &message)?;
                            }
                            write(&eval_path, &message)?;
                        }
                    }
                }
            }
        }
        self.run.initial = initial.reading.clone();
        self.run.baseline_evaluation = Some(initial.clone());
        self.store.journal(&format!(
            "Method {} baseline {}",
            self.run.version,
            initial.summary(&self.plan.method)
        ))?;
        self.store.persist(self.run)?;
        crate::agent_cli::record_baseline(self.store, self.run, &initial);
        Ok(())
    }
    fn finish(&mut self, pending: &Pending, result: Result<Evaluation>) -> Result<()> {
        self.check()?;
        let (reading, eval, outcome, reason) = match result {
            Ok(eval) => {
                let best = self
                    .run
                    .best_evaluation()
                    .context("Missing best evaluation")?;
                let (outcome, reason) = evaluation::classify(&self.plan.method, &best, &eval);
                (eval.reading.clone(), Some(eval), outcome, reason)
            }
            Err(err) => (
                None,
                None,
                Outcome::Invalid,
                format!("{err:#}").chars().take(4000).collect(),
            ),
        };
        let record = Record {
            id: pending.id,
            title: pending.idea.title.clone(),
            hypothesis: pending.idea.hypothesis.clone(),
            parent: pending.parent.clone(),
            revision: pending.revision.clone(),
            reading,
            evaluation: eval,
            outcome,
            reason,
            version: self.run.method_version,
        };
        let dir = self.store.experiment(record.id);
        if let Some(eval) = &record.evaluation {
            write(&dir.join("evaluation.json"), eval)?;
        }
        write(&dir.join("result.json"), &record)?;
        self.store.journal(&format!(
            "#{} {:?} {} {} {}",
            record.id,
            outcome,
            record.hypothesis,
            record
                .evaluation
                .as_ref()
                .map(|eval| eval.summary(&self.plan.method))
                .unwrap_or_default(),
            record.reason
        ))?;
        let summary = record.clone();
        crate::history::append(self.store, &record)?;
        self.run.candidate = None;
        self.run.remaining = 0;
        if outcome == Outcome::Improved {
            self.run.best = record.revision.context("Missing revision")?;
            self.run.score = record.reading;
            self.run.best_evaluation = record.evaluation;
            self.run.stale = 0;
            self.run.reflections = 0;
        } else {
            self.run.stale += 1;
            if outcome != Outcome::Invalid {
                self.run.candidate = pending.revision.clone();
            }
        }
        self.run.count = record.id;
        self.run.pending = None;
        self.store.persist(self.run)?;
        crate::agent_cli::record_experiment_completed(self.store, self.run, &summary);
        self.store.clean()
    }
    fn experiment(&mut self, mut pending: Pending) -> Result<()> {
        if pending.revision.is_none() {
            if let Err(error) = self.implement(&pending) {
                self.check()?;
                return Err(error.context("Experiment agent failed; resume to retry"));
            }
            let revision = match self.store.commit(&pending, &self.plan.method) {
                Ok(rev) => rev,
                Err(err) => return self.finish(&pending, Err(err)),
            };
            save(
                &self.store.experiment(pending.id).join("changes.patch"),
                self.store.diff(&pending.parent, &revision)?,
            )?;
            pending.revision = Some(revision);
            self.run.pending = Some(pending.clone());
            self.store.persist(self.run)?;
            crate::agent_cli::record_experiment_committed(self.store, self.run, &pending);
        }
        let best = self.run.best_evaluation();
        let best_revision = self.run.best.clone();
        let result = self.evaluate(
            pending.revision.as_deref().unwrap(),
            best.as_ref(),
            Some(&best_revision),
            false,
        );
        self.finish(&pending, result)
    }
    fn revision(&self, id: usize) -> Result<String> {
        ensure!(id >= 1 && id <= self.run.count, "Unknown experiment #{id}");
        self.store
            .record(id)?
            .revision
            .with_context(|| format!("Experiment #{id} has no committed revision"))
    }
    fn recheck(&mut self, target: Option<usize>, reason: &str) -> Result<String> {
        let best_revision = self.run.best.clone();
        let (revision, label, path) = match target {
            Some(id) => (
                self.revision(id)?,
                format!("#{id}"),
                next_recheck_path(&self.store.experiment(id), "recheck-"),
            ),
            None => (
                best_revision.clone(),
                "best".into(),
                next_recheck_path(&self.store.dir, "recheck-best-"),
            ),
        };
        if revision == best_revision {
            let result = self.evaluate(&revision, None, None, true);
            self.check()?;
            let note = match result {
                Ok(eval) => {
                    let summary = eval.summary(&self.plan.method);
                    write(
                        &path,
                        &json!({
                            "experiment": target,
                            "revision": revision,
                            "version": self.run.method_version,
                            "reason": reason,
                            "evaluation": eval,
                        }),
                    )?;
                    format!("Recheck {label} (best): {summary}")
                }
                Err(err) => {
                    let detail: String = format!("{err:#}").chars().take(4000).collect();
                    write(
                        &path,
                        &json!({
                            "experiment": target,
                            "revision": revision,
                            "version": self.run.method_version,
                            "reason": reason,
                            "error": detail,
                        }),
                    )?;
                    format!("Recheck {label} (best) failed: {detail}")
                }
            };
            self.store.journal(&note)?;
            self.store.clean()?;
            return Ok(note);
        }

        let best = self
            .run
            .best_evaluation()
            .context("Missing best evaluation")?;
        let result = self.evaluate(&revision, Some(&best), Some(&best_revision), false);
        self.check()?;
        let (eval, outcome, detail) = match result {
            Ok(eval) => {
                let (outcome, detail) = evaluation::classify(&self.plan.method, &best, &eval);
                (Some(eval), outcome, detail)
            }
            Err(err) => (
                None,
                Outcome::Invalid,
                format!("{err:#}").chars().take(4000).collect(),
            ),
        };
        write(
            &path,
            &json!({
                "experiment": target,
                "revision": revision,
                "best_revision": best_revision,
                "version": self.run.method_version,
                "reason": reason,
                "outcome": outcome,
                "detail": detail,
                "evaluation": eval,
            }),
        )?;
        let summary = eval
            .as_ref()
            .map(|e| e.summary(&self.plan.method))
            .unwrap_or_default();
        let note = format!("Recheck {label} {outcome:?} {summary} {detail}")
            .trim()
            .to_owned();
        self.store.journal(&note)?;
        if outcome == Outcome::Improved {
            let eval = eval.context("Missing recheck evaluation")?;
            self.run.best = revision;
            self.run.score = eval.reading.clone();
            self.run.best_evaluation = Some(eval);
            self.run.candidate = None;
            self.run.remaining = 0;
            self.run.stale = 0;
            self.run.reflections = 0;
            self.store.persist(self.run)?;
        }
        self.store.clean()?;
        Ok(note)
    }
    fn search(&mut self) -> Result<&'static str> {
        self.store.clean()?;
        self.store.check_space(&self.plan.budget)?;
        self.baseline()?;
        let budget = &self.plan.budget;
        let records = self.store.records(self.run)?;
        crate::history::rebuild(self.store, &records)?;
        let mut followups = HashMap::<String, usize>::new();
        for record in &records {
            *followups.entry(record.parent.clone()).or_default() += 1;
        }
        if let Some(pending) = &self.run.pending {
            *followups.entry(pending.parent.clone()).or_default() += 1;
        }
        let mut explored: HashSet<_> = records
            .into_iter()
            .map(|r| normalized(&r.hypothesis))
            .collect();
        if let Some(pending) = &self.run.pending {
            explored.insert(normalized(&pending.idea.hypothesis));
        }
        let max_decisions = budget
            .experiments
            .saturating_sub(self.run.count)
            .saturating_mul(2)
            .max(1);
        let mut decisions = 0usize;
        let mut consecutive_non_experiments = 0usize;
        let mut last_note: Option<String> = None;
        loop {
            self.check()?;
            let best_eval = self
                .run
                .best_evaluation()
                .context("Missing best evaluation")?;
            if evaluation::reached(&self.plan.method, &best_eval) {
                return Ok("success");
            }
            if self.run.count >= budget.experiments {
                return Ok("exhausted");
            }
            if let Some(pending) = self.run.pending.clone() {
                self.experiment(pending)?;
                continue;
            }
            if decisions >= max_decisions
                || consecutive_non_experiments >= MAX_CONSECUTIVE_NON_EXPERIMENTS
            {
                self.run.message = "Decision limit reached".into();
                return Ok("stagnated");
            }
            self.store.clean()?;
            self.store.check_space(budget)?;
            decisions += 1;
            match self.select(last_note.as_deref())? {
                Decision::Pause { reason } => {
                    self.run.message = if reason.is_empty() {
                        "Paused for human input".into()
                    } else {
                        reason
                    };
                    return Ok("paused");
                }
                Decision::Finish { reason } => {
                    if !reason.is_empty() {
                        self.run.message = reason;
                    }
                    return Ok("stagnated");
                }
                Decision::Recheck { experiment, reason } => {
                    consecutive_non_experiments += 1;
                    last_note = Some(self.recheck(experiment, &reason)?);
                }
                Decision::Experiment { idea, base } => {
                    let key = normalized(&idea.hypothesis);
                    ensure!(!key.is_empty(), "Missing hypothesis");
                    let parent = match base {
                        Base::Best => self.run.best.clone(),
                        Base::Experiment(id) => self.revision(id)?,
                        Base::Candidate => self
                            .run
                            .candidate
                            .clone()
                            .context("No valid candidate to continue")?,
                    };
                    if parent != self.run.best
                        && followups.get(&parent).copied().unwrap_or_default() >= budget.explore
                    {
                        consecutive_non_experiments += 1;
                        let note =
                            "Follow-up limit reached for that revision. Choose another base."
                                .to_owned();
                        self.store.journal(&note)?;
                        last_note = Some(note);
                        continue;
                    }
                    if !explored.insert(key) {
                        consecutive_non_experiments += 1;
                        let note = format!("Skipped duplicate: {}", idea.hypothesis);
                        self.store.journal(&note)?;
                        last_note = Some(note);
                        continue;
                    }
                    consecutive_non_experiments = 0;
                    *followups.entry(parent.clone()).or_default() += 1;
                    last_note = None;
                    let pending = Pending {
                        id: self.run.count + 1,
                        parent,
                        idea,
                        revision: None,
                        remaining: 0,
                    };
                    write(
                        &self.store.experiment(pending.id).join("idea.json"),
                        &pending,
                    )?;
                    self.store.journal(&format!(
                        "Starting #{}: {}",
                        pending.id, pending.idea.hypothesis
                    ))?;
                    self.run.pending = Some(pending);
                    self.store.persist(self.run)?;
                    crate::agent_cli::record_experiment_started(
                        self.store,
                        self.run,
                        self.run.pending.as_ref().unwrap(),
                    );
                }
            }
        }
    }
}

pub fn approve(store: &Store, run: &mut Run, plan: &Plan) -> Result<()> {
    let hash = signature(plan)?;
    if hash != run.approved {
        let previous = if run.version > 0 {
            Some(read::<Plan>(
                &store.file(&format!("plan-{}.json", run.version)),
            )?)
        } else {
            None
        };
        let new_method = previous.as_ref().is_none_or(|p| {
            p.objective != plan.objective
                || serde_json::to_vec(&p.method).ok() != serde_json::to_vec(&plan.method).ok()
        });
        if new_method {
            if run.version > 0 {
                ensure!(
                    !plan.method.rationale.trim().is_empty(),
                    "Explain benchmark changes in rationale"
                );
            }
            ensure!(
                run.pending.is_none(),
                "Resume the pending experiment before changing the benchmark"
            );
            run.method_version = run.version + 1;
            run.initial = None;
            run.score = None;
            run.baseline_evaluation = None;
            run.best_evaluation = None;
            run.candidate = None;
            run.best = run.baseline.clone();
            run.stale = 0;
            run.reflections = 0;
        }
        run.version += 1;
        write(&store.file(&format!("plan-{}.json", run.version)), plan)?;
        run.approved = hash;
        run.status = "ready".into();
        store.journal(&format!(
            "Approved plan {} — {}",
            run.version, plan.method.rationale
        ))?;
        save(&store.file("objective.md"), &plan.objective)?;
        store.persist(run)?;
        crate::agent_cli::record_plan_approved(store, run);
    }
    Ok(())
}
pub fn authorized(run: &Run, plan: &Plan) -> Result<()> {
    ensure!(
        run.approved == signature(plan)?,
        "Review plan.json with looper plan, then run looper approve"
    );
    Ok(())
}
pub fn run(store: &Store, run: &mut Run, plan: &Plan) -> Result<()> {
    authorized(run, plan)?;
    let _ = fs::remove_file(store.file("stop"));
    let resumed = run.status != "ready";
    run.status = "running".into();
    run.message.clear();
    run.worker = std::process::id() as i32;
    run.started_ms = now();
    run.checkpoint_ms = run.started_ms;
    store.persist(run)?;
    crate::agent_cli::record_run_started(store, run, resumed);
    let mut job = Job { store, run, plan };
    let result = job.search();
    let cleanup = store.clean();
    run.elapsed_ms = run.elapsed();
    run.started_ms = 0;
    run.worker = 0;
    run.phase.clear();
    let failure = match result {
        Ok(status) => {
            run.status = status.into();
            None
        }
        Err(err) => {
            run.message = format!("{err:#}");
            let status = if stopped(store) {
                crate::agent_cli::stop_signal_status(store)
            } else if run.message.contains("budget exhausted") {
                "exhausted"
            } else {
                "blocked"
            };
            run.status = status.into();
            (status == "blocked").then_some(err)
        }
    };
    let _ = fs::remove_file(store.file("stop"));
    store.persist(run)?;
    crate::agent_cli::record_run_settled(store, run);
    store.journal(&format!("{} {}", run.status, run.message))?;
    cleanup?;
    if let Some(err) = failure {
        return Err(err);
    }
    Ok(())
}
