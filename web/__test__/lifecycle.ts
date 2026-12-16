import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";

import type { Browser } from "playwright";

import { clickButton, loadWithModels, withPage } from "./page.ts";
import type { RunningServer } from "./server.ts";

export const testRunLifecycle = async (
  browser: Browser,
  server: RunningServer,
) => {
  await withPage(browser, { server }, async (page) => {
    await loadWithModels(page, server.url, ["grok"]);
    await page.getByRole("heading", { name: "What are we looping?" }).waitFor();
    await page.getByLabel("Objective").fill("Reduce workload");
    await page.locator("#model-trigger").click();
    await clickButton(page, "Grok Build");
    await page.getByRole("option", { name: "Grok Test" }).click();

    await clickButton(page, "Settings");
    assert.equal(
      await page.getByLabel("Default iterations").inputValue(),
      "20",
    );
    await page.getByLabel("Default iterations").fill("7");
    await clickButton(page, "Back to Looper");

    const pendingDraft = Promise.withResolvers<void>();
    await page.route(
      "**/api/command",
      async (route) => {
        await pendingDraft.promise;
        await route.fulfill({
          status: 500,
          json: { error: "Verifier unavailable" },
        });
      },
      { times: 1 },
    );

    try {
      await clickButton(page, "Draft plan");
      await page.getByRole("heading", { name: "Reduce workload" }).waitFor();
      await page
        .getByRole("progressbar", { name: "Drafting evaluation plan" })
        .waitFor();
      assert.equal(await page.getByLabel("Objective").isVisible(), false);
      await page
        .getByRole("timer")
        .filter({ hasText: /0:0[1-9]/ })
        .waitFor();
    } finally {
      pendingDraft.resolve();
    }

    await page
      .getByRole("alert")
      .filter({ hasText: "Verifier unavailable" })
      .waitFor();
    assert.equal(
      await page.getByLabel("Objective").inputValue(),
      "Reduce workload",
    );
    await clickButton(page, "Draft plan");
    const review = page.getByRole("article", { name: "Evaluation plan" });
    assert.equal(
      await review.getByLabel("Metric", { exact: true }).inputValue(),
      "head -n 1 score",
    );
    const previousPlan = await page.evaluate(async () => {
      const response = await fetch("/api/command", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(["plan"]),
      });

      return response.json();
    });
    await review.getByLabel("Verification model", { exact: true }).click();
    await page.getByRole("option", { name: /Sonnet/ }).click();
    await review.getByLabel("Setup", { exact: true }).fill("test -f score");
    await review.getByLabel("Iterations", { exact: true }).fill("8");
    await clickButton(page, "Save plan");
    await review.getByRole("button", { name: "Approve plan" }).waitFor();
    assert.equal(
      await review.getByLabel("Setup", { exact: true }).inputValue(),
      "test -f score",
    );
    await review
      .getByLabel("Verification model", { exact: true })
      .getByText(/Sonnet/)
      .waitFor();
    const staleResponse = await page.evaluate(async ({ digest, plan }) => {
      const response = await fetch("/api/command", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(["save-plan", digest, JSON.stringify(plan)]),
      });

      return { status: response.status, body: await response.text() };
    }, previousPlan);
    assert.equal(staleResponse.status, 400);
    assert.match(staleResponse.body, /Plan changed since review/);
    await page.getByText("Full plan").click();
    assert.match(await review.locator("pre").innerText(), /"experiments": 8/);
    await page.getByText("Full plan").click();
    await clickButton(page, "Approve plan");
    await page
      .getByRole("heading", { name: "Workload optimization" })
      .waitFor();
    await clickButton(page, "Start run");

    await page
      .getByRole("button", { name: /Simplify the implementation/ })
      .waitFor();
    await page.locator("button.row").waitFor();
    assert.equal(await page.locator(".plot circle").count(), 2);
    assert.equal(await page.locator(".stats strong").first().innerText(), "40");

    await page.locator(".curve").hover();
    await page.locator(".crosshair").waitFor();
    await page.mouse.move(0, 0);
    await page.locator("button.row").focus();
    await page
      .locator(".crosshair")
      .getByText(/improved/)
      .waitFor();
    await page.keyboard.press("Enter");
    await page
      .getByRole("dialog")
      .getByText(/Simplify the implementation/)
      .waitFor();
    await clickButton(page, "Close");
    await page.locator("button.row:focus").waitFor();

    await clickButton(page, "Diff");
    await page.locator(".evidence").getByText(/40 ms/).waitFor();
    assert.equal(await page.locator(".change-body aside").count(), 0);
    await page.locator(".patch-code").getByText("unchanged").waitFor();
    assert.equal(
      await page
        .locator(".patch-code code")
        .evaluateAll(
          (lines) =>
            new Set(lines.map((line) => line.getBoundingClientRect().left))
              .size,
        ),
      1,
    );
    assert.equal(await page.getByLabel("Viewed").count(), 0);
    await clickButton(page, "Raw");
    assert.match(
      await page.locator(".patch-scroll pre").innerText(),
      /diff --git/,
    );
    await clickButton(page, "Raw");
    await clickButton(page, "Split");
    await page.locator(".split-patch .addition").getByText("+40").waitFor();
    await clickButton(page, "Split");

    await clickButton(page, "Apply changes");
    await clickButton(page, "Cancel");
    assert.equal(
      readFileSync(join(server.fixture.cwd, "score"), "utf8"),
      "100\nunchanged\n",
    );
    await clickButton(page, "Apply changes");
    await clickButton(page, "Confirm apply");
    await page.getByText("Applied to working tree").waitFor();
    assert.equal(
      readFileSync(join(server.fixture.cwd, "score"), "utf8"),
      "40\nunchanged\n",
    );
    await clickButton(page, "Close");

    await page
      .getByRole("list", { name: "Recent agent activity" })
      .getByText("Checking the fixture")
      .first()
      .waitFor();
    await page.getByRole("tab", { name: "Loop" }).click();
    await page.getByRole("article", { name: "Evaluation plan" }).waitFor();
    await page.getByRole("log").waitFor();
    await page.getByRole("tab", { name: "Journal" }).click();
    await page.getByRole("article", { name: "Journal" }).waitFor();
    await page.getByRole("searchbox").fill("no matching entry 567");
    await page.getByText("No matching entries.").waitFor();
    await page.getByRole("searchbox").clear();
    await page.locator(".timeline summary").first().click();
    await page.locator(".timeline details[open] .prose").waitFor();
    await page.keyboard.press("Escape");
    await page.getByRole("tab", { name: "Notes" }).click();
    await page.getByRole("article", { name: "Notes" }).waitFor();
    await page.getByRole("tab", { name: "Summary" }).click();
    await page.setViewportSize({ width: 375, height: 740 });
    assert(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
    page.once("dialog", (dialog) => dialog.accept());
    await clickButton(page, "Archive");
    await page.getByLabel("Objective").waitFor();
  });
};

