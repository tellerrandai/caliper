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
    await page
      .getByRole("dialog")
      .getByText("head -n 1 score", { exact: true })
      .waitFor();
    await page.getByText("Full plan").click();
    assert.match(
      await page.locator("dialog pre").innerText(),
      /"experiments": 7/,
    );
    await page.getByText("Full plan").click();
    await clickButton(page, "Approve plan");
    await page
      .getByRole("heading", { name: "Workload optimization" })
      .waitFor();
    await clickButton(page, "Start run");

    await page
      .getByText("Simplify the implementation", { exact: true })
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

    await clickButton(page, "Review changes");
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
    await page.locator(".patch-head button").click();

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

    await clickButton(page, "Journal");
    await clickButton(page, "Close");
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
    await page
      .getByRole("dialog")
      .getByText("grep -qx 40 score")
      .first()
      .waitFor();
    await clickButton(page, "Approve plan");
    await page
      .getByRole("heading", { name: "Workload optimization" })
      .waitFor();
    await clickButton(page, "Start run");
    await page.locator("button.row").waitFor();
    await page.locator(".stats").getByText("1/1", { exact: true }).waitFor();
    assert.equal(await page.locator(".plot").count(), 0);
    await clickButton(page, "Review changes");
    await page.getByText("Verification evidence").click();
    await page
      .getByRole("dialog")
      .getByText("grep -qx 40 score")
      .first()
      .waitFor();
    await clickButton(page, "Apply changes");
    await clickButton(page, "Confirm apply");
    await page.getByText("Applied to working tree").waitFor();
    await clickButton(page, "Close");
    await clickButton(page, "Review changes");
    await page.getByText("Applied to working tree").waitFor();
    assert.equal(
      await page.getByRole("button", { name: "Apply changes" }).count(),
      0,
    );
  });
};
