import { type ChildProcess, execFileSync, spawn } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

import type { Method } from "../types.ts";

const SERVER_START_TIMEOUT_MS = 10_000;
const SERVER_STOP_TIMEOUT_MS = 3_000;
const SERVER_KILL_TIMEOUT_MS = 1_000;
interface Fixture {
  root: string;
  cwd: string;
  cleanup: () => void;
}

export interface RunningServer {
  label: string;
  url: string;
  fixture: Fixture;
  stop: () => Promise<void>;
  diagnostics: () => string;
  isAlive: () => boolean;
}

export const createFixture = (
  method: Partial<Method> = {
    metric: "head -n 1 score",
    unit: "ms",
    target: 50,
    samples: 1,
    warmups: 0,
  },
): Fixture => {
  const root = mkdtempSync(join(tmpdir(), "looper-"));
  const cwd = join(root, "example");
  const cleanup = () => rmSync(root, { recursive: true, force: true });

  try {
    mkdirSync(cwd);
    writeFileSync(
      join(root, "config.toml"),
      'model = "model-2" # primary\n[profiles.secondary]\nmodel = "other"\n',
    );
    mkdirSync(join(root, "userdata"));
    writeFileSync(
      join(root, "userdata", "settings.json"),
      JSON.stringify({
        defaultModelSelection: {
          instanceId: "claudeAgent",
          model: "claude-opus-5-5",
        },
        favorites: [
          { provider: "antigravity", model: "gemini-4-neon" },
          { provider: "claudeAgent", model: "claude-opus-5-5" },
          { provider: "claudeAgent", model: "old-model" },
          { provider: "codex", model: "hidden" },
        ],
        providerModelPreferences: { codex: { hiddenModels: ["hidden"] } },
      }),
    );
    execFileSync("sqlite3", [
      join(root, "userdata", "statev2.sqlite"),
      `
CREATE TABLE orchestration_v2_projection_provider_threads(provider_thread_id,driver);
CREATE TABLE orchestration_v2_projection_provider_turns(provider_thread_id,started_at,payload_json);
INSERT INTO orchestration_v2_projection_provider_threads VALUES(1,'codex'),(2,'claudeAgent');
INSERT INTO orchestration_v2_projection_provider_turns VALUES
 (1,1,'{"model":"newest"}'),(1,2,'{"model":"older"}'),
 (1,3,'{"model":"newest"}'),(2,4,'{"model":"claude-opus-5-5"}');
`,
    ]);
    writeFileSync(
      join(root, "userdata", "model-manifest.json"),
      JSON.stringify({
        manifest: {
          providers: {
            codex: {
              models: [
                { slug: "unused", status: "current" },
                { slug: "older", status: "current" },
              ],
            },
            claudeAgent: {
              models: [
                {
                  slug: "claude-opus-5-5",
                  name: "Claude Opus 5.5",
                  status: "current",
                },
                { slug: "old-model", name: "Retired model", status: "legacy" },
              ],
            },
          },
        },
      }),
    );
    writeFileSync(
      join(root, "models_cache.json"),
      JSON.stringify({
        models: [
          { slug: "test-codex", visibility: "list" },
          ...Array.from({ length: 30 }, (_, index) => ({
            slug: "model-" + index,
            visibility: "list",
          })),
          { slug: "hidden-codex", visibility: "hide" },
        ],
      }),
    );
    writeFileSync(
      join(root, "claude"),
      `#!/bin/sh
read -r request
echo '{"type":"control_response","response":{"request_id":"looper","response":{"models":[{"value":"default","displayName":"Default","resolvedModel":"claude-opus-5-5"},{"value":"opus","displayName":"Opus 5.5","resolvedModel":"claude-opus-5-5"},{"value":"claude-fable-5-1","displayName":"Fable 5.1"}]}}}'
`,
      { mode: 0o755 },
    );
    writeFileSync(
      join(root, "agy"),
      `#!/bin/sh
test "$1" = models || exit 1
echo agy >> "$CODEX_HOME/discovery"
echo 'Fetching available models...'
printf 'gemini-4-neon-high\\tGemini 4 Neon (High)\\nclaude-opus-5-5-low\\tClaude Opus 5.5 (Low)\\n'
`,
      { mode: 0o755 },
    );
    writeFileSync(
      join(root, "opencode"),
      `#!/bin/sh
test "$1" = models || exit 1
echo openai/gpt-5.3
echo openrouter/openai/gpt-5.3
`,
      { mode: 0o755 },
    );
    writeFileSync(join(cwd, "score"), "100\nunchanged\n");
    writeFileSync(
      join(root, "grok"),
      `#!/bin/sh
if [ "$1" = models ]; then echo "  * grok-test (default)"; echo "  - claude-sonnet-5-5"; exit 0; fi
case "$*" in
*"--model grok-test"*) ;;
*) exit 42;;
esac
case "$*" in
*verification.*) echo '${JSON.stringify({ ...method, title: "Workload optimization" })}';;
*orchestrator.*) echo '{"type":"assistant","message":{"content":[{"type":"text","text":"Checking the fixture"}]}}'; echo '{"type":"result","result":"{\\"hypothesis\\":\\"Simplify the implementation\\"}"}' ;;
*) (echo 40; echo unchanged) > score; echo done;;
esac
`,
      { mode: 0o755 },
    );

    for (const args of [
      ["init", "-q"],
      ["add", "score"],
      [
        "-c",
        "user.name=test",
        "-c",
        "user.email=test@example.com",
        "-c",
        "commit.gpgsign=false",
        "commit",
        "-qm",
        "start",
      ],
    ]) {
      execFileSync("git", args, { cwd });
    }

    return { root, cwd, cleanup };
  } catch (error) {
    cleanup();
    throw error;
  }
};

