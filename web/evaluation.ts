import type {
  CheckResult,
  CheckSummary,
  Evaluation,
  Method,
  QualitativeAssessment,
  RecordEntry,
  RunState,
} from "./types.ts";

export type EvaluationMode =
  | "numeric"
  | "checks"
  | "qualitative"
  | "checks+qualitative"
  | "hybrid";

export interface NonNumericTelemetry {
  label: string;
  primary: string;
  primaryUnit: string;
  isTextState: boolean;
  delta: string;
  baseline: string;
  target: string;
  secondaryLabel?: string;
  secondaryValue?: string;
  waitingMessage: string;
  checks: CheckResult[];
  qualitative: QualitativeAssessment | null;
}

export function formatNumber(value?: number | null): string {
  return value == null
    ? "—"
    : value.toLocaleString("en-US", { maximumSignificantDigits: 6 });
}

export function hasMetric(method: Method): boolean {
  return method.metric.trim().length > 0;
}

export function hasChecks(method: Method): boolean {
  return method.checks.length > 0;
}

export function hasRubric(method: Method): boolean {
  return Boolean(method.rubric && method.rubric.criteria.length > 0);
}

export function evaluationMode(method: Method): EvaluationMode {
  const metric = hasMetric(method);
  const checks = hasChecks(method);
  const rubric = hasRubric(method);

  if (metric && rubric) {
    return "hybrid";
  }

  if (metric) {
    return "numeric";
  }

  if (checks && rubric) {
    return "checks+qualitative";
  }

  if (checks) {
    return "checks";
  }

  if (rubric) {
    return "qualitative";
  }

  return "numeric";
}

export function shouldShowChart(method: Method): boolean {
  return hasMetric(method);
}

export function baselineEvaluation(run: RunState): Evaluation | null {
  if (run.baseline_evaluation) {
    return run.baseline_evaluation;
  }

  if (run.initial) {
    return { reading: run.initial };
  }

  return null;
}

export function bestEvaluation(run: RunState): Evaluation | null {
  if (run.best_evaluation) {
    return run.best_evaluation;
  }

  if (run.score) {
    return { reading: run.score };
  }

  return null;
}

export function recordEvaluation(record: RecordEntry): Evaluation | null {
  if (record.evaluation) {
    return record.evaluation;
  }

  if (record.reading) {
    return { reading: record.reading };
  }

  return null;
}

export function hasBaseline(run: RunState): boolean {
  return baselineEvaluation(run) !== null;
}

export function hasVerifiedImprovement(run: RunState): boolean {
  if (!run.best || !hasBaseline(run) || !bestEvaluation(run)) {
    return false;
  }

  if (run.baseline && run.best === run.baseline) {
    return false;
  }

  return true;
}

export function canApplyRevision(
  run: RunState,
  revision?: string | false,
): boolean {
  if (!revision || run.best !== revision || run.applied_revision === revision) {
    return false;
  }

  return hasVerifiedImprovement(run);
}

export function describeGoal(method: Method): string {
  const metric = hasMetric(method);
  const checks = hasChecks(method);
  const rubric = hasRubric(method);

  if (metric) {
    const direction = method.direction === "maximize" ? "Maximize" : "Minimize";
    const lead = method.unit ? `${direction} ${method.unit}` : direction;
    const target =
      method.target != null ? ` · target ${formatNumber(method.target)}` : "";

    return rubric ? `${lead}${target} · satisfy rubric` : `${lead}${target}`;
  }

  if (checks && rubric) {
    return "Pass all checks · satisfy rubric";
  }

  if (checks) {
    return "Pass all checks";
  }

  if (rubric) {
    return "Satisfy rubric";
  }

  return "—";
}

export function criteriaProgress(
  qualitative?: QualitativeAssessment | null,
): { met: number; total: number } | null {
  const items = qualitative?.criteria;

  if (!items || items.length === 0) {
    return null;
  }

  const met = items.filter((item) => item.met).length;

  return { met, total: items.length };
}

