import assert from "node:assert/strict";
import { test } from "node:test";

import {
  activeWorkStatus,
  additionalEvidence,
  canApplyRevision,
  describeGoal,
  evaluationMode,
  excerptOutput,
  experimentTitle,
  formatChangeEvidence,
  formatRecordResult,
  hasBaseline,
  hasVerifiedImprovement,
  nonNumericTelemetry,
  shouldShowChart,
} from "./evaluation.ts";
import type { Method, RecordEntry, RunState } from "./types.ts";

function makeMethod(overrides: Partial<Method> = {}): Method {
  return {
    direction: "minimize",
    unit: "",
    target: null,
    setup: "",
    metric: "",
    checks: [],
    protect: [],
    rationale: "",
    samples: 3,
    warmups: 1,
    min_gain: 0,
    rubric: null,
    ...overrides,
  };
}

function makeRun(overrides: Partial<RunState> = {}): RunState {
  return {
    baseline: "rev-base",
    best: "rev-base",
    initial: null,
    score: null,
    baseline_evaluation: null,
    best_evaluation: null,
    status: "ready",
    count: 0,
    ...overrides,
  };
}

test("classifies evaluation modes and suppresses charts for nonnumeric runs", () => {
  const numeric = makeMethod({ metric: "cat score", unit: "ms" });
  const checksOnly = makeMethod({ checks: ["cargo test"] });
  const qualitative = makeMethod({
    rubric: {
      criteria: ["Actionable error messages"],
      instructions: "Inspect CLI",
    },
  });
  const checksAndRubric = makeMethod({
    checks: ["cargo test"],
    rubric: { criteria: ["Clear docs"] },
  });
  const hybrid = makeMethod({
    metric: "cat score",
    unit: "ms",
    checks: ["cargo test"],
    rubric: { criteria: ["No unsafe code"] },
  });

  assert.equal(evaluationMode(numeric), "numeric");
  assert.equal(shouldShowChart(numeric), true);

  assert.equal(evaluationMode(checksOnly), "checks");
  assert.equal(shouldShowChart(checksOnly), false);

  assert.equal(evaluationMode(qualitative), "qualitative");
  assert.equal(shouldShowChart(qualitative), false);

  assert.equal(evaluationMode(checksAndRubric), "checks+qualitative");
  assert.equal(shouldShowChart(checksAndRubric), false);

  assert.equal(evaluationMode(hybrid), "hybrid");
  assert.equal(shouldShowChart(hybrid), true);
});

test("describes plan goals cleanly across numeric, checks, rubric and hybrid modes", () => {
  assert.equal(
    describeGoal(makeMethod({ metric: "cat score", unit: "ms", target: 50 })),
    "Minimize ms · target 50",
  );
  assert.equal(
    describeGoal(
      makeMethod({ direction: "maximize", metric: "cat ops", unit: "ops/s" }),
    ),
    "Maximize ops/s",
  );
  assert.equal(
    describeGoal(makeMethod({ checks: ["npm test", "npm run lint"] })),
    "Pass all checks",
  );
  assert.equal(
    describeGoal(makeMethod({ rubric: { criteria: ["Clear error text"] } })),
    "Satisfy rubric",
  );
  assert.equal(
    describeGoal(
      makeMethod({
        checks: ["cargo test"],
        rubric: { criteria: ["Clear error text"] },
      }),
    ),
    "Pass all checks · satisfy rubric",
  );
  assert.equal(
    describeGoal(
      makeMethod({
        metric: "cat score",
        unit: "ms",
        target: 20,
        rubric: { criteria: ["No panics"] },
      }),
    ),
    "Minimize ms · target 20 · satisfy rubric",
  );
});

