import assert from "node:assert/strict";

import { chromium } from "playwright";

import { testLongEvidence } from "./__test__/evidence.ts";
import { testChecksOnly, testRunLifecycle } from "./__test__/lifecycle.ts";
import { testNativeDesktop } from "./__test__/native.ts";
import { testSetupAndModelPicker } from "./__test__/picker.ts";
import {
  createFixture,
  type RunningServer,
  startServer,
} from "./__test__/server.ts";
import { testSettingsAndPreferences } from "./__test__/settings.ts";

const testOriginProtection = async (server: RunningServer) => {
  const endpoint = server.url + "/api/command";

  for (const origin of ["https://example.org", "null"]) {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { origin, "Content-Type": "application/json" },
      body: '["archive"]',
    });
    assert.equal(
      response.status,
      403,
      `Expected POST /api/command with Origin ${origin} to be rejected with 403`,
    );
  }
};

const main = async () => {
  const cleanups: Array<() => Promise<void> | void> = [];

  try {
    const readOnlyFixture = createFixture();
    cleanups.push(readOnlyFixture.cleanup);
    const lifecycleFixture = createFixture();
    cleanups.push(lifecycleFixture.cleanup);

    const [browserResult, readOnlyResult, lifecycleResult] =
      await Promise.allSettled([
        chromium.launch({ executablePath: process.env.CHROMIUM }),
        startServer("read-only", readOnlyFixture),
        startServer("lifecycle", lifecycleFixture),
      ]);

    if (browserResult.status === "fulfilled") {
      cleanups.push(() => browserResult.value.close());
    }

    if (readOnlyResult.status === "fulfilled") {
      cleanups.push(readOnlyResult.value.stop);
    }

    if (lifecycleResult.status === "fulfilled") {
      cleanups.push(lifecycleResult.value.stop);
    }

    const startupErrors = [
      browserResult,
      readOnlyResult,
      lifecycleResult,
    ].filter(
      (result): result is PromiseRejectedResult => result.status === "rejected",
    );

    if (startupErrors.length > 0) {
      throw new AggregateError(
        startupErrors.map(({ reason }) => reason),
        startupErrors
          .map(({ reason }) =>
            reason instanceof Error ? reason.message : String(reason),
          )
          .join("\n\n"),
      );
    }

    if (
      browserResult.status !== "fulfilled" ||
      readOnlyResult.status !== "fulfilled" ||
      lifecycleResult.status !== "fulfilled"
    ) {
      throw new Error("Unexpected startup state");
    }

    const browser = browserResult.value;
    const readOnlyServer = readOnlyResult.value;
    const lifecycleServer = lifecycleResult.value;
    const checksFixture = createFixture({ checks: ["grep -qx 40 score"] });
    cleanups.push(checksFixture.cleanup);
    const scenarios = [
      {
        name: "checks-only review",
        run: async () => {
          const server = await startServer("checks", checksFixture);
          cleanups.push(server.stop);
          await testChecksOnly(browser, server);
        },
      },
      {
        name: "api origin protection",
        run: () => testOriginProtection(readOnlyServer),
      },
      {
        name: "setup, model discovery, and model picker",
        run: () => testSetupAndModelPicker(browser, readOnlyServer),
      },
      {
        name: "settings and preference persistence",
        run: () => testSettingsAndPreferences(browser, readOnlyServer),
      },
      {
        name: "experiment run lifecycle",
        run: () => testRunLifecycle(browser, lifecycleServer),
      },
      {
        name: "long evaluation evidence",
        run: () => testLongEvidence(browser, readOnlyServer),
      },
      {
        name: "native desktop shell",
        run: () => testNativeDesktop(browser, readOnlyServer),
      },
    ];
    const results = await Promise.allSettled(
      scenarios.map(async ({ name, run }) => {
        const startedAt = performance.now();

        try {
          await run();
          console.log(
            `PASS [${name}] (${Math.round(performance.now() - startedAt)}ms)`,
          );
        } catch (error) {
          const message =
            error instanceof Error ? error.message : String(error);

          throw new Error(
            `FAIL [${name}] (${Math.round(performance.now() - startedAt)}ms)\n${message}`,
            { cause: error },
          );
        }
      }),
    );
    const failures = results.filter(
      (result): result is PromiseRejectedResult => result.status === "rejected",
    );

    if (failures.length > 0) {
      const summary = failures
        .map(({ reason }) =>
          reason instanceof Error ? reason.message : String(reason),
        )
        .join("\n\n---\n\n");

      throw new Error(
        `${failures.length}/${scenarios.length} dashboard scenarios failed:\n\n${summary}`,
      );
    }

    console.log("Dashboard passed");
  } finally {
    const teardownErrors: unknown[] = [];

    for (const cleanup of cleanups.toReversed()) {
      try {
        await cleanup();
      } catch (error) {
        teardownErrors.push(error);
      }
    }

    if (teardownErrors.length > 0) {
      console.error("Cleanup errors:", teardownErrors);
      process.exitCode = 1;
    }
  }
};

await main();