export function formatQualitativeCompact(
  qualitative?: QualitativeAssessment | null,
): string {
  if (!qualitative) {
    return "—";
  }

  const progress = criteriaProgress(qualitative);

  if (qualitative.satisfied) {
    return progress
      ? `Satisfied (${progress.met}/${progress.total})`
      : "Satisfied";
  }

  if (progress) {
    return `${progress.met}/${progress.total} criteria`;
  }

  return "Unsatisfied";
}

export function formatChecksProgress(checks?: CheckSummary | null): string {
  if (!checks) {
    return "—";
  }

  return `${checks.passed}/${checks.total} passing`;
}

function formatReading(mean: number, unit: string): string {
  const formatted = formatNumber(mean);

  return unit ? `${formatted} ${unit}` : formatted;
}

export function formatRecordResult(
  record: RecordEntry,
  method: Method,
): string {
  const evaluation = recordEvaluation(record);
  const reading = record.reading ?? evaluation?.reading ?? null;
  const checks = evaluation?.checks ?? null;
  const qualitative = evaluation?.qualitative ?? null;

  if (hasMetric(method)) {
    const numeric = reading ? formatReading(reading.mean, method.unit) : "";

    if (!hasRubric(method)) {
      if (numeric) {
        return numeric;
      }

      if (checks && checks.passed < checks.total) {
        return `${checks.passed}/${checks.total} checks`;
      }

      return "—";
    }

    const parts: string[] = [];

    if (numeric) {
      parts.push(numeric);
    }

    if (qualitative) {
      const progress = criteriaProgress(qualitative);
      parts.push(
        qualitative.satisfied
          ? "satisfied"
          : progress
            ? `${progress.met}/${progress.total}`
            : "unsatisfied",
      );
    } else if (checks && checks.passed < checks.total) {
      parts.push(`${checks.passed}/${checks.total} checks`);
    }

    return parts.join(" · ") || "—";
  }

  if (hasChecks(method) && !hasRubric(method)) {
    return checks ? `${checks.passed}/${checks.total} checks` : "—";
  }

  if (!hasChecks(method) && hasRubric(method)) {
    if (!qualitative) {
      return "—";
    }

    if (qualitative.satisfied) {
      return "Satisfied";
    }

    const progress = criteriaProgress(qualitative);

    return progress
      ? `${progress.met}/${progress.total} criteria`
      : "Unsatisfied";
  }

  if (checks && checks.passed < checks.total && !qualitative) {
    return `${checks.passed}/${checks.total} checks`;
  }

  const parts: string[] = [];

  if (checks) {
    parts.push(`${checks.passed}/${checks.total}`);
  }

  if (qualitative) {
    const progress = criteriaProgress(qualitative);
    parts.push(
      qualitative.satisfied
        ? "satisfied"
        : progress
          ? `${progress.met}/${progress.total}`
          : "unsatisfied",
    );
  }

  return parts.join(" · ") || "—";
}

function formatNumericEvidence(
  run: RunState,
  method: Method,
  gain?: string,
): string {
  const unit = method.unit ? ` ${method.unit}` : "";
  const delta = gain && gain !== "—" ? ` · ${gain} improvement` : "";

  return `${formatNumber(run.initial?.mean)} → ${formatNumber(run.score?.mean)}${unit}${delta}`;
}

