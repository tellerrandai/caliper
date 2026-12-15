import tellerrandLogo from "./tellerrand-logo.svg";
import tellerrandWordmark from "./tellerrand-logo-text.svg";
import { home, link, getRoute } from "./routes";
import { Docs } from "./docs";
import { installCommand } from "./guides";
import githubMark from "./github-mark-white.svg";
import { render } from "@solidjs/web";
import { createSignal, For, Show, onSettled } from "solid-js";
import download from "lucide-static/icons/download.svg";
import timer from "lucide-static/icons/timer.svg";
import hammer from "lucide-static/icons/hammer.svg";
import memoryStick from "lucide-static/icons/memory-stick.svg";
import gauge from "lucide-static/icons/gauge.svg";
import terminal from "lucide-static/icons/terminal.svg";
import arrow from "lucide-static/icons/arrow-up-right.svg";
import copy from "lucide-static/icons/copy.svg";
import check from "lucide-static/icons/check.svg";
import close from "lucide-static/icons/x.svg";
import codex from "../web/icons/openai.svg";
import claude from "../web/icons/claude.svg";
import grok from "../web/icons/cursor.svg";
import agy from "../web/icons/antigravity.svg";
import t3 from "../web/icons/t3.png";
import openCode from "../web/icons/opencode.svg";
import "./style.css";

const repo = "https://github.com/tellerrandai/looper";
const releases = repo + "/releases";
const version = "v0.2.0";
const providers = [
  ["Codex", codex],
  ["Claude Code", claude],
  ["Grok Build", grok],
  ["Antigravity", agy],
  ["T3 Code", t3],
  ["OpenCode", openCode],
];
const builds = [
  ["macOS", "Apple silicon", "Looper-aarch64-apple-darwin.zip"],
  ["macOS", "Intel", "Looper-x86_64-apple-darwin.zip"],
  ["Linux", "x86-64", "looper-desktop-x86_64-unknown-linux-gnu.deb"],
  ["Linux", "ARM64", "looper-desktop-aarch64-unknown-linux-gnu.deb"],
];
function Brand() {
  return (
    <a class="brand" href={home} aria-label="Looper home">
      <svg
        width="35"
        height="26"
        viewBox="-1 0 34 24"
        fill="none"
        stroke="currentColor"
        stroke-width="3.3"
        aria-hidden="true"
      >
        <path d="M16 12C13 8 11 5.5 7.5 5.5a6.5 6.5 0 1 0 0 13C14 18.5 18 5.5 24.5 5.5a6.5 6.5 0 1 1 0 13C21 18.5 19 16 16 12Z" />
      </svg>
      Looper
    </a>
  );
}
function Icon(props: { src: string }) {
  return <img class="icon" alt="" width="17" height="17" src={props.src} />;
}
const lineCount = 24;
const depths = Array.from(
  { length: lineCount },
  (_, index) => index / (lineCount - 1),
);
const frameCount = 24;
const phases = Array.from(
  { length: frameCount + 1 },
  (_, frame) => (frame * 2 * Math.PI) / frameCount,
);

function contour(depth: number, phase: number) {
  const offset = depth - 0.5;
  const wave = phase - depth * 3.2;
  const radius = 246 - offset * 68 + 7 * Math.cos(wave);
  const height = 94 - offset * 55 + 7 * Math.sin(wave);
  const shoulder = radius * 0.61;
  const bend = height * 0.56;
  const center = 15 * offset + 5 * Math.sin(wave);
  const tilt = 27 * offset + 6 * Math.cos(wave);
  return [
    "M",
    0,
    center,
    "C",
    shoulder * 0.52,
    center + height * 0.63,
    shoulder * 0.62,
    height + tilt,
    shoulder,
    height + tilt,
    "C",
    radius * 0.83,
    height + tilt,
    radius,
    bend + tilt,
    radius,
    tilt,
    "S",
    radius * 0.83,
    tilt - height,
    shoulder,
    tilt - height,
    "C",
    shoulder * 0.62,
    tilt - height,
    shoulder * 0.52,
    center - height * 0.63,
    0,
    center,
    "S",
    -shoulder * 0.62,
    height - tilt,
    -shoulder,
    height - tilt,
    "C",
    -radius * 0.83,
    height - tilt,
    -radius,
    bend - tilt,
    -radius,
    -tilt,
    "S",
    -radius * 0.83,
    -height - tilt,
    -shoulder,
    -height - tilt,
    "C",
    -shoulder * 0.62,
    -height - tilt,
    -shoulder * 0.52,
    center - height * 0.63,
    0,
    center,
    "Z",
  ]
    .map((value) => (typeof value === "number" ? value.toFixed(2) : value))
    .join(" ");
}

