import { For } from "solid-js";

function Benchmark() {
  return (
    <svg viewBox="0 0 240 112" aria-hidden="true">
      <path d="M4 82H236M4 54H236M4 26H236" stroke-dasharray="2 5" />
      <path d="M26 94V18M74 94V18M122 94V18M170 94V18M218 94V18" opacity=".5" />
      <path
        d="M4 74L26 60L50 68L74 44L98 56L122 47L146 55L170 34L194 42L218 28L236 30"
        class="trace"
      />
      <path d="M4 44H236" class="signal" stroke-dasharray="4 4" />
      <circle cx="74" cy="44" r="8" class="signal" />
      <circle cx="74" cy="44" r="2" fill="var(--accent)" stroke="none" />
    </svg>
  );
}

function Trials() {
  return (
    <svg viewBox="0 0 240 112" aria-hidden="true">
      <path
        d="M2 56H238M34 56C60 56 48 22 80 22H112M128 56C158 56 144 90 176 90H208"
        class="trace"
      />
      <path
        d="M108 18L116 26M116 18L108 26M204 86L212 94M212 86L204 94"
        class="trace"
      />
      <path
        d="M34 56C60 56 48 90 80 90H90C116 90 100 56 128 56H222"
        class="signal"
      />
      <circle cx="34" cy="56" r="5" class="trace" />
      <circle cx="86" cy="90" r="5" class="signal" />
      <circle cx="128" cy="56" r="5" class="signal" />
      <circle cx="222" cy="56" r="5" fill="var(--accent)" stroke="none" />
    </svg>
  );
}

function Patch() {
  return (
    <svg viewBox="0 0 240 112" aria-hidden="true">
      <path
        d="M16 20h40m8 0h44m10 0h20M16 92h40m10 0h18m12 0h94"
        class="trace"
      />
      <rect
        x="4"
        y="32"
        width="230"
        height="21"
        rx="3"
        fill="#171717"
        stroke="none"
      />
      <path d="M17 42h8m14 0h50m10 0h24m10 0h68" class="trace" />
      <rect
        x="4"
        y="59"
        width="230"
        height="21"
        rx="3"
        fill="var(--tint)"
        stroke="none"
      />
      <path d="M17 69h8m-4-4v8m18-4h18m10 0h40m10 0h28" class="signal" />
    </svg>
  );
}

const steps = [
  {
    title: "Define the benchmark",
    diagram: Benchmark,
    description:
      "Describe what to improve. Review the tests and measurement command Looper proposes, or supply your own.",
  },
  {
    title: "Test each change",
    diagram: Trials,
    description:
      "The agent tries one change at a time in a separate Git worktree. Looper runs the tests and compares the score with the best result so far.",
  },
  {
    title: "Review the diff",
    diagram: Patch,
    description:
      "Review the patch and the measurements. Looper changes your working tree only when you apply the patch.",
  },
];

export function Workflow() {
  return (
    <section class="explain">
      <h2>How it works</h2>
      <ol>
        <For each={steps}>
          {({ title, diagram: Diagram, description }) => (
            <li>
              <Diagram />
              <h3>{title}</h3>
              <p>{description}</p>
            </li>
          )}
        </For>
      </ol>
    </section>
  );
}
