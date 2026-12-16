pub use crate::evaluation::{Evaluation, Rubric};
use anyhow::{Result, ensure};
use serde::{Deserialize, Serialize};
use std::path::PathBuf;

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize, clap::ValueEnum, Default)]
#[serde(rename_all = "lowercase")]
pub enum Provider {
    #[default]
    Codex,
    Claude,
    #[serde(alias = "cursor")]
    #[value(alias = "cursor")]
    Grok,
    #[serde(alias = "agy")]
    #[value(alias = "agy")]
    Antigravity,
    #[value(name = "opencode")]
    OpenCode,
    T3,
}

#[derive(Clone, Debug, Default, PartialEq, Eq, Serialize, Deserialize)]
#[serde(default, deny_unknown_fields)]
pub struct Agent {
    pub provider: Provider,
    pub model: Option<String>,
    pub effort: Option<String>,
}

#[derive(Clone, Debug, Default, PartialEq, Eq, Serialize, Deserialize)]
#[serde(default, deny_unknown_fields)]
pub struct Roles {
    pub orchestrator: Agent,
    pub experiment: Agent,
    pub verification: Agent,
}

#[derive(Clone, Debug, Default, Serialize, Deserialize, clap::ValueEnum)]
#[serde(rename_all = "lowercase")]
pub enum Direction {
    #[default]
    Minimize,
    Maximize,
}

#[derive(Clone, Serialize, Deserialize)]
#[serde(default, deny_unknown_fields)]
pub struct Method {
    pub metric: String,
    pub unit: String,
    pub direction: Direction,
    pub target: Option<f64>,
    pub checks: Vec<String>,
    pub protect: Vec<PathBuf>,
    pub setup: String,
    pub samples: usize,
    pub warmups: usize,
    pub min_gain: f64,
    pub rationale: String,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub rubric: Option<Rubric>,
}
impl Default for Method {
    fn default() -> Self {
        Self {
            metric: String::new(),
            unit: String::new(),
            direction: Direction::Minimize,
            target: None,
            checks: vec![],
            protect: vec![],
            setup: String::new(),
            samples: 3,
            warmups: 1,
            min_gain: 0.,
            rationale: String::new(),
            rubric: None,
        }
    }
}
impl Method {
    pub fn has_metric(&self) -> bool {
        !self.metric.trim().is_empty()
    }
    pub fn has_checks(&self) -> bool {
        !self.checks.is_empty()
    }
    pub fn has_rubric(&self) -> bool {
        self.rubric.is_some()
    }
    pub fn is_checks_only(&self) -> bool {
        self.has_checks() && !self.has_metric() && !self.has_rubric()
    }
    pub fn validate(&self) -> Result<()> {
        ensure!(
            self.has_metric() || self.has_checks() || self.has_rubric(),
            "Evaluation requires a metric, at least one check, or a rubric"
        );
        for check in &self.checks {
            ensure!(!check.trim().is_empty(), "Empty check command");
        }
        if self.has_metric() {
            ensure!(
                self.samples > 0 && self.samples <= 1000 && self.warmups <= 1000,
                "Invalid sample or warmup count"
            );
            ensure!(
                self.min_gain.is_finite()
                    && self.min_gain >= 0.
                    && self.target.is_none_or(f64::is_finite),
                "Invalid threshold"
            );
        } else {
            ensure!(
                self.target.is_none() && self.min_gain == 0.,
                "Numeric target or min_gain requires a metric"
            );
        }
        if let Some(rubric) = &self.rubric {
            rubric.validate()?;
        }
        for path in &self.protect {
            ensure!(
                path.to_str().is_some_and(|s| !s.is_empty())
                    && path
                        .components()
                        .all(|c| matches!(c, std::path::Component::Normal(_))),
                "Use repository-relative protected paths"
            );
        }
        Ok(())
    }
    pub fn gain(&self, before: f64, after: f64) -> f64 {
        match self.direction {
            Direction::Minimize => before - after,
            Direction::Maximize => after - before,
        }
    }
    pub fn reached(&self, reading: &Reading) -> bool {
        self.target
            .is_some_and(|target| self.gain(target, reading.mean) >= reading.margin)
    }
    pub fn classify(&self, best: &Reading, candidate: &Reading) -> Outcome {
        let change = self.gain(best.mean, candidate.mean);
        let uncertainty = best.margin.hypot(candidate.margin);
        if change > uncertainty && change >= self.min_gain {
            Outcome::Improved
        } else if change < -uncertainty {
            Outcome::Regressed
        } else {
            Outcome::Inconclusive
        }
    }
}

