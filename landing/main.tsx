import { render } from "@solidjs/web";
import { createSignal, For, Show } from "solid-js";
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
import "./style.css";

const repo = "https://github.com/tellerrandai/looper";
const releases = repo + "/releases";
const version = "v0.2.0";
const installCommand =
  "curl -fsSL https://raw.githubusercontent.com/tellerrandai/looper/main/install.sh | sh";
const providers = [
  ["Codex", codex],
  ["Claude Code", claude],
  ["Grok Build", grok],
  ["Antigravity", agy],
  ["T3 Code", t3],
];
const builds = [
  ["macOS", "Apple silicon", "Looper-aarch64-apple-darwin.zip"],
  ["macOS", "Intel", "Looper-x86_64-apple-darwin.zip"],
  ["Linux", "x86-64", "looper-desktop-x86_64-unknown-linux-gnu.deb"],
  ["Linux", "ARM64", "looper-desktop-aarch64-unknown-linux-gnu.deb"],
];
function Brand() {
  return (
    <a class="brand" href={repo} aria-label="Looper on GitHub">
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
const strands = Array.from({ length: 42 }, (_, index) => index / 41);
function ribbon(depth: number) {
  const offset = depth - 0.5;
  return Array.from({ length: 321 }, (_, index) => {
    const angle = (index * Math.PI) / 160;
    const twist = angle * 3 + 0.6;
    const horizontal =
      400 +
      (254 + offset * 56 * Math.sin(twist)) * Math.sin(angle) +
      12 * Math.cos(2 * angle) * offset;
    const vertical =
      143 +
      (91 + offset * 64 * Math.cos(twist)) * Math.sin(2 * angle) +
      offset * 49 * Math.sin(angle + 0.5) -
      18 * Math.sin(angle);
    return horizontal.toFixed(1) + "," + vertical.toFixed(1);
  }).join(" ");
}
function Loop() {
  return (
    <div class="art" aria-hidden="true">
      <svg viewBox="0 0 800 290" fill="none">
        <defs>
          <linearGradient id="wire" x1="0" x2="1" y1="0" y2=".24">
            <stop stop-color="#335349" />
            <stop offset=".18" stop-color="#a3ffe2" />
            <stop offset=".4" stop-color="#62bfa5" />
            <stop offset=".61" stop-color="#dbfff3" />
            <stop offset=".85" stop-color="#74f6c6" />
            <stop offset="1" stop-color="#215b4b" />
          </linearGradient>
        </defs>
        <For each={strands}>
          {(depth) => (
            <polyline
              points={ribbon(depth)}
              stroke="url(#wire)"
              stroke-width=".92"
              opacity={0.45 + depth * 0.45}
            />
          )}
        </For>
        <For each={strands.filter((_, index) => index % 5 === 0)}>
          {(depth) => (
            <polyline
              class="pulse"
              points={ribbon(depth)}
              pathLength="100"
              stroke="#dcfff6"
              stroke-width="1.25"
              stroke-dasharray="4 96"
              style={{ "animation-delay": -depth * 1.6 + "s" }}
            />
          )}
        </For>
      </svg>
    </div>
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
  return (
    <>
      <header>
        <Brand />
        <nav>
          <a href={repo + "#readme"}>Docs</a>
          <a href={repo}>
            GitHub <Icon src={arrow} />
          </a>
        </nav>
      </header>
      <main>
        <section class="hero">
          <Loop />
          <h1>Optimize in a loop.</h1>
          <p>
            Give your coding agent a goal. Looper runs experiments, verifies
            each result, and brings you the best diff to review.
          </p>
          <Install />
        </section>
        <div class="providers">
          <For each={providers}>
            {([name, src]) => (
              <span>
                <img src={src} width="22" height="22" alt="" />
                {name}
              </span>
            )}
          </For>
        </div>
        <Example />
        <section class="explain">
          <h2>How it works</h2>
          <dl>
            <dt>Set the benchmark</dt>
            <dd>
              Describe what to improve. Review the metric, tests and iteration
              budget before the first run.
            </dd>
            <dt>Run the loop</dt>
            <dd>
              A fresh agent tries each idea in an isolated Git worktree. Looper
              measures it independently and records what worked.
            </dd>
            <dt>Review the diff</dt>
            <dd>
              Compare the best result with your baseline. Your checkout stays
              untouched until you apply the change.
            </dd>
          </dl>
        </section>
      </main>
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
  render(App, root);
}