test("tracks baseline and gates apply for verified nonnumeric improvements", () => {
  const baselineOnly = makeRun({
    baseline: "rev-0",
    best: "rev-0",
    baseline_evaluation: {
      checks: {
        passed: 0,
        total: 2,
        results: [
          {
            command: "test a",
            passed: false,
            exit_code: 1,
            output: "failed a",
          },
          {
            command: "test b",
            passed: false,
            exit_code: 1,
            output: "failed b",
          },
        ],
      },
    },
    best_evaluation: {
      checks: {
        passed: 0,
        total: 2,
        results: [
          {
            command: "test a",
            passed: false,
            exit_code: 1,
            output: "failed a",
          },
          {
            command: "test b",
            passed: false,
            exit_code: 1,
            output: "failed b",
          },
        ],
      },
    },
  });

  assert.equal(hasBaseline(baselineOnly), true);
  assert.equal(hasVerifiedImprovement(baselineOnly), false);
  assert.equal(canApplyRevision(baselineOnly, "rev-0"), false);

  const checksImproved = makeRun({
    baseline: "rev-0",
    best: "rev-2",
    baseline_evaluation: baselineOnly.baseline_evaluation,
    best_evaluation: {
      checks: {
        passed: 2,
        total: 2,
        results: [
          { command: "test a", passed: true, exit_code: 0 },
          { command: "test b", passed: true, exit_code: 0 },
        ],
      },
    },
    status: "success",
  });

  assert.equal(hasVerifiedImprovement(checksImproved), true);
  assert.equal(canApplyRevision(checksImproved, "rev-2"), true);
  assert.equal(canApplyRevision(checksImproved, "rev-1"), false);
  assert.equal(canApplyRevision(checksImproved, false), false);
  assert.equal(
    canApplyRevision({ ...checksImproved, applied_revision: "rev-2" }, "rev-2"),
    false,
  );

  const qualitativeImproved = makeRun({
    baseline: "rev-0",
    best: "rev-3",
    baseline_evaluation: {
      qualitative: {
        satisfied: false,
        summary: "Baseline panics on invalid input",
        evidence: ["src/main.rs:12 unwrap()"],
      },
    },
    best_evaluation: {
      qualitative: {
        verdict: "improved",
        satisfied: true,
        summary: "All errors return structured messages",
        evidence: ["src/main.rs:15 returns anyhow::Error"],
      },
    },
    status: "success",
  });

  assert.equal(hasVerifiedImprovement(qualitativeImproved), true);
  assert.equal(canApplyRevision(qualitativeImproved, "rev-3"), true);
});

test("builds honest pass progress and evidence telemetry for checks-only runs", () => {
  const method = makeMethod({ checks: ["test a", "test b"] });
  const waiting = nonNumericTelemetry(makeRun({ status: "running" }), method);
  assert.equal(waiting.primary, "—");
  assert.equal(waiting.waitingMessage, "Running baseline checks…");
  assert.deepEqual(waiting.checks, []);

  const partial = nonNumericTelemetry(
    makeRun({
      baseline: "rev-0",
      best: "rev-1",
      baseline_evaluation: {
        checks: {
          passed: 0,
          total: 2,
          results: [
            {
              command: "test a",
              passed: false,
              exit_code: 1,
              output: "a failed",
            },
            {
              command: "test b",
              passed: false,
              exit_code: 1,
              output: "b failed",
            },
          ],
        },
      },
      best_evaluation: {
        checks: {
          passed: 1,
          total: 2,
          results: [
            { command: "test a", passed: true, exit_code: 0 },
            {
              command: "test b",
              passed: false,
              exit_code: 1,
              output: "b failed",
            },
          ],
        },
      },
    }),
    method,
  );

  assert.equal(partial.label, "Checks");
  assert.equal(partial.primary, "1/2");
  assert.equal(partial.primaryUnit, "passing");
  assert.equal(partial.delta, "+1 passing");
  assert.equal(partial.baseline, "0/2 passing");
  assert.equal(partial.checks.length, 2);
  assert.equal(partial.checks[0].passed, true);
  assert.equal(partial.checks[1].passed, false);
});