#[derive(Clone, Debug, PartialEq, Serialize, Deserialize)]
#[serde(default, deny_unknown_fields)]
pub struct Budget {
    pub experiments: usize,
    pub seconds: u64,
    pub step_seconds: u64,
    pub explore: usize,
    pub reflect_after: usize,
    pub reflections: usize,
    pub disk_mb: u64,
    pub cost_usd: Option<f64>,
}
impl Default for Budget {
    fn default() -> Self {
        Self {
            experiments: 20,
            seconds: 3600,
            step_seconds: 900,
            explore: 3,
            reflect_after: 4,
            reflections: 2,
            disk_mb: 2048,
            cost_usd: None,
        }
    }
}
#[derive(Clone, Serialize, Deserialize)]
#[serde(deny_unknown_fields)]
pub struct Plan {
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub title: Option<String>,
    pub objective: String,
    pub method: Method,
    pub budget: Budget,
    pub agents: Roles,
}
impl Plan {
    pub fn validate(&self) -> Result<()> {
        self.validate_request()?;
        self.method.validate()
    }
    pub fn validate_request(&self) -> Result<()> {
        ensure!(!self.objective.trim().is_empty(), "Empty objective");
        let b = &self.budget;
        ensure!(
            b.seconds > 0
                && b.experiments > 0
                && b.step_seconds > 0
                && b.reflect_after > 0
                && b.disk_mb > 0
                && b.cost_usd.is_none_or(|cost| cost.is_finite() && cost > 0.),
            "Invalid budget"
        );
        Ok(())
    }
}

#[derive(Default, Debug, Clone, Serialize, Deserialize)]
pub struct Reading {
    pub samples: Vec<f64>,
    pub mean: f64,
    pub margin: f64,
}
impl Reading {
    pub fn new(samples: Vec<f64>) -> Result<Self> {
        let n = samples.len() as f64;
        let mean = samples.iter().sum::<f64>() / n;
        let margin = if samples.len() > 1 {
            let critical = match samples.len() {
                2 => 12.706,
                3 => 4.303,
                4 => 3.182,
                5 => 2.776,
                6..=10 => 2.571,
                11..=30 => 2.229,
                _ => 2.043,
            };
            critical
                * (samples
                    .iter()
                    .map(|value| (value - mean).powi(2))
                    .sum::<f64>()
                    / (n * (n - 1.)))
                    .sqrt()
        } else {
            0.
        };
        ensure!(
            mean.is_finite() && margin.is_finite(),
            "Invalid measurement"
        );
        Ok(Self {
            samples,
            mean,
            margin,
        })
    }
}
#[derive(Debug, Clone, Copy, PartialEq, Serialize, Deserialize)]
#[serde(rename_all = "lowercase")]
pub enum Outcome {
    Improved,
    Regressed,
    Inconclusive,
    Invalid,
}
#[derive(Clone, Serialize, Deserialize, Default)]
#[serde(default)]
pub struct Idea {
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub title: Option<String>,
    pub hypothesis: String,
    pub rationale: String,
    pub expected: String,
    pub scratchpad: String,
    pub continue_candidate: bool,
    pub abandon_if: String,
    pub additional_experiments: usize,
    pub blocked: String,
    pub stop: bool,
}
#[derive(Clone, Serialize, Deserialize)]
pub struct Pending {
    pub id: usize,
    pub parent: String,
    pub idea: Idea,
    pub revision: Option<String>,
    pub remaining: usize,
}
#[derive(Clone, Serialize, Deserialize)]
pub struct Record {
    pub id: usize,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub title: Option<String>,
    pub hypothesis: String,
    pub parent: String,
    pub revision: Option<String>,
    pub reading: Option<Reading>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub evaluation: Option<Evaluation>,
    pub outcome: Outcome,
    pub reason: String,
    pub version: usize,
}
#[derive(Clone, Default, Serialize, Deserialize)]
#[serde(default)]
pub struct Run {
    pub baseline: String,
    pub best: String,
    pub applied_revision: Option<String>,
    pub initial: Option<Reading>,
    pub score: Option<Reading>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub baseline_evaluation: Option<Evaluation>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub best_evaluation: Option<Evaluation>,
    pub status: String,
    pub message: String,
    pub approved: String,
    pub version: usize,
    pub method_version: usize,
    pub candidate: Option<String>,
    pub remaining: usize,
    pub pending: Option<Pending>,
    pub count: usize,
    pub stale: usize,
    pub reflections: usize,
    pub elapsed_ms: u64,
    pub started_ms: u64,
    pub checkpoint_ms: u64,
    pub spent: f64,
    pub unknown_cost: bool,
    pub phase: String,
    pub worker: i32,
}
impl Run {
    pub fn has_baseline(&self) -> bool {
        self.initial.is_some() || self.baseline_evaluation.is_some()
    }
    pub fn best_evaluation(&self) -> Option<Evaluation> {
        self.best_evaluation.clone().or_else(|| {
            self.score.clone().map(|reading| Evaluation {
                reading: Some(reading),
                ..Evaluation::default()
            })
        })
    }
    pub fn has_verified_improvement(&self) -> bool {
        self.best != self.baseline
            && self.has_baseline()
            && (self.score.is_some() || self.best_evaluation.is_some())
    }
    pub fn recover(&mut self) {
        self.elapsed_ms = self
            .elapsed_ms
            .saturating_add(self.checkpoint_ms.saturating_sub(self.started_ms));
        self.started_ms = 0;
        self.worker = 0;
        self.status = "interrupted".into();
        self.phase.clear();
    }
    pub fn elapsed(&self) -> u64 {
        self.elapsed_ms.saturating_add(if self.started_ms > 0 {
            now().saturating_sub(self.started_ms)
        } else {
            0
        })
    }
}
pub fn now() -> u64 {
    std::time::SystemTime::now()
        .duration_since(std::time::UNIX_EPOCH)
        .unwrap_or_default()
        .as_millis() as u64
}

