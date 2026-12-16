import assert from "node:assert/strict";

import type { Browser, Page, ViewportSize } from "playwright";

import type { RunningServer } from "./server.ts";

const PROVIDERS = [
  "codex",
  "grok",
  "claude",
  "antigravity",
  "t3",
  "opencode",
] as const;
const PAGE_TIMEOUT_MS = 10_000;
const DIAGNOSTIC_TIMEOUT_MS = 1_000;

export const clickButton = (page: Page, name: string) =>
  page.getByRole("button", { name, exact: true }).click();

export const loadWithModels = async (
  page: Page,
  url: string | null,
  providers: readonly string[] = PROVIDERS,
) => {
  const pending = providers.map((provider) =>
    page.waitForResponse(
      new URL("/api/models/" + provider, url ?? page.url()).href,
    ),
  );

  try {
    await (url ? page.goto(url) : page.reload());

    return await Promise.all(pending);
  } catch (error) {
    await Promise.allSettled(pending);
    throw error;
  }
};

export const withPage = async (
  browser: Browser,
  options: {
    viewport?: ViewportSize;
    reducedMotion?: "no-preference" | "reduce";
    initScript?: () => void;
    server?: RunningServer;
  },
  run: (page: Page) => Promise<void>,
) => {
  const context = await browser.newContext({
    viewport: options.viewport ?? { width: 1280, height: 720 },
    reducedMotion: options.reducedMotion,
  });

  if (options.initScript) {
    await context.addInitScript(options.initScript);
  }

  const page = await context.newPage();
  page.setDefaultTimeout(PAGE_TIMEOUT_MS);
  const pageErrors: string[] = [];
  const consoleLogs: string[] = [];

  page.on("pageerror", (error) => {
    pageErrors.push(error.stack ?? error.message);
  });
  page.on("console", (message) => {
    consoleLogs.push(`[${message.type()}] ${message.text().slice(0, 200)}`);
  });

  try {
    await run(page);
    assert.deepEqual(pageErrors, [], "Unexpected uncaught page errors");
  } catch (error) {
    const bodyText = await page
      .locator("body")
      .innerText({ timeout: DIAGNOSTIC_TIMEOUT_MS })
      .catch(() => "<unavailable>");
    const details = [
      `URL: ${page.url()}`,
      pageErrors.length > 0 ? `Page errors:\n${pageErrors.join("\n")}` : "",
      consoleLogs.length > 0
        ? `Console output (last 20):\n${consoleLogs.slice(-20).join("\n")}`
        : "",
      `Page text:\n${bodyText.slice(0, 1000)}`,
      options.server && !options.server.isAlive()
        ? `Server died (${options.server.label}):\n${options.server.diagnostics()}`
        : "",
    ]
      .filter(Boolean)
      .join("\n\n");
    const baseMessage = error instanceof Error ? error.message : String(error);

    throw new Error(`${baseMessage}\n\n${details}`, { cause: error });
  } finally {
    await context.close().catch(() => {});
  }
};
