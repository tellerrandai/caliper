use anyhow::Error;
use serde::{Deserialize, Serialize};
use serde_json::{Value, json};
use std::fmt;
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum ErrorCode {
    InvalidArguments,
    InteractiveUnsupported,
    NotInRepo,
    InvalidPlan,
    InvalidBudget,
    ApprovalRequired,
    PlanDigestMismatch,
    NotInitialized,
    AlreadyInitialized,
    AlreadyRunning,
    NotRunning,
    InvalidState,
    PendingExperiment,
    Busy,
    NoImprovement,
    DirtyWorkingTree,
    HeadMoved,
    BestRevisionChanged,
    WaitTimeout,
    ProviderError,
    RuntimeError,
}

impl ErrorCode {
    pub const fn as_str(self) -> &'static str {
        match self {
            Self::InvalidArguments => "invalid_arguments",
            Self::InteractiveUnsupported => "interactive_unsupported",
            Self::NotInRepo => "not_in_repo",
            Self::InvalidPlan => "invalid_plan",
            Self::InvalidBudget => "invalid_budget",
            Self::ApprovalRequired => "approval_required",
            Self::PlanDigestMismatch => "plan_digest_mismatch",
            Self::NotInitialized => "not_initialized",
            Self::AlreadyInitialized => "already_initialized",
            Self::AlreadyRunning => "already_running",
            Self::NotRunning => "not_running",
            Self::InvalidState => "invalid_state",
            Self::PendingExperiment => "pending_experiment",
            Self::Busy => "busy",
            Self::NoImprovement => "no_improvement",
            Self::DirtyWorkingTree => "dirty_working_tree",
            Self::HeadMoved => "head_moved",
            Self::BestRevisionChanged => "best_revision_changed",
            Self::WaitTimeout => "wait_timeout",
            Self::ProviderError => "provider_error",
            Self::RuntimeError => "runtime_error",
        }
    }

    pub const fn exit_code(self) -> i32 {
        match self {
            Self::InvalidArguments
            | Self::InteractiveUnsupported
            | Self::NotInRepo
            | Self::InvalidPlan
            | Self::InvalidBudget => 2,
            Self::ApprovalRequired | Self::PlanDigestMismatch => 3,
            Self::NotInitialized
            | Self::AlreadyInitialized
            | Self::AlreadyRunning
            | Self::NotRunning
            | Self::InvalidState
            | Self::PendingExperiment => 4,
            Self::Busy => 5,
            Self::NoImprovement
            | Self::DirtyWorkingTree
            | Self::HeadMoved
            | Self::BestRevisionChanged => 6,
            Self::WaitTimeout => 7,
            Self::ProviderError | Self::RuntimeError => 1,
        }
    }
}

#[derive(Debug, Clone)]
pub struct CliError {
    pub code: ErrorCode,
    pub message: String,
    pub retryable: bool,
    pub hint: Option<String>,
    pub details: Option<Value>,
}

impl CliError {
    pub fn new(code: ErrorCode, message: impl Into<String>) -> Self {
        Self {
            code,
            message: message.into(),
            retryable: false,
            hint: None,
            details: None,
        }
    }

    pub fn retryable(mut self, retryable: bool) -> Self {
        self.retryable = retryable;
        self
    }

    pub fn hint(mut self, hint: impl Into<String>) -> Self {
        self.hint = Some(hint.into());
        self
    }

    pub fn details(mut self, details: Value) -> Self {
        self.details = Some(details);
        self
    }

    pub fn interactive_unsupported(command: &str) -> Self {
        Self::new(
            ErrorCode::InteractiveUnsupported,
            format!("`looper {command}` is interactive and cannot be used with --json"),
        )
        .hint("Use noninteractive actions such as `status`, `start`, `pause`, `resume`, `stop`, `results`, or `events`.")
    }

    pub fn approval_required(current_digest: &str, approved_digest: &str, status: &str) -> Self {
        Self::new(
            ErrorCode::ApprovalRequired,
            "Review plan.json with looper plan, then run looper approve",
        )
        .hint(format!(
            "Review with `looper plan --json`, then explicitly approve with `looper approve {current_digest}`."
        ))
        .details(json!({
            "plan_digest": current_digest,
            "approved_digest": (!approved_digest.is_empty()).then_some(approved_digest),
            "status": status,
        }))
    }

    pub fn plan_digest_mismatch(expected: &str, actual: &str) -> Self {
        Self::new(
            ErrorCode::PlanDigestMismatch,
            "Plan digest does not match the current plan",
        )
        .hint("Run `looper plan --json` to inspect the latest plan and digest.")
        .details(json!({
            "expected_digest": expected,
            "actual_digest": actual,
        }))
    }

    pub fn already_running(worker: i32) -> Self {
        Self::new(ErrorCode::AlreadyRunning, "A Looper worker is already active")
            .retryable(true)
            .hint("Inspect progress with `looper status --json` or `looper events --follow`, or stop with `looper pause` / `looper stop`.")
            .details(json!({ "worker": worker }))
    }

    pub fn not_running(status: &str) -> Self {
        Self::new(ErrorCode::NotRunning, "No active worker").details(json!({ "status": status }))
    }

    pub fn invalid_state(message: impl Into<String>, status: &str, hint: Option<String>) -> Self {
        let mut err =
            Self::new(ErrorCode::InvalidState, message).details(json!({ "status": status }));
        if let Some(hint) = hint {
            err = err.hint(hint);
        }
        err
    }