#[cfg(test)]
mod tests {
    use super::*;
    fn readings(values: &[f64]) -> Reading {
        Reading::new(values.to_vec()).unwrap()
    }
    #[test]
    fn small_changes_and_noisy_measurements_are_not_promoted() {
        let method = Method {
            min_gain: 2.,
            target: Some(100.),
            ..Default::default()
        };
        let baseline = readings(&[100., 100., 100.]);
        assert_eq!(
            method.classify(&baseline, &readings(&[99.])),
            Outcome::Inconclusive
        );
        assert_eq!(
            method.classify(&baseline, &readings(&[98.])),
            Outcome::Improved
        );
        let noisy = readings(&[80., 105., 99.]);
        assert_eq!(method.classify(&baseline, &noisy), Outcome::Inconclusive);
        assert!(!method.reached(&noisy));
        assert!(method.reached(&baseline));
    }
    #[test]
    fn maximize_respects_target_and_regressions() {
        let method = Method {
            direction: Direction::Maximize,
            target: Some(0.),
            ..Default::default()
        };
        assert!(method.reached(&readings(&[0.])));
        assert_eq!(
            method.classify(&readings(&[0.]), &readings(&[-1.])),
            Outcome::Regressed
        );
        assert_eq!(
            method.classify(&readings(&[-1.]), &readings(&[0.])),
            Outcome::Improved
        );
    }
    #[test]
    fn invalid_samples_are_rejected() {
        for values in [vec![], vec![f64::INFINITY], vec![f64::NAN]] {
            assert!(Reading::new(values).is_err())
        }
    }
    fn reading(mean: f64, margin: f64) -> Reading {
        Reading {
            mean,
            margin,
            ..Reading::default()
        }
    }

    #[test]
    fn uncertainty_in_either_measurement_prevents_promotion() {
        let method = Method::default();
        for (baseline_margin, trial_margin) in [(0., 2.), (2., 0.), (3., 4.)] {
            let best = reading(10., baseline_margin);
            assert_eq!(
                method.classify(&best, &reading(9., trial_margin)),
                Outcome::Inconclusive
            );
            assert_eq!(
                method.classify(&best, &reading(1., trial_margin)),
                Outcome::Improved
            );
        }
    }

    #[test]
    fn the_entire_confidence_interval_must_reach_the_target() {
        for (direction, sign) in [(Direction::Minimize, -1.), (Direction::Maximize, 1.)] {
            let method = Method {
                direction,
                target: Some(10.),
                ..Method::default()
            };
            assert!(!method.reached(&reading(10. + sign, 2.)));
            assert!(method.reached(&reading(10. + sign * 2., 2.)));
            assert!(method.reached(&reading(10., 0.)));
        }
        assert!(!Method::default().reached(&reading(0., 0.)));
    }

    #[test]
    fn protection_is_only_defined_for_paths_within_the_repository() {
        let mut method = Method {
            metric: "echo 1".into(),
            protect: vec!["tests/benchmark.sh".into()],
            ..Method::default()
        };
        method.validate().unwrap();
        for path in [
            "",
            ".",
            "..",
            "/tmp/script",
            "../script",
            "tests/../../script",
        ] {
            method.protect = vec![path.into()];
            assert!(method.validate().is_err(), "{path:?}");
        }
    }
}
