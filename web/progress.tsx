import { createMemo, For, Show } from "solid-js";

import {
  additionalEvidence,
  baselineEvaluation,
  bestEvaluation,
  hasBaseline,
  hasVerifiedImprovement,
} from "./evaluation.ts";
import type { Evaluation, Method, RunState } from "./types.ts";

type RequirementKind = "check" | "criterion";

type RequirementState = "kept" | "gained" | "lost" | "outstanding" | "pending";

interface Requirement {
  key: string;
  kind: RequirementKind;
  name: string;
  description: string;
  state: RequirementState;
  wasMet: boolean | null;
  evidence: string;
}

interface RequirementResult {
  isMet: boolean;
  evidence: string;
}

const STATE_ORDER: RequirementState[] = [
  "kept",
  "gained",
  "lost",
  "outstanding",
  "pending",
];

const LABEL_BY_STATE_BY_KIND: Record<
  RequirementKind,
  Record<RequirementState, string>
> = {
  check: {
    kept: "Passing",
    gained: "Now passing",
    lost: "Now failing",
    outstanding: "Failing",
    pending: "Not run",
  },
  criterion: {
    kept: "Met",
    gained: "Newly met",
    lost: "No longer met",
    outstanding: "Unmet",
    pending: "Not assessed",
  },
};

const KIND_LABEL_BY_KIND: Record<RequirementKind, string> = {
  check: "Check",
  criterion: "Rubric",
};

function getUniqueKeys(groups: string[][]): string[] {
  return [
    ...new Set(
      groups
        .flat()
        .map((key) => key.trim())
        .filter(Boolean),
    ),
  ];
}

function getCheckResults(
  maybeEvaluation: Evaluation | null,
): Map<string, RequirementResult> {
  return new Map(
    (maybeEvaluation?.checks?.results ?? []).map((check) => [
      check.command.trim(),
      {
        isMet: check.passed,
        evidence:
          check.output?.trim() ||
          (check.exit_code == null
            ? ""
            : `Exited with code ${check.exit_code}`),
      },
    ]),
  );
}

function getCriterionResults(
  maybeEvaluation: Evaluation | null,
): Map<string, RequirementResult> {
  return new Map(
    (maybeEvaluation?.qualitative?.criteria ?? []).map((criterion) => [
      criterion.criterion.trim(),
      { isMet: criterion.met, evidence: criterion.evidence?.trim() ?? "" },
    ]),
  );
}

function getState(
  maybeBaseline: RequirementResult | undefined,
  maybeBest: RequirementResult | undefined,
): RequirementState {
  if (!maybeBest) {
    return "pending";
  }

  if (maybeBest.isMet) {
    return maybeBaseline?.isMet === false ? "gained" : "kept";
  }

  return maybeBaseline?.isMet ? "lost" : "outstanding";
}

function getRequirements(
  kind: RequirementKind,
  keys: string[],
  baselineResults: Map<string, RequirementResult>,
  bestResults: Map<string, RequirementResult>,
): Requirement[] {
  return keys.map((key) => {
    const maybeBaseline = baselineResults.get(key);
    const maybeBest = bestResults.get(key);
    const [name = key] = kind === "criterion" ? key.split(": ") : [key];

    return {
      key: `${kind}:${key}`,
      kind,
      name,
      description: kind === "criterion" && name !== key ? key : "",
      state: getState(maybeBaseline, maybeBest),
      wasMet: maybeBaseline?.isMet ?? null,
      evidence: maybeBest?.evidence ?? "",
    };
  });
}

function getAllRequirements(run: RunState, method: Method): Requirement[] {
  const maybeBaselineEvaluation = baselineEvaluation(run);
  const maybeBestEvaluation =
    bestEvaluation(run) ?? maybeBaselineEvaluation ?? null;
  const checks = getRequirements(
    "check",
    getUniqueKeys([
      method.checks ?? [],
      (maybeBestEvaluation?.checks?.results ?? []).map(
        (check) => check.command,
      ),
    ]),
    getCheckResults(maybeBaselineEvaluation),
    getCheckResults(maybeBestEvaluation),
  );
  const criteria = getRequirements(
    "criterion",
    getUniqueKeys([
      method.rubric?.criteria ?? [],
      (maybeBestEvaluation?.qualitative?.criteria ?? []).map(
        (criterion) => criterion.criterion,
      ),
    ]),
    getCriterionResults(maybeBaselineEvaluation),
    getCriterionResults(maybeBestEvaluation),
  );

  return [...checks, ...criteria];
}