test("builds qualitative and combined telemetry without fake scores", () => {
  const qualMethod = makeMethod({
    rubric: { criteria: ["Actionable errors", "No panics"] },
  });
  const qualRun = makeRun({
    baseline: "rev-0",
    best: "rev-1",
    baseline_evaluation: {
      qualitative: {
        satisfied: false,
        summary: "Baseline has unwraps",
        criteria: [
          {
            criterion: "Actionable errors",
            met: false,
            evidence: "src/a.rs:4",
          },
          { criterion: "No panics", met: false, evidence: "src/a.rs:9" },
        ],
      },
    },
    best_evaluation: {
      qualitative: {
        verdict: "improved",
        satisfied: false,
        summary: "Errors improved; one unwrap remains",
        criteria: [
          { criterion: "Actionable errors", met: true, evidence: "src/a.rs:4" },
          { criterion: "No panics", met: false, evidence: "src/a.rs:9" },
        ],
      },
    },
  });

  const qualView = nonNumericTelemetry(qualRun, qualMethod);
  assert.equal(qualView.label, "Rubric");
  assert.equal(qualView.primary, "Unsatisfied");
  assert.equal(qualView.primaryUnit, "1/2 criteria");
  assert.equal(qualView.isTextState, true);
  assert.equal(qualView.delta, "Verified improvement");
  assert.equal(qualView.baseline, "0/2 criteria");
  assert.equal(
    qualView.qualitative?.summary,
    "Errors improved; one unwrap remains",
  );

  const combinedMethod = makeMethod({
    checks: ["cargo test"],
    rubric: { criteria: ["Actionable errors"] },
  });
  const combinedBlocked = nonNumericTelemetry(
    makeRun({
      baseline_evaluation: {
        checks: {
          passed: 0,
          total: 1,
          results: [{ command: "cargo test", passed: false, exit_code: 101 }],
        },
      },
      best_evaluation: {
        checks: {
          passed: 0,
          total: 1,
          results: [{ command: "cargo test", passed: false, exit_code: 101 }],
        },
      },
    }),
    combinedMethod,
  );
  assert.equal(combinedBlocked.primary, "0/1");
  assert.equal(combinedBlocked.primaryUnit, "checks passing");
  assert.equal(combinedBlocked.secondaryLabel, "Rubric");
  assert.equal(combinedBlocked.secondaryValue, "Pending checks");
});

test("formats iteration rows and change review evidence across all modes", () => {
  const numericMethod = makeMethod({ metric: "cat score", unit: "ms" });
  const numericRecord: RecordEntry = {
    id: 1,
    hypothesis: "Optimize hot loop",
    outcome: "improved",
    reading: { mean: 40 },
  };
  assert.equal(formatRecordResult(numericRecord, numericMethod), "40 ms");
  assert.equal(
    formatChangeEvidence(
      makeRun({ initial: { mean: 100 }, score: { mean: 40 }, best: "rev-1" }),
      numericMethod,
      "60.0%",
    ),
    "100 → 40 ms · 60.0% improvement",
  );

  const checksMethod = makeMethod({ checks: ["test a", "test b"] });
  const checkRecord: RecordEntry = {
    id: 1,
    hypothesis: "Fix parser",
    outcome: "improved",
    evaluation: {
      checks: {
        passed: 1,
        total: 2,
        results: [
          { command: "test a", passed: true, exit_code: 0 },
          { command: "test b", passed: false, exit_code: 1 },
        ],
      },
    },
  };
  assert.equal(formatRecordResult(checkRecord, checksMethod), "1/2 checks");
  assert.equal(
    formatChangeEvidence(
      makeRun({
        best: "rev-1",
        baseline_evaluation: {
          checks: { passed: 0, total: 2, results: [] },
        },
        best_evaluation: {
          checks: { passed: 2, total: 2, results: [] },
        },
      }),
      checksMethod,
      "—",
    ),
    "Checks 0/2 → 2/2 passing",
  );

  const qualMethod = makeMethod({ rubric: { criteria: ["A", "B"] } });
  const qualRecord: RecordEntry = {
    id: 2,
    hypothesis: "Refine error handling",
    outcome: "improved",
    evaluation: {
      qualitative: {
        verdict: "improved",
        satisfied: true,
        summary: "Both criteria met",
        criteria: [
          { criterion: "A", met: true, evidence: "src/a.rs" },
          { criterion: "B", met: true, evidence: "src/b.rs" },
        ],
      },
    },
  };
  assert.equal(formatRecordResult(qualRecord, qualMethod), "Satisfied");
  assert.equal(
    formatChangeEvidence(
      makeRun({
        best: "rev-2",
        baseline_evaluation: {
          qualitative: {
            satisfied: false,
            summary: "Baseline",
            criteria: [
              { criterion: "A", met: false, evidence: "src/a.rs" },
              { criterion: "B", met: false, evidence: "src/b.rs" },
            ],
          },
        },
        best_evaluation: qualRecord.evaluation,
      }),
      qualMethod,
      "—",
    ),
    "Rubric 0/2 → 2/2 criteria · satisfied",
  );

  const evidenceOnlyQual = formatChangeEvidence(
    makeRun({
      best: "rev-2",
      baseline_evaluation: {
        qualitative: {
          satisfied: false,
          summary: "Baseline",
          evidence: ["src/a.rs:1"],
        },
      },
      best_evaluation: {
        qualitative: {
          verdict: "improved",
          satisfied: true,
          summary: "Fixed",
          evidence: ["src/a.rs:2"],
        },
      },
    }),
    qualMethod,
    "—",
  );
  assert.equal(evidenceOnlyQual, "Rubric unsatisfied → satisfied");

  const hybridMethod = makeMethod({
    metric: "cat score",
    unit: "ms",
    checks: ["cargo test"],
    rubric: { criteria: ["No unsafe"] },
  });
  assert.equal(
    formatChangeEvidence(
      makeRun({
        best: "rev-2",
        initial: { mean: 100 },
        score: { mean: 60 },
        baseline_evaluation: {
          reading: { mean: 100 },
          checks: { passed: 1, total: 1, results: [] },
          qualitative: {
            satisfied: false,
            summary: "Unsafe block present",
            evidence: ["src/lib.rs:10"],
          },
        },
        best_evaluation: {
          reading: { mean: 60 },
          checks: { passed: 1, total: 1, results: [] },
          qualitative: {
            verdict: "improved",
            satisfied: true,
            summary: "Safe and faster",
            evidence: ["src/lib.rs:10"],
          },
        },
      }),
      hybridMethod,
      "40.0%",
    ),
    "100 → 60 ms · 40.0% improvement · Checks 1/1 passing · Rubric unsatisfied → satisfied",
  );
});

