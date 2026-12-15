import tellerrandLogo from "./tellerrand-logo.svg";
import tellerrandWordmark from "./tellerrand-logo-text.svg";
import { home, link, getRoute } from "./routes";
import { Docs } from "./docs";
import { setupPrompt } from "./prompt";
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
const copyFeedbackInMs = 2_000;

function CopyPrompt() {
  const [isCopied, setIsCopied] = createSignal(false);
  return (
    <>
      <button
        class="copy-prompt"
        title="Copy setup instructions for your coding agent"
        aria-live="polite"
        onClick={async () => {
          const dialog =
            document.querySelector<HTMLDialogElement>(".prompt-dialog");
          try {
            await navigator.clipboard.writeText(setupPrompt);
            setIsCopied(true);
            window.setTimeout(() => setIsCopied(false), copyFeedbackInMs);
          } catch {
            if (dialog) {
              dialog.showModal();
              dialog.querySelector("textarea")?.select();
            }
          }
        }}
      >
        <Icon src={isCopied() ? check : copy} />
        {isCopied() ? "Copied" : "Copy prompt"}
      </button>
      <dialog class="prompt-dialog" aria-label="Setup prompt">
        <form method="dialog" class="bar">
          <strong>Copy prompt</strong>
          <button aria-label="Close">
            <Icon src={close} />
          </button>
        </form>
        <p>Copy the selected text and paste it into your coding agent.</p>
        <textarea
          readonly
          aria-label="Agent instructions"
          value={setupPrompt}
        />
      </dialog>
    </>
  );
}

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
    scores: [96, 81, 88, 69, 74, 57, 46],
    change:
      "Search the shortest posting lists first to skip unnecessary comparisons.",
  },
  {
    name: "Build time",
    title: "Speed up incremental builds",
    unit: "s",
    scores: [62, 59, 46, 48, 41, 38, 39, 34, 32],
    change:
      "Cache compiled dependencies and rebuild only the affected packages.",
  },
  {
    name: "Memory",
    title: "Reduce peak memory during CSV imports",
    unit: "MB",
    scores: [860, 892, 704, 591, 624, 423, 376, 312],
    change:
      "Parse rows in batches instead of loading the entire file into memory.",
  },
  {
    name: "Throughput",
    title: "Process more events per second",
    unit: "k/s",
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
    y: 14 + (100 * (high - score)) / (high - low),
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
              {example.name}
            </button>
          )}
        </For>
      </div>
      <div class="demo" aria-live="polite">
        <div class="bar">
          <strong>{selected().title}</strong>
          <small>Example run</small>
        </div>
        <div class="metrics">
          <div>
            Baseline
            <strong>
              {selected().baseline} {selected().unit}
            </strong>
          </div>
          <div>
            Best
            <strong>
              {selected().best} {selected().unit}
            </strong>
          </div>
          <div>
            Gain<strong class="accent">{selected().gain}%</strong>
          </div>
          <div>
            Iterations<strong>{selected().iterations}</strong>
          </div>
        </div>
        <svg
          class="chart"
          viewBox="-6 0 612 134"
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
            <linearGradient id="shade" x2="0" y2="1">
              <stop stop-color="var(--brand)" stop-opacity=".16" />
              <stop offset="1" stop-color="var(--brand)" stop-opacity=".01" />
            </linearGradient>
          </defs>
          <path
            d="M0 14H600 M0 64H600 M0 114H600"
            stroke="#363636"
            stroke-dasharray="3 5"
          />
          <polygon
            points={"0,133 " + selected().line + " 600,133"}
            fill="url(#shade)"
          />
          <polyline
            points={selected().line}
            stroke="currentColor"
            fill="none"
            stroke-width="2"
            stroke-linejoin="round"
          />
          <For each={selected().points}>
            {(point) => (
              <circle
                cx={point.x}
                cy={point.y}
                r={point.score === selected().best ? 5 : 3.5}
                fill="currentColor"
              />
            )}
          </For>
        </svg>
        <p class="change">{selected().change}</p>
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
        <CopyPrompt />
        <button
          class="install-cli"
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
