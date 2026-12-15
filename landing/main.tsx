import { home, link, getRoute } from "./routes";
import { Docs } from "./docs";
import { installCommand } from "./guides";
import githubMark from "./github-mark-white.svg";
import { render } from "@solidjs/web";
import { createSignal, For, Show, onSettled } from "solid-js";
import download from "lucide-static/icons/download.svg";
import terminal from "lucide-static/icons/terminal.svg";
import arrow from "lucide-static/icons/arrow-up-right.svg";
import copy from "lucide-static/icons/copy.svg";
import check from "lucide-static/icons/check.svg";
import close from "lucide-static/icons/x.svg";
import next from "lucide-static/icons/chevron-right.svg";
import previous from "lucide-static/icons/chevron-left.svg";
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
      stroke-width=".92"
    >
      <defs>
        <linearGradient id="silver" x1="0" y1="0" x2=".15" y2="1">
          <stop stop-color="#fff" />
          <stop offset=".42" stop-color="#ccc" />
          <stop offset=".78" stop-color="#999" />
          <stop offset="1" stop-color="#777" />
        </linearGradient>
      </defs>
      <For each={depths}>
        {(depth) => (
          <path
            d={contour(depth, 0)}
            stroke="url(#silver)"
            opacity={0.95 - depth * 0.79}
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
const attempts = [
  { name: "Baseline", score: 96 },
  { name: "Cache normalized query terms", score: 81 },
  { name: "Increase the candidate buffer", score: 88 },
  { name: "Reuse the token index", score: 69 },
  { name: "Batch prefix lookups", score: 74 },
  { name: "Skip empty posting lists", score: 57 },
  { name: "Intersect the shortest lists first", score: 46 },
];
const last = attempts.length - 1;
const baseline = attempts.at(0)!.score;
const pointX = (index: number) => (index * 600) / last;
const pointY = (score: number) => 14 + (baseline - score) * 2;
function Example() {
  const [step, setStep] = createSignal(last);
  const selected = () => attempts.at(step())!;
  const best = () =>
    Math.min(...attempts.slice(0, step() + 1).map((item) => item.score));
  const gain = () => ((1 - best() / baseline) * 100).toFixed(1);
  const outcome = () =>
    step() === 0
      ? "Baseline"
      : best() === selected().score
        ? "Improved"
        : "Regressed";
  const points = () =>
    attempts
      .slice(0, step() + 1)
      .map(({ score }, index) => pointX(index) + "," + pointY(score))
      .join(" ");
  return (
    <section class="demo" aria-label="Example optimization run">
      <div class="bar">
        <strong>Reduce search latency</strong>
        <small>Example run</small>
      </div>
      <div class="metrics">
        <div>
          Best<strong>{best()} ms</strong>
        </div>
        <div>
          Baseline<strong>{baseline} ms</strong>
        </div>
        <div>
          Gain<strong class="accent">{gain()}%</strong>
        </div>
        <div>
          Iteration
          <strong>
            {step()} / {last}
          </strong>
        </div>
      </div>
      <svg
        class="chart"
        viewBox="-6 0 612 134"
        role="img"
        aria-label={
          "Search latency in milliseconds through iteration " + step()
        }
      >
        <defs>
          <linearGradient id="shade" x2="0" y2="1">
            <stop stop-color="#87edc8" stop-opacity=".16" />
            <stop offset="1" stop-color="#87edc8" stop-opacity=".01" />
          </linearGradient>
        </defs>
        <path
          d="M0 14H600 M0 64H600 M0 114H600"
          stroke="#363636"
          stroke-dasharray="3 5"
        />
        <polygon
          points={"0,133 " + points() + " " + pointX(step()) + ",133"}
          fill="url(#shade)"
        />
        <polyline
          points={points()}
          stroke="currentColor"
          fill="none"
          stroke-width="2"
          stroke-linejoin="round"
        />
        <For each={attempts}>
          {(item, index) => (
            <g onClick={() => setStep(index())}>
              <circle
                cx={pointX(index())}
                cy={pointY(item.score)}
                r={index() === step() ? 5 : 3.5}
                fill={index() <= step() ? "currentColor" : "#474747"}
              />
              <circle
                cx={pointX(index())}
                cy={pointY(item.score)}
                r="12"
                fill="transparent"
              >
                <title>
                  {item.name} · {item.score} ms
                </title>
              </circle>
            </g>
          )}
        </For>
      </svg>
      <div class="step">
        <button
          disabled={step() === 0}
          aria-label="Previous iteration"
          onClick={() => setStep(step() - 1)}
        >
          <Icon src={previous} />
        </button>
        <button
          disabled={step() === last}
          aria-label="Next iteration"
          onClick={() => setStep(step() + 1)}
        >
          <Icon src={next} />
        </button>
        <div aria-live="polite">{selected().name}</div>
        <small class={outcome() === "Improved" ? "accent" : ""}>
          {outcome()} · {selected().score} ms
        </small>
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
              <code>{installCommand}</code>
              <button
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(installCommand);
                    setStatus("Copied");
                  } catch {
                    setStatus("Select the command to copy");
                  }
                }}
              >
                <Icon src={status() === "Copied" ? check : copy} />
                {status()}
              </button>
              <p>
                Run in a terminal on macOS or glibc Linux. Requires Git and a
                signed-in coding agent.
              </p>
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
        <a href={releases + "/tag/" + version}>
          Release notes and checksums <Icon src={arrow} />
        </a>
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
              <p>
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
        <Brand />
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