function countBy(
  requirements: Requirement[],
  states: RequirementState[],
): number {
  return requirements.filter((requirement) =>
    states.includes(requirement.state),
  ).length;
}

function pluralize(count: number, singular: string, plural: string): string {
  return `${count} ${count === 1 ? singular : plural}`;
}

function getHeadline(
  requirements: Requirement[],
  isBaselineReady: boolean,
  isRunning: boolean,
): string {
  if (requirements.length === 0) {
    return "Nothing to verify";
  }

  if (!isBaselineReady) {
    return isRunning ? "Evaluating the starting point" : "Waiting for baseline";
  }

  const remainingCount = countBy(requirements, [
    "outstanding",
    "lost",
    "pending",
  ]);

  if (remainingCount === 0) {
    return "Every requirement is met";
  }

  return `${pluralize(remainingCount, "requirement", "requirements")} left`;
}

function getSummary(
  requirements: Requirement[],
  isBaselineReady: boolean,
  isImproved: boolean,
): string {
  if (requirements.length === 0) {
    return "This method defines no checks or rubric criteria, so progress can only be read from iterations.";
  }

  if (!isBaselineReady) {
    return "Checking the original revision establishes the baseline.";
  }

  const gainedCount = countBy(requirements, ["gained"]);
  const lostCount = countBy(requirements, ["lost"]);
  const metCount = countBy(requirements, ["kept", "gained"]);
  const parts = [
    `${metCount} of ${requirements.length} met`,
    gainedCount > 0 ? `${gainedCount} newly met` : "",
    lostCount > 0 ? `${lostCount} lost` : "",
    isImproved && gainedCount === 0 ? "verified improvement" : "",
  ].filter(Boolean);

  return parts.join(" · ");
}

function isMetState(state: RequirementState): boolean {
  return state === "kept" || state === "gained";
}

function Track(props: {
  label: string;
  requirements: Requirement[];
  isBaseline: boolean;
}) {
  const metCount = () =>
    props.requirements.filter((requirement) =>
      props.isBaseline ? requirement.wasMet : isMetState(requirement.state),
    ).length;

  return (
    <div class="progress-track">
      <span class="progress-track-label">{props.label}</span>
      <div class="progress-segments" aria-hidden="true">
        <For each={props.requirements}>
          {(requirement) => (
            <i
              data-state={
                props.isBaseline
                  ? requirement.wasMet
                    ? "kept"
                    : "empty"
                  : requirement.state
              }
              title={requirement.name}
            />
          )}
        </For>
      </div>
      <span class="progress-track-count">
        {metCount()}/{props.requirements.length}
      </span>
    </div>
  );
}

function RequirementRow(props: { requirement: Requirement }) {
  const hasDetail = () =>
    Boolean(props.requirement.description || props.requirement.evidence);

  return (
    <details
      class="progress-item"
      data-kind={props.requirement.kind}
      data-state={props.requirement.state}
    >
      <summary>
        <span class="progress-item-mark" aria-hidden="true" />
        <span class="progress-item-name">
          <b>{props.requirement.name}</b>
          <small>{KIND_LABEL_BY_KIND[props.requirement.kind]}</small>
        </span>
        <span class="progress-item-state">
          {
            LABEL_BY_STATE_BY_KIND[props.requirement.kind][
              props.requirement.state
            ]
          }
        </span>
      </summary>
      <div class="progress-item-body">
        <Show when={props.requirement.description}>
          <p>{props.requirement.description}</p>
        </Show>
        <Show when={props.requirement.wasMet !== null}>
          <p class="progress-item-history">
            {"At baseline · " +
              (props.requirement.wasMet
                ? LABEL_BY_STATE_BY_KIND[props.requirement.kind].kept
                : LABEL_BY_STATE_BY_KIND[props.requirement.kind].outstanding
              ).toLowerCase()}
          </p>
        </Show>
        <Show
          when={hasDetail()}
          fallback={<p>No evidence was recorded for this requirement.</p>}
        >
          <Show when={props.requirement.evidence}>
            {(evidence) =>
              props.requirement.kind === "check" ? (
                <pre>{evidence()}</pre>
              ) : (
                <p>{evidence()}</p>
              )
            }
          </Show>
        </Show>
      </div>
    </details>
  );
}