function Loop() {
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const [animated, setAnimated] = createSignal(!motion.matches);
  onSettled(() => {
    const update = () => setAnimated(!motion.matches);
    motion.addEventListener("change", update);
    return () => motion.removeEventListener("change", update);
  });
  return (
    <svg
      class="art"
      aria-hidden="true"
      viewBox="-400 -151 800 302"
      fill="none"
      stroke-width="1.15"
    >
      <defs>
        <linearGradient id="ember" x1="0" y1="0" x2=".15" y2="1">
          <stop stop-color="#ff6340" />
          <stop offset=".38" stop-color="var(--brand)" />
          <stop offset=".7" stop-color="#f52612" />
          <stop offset="1" stop-color="#d61c0c" />
        </linearGradient>
      </defs>
      <For each={depths}>
        {(depth) => (
          <path
            d={contour(depth, 0)}
            stroke="url(#ember)"
            opacity={1 - depth * 0.82}
          >
            <Show when={animated()}>
              <animate
                attributeName="d"
                dur="14s"
                repeatCount="indefinite"
                values={phases.map((phase) => contour(depth, phase)).join(";")}
              />
            </Show>
          </path>
        )}
      </For>
    </svg>
  );
}
const examples = [
  {
    name: "Latency",
    title: "Reduce search latency",
    unit: "ms",
    icon: timer,
    scores: [96, 81, 88, 69, 74, 57, 46],
    change:
      "Search the shortest posting lists first to skip unnecessary comparisons.",
  },
  {
    name: "Build time",
    title: "Speed up incremental builds",
    unit: "s",
    icon: hammer,
    scores: [62, 59, 46, 48, 41, 38, 39, 34, 32],
    change:
      "Cache compiled dependencies and rebuild only the affected packages.",
  },
  {
    name: "Memory",
    title: "Reduce peak memory during CSV imports",
    unit: "MB",
    icon: memoryStick,
    scores: [860, 892, 704, 591, 624, 423, 376, 312],
    change:
      "Parse rows in batches instead of loading the entire file into memory.",
  },
  {
    name: "Throughput",
    title: "Process more events per second",
    unit: "k/s",
    icon: gauge,
    scores: [14, 21, 19, 24, 28, 26, 34, 39, 38, 42],
    change: "Group writes into transactions to reduce database round trips.",
    maximize: true,
  },
].map((example) => {
  const [baseline] = example.scores;
  const low = Math.min(...example.scores);
  const high = Math.max(...example.scores);
  const best = example.maximize ? high : low;
  const iterations = example.scores.length - 1;
  const points = example.scores.map((score, index) => ({
    x: (index * 600) / iterations,
    improved:
      index === 0 ||
      (example.maximize
        ? score > Math.max(...example.scores.slice(0, index))
        : score < Math.min(...example.scores.slice(0, index))),
    y: 14 + (160 * (high - score)) / (high - low),
    score,
  }));
  return {
    ...example,
    baseline,
    best,
    iterations,
    points,
    line: points.map((point) => point.x + "," + point.y).join(" "),
    gain: ((Math.abs(best - baseline) * 100) / baseline).toFixed(1),
  };
});
const [initialExample] = examples;
function Example() {
  const [selected, select] = createSignal(initialExample);
  return (
    <section class="examples" aria-label="Example runs">
      <div role="group" aria-label="Use case" class="cases">
        <For each={examples}>
          {(example) => (
            <button
              aria-pressed={selected() === example ? "true" : "false"}
              onClick={() => select(example)}
            >
              <Icon src={example.icon} />
              {example.name}
            </button>
          )}
        </For>
      </div>
      <div class="experiment" aria-live="polite">
        <div class="findings">
          <span>Example run · {selected().iterations} iterations</span>
          <h2>{selected().title}</h2>
          <div class="delta">
            <svg
              width="40"
              height="40"
              viewBox="0 0 32 32"
              stroke="currentColor"
              fill="none"
              stroke-width="2.5"
              aria-hidden="true"
              style={{ transform: selected().maximize ? "scaleY(-1)" : "none" }}
            >
              <path d="M5 5L26 26M7 26H26V7" />
            </svg>
            {selected().gain}%
          </div>
          <p>{selected().change}</p>
        </div>
        <div class="plot">
          <div class="endpoints">
            <span>
              Baseline{" "}
              <strong>
                {selected().baseline} {selected().unit}
              </strong>
            </span>
            <span>
              Best{" "}
              <strong>
                {selected().best} {selected().unit}
              </strong>
            </span>
          </div>
          <svg
            class="chart"
            viewBox="-12 -5 624 221"
            role="img"
            aria-label={
              selected().title +
              " · " +
              selected().scores.join(", ") +
              " " +
              selected().unit
            }
          >
            <defs>
              <pattern
                id="stripes"
                patternUnits="userSpaceOnUse"
                width="6"
                height="6"
                patternTransform="rotate(32)"
              >
                <path
                  d="M0 0V6"
                  stroke="var(--brand)"
                  stroke-opacity=".48"
                  stroke-width="1.5"
                />
              </pattern>
              <linearGradient id="fade" x2="0" y2="1">
                <stop stop-color="white" />
                <stop offset="1" stop-color="white" stop-opacity=".04" />
              </linearGradient>
              <mask id="fill-mask">
                <rect x="0" y="0" width="600" height="210" fill="url(#fade)" />
              </mask>
            </defs>
            <path
              d="M0 14H600 M0 54H600 M0 94H600 M0 134H600 M0 174H600"
              stroke="#333"
              stroke-dasharray="3 5"
            />
            <polygon
              points={"0,210 " + selected().line + " 600,210"}
              fill="url(#stripes)"
              mask="url(#fill-mask)"
            />
            <polyline
              points={selected().line}
              stroke="var(--brand)"
              fill="none"
              stroke-width="2.5"
              stroke-linejoin="round"
            />
            <For each={selected().points}>
              {(point) => (
                <g>
                  <line
                    x1={point.x}
                    x2={point.x}
                    y1={point.y}
                    y2="210"
                    stroke="#ffffff16"
                  />
                  <Show when={point.score === selected().best}>
                    <circle
                      cx={point.x}
                      cy={point.y}
                      r="12"
                      fill="var(--brand)"
                      opacity=".23"
                    />
                  </Show>
                  <circle
                    cx={point.x}
                    cy={point.y}
                    r={point.score === selected().best ? 6 : 4.5}
                    stroke={point.improved ? "var(--brand)" : "#888"}
                    stroke-width="2"
                    fill={point.improved ? "var(--brand)" : "#101010"}
                  >
                    <title>
                      {point.score} {selected().unit}
                    </title>
                  </circle>
                </g>
              )}
            </For>
          </svg>
          <div class="ticks" aria-hidden="true">
            <For each={selected().points}>
              {(_, index) => <span>{index()}</span>}
            </For>
          </div>
          <div class="legend">
            <span>Improved</span>
            <span>Regressed</span>
          </div>
        </div>
      </div>
    </section>
  );
}
function Install() {
  const [mode, setMode] = createSignal("desktop");
  const [status, setStatus] = createSignal("Copy");
  const dialog = () => document.querySelector<HTMLDialogElement>("#install");
  return (
    <>
      <div class="actions">
        <button
          class="primary"
          onClick={() => {
            setMode("desktop");
            dialog()?.showModal();
          }}
        >
          <Icon src={download} />
          Download Looper
        </button>
        <button
          onClick={() => {
            setMode("cli");
            dialog()?.showModal();
          }}
        >
          <Icon src={terminal} />
          Install CLI
        </button>
      </div>
      <dialog
        id="install"
        class={mode()}
        aria-label="Get Looper"
        onClose={() => setStatus("Copy")}
      >
        <div class="bar">
          <strong>
            {mode() === "desktop" ? "Download Looper" : "Install the CLI"}
          </strong>
          <button aria-label="Close" onClick={() => dialog()?.close()}>
            <Icon src={close} />
          </button>
        </div>
        <Show
          when={mode() === "desktop"}
          fallback={
            <>
              <p>Run this command in a terminal on macOS or glibc Linux.</p>
              <div class="install-command">
                <code>{installCommand}</code>
                <button
                  aria-live="polite"
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(installCommand);
                      setStatus("Copied");
                    } catch {
                      setStatus("Select manually");
                    }
                  }}
                >
                  <Icon src={status() === "Copied" ? check : copy} />
                  {status()}
                </button>
              </div>
              <p>Requires Git and a signed-in coding agent.</p>
            </>
          }
        >
          <For each={builds}>
            {([system, cpu, file]) => (
              <a
                class="build"
                href={releases + "/download/" + version + "/" + file}
              >
                {system}
                <span>{cpu}</span>
                <Icon src={download} />
              </a>
            )}
          </For>
          <p>
            macOS 14+ builds are unsigned and not notarized. Linux downloads are
            Debian packages.
          </p>
        </Show>
        <div class="install-links">
          <a href={link(mode() === "desktop" ? "desktop" : "install")}>
            {mode() === "desktop" ? "Desktop guide" : "Installation guide"}
          </a>
          <a
            href={releases + "/tag/" + version}
            target="_blank"
            rel="noopener noreferrer"
          >
            Release notes and checksums <Icon src={arrow} />
          </a>
        </div>
      </dialog>
    </>
  );
}
function App() {
  const [route, setRoute] = createSignal(getRoute());
  onSettled(() => {
    const navigate = () => {
      setRoute(getRoute());
      window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", navigate);
    return () => window.removeEventListener("hashchange", navigate);
  });

  return (
    <>
      <header>
        <Brand />
        <nav>
          <a href={link("quickstart")}>Docs</a>
          <a
            aria-label="GitHub (opens in a new tab)"
            href={repo}
            target="_blank"
            rel="noopener noreferrer"
          >
            <img width="23" height="23" src={githubMark} alt="" />
          </a>
        </nav>
      </header>
      <Show
        when={route().startsWith(home + "docs")}
        fallback={
          <main>
            <section class="hero">
              <Loop />
              <h1>Run agents in a loop.</h1>
              <p class="description">
                Your coding agent tries changes one at a time. Looper runs your
                tests, benchmarks each change, and shows you the best diff.
              </p>
              <Install />
            </section>
            <div class="providers">
              <For each={providers}>
                {([name, src]) => (
                  <span>
                    <img
                      draggable="false"
                      src={src}
                      width="22"
                      height="22"
                      alt=""
                    />
                    {name}
                  </span>
                )}
              </For>
            </div>
            <Example />
            <section class="explain">
              <h2>How it works</h2>
              <dl>
                <dt>Define the benchmark</dt>
                <dd>
                  Describe what to improve. Review the tests and measurement
                  command Looper proposes, or supply your own.
                </dd>
                <dt>Test each change</dt>
                <dd>
                  The agent tries one change at a time in a separate Git
                  worktree. Looper runs the tests and compares the score with
                  the best result so far.
                </dd>
                <dt>Review the diff</dt>
                <dd>
                  Review the patch and the measurements. Looper changes your
                  working tree only when you apply the patch.
                </dd>
              </dl>
            </section>
          </main>
        }
      >
        <Docs route={route()} />
      </Show>
      <footer>
        <a
          href="https://tellerrand.ai/"
          target="_blank"
          rel="noopener noreferrer"
          class="tellerrand"
          aria-label="Tellerrand"
        >
          <img src={tellerrandLogo} alt="" width="25" height="20" />
          <img src={tellerrandWordmark} alt="" width="97" height="16" />
        </a>
        <a href={releases + "/tag/" + version}>{version}</a>
        <a href={repo + "/blob/main/LICENSE"}>
          MIT License <Icon src={arrow} />
        </a>
      </footer>
    </>
  );
}
const root = document.getElementById("app");
if (root) {
  root.replaceChildren();
  render(App, root);
}