export function formatChangeEvidence(
  run: RunState,
  method: Method,
  gain?: string,
): string {
  if (hasMetric(method) && !hasRubric(method)) {
    return formatNumericEvidence(run, method, gain);
  }

  const baseEval = baselineEvaluation(run);
  const bestEval = bestEvaluation(run);
  const parts: string[] = [];

  if (hasMetric(method)) {
    parts.push(formatNumericEvidence(run, method, gain));
  }

  if (hasChecks(method)) {
    const baseChecks = baseEval?.checks;
    const bestChecks = bestEval?.checks;

    if (baseChecks && bestChecks) {
      if (
        baseChecks.passed !== bestChecks.passed ||
        baseChecks.total !== bestChecks.total
      ) {
        parts.push(
          `Checks ${baseChecks.passed}/${baseChecks.total} → ${bestChecks.passed}/${bestChecks.total} passing`,
        );
      } else {
        parts.push(`Checks ${bestChecks.passed}/${bestChecks.total} passing`);
      }
    } else if (bestChecks) {
      parts.push(`Checks ${bestChecks.passed}/${bestChecks.total} passing`);
    }
  }

  if (hasRubric(method)) {
    const baseQual = baseEval?.qualitative;
    const bestQual = bestEval?.qualitative;

    if (bestQual) {
      const baseCrit = criteriaProgress(baseQual);
      const bestCrit = criteriaProgress(bestQual);

      if (baseCrit && bestCrit) {
        const state = bestQual.satisfied
          ? "satisfied"
          : (bestQual.verdict ?? "unsatisfied");
        parts.push(
          `Rubric ${baseCrit.met}/${baseCrit.total} → ${bestCrit.met}/${bestCrit.total} criteria · ${state}`,
        );
      } else if (baseQual && baseQual.satisfied !== bestQual.satisfied) {
        parts.push(
          `Rubric ${baseQual.satisfied ? "satisfied" : "unsatisfied"} → ${bestQual.satisfied ? "satisfied" : "unsatisfied"}`,
        );
      } else if (bestQual.satisfied) {
        parts.push("Rubric satisfied");
      } else if (bestQual.verdict) {
        parts.push(`Rubric ${bestQual.verdict}`);
      } else {
        parts.push("Rubric unsatisfied");
      }
    }
  }

  return parts.join(" · ") || "Verified improvement";
}

export function nonNumericTelemetry(
  run: RunState,
  method: Method,
): NonNumericTelemetry {
  const mode = evaluationMode(method);
  const baseEval = baselineEvaluation(run);
  const bestEval = bestEvaluation(run);
  const baseChecks = baseEval?.checks ?? null;
  const bestChecks = bestEval?.checks ?? null;
  const baseQual = baseEval?.qualitative ?? null;
  const bestQual = bestEval?.qualitative ?? null;
  const bestCrit = criteriaProgress(bestQual);
  const isRunning = run.status === "running";

  if (mode === "checks") {
    const delta =
      baseChecks && bestChecks && bestChecks.passed > baseChecks.passed
        ? `+${bestChecks.passed - baseChecks.passed} passing`
        : "";

    return {
      label: "Checks",
      primary: bestChecks ? `${bestChecks.passed}/${bestChecks.total}` : "—",
      primaryUnit: bestChecks ? "passing" : "",
      isTextState: false,
      delta,
      baseline: formatChecksProgress(baseChecks),
      target: "All passing",
      waitingMessage: isRunning
        ? "Running baseline checks…"
        : "Waiting for baseline",
      checks: bestChecks?.results ?? [],
      qualitative: null,
    };
  }

  if (mode === "qualitative") {
    return {
      label: "Rubric",
      primary: bestQual
        ? bestQual.satisfied
          ? "Satisfied"
          : "Unsatisfied"
        : "—",
      primaryUnit: bestCrit ? `${bestCrit.met}/${bestCrit.total} criteria` : "",
      isTextState: Boolean(bestQual),
      delta: bestQual?.verdict === "improved" ? "Verified improvement" : "",
      baseline: formatQualitativeCompact(baseQual),
      target: "All criteria met",
      waitingMessage: isRunning
        ? "Evaluating baseline…"
        : "Waiting for baseline",
      checks: [],
      qualitative: bestQual,
    };
  }

  const checksIncomplete = Boolean(
    bestChecks && bestChecks.passed < bestChecks.total,
  );
  const primaryShowsChecks =
    checksIncomplete || (!bestQual && Boolean(bestChecks));
  const primary =
    primaryShowsChecks && bestChecks
      ? `${bestChecks.passed}/${bestChecks.total}`
      : bestQual
        ? bestQual.satisfied
          ? "Satisfied"
          : "Unsatisfied"
        : "—";
  const primaryUnit =
    primaryShowsChecks && bestChecks
      ? "checks passing"
      : bestCrit
        ? `${bestCrit.met}/${bestCrit.total} criteria`
        : "";
  const delta =
    bestQual?.verdict === "improved"
      ? "Verified improvement"
      : baseChecks && bestChecks && bestChecks.passed > baseChecks.passed
        ? `+${bestChecks.passed - baseChecks.passed} passing`
        : "";
  const baselineParts = [
    baseChecks ? `${baseChecks.passed}/${baseChecks.total} checks` : "",
    baseQual ? formatQualitativeCompact(baseQual) : "",
  ].filter(Boolean);

  return {
    label: "Evaluation",
    primary,
    primaryUnit,
    isTextState: !primaryShowsChecks && Boolean(bestQual),
    delta,
    baseline: baselineParts.join(" · ") || "—",
    target: "All checks & rubric",
    secondaryLabel: primaryShowsChecks
      ? "Rubric"
      : bestChecks
        ? "Checks"
        : undefined,
    secondaryValue: primaryShowsChecks
      ? bestQual
        ? formatQualitativeCompact(bestQual)
        : "Pending checks"
      : bestChecks
        ? formatChecksProgress(bestChecks)
        : undefined,
    waitingMessage: isRunning ? "Evaluating baseline…" : "Waiting for baseline",
    checks: bestChecks?.results ?? [],
    qualitative: bestQual,
  };
}