    pub fn wait_timeout(message: impl Into<String>, status: Option<&str>) -> Self {
        let mut err = Self::new(ErrorCode::WaitTimeout, message).retryable(true);
        if let Some(status) = status {
            err = err.details(json!({ "status": status }));
        }
        err
    }
}

impl fmt::Display for CliError {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        f.write_str(&self.message)
    }
}

impl std::error::Error for CliError {}

#[derive(Debug, Clone, Serialize, Deserialize, PartialEq)]
pub struct StructuredError {
    pub error: String,
    pub code: String,
    pub retryable: bool,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub hint: Option<String>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub details: Option<Value>,
    pub exit_code: i32,
}

impl From<&CliError> for StructuredError {
    fn from(err: &CliError) -> Self {
        Self {
            error: err.message.clone(),
            code: err.code.as_str().into(),
            retryable: err.retryable,
            hint: err.hint.clone(),
            details: err.details.clone(),
            exit_code: err.code.exit_code(),
        }
    }
}

pub fn clap_error(error: &clap::Error) -> StructuredError {
    StructuredError {
        error: error.to_string().trim().to_owned(),
        code: ErrorCode::InvalidArguments.as_str().into(),
        retryable: false,
        hint: Some("Run `looper --help` to see valid commands and flags.".into()),
        details: None,
        exit_code: ErrorCode::InvalidArguments.exit_code(),
    }
}

pub fn classify_error(error: &Error) -> StructuredError {
    for cause in error.chain() {
        if let Some(cli) = cause.downcast_ref::<CliError>() {
            return StructuredError::from(cli);
        }
    }
    let message = format!("{error:#}");
    let (code, retryable, hint) = if message.contains("Review plan.json with looper plan") {
        (
            ErrorCode::ApprovalRequired,
            false,
            Some(
                "Review with `looper plan --json`, then approve explicitly with `looper approve <digest>`.",
            ),
        )
    } else if message.contains("Plan changed since review") {
        (
            ErrorCode::PlanDigestMismatch,
            false,
            Some("Run `looper plan --json` to inspect the updated plan and digest."),
        )
    } else if message.contains("Initialize with looper init first") {
        (
            ErrorCode::NotInitialized,
            false,
            Some("Initialize an objective with `looper init <objective> ...`."),
        )
    } else if message.contains("An objective already exists") {
        (
            ErrorCode::AlreadyInitialized,
            false,
            Some(
                "Inspect the active objective with `looper status --json` or retire it with `looper archive`.",
            ),
        )
    } else if message.contains("Another Looper operation is active") {
        (
            ErrorCode::Busy,
            true,
            Some("Wait for the active operation to finish or check `looper status --json`."),
        )
    } else if message.contains("No active worker") {
        (ErrorCode::NotRunning, false, None)
    } else if message.contains("pending experiment") {
        (
            ErrorCode::PendingExperiment,
            false,
            Some("Continue the pending experiment with `looper resume` first."),
        )
    } else if message.contains("Run Looper inside a Git repository") {
        (ErrorCode::NotInRepo, false, None)
    } else if message.contains("Invalid budget") {
        (ErrorCode::InvalidBudget, false, None)
    } else if message.contains("Empty objective")
        || message.contains("Missing metric command")
        || message.contains("Invalid sample or warmup count")
        || message.contains("Invalid threshold")
        || message.contains("Use repository-relative protected paths")
        || message.contains("Explain benchmark changes in rationale")
    {
        (ErrorCode::InvalidPlan, false, None)
    } else if message.contains("No verified improvement") {
        (ErrorCode::NoImprovement, false, None)
    } else if message.contains("Working tree must be clean") {
        (
            ErrorCode::DirtyWorkingTree,
            false,
            Some("Commit or stash local working tree changes before running `looper apply`."),
        )
    } else if message.contains("HEAD moved since initialization") {
        (ErrorCode::HeadMoved, false, None)
    } else if message.contains("Best revision changed") {
        (
            ErrorCode::BestRevisionChanged,
            false,
            Some(
                "Review the latest diff with `looper diff` or `looper results --include-diff` before applying.",
            ),
        )
    } else if message.contains("Provider error:")
        || message.contains("Provider returned no response")
        || message.contains("OpenCode error:")
        || message.contains("did not complete")
        || message.contains("provider/model")
    {
        (ErrorCode::ProviderError, true, None)
    } else {
        (ErrorCode::RuntimeError, false, None)
    };
    StructuredError {
        error: message,
        code: code.as_str().into(),
        retryable,
        hint: hint.map(str::to_owned),
        details: None,
        exit_code: code.exit_code(),
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn classifies_typed_and_legacy_errors_consistently() {
        let approval = classify_error(&anyhow::anyhow!(
            "Review plan.json with looper plan, then run looper approve"
        ));
        assert_eq!(approval.code, "approval_required");
        assert_eq!(approval.exit_code, 3);
        assert!(!approval.retryable);

        let busy = classify_error(&anyhow::anyhow!("Another Looper operation is active"));
        assert_eq!(busy.code, "busy");
        assert_eq!(busy.exit_code, 5);
        assert!(busy.retryable);

        let typed = classify_error(&Error::from(CliError::already_running(42)));
        assert_eq!(typed.code, "already_running");
        assert_eq!(typed.exit_code, 4);
        assert!(typed.retryable);
        assert_eq!(typed.details.unwrap()["worker"], 42);

        let dirty = classify_error(&anyhow::anyhow!("Working tree must be clean"));
        assert_eq!(dirty.code, "dirty_working_tree");
        assert_eq!(dirty.exit_code, 6);
    }
}
