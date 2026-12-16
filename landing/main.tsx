import { render } from "@solidjs/web";
import arrow from "lucide-static/icons/arrow-up-right.svg";
import check from "lucide-static/icons/check.svg";
import copy from "lucide-static/icons/copy.svg";
import download from "lucide-static/icons/download.svg";
import gauge from "lucide-static/icons/gauge.svg";
import hammer from "lucide-static/icons/hammer.svg";
import memoryStick from "lucide-static/icons/memory-stick.svg";
import terminal from "lucide-static/icons/terminal.svg";
import timer from "lucide-static/icons/timer.svg";
import close from "lucide-static/icons/x.svg";
import { createSignal, For, onSettled, Show } from "solid-js";

import agy from "../web/icons/antigravity.svg";
import claude from "../web/icons/claude.svg";
import grok from "../web/icons/cursor.svg";
import { LooperMark } from "../web/icons/looper";
import codex from "../web/icons/openai.svg";
import openCode from "../web/icons/opencode.svg";
import t3 from "../web/icons/t3.png";
import { Changelog } from "./changelog";
import { Docs } from "./docs";
import { builds, version } from "./downloads";
import githubMark from "./github-mark-white.svg";
import { installCommand } from "./guides";
import { HeroLoop } from "./hero";
import { setupPrompt } from "./prompt";
import { getRoute, home, link } from "./routes";
import tellerrandWordmark from "./tellerrand-logo-text.svg";
import { Workflow } from "./workflow";

import "./style.css";

const repo = "https://github.com/tellerrandai/looper";
const releases = repo + "/releases";

const providers = [
  ["Codex", codex],
  ["Claude Code", claude],
  ["Grok Build", grok],
  ["Antigravity", agy],
  ["T3 Code", t3],
  ["OpenCode", openCode],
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
      <LooperMark />
      Looper
    </a>
  );
}

function Icon(props: { src: string }) {
  return <img class="icon" alt="" width="17" height="17" src={props.src} />;
}

const plotWidth = 600;
const tooltipInset = 47;
const tooltipOffset = 32;
const tooltipTopThreshold = 52;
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
    x: (index * plotWidth) / iterations,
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
      <div class="example-header">
        <h2>Example runs</h2>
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
      </div>
      <div class="experiment" aria-live="polite">
        <div class="findings">
          <h3>{selected().title}</h3>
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
                <g class="measurement">
                  <rect
                    fill="transparent"
                    x={point.x - plotWidth / 2 / selected().iterations}
                    y="0"
                    height="210"
                    width={plotWidth / selected().iterations}
                  />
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
                  ></circle>
                  <g
                    class="reading"
                    transform={`translate(${Math.min(plotWidth - tooltipInset, Math.max(tooltipInset, point.x))} ${point.y < tooltipTopThreshold ? point.y + tooltipOffset : point.y - tooltipOffset})`}
                  >
                    <rect x="-46" y="-17" width="92" height="34" rx="7" />
                    <text text-anchor="middle" y="6">
                      {point.score} {selected().unit}
                    </text>
                  </g>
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
            <span>{selected().iterations} iterations</span>
            <span>Improved</span>
            <span>Regressed</span>
          </div>
        </div>
      </div>
    </section>
  );
}

const [mode, setMode] = createSignal("desktop");

const dialog = () => document.querySelector<HTMLDialogElement>("#install");
const [release, setRelease] = createSignal(version);
const useDownloadRoutes =
  location.hostname === "looper.tellerrand.ai" &&
  navigator.doNotTrack !== "1" &&
  !("globalPrivacyControl" in navigator && navigator.globalPrivacyControl);

async function refreshRelease() {
  try {
    const response = await fetch("/downloads.json", {
      cache: "no-store",
      credentials: "omit",
      referrerPolicy: "no-referrer",
    });

    if (response.ok) {
      const manifest: unknown = await response.json();

      if (
        typeof manifest === "object" &&
        manifest !== null &&
        "version" in manifest &&
        typeof manifest.version === "string" &&
        /^v\d+\.\d+\.\d+$/.test(manifest.version)
      ) {
        setRelease(manifest.version);
      }
    }
  } catch {
    // The bundled release remains available offline.
  }
}

function openInstaller(mode: "desktop" | "cli") {
  setMode(mode);
  dialog()?.showModal();

  if (mode === "desktop" && useDownloadRoutes) {
    void refreshRelease();
  }
}

function Install() {
  const [status, setStatus] = createSignal("Copy");

  return (
    <>
      <div class="actions">
        <button class="primary" onClick={() => openInstaller("desktop")}>
          <Icon src={download} />
          Download Looper
        </button>
        <CopyPrompt />
        <button class="install-cli" onClick={() => openInstaller("cli")}>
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
                href={
                  useDownloadRoutes
                    ? "/download/" + file
                    : releases + "/download/" + version + "/" + file
                }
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
            href={releases + "/tag/" + release()}
            target="_blank"
            rel="noopener noreferrer"
          >
            {release()} release notes and checksums <Icon src={arrow} />
          </a>
        </div>
      </dialog>
    </>
  );
}

const threadCount = 22;
const threadPaths = Array.from({ length: threadCount }, (_, index) => {
  const depth = index / (threadCount - 1);

  return `M-12 ${214 - 156 * depth} C110 ${264 - 114 * depth} 192 ${-34 + 130 * depth} 420 ${84 + 98 * depth} S 887 ${312 - 110 * depth} 1132 ${55 + 106 * depth}`;
});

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
          <a href={home + "changelog"}>Changelog</a>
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
        when={
          route().startsWith(home + "docs") || route() === home + "changelog"
        }
        fallback={
          <main class="landing">
            <section class="hero">
              <div class="intro-copy">
                <h1>Run loops.</h1>
                <p class="description">
                  Your agent tries changes. Looper tests each one and keeps the
                  best.
                </p>
                <Install />
              </div>
              <HeroLoop />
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
            <Workflow />
            <section class="get-started">
              <svg
                class="threads"
                viewBox="0 0 1120 260"
                preserveAspectRatio="none"
                fill="none"
                aria-hidden="true"
              >
                <For each={threadPaths}>{(path) => <path d={path} />}</For>
              </svg>
              <h2>Get Looper</h2>
              <div class="actions">
                <button
                  class="primary"
                  onClick={() => openInstaller("desktop")}
                >
                  <Icon src={download} />
                  Download app
                </button>
                <a href={link("quickstart")}>
                  Quickstart <Icon src={arrow} />
                </a>
              </div>
            </section>
          </main>
        }
      >
        <Show
          when={route() === home + "changelog"}
          fallback={<Docs route={route()} />}
        >
          <Changelog />
        </Show>
      </Show>
      <footer>
        <a
          href="https://tellerrand.ai/"
          target="_blank"
          rel="noopener noreferrer"
          class="tellerrand"
          aria-label="Tellerrand"
        >
          <img src={tellerrandWordmark} alt="" width="120" height="20" />
        </a>
        <a href={releases + "/tag/" + version}>{version}</a>
        <a
          href="https://tellerrand.ai/imprint/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Imprint
        </a>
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