export function experimentTitle(idea: { title?: string; hypothesis: string }) {
  const maxWords = 7;
  const maxCharacters = 60;
  const label = idea.title?.trim() || idea.hypothesis.trim();

  if (label.length <= maxCharacters && label.split(/\s+/).length <= maxWords) {
    return label;
  }

  const [phrase] = label
    .replace(/\s*\([^)]*\)/g, "")
    .split(/[,;:]|\s+(?:with|by|using|to|so that|in)\s+/i);
  const phraseWords = (phrase.trim() || label).split(/\s+/);
  const conjunction = phraseWords.indexOf("and");
  const words = phraseWords.slice(
    0,
    phraseWords.length > maxWords && conjunction > 1 && conjunction < maxWords
      ? conjunction
      : maxWords,
  );

  return Array.from(words.join(" "))
    .slice(0, maxCharacters)
    .join("")
    .replace(/\s+(and|the|of|for|a)$/i, "");
}

export function activeWorkStatus(
  run: RunState,
  method: Method,
): { title: string; state: string } {
  const metric = hasMetric(method);
  const title =
    (run.pending && experimentTitle(run.pending.idea)) ||
    (run.phase === "orchestrator"
      ? "Choosing the next change"
      : hasBaseline(run)
        ? metric
          ? "Preparing the next measurement"
          : "Preparing the next evaluation"
        : "Establishing the baseline");
  const state =
    run.status === "running"
      ? run.phase === "verification"
        ? metric
          ? "Measuring"
          : "Verifying"
        : run.phase === "orchestrator"
          ? "Planning"
          : "Running"
      : "Pending";

  return { title, state };
}

export function excerptOutput(output?: string, maxLength = 140): string {
  if (!output) {
    return "";
  }

  const lines = output
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line.length > 0 && line !== "[truncated]");
  const first = lines[0] ?? "";

  if (first.length <= maxLength) {
    return first;
  }

  return first.slice(0, maxLength - 1).trimEnd() + "…";
}

export function additionalEvidence(
  qualitative?: QualitativeAssessment | null,
): string[] {
  const items = qualitative?.evidence ?? [];

  if (!items.length) {
    return [];
  }

  const criterionEvidence = new Set(
    (qualitative?.criteria ?? []).map((item) => item.evidence.trim()),
  );

  return items.filter((entry) => !criterionEvidence.has(entry.trim()));
}