export const testChecksOnly = async (
  browser: Browser,
  server: RunningServer,
) => {
  await withPage(browser, { server }, async (page) => {
    await loadWithModels(page, server.url, ["grok"]);
    await page.getByLabel("Objective").fill("Fix the failing check");
    await page.locator("#model-trigger").click();
    await clickButton(page, "Grok Build");
    await page.getByRole("option", { name: "Grok Test" }).click();
    await clickButton(page, "Draft plan");
    assert.equal(
      await page.getByLabel("Check 1", { exact: true }).inputValue(),
      "grep -qx 40 score",
    );
    await clickButton(page, "Approve plan");
    await page
      .getByRole("heading", { name: "Workload optimization" })
      .waitFor();
    await clickButton(page, "Start run");
    await page.locator("button.row").waitFor();
    await page.getByText("Every requirement is met", { exact: true }).waitFor();
    await page.locator(".progress-item summary").first().click();
    await page.locator(".progress-item[open]").waitFor();
    assert.equal(await page.locator(".plot").count(), 0);
    await clickButton(page, "Diff");
    await page.getByText("Verification evidence").click();
    await page
      .getByRole("region", { name: "Changes" })
      .getByText("grep -qx 40 score")
      .first()
      .waitFor();
    await clickButton(page, "Apply changes");
    await clickButton(page, "Confirm apply");
    await page.getByText("Applied to working tree").waitFor();
    await clickButton(page, "Close");
    await clickButton(page, "Diff");
    await page.getByText("Applied to working tree").waitFor();
    assert.equal(
      await page.getByRole("button", { name: "Apply changes" }).count(),
      0,
    );
  });
};
