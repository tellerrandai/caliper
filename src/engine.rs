use crate::{
    model::*,
    process::{Job, stopped},
    store::*,
};
use anyhow::{Context, Result, bail, ensure};
use std::{collections::HashSet, fs};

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
    pub fn measure(&mut self, revision: &str, best: Option<&Reading>) -> Result<Reading> {
        self.phase("verification")?;
        self.store.checkout(revision)?;
        let method = &self.plan.method;
        self.store.validate_inputs(method, &self.run.baseline)?;
        if !method.setup.is_empty() {
            self.shell(&method.setup)?;
        }
        for check in &method.checks {
            self.shell(check)
                .with_context(|| format!("Failed check: {check}"))?;
        }
        self.store.validate_inputs(method, &self.run.baseline)?;
        let mut samples = Vec::new();
        for index in 0..method.warmups + method.samples * 2 {
            self.check()?;
            let output = self.shell(&method.metric)?;
            let value = output
                .parse::<f64>()
                .context("Benchmark stdout must contain a single number")?;
            ensure!(value.is_finite(), "Non-finite measurement");
            if index < method.warmups {
                continue;
            }
            samples.push(value);
            if samples.len() == method.samples {
                let reading = Reading::new(samples.clone())?;
                if method.samples == 1
                    || best.is_none_or(|b| method.classify(b, &reading) != Outcome::Inconclusive)
                {
                    self.store.validate_inputs(method, &self.run.baseline)?;
                    return Ok(reading);
                }
            }
        }
        self.store.validate_inputs(method, &self.run.baseline)?;
        Reading::new(samples)
    }
    fn baseline(&mut self) -> Result<()> {
        if self.run.initial.is_some() {
            return Ok(());
        }
        let initial = self
            .measure(&self.run.baseline.clone(), None)
            .context("Baseline evaluation")?;
        self.run.best = self.run.baseline.clone();
        self.run.score = Some(initial.clone());

        write(
            &self
                .store
                .file(&format!("baseline-{}.json", self.run.method_version)),
            &initial,
        )?;
        if self.run.method_version > 1 {
            for record in self.store.records(self.run)? {
                if let Some(revision) = record.revision {
                    let best = self.run.score.clone().unwrap();
                    let result = self.measure(&revision, Some(&best));
                    self.check()?;
                    let path = self
                        .store
                        .experiment(record.id)
                        .join(format!("reevaluated-{}.json", self.run.method_version));
                    match result {
                        Ok(reading) => {
                            write(&path, &reading)?;
                            if self.plan.method.classify(&best, &reading) == Outcome::Improved {
                                self.run.score = Some(reading);
                                self.run.best = revision;
                            }
                        }
                        Err(error) => write(&path, &format!("{error:#}"))?,
                    }
                }
            }
        }
        self.run.initial = Some(initial.clone());
        self.store.journal(&format!(
            "Method {} baseline {}",
            self.run.version, initial.mean
        ))?;
        self.store.persist(self.run)?;
        crate::agent_cli::record_baseline(self.store, self.run, &initial);
        Ok(())
    }
    fn finish(&mut self, pending: &Pending, result: Result<Reading>) -> Result<()> {
        self.check()?;
        let (reading, outcome, reason) = match result {
            Ok(reading) => {
                let outcome = self.plan.method.classify(
                    self.run.score.as_ref().context("Missing best score")?,
                    &reading,
                );
                (Some(reading), outcome, String::new())
            }
            Err(err) => (
                None,
                Outcome::Invalid,
                format!("{err:#}").chars().take(4000).collect(),
            ),
        };
        let record = Record {
            id: pending.id,
            hypothesis: pending.idea.hypothesis.clone(),
            parent: pending.parent.clone(),
            revision: pending.revision.clone(),
            reading,
            outcome,
            reason,
            version: self.run.method_version,
        };
        let dir = self.store.experiment(record.id);
        write(&dir.join("result.json"), &record)?;
        self.store.journal(&format!(
            "#{} {:?} {} {} {}",
            record.id,
            outcome,
            record.hypothesis,
            record
                .reading
                .as_ref()
                .map(|r| r.mean.to_string())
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
            self.run.stale = 0;
            self.run.reflections = 0;
        } else {
            self.run.stale += 1;
            if outcome != Outcome::Invalid && pending.remaining > 0 {
                self.run.candidate = pending.revision.clone();
                self.run.remaining = pending.remaining;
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
        let result = self.measure(
            pending.revision.as_deref().unwrap(),
            self.run.score.clone().as_ref(),
        );
        self.finish(&pending, result)
    }
    fn search(&mut self) -> Result<&'static str> {
        self.store.clean()?;
        self.store.check_space(&self.plan.budget)?;
        self.baseline()?;
        let budget = &self.plan.budget;
        let records = self.store.records(self.run)?;
        crate::history::rebuild(self.store, &records)?;
        let mut explored: HashSet<_> = records
            .into_iter()
            .map(|r| normalized(&r.hypothesis))
            .collect();
        if let Some(pending) = &self.run.pending {
            explored.insert(normalized(&pending.idea.hypothesis));
        }
        loop {
            self.check()?;
            if self
                .plan
                .method
                .reached(self.run.score.as_ref().context("Missing score")?)
            {
                return Ok("success");
            }
            if self.run.count >= budget.experiments {
                return Ok("exhausted");
            }
            if let Some(pending) = self.run.pending.clone() {
                self.experiment(pending)?;
                continue;
            }
            self.store.clean()?;
            self.store.check_space(budget)?;
            let reflect = self.run.stale >= budget.reflect_after;
            if reflect {
                if self.run.reflections >= budget.reflections {
                    return Ok("stagnated");
                }
                self.run.reflections += 1;
                self.run.stale = 0;
                self.run.candidate = None;
                self.store.journal("Reflection: change direction")?;
            }
            let idea = self.select(reflect)?;
            if !idea.blocked.is_empty() {
                bail!("{}", idea.blocked)
            }
            if idea.stop {
                return Ok("stagnated");
            }
            let key = normalized(&idea.hypothesis);
            ensure!(!key.is_empty(), "Missing hypothesis");
            if !explored.insert(key) {
                self.run.stale = budget.reflect_after;
                self.store
                    .journal(&format!("Skipped duplicate: {}", idea.hypothesis))?;
                continue;
            }
            let (parent, remaining) = if idea.continue_candidate {
                ensure!(
                    !idea.rationale.trim().is_empty()
                        && !idea.abandon_if.trim().is_empty()
                        && !idea.expected.trim().is_empty()
                        && idea.additional_experiments > 0
                        && self.run.remaining > 0,
                    "Continuation needs rationale, prediction, limit and abandonment criteria"
                );
                (
                    self.run
                        .candidate
                        .clone()
                        .context("No valid candidate to continue")?,
                    self.run.remaining.min(idea.additional_experiments) - 1,
                )
            } else {
                (self.run.best.clone(), budget.explore)
            };
            let pending = Pending {
                id: self.run.count + 1,
                parent,
                idea,
                revision: None,
                remaining,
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