const waitForExit = (child: ChildProcess, timeoutMs: number) =>
  new Promise<boolean>((resolveExit) => {
    if (
      child.exitCode !== null ||
      child.signalCode !== null ||
      child.pid === undefined
    ) {
      resolveExit(true);

      return;
    }

    const finish = (exited: boolean) => {
      clearTimeout(timer);
      child.off("exit", onExit);
      child.off("error", onExit);
      resolveExit(exited);
    };

    const onExit = () => finish(true);
    const timer = setTimeout(() => finish(false), timeoutMs);
    timer.unref();
    child.once("exit", onExit);
    child.once("error", onExit);
  });

const stopProcess = async (child: ChildProcess, label: string) => {
  if (
    child.exitCode !== null ||
    child.signalCode !== null ||
    child.pid === undefined
  ) {
    return;
  }

  child.kill("SIGTERM");

  if (await waitForExit(child, SERVER_STOP_TIMEOUT_MS)) {
    return;
  }

  child.kill("SIGKILL");

  if (!(await waitForExit(child, SERVER_KILL_TIMEOUT_MS))) {
    throw new Error(
      `[${label}] Timed out stopping server process after SIGKILL`,
    );
  }
};

export const startServer = async (
  label: string,
  fixture: Fixture,
): Promise<RunningServer> => {
  const binary = resolve(
    process.env.LOOPER_TEST_BIN ?? "../target/release/looper",
  );
  const child = spawn(binary, ["web", "--port", "0"], {
    cwd: fixture.cwd,
    env: {
      ...process.env,
      LOOPER_HOME: join(fixture.root, "home"),
      CODEX_HOME: fixture.root,
      T3CODE_HOME: fixture.root,
      PATH: fixture.root + ":/bin:/usr/bin:/opt/homebrew/bin",
    },
    stdio: ["ignore", "pipe", "pipe"],
  });
  const stdoutChunks: string[] = [];
  const stderrChunks: string[] = [];

  child.stderr.on("data", (chunk: Buffer) => {
    stderrChunks.push(chunk.toString("utf8"));
  });

  const diagnostics = () => {
    const status =
      child.exitCode !== null
        ? `exit code ${child.exitCode}`
        : child.signalCode !== null
          ? `signal ${child.signalCode}`
          : "still running";
    const stdout = stdoutChunks.join("").trim();
    const stderr = stderrChunks.join("").trim();

    return [
      `binary: ${binary}`,
      `cwd: ${fixture.cwd}`,
      `status: ${status}`,
      stdout ? `stdout:\n${stdout}` : "",
      stderr ? `stderr:\n${stderr}` : "",
    ]
      .filter(Boolean)
      .join("\n");
  };

  const stop = async () => {
    await stopProcess(child, label);
    child.stdout.destroy();
    child.stderr.destroy();
  };

  try {
    const url = await new Promise<string>((resolveUrl, rejectUrl) => {
      const cleanup = () => {
        clearTimeout(timer);
        child.stdout.off("data", onData);
        child.off("error", onError);
        child.off("close", onClose);
      };

      const fail = (reason: string) => {
        cleanup();
        rejectUrl(
          new Error(
            `[${label}] Failed to start looper server: ${reason}\n${diagnostics()}`,
          ),
        );
      };

      const onData = (chunk: Buffer) => {
        stdoutChunks.push(chunk.toString("utf8"));
        const text = stdoutChunks.join("");
        const newlineIndex = text.indexOf("\n");

        if (newlineIndex === -1) {
          return;
        }

        const match = text.slice(0, newlineIndex).match(/https?:\/\/\S+/);

        if (!match) {
          fail(`unexpected startup output: ${JSON.stringify(text.trim())}`);

          return;
        }

        cleanup();
        resolveUrl(match[0]);
      };

      const onError = (error: Error) => fail(error.message);
      const onClose = (code: number | null, signal: NodeJS.Signals | null) =>
        fail(
          `server exited before ready (code=${code ?? "null"}, signal=${signal ?? "null"})`,
        );
      const timer = setTimeout(
        () =>
          fail(
            `timed out after ${SERVER_START_TIMEOUT_MS}ms waiting for listening URL`,
          ),
        SERVER_START_TIMEOUT_MS,
      );
      timer.unref();

      child.stdout.on("data", onData);
      child.once("error", onError);
      child.once("close", onClose);
    });

    return {
      label,
      url,
      fixture,
      stop,
      diagnostics,
      isAlive: () => child.exitCode === null && child.signalCode === null,
    };
  } catch (error) {
    await stop().catch(() => {});
    throw error;
  }
};