test("uses nonnumeric wording for active work and cleans evidence and output excerpts", () => {
  const numericMethod = makeMethod({ metric: "cat score", unit: "ms" });
  const checksMethod = makeMethod({ checks: ["cargo test"] });

  assert.deepEqual(
    activeWorkStatus(
      makeRun({
        status: "running",
        phase: "verification",
        baseline_evaluation: { checks: { passed: 0, total: 1, results: [] } },
      }),
      checksMethod,
    ),
    { title: "Preparing the next evaluation", state: "Verifying" },
  );

  assert.deepEqual(
    activeWorkStatus(
      makeRun({
        status: "running",
        phase: "verification",
        initial: { mean: 100 },
      }),
      numericMethod,
    ),
    { title: "Preparing the next measurement", state: "Measuring" },
  );

  assert.equal(
    excerptOutput("[truncated]\n  assertion failed: expected 2\nmore lines"),
    "assertion failed: expected 2",
  );
  assert.equal(excerptOutput("abcdefghij", 6), "abcde…");

  assert.deepEqual(
    additionalEvidence({
      satisfied: true,
      summary: "Done",
      criteria: [{ criterion: "No panics", met: true, evidence: "src/a.rs:5" }],
      evidence: ["src/a.rs:5", "cargo test passed cleanly"],
    }),
    ["cargo test passed cleanly"],
  );
});

test("live and completed experiments use the same short title", () => {
  const hypothesis =
    "Upgrade the light volume (shaders/light.wgsl) and raymarcher (shaders/render.wgsl) with early occlusion checks and depth marching";
  const idea = { title: "Adaptive light marching", hypothesis };
  assert.equal(
    experimentTitle({ hypothesis }),
    "Upgrade the light volume and raymarcher",
  );
  assert.equal(experimentTitle(idea), idea.title);
  assert.equal(
    activeWorkStatus(makeRun({ pending: { idea } }), makeMethod()).title,
    idea.title,
  );
});