function Group(props: {
  title: string;
  requirements: Requirement[];
  emptyMessage: string;
}) {
  return (
    <section class="progress-group" aria-label={props.title}>
      <h3>
        {props.title}
        <span>{props.requirements.length}</span>
      </h3>
      <Show
        when={props.requirements.length > 0}
        fallback={<p class="progress-empty">{props.emptyMessage}</p>}
      >
        <div class="progress-list">
          <For each={props.requirements}>
            {(requirement) => <RequirementRow requirement={requirement} />}
          </For>
        </div>
      </Show>
    </section>
  );
}

export function Progress(props: { run: RunState; method: Method }) {
  const requirements = createMemo(
    () => getAllRequirements(props.run, props.method),
    {
      equals: (left, right) => JSON.stringify(left) === JSON.stringify(right),
    },
  );
  const orderedRequirements = createMemo(() =>
    requirements().toSorted(
      (left, right) =>
        STATE_ORDER.indexOf(left.state) - STATE_ORDER.indexOf(right.state),
    ),
  );
  const isBaselineReady = () => hasBaseline(props.run);
  const isRunning = () => props.run.status === "running";
  const maybeQualitative = () => bestEvaluation(props.run)?.qualitative ?? null;
  const outstanding = () =>
    orderedRequirements().filter(
      (requirement) => !isMetState(requirement.state),
    );
  const met = () =>
    orderedRequirements()
      .filter((requirement) => isMetState(requirement.state))
      .toSorted(
        (left, right) =>
          STATE_ORDER.indexOf(right.state) - STATE_ORDER.indexOf(left.state),
      );

  return (
    <section
      class="progress"
      aria-label="Evaluation progress"
      data-ready={isBaselineReady() ? "true" : "false"}
    >
      <div class="progress-layout">
        <header class="progress-summary">
          <small class="progress-eyebrow">Progress</small>
          <h2>{getHeadline(requirements(), isBaselineReady(), isRunning())}</h2>
          <p>
            {getSummary(
              requirements(),
              isBaselineReady(),
              hasVerifiedImprovement(props.run),
            )}
          </p>
          <Show when={isBaselineReady() && requirements().length > 0}>
            <div class="progress-tracks">
              <Track
                label="Baseline"
                requirements={orderedRequirements()}
                isBaseline
              />
              <Track
                label="Best"
                requirements={orderedRequirements()}
                isBaseline={false}
              />
            </div>
            <ul class="progress-legend" aria-hidden="true">
              <li data-state="kept">Met at start</li>
              <li data-state="gained">Gained</li>
              <Show when={countBy(requirements(), ["lost"]) > 0}>
                <li data-state="lost">Lost</li>
              </Show>
              <li data-state="outstanding">Outstanding</li>
            </ul>
          </Show>
        </header>
        <div class="progress-detail">
          <Show
            when={requirements().length > 0}
            fallback={
              <p class="progress-empty">
                Add checks or rubric criteria to the method to track progress
                here.
              </p>
            }
          >
            <Show
              when={isBaselineReady()}
              fallback={
                <Group
                  title="To verify"
                  requirements={requirements()}
                  emptyMessage=""
                />
              }
            >
              <Group
                title="Outstanding"
                requirements={outstanding()}
                emptyMessage="All requirements met."
              />
              <Group
                title="Met"
                requirements={met()}
                emptyMessage="No requirement is met yet."
              />
            </Show>
            <Show when={maybeQualitative()}>
              {(qualitative) => (
                <details class="progress-notes">
                  <summary>
                    <b>Verifier notes</b>
                    <Show when={qualitative().verdict}>
                      {(verdict) => <span>{verdict()}</span>}
                    </Show>
                  </summary>
                  <div class="progress-item-body">
                    <Show
                      when={qualitative().summary}
                      fallback={<p>The verifier left no summary.</p>}
                    >
                      <p>{qualitative().summary}</p>
                    </Show>
                    <For each={additionalEvidence(qualitative())}>
                      {(line) => <p>{line}</p>}
                    </For>
                  </div>
                </details>
              )}
            </Show>
          </Show>
        </div>
      </div>
    </section>
  );
}
