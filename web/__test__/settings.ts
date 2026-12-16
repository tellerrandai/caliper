import assert from "node:assert/strict";

import type { Browser } from "playwright";

import { clickButton, loadWithModels, withPage } from "./page.ts";
import type { RunningServer } from "./server.ts";

export const testSettingsAndPreferences = async (
  browser: Browser,
  server: RunningServer,
) => {
  await withPage(
    browser,
    { viewport: { width: 375, height: 740 }, server },
    async (page) => {
      await loadWithModels(page, server.url);
      await page.getByLabel("Objective").waitFor();
      await page.getByLabel("Objective").fill("Keep my draft");
      await clickButton(page, "Settings");
      await page.getByLabel("Default iterations").fill("12");
      assert.equal(await page.locator(".settings select").count(), 0);

      const defaultProvider = page.getByRole("combobox", {
        name: "Default provider",
      });
      await defaultProvider.click();
      await page.getByRole("option", { name: "Claude", exact: true }).click();
      assert.equal(await defaultProvider.innerText(), "Claude");

      await clickButton(page, "Providers");
      const codexModel = page.getByRole("combobox", { name: "Codex model" });
      const claudeModel = page.getByRole("combobox", { name: "Claude model" });
      const grokModel = page.getByRole("combobox", {
        name: "Grok Build model",
      });
      const t3Model = page.getByRole("combobox", { name: "T3 Code model" });
      await Promise.all([
        codexModel.getByText("Model 2", { exact: true }).waitFor(),
        claudeModel.getByText("Claude Opus 5.5", { exact: true }).waitFor(),
        grokModel.getByText("Grok Test", { exact: true }).waitFor(),
        t3Model.getByText("Claude Opus 5.5", { exact: true }).waitFor(),
      ]);
      assert.deepEqual(
        await page
          .locator(".provider-setting .setting-dropdown span")
          .allTextContents(),
        [
          "Model 2",
          "Claude Opus 5.5",
          "Grok Test",
          "Default",
          "Claude Opus 5.5",
          "Default",
        ],
      );

      const openCodeModel = page.getByRole("combobox", {
        name: "OpenCode model",
      });
      await openCodeModel.click();
      await page
        .getByRole("option", { name: "GPT-5.3 · openai", exact: true })
        .click();
      assert.equal(await openCodeModel.innerText(), "GPT-5.3 · openai");

      await claudeModel.click();
      await page.keyboard.press("ArrowDown");
      await page.keyboard.press("Enter");
      assert.equal(await claudeModel.innerText(), "Claude Opus 5.5");
      await claudeModel.click();
      assert.equal(
        await page.getByRole("option", { selected: true }).innerText(),
        "Claude Opus 5.5",
      );
      await page.keyboard.press("Escape");
      assert.equal(await page.locator(".setting-options").count(), 0);

      const beforeMenu = await codexModel.boundingBox();
      await codexModel.click();
      await page.keyboard.press("End");
      await page.waitForFunction(() => {
        const list = document.querySelector(".setting-options");

        return list !== null && list.scrollTop > 0;
      });
      assert.deepEqual(await codexModel.boundingBox(), beforeMenu);
      assert(
        await page.locator(".setting-options").evaluate((list) => {
          const bounds = list.getBoundingClientRect();

          return (
            list.scrollTop > 0 &&
            bounds.top >= 0 &&
            bounds.bottom <= innerHeight &&
            bounds.right <= innerWidth
          );
        }),
      );
      await page.getByRole("heading", { name: "Providers" }).click();
      assert.equal(await page.locator(".setting-options").count(), 0);

      await page.getByLabel("Enable Codex").uncheck();
      assert(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      );
      await clickButton(page, "Appearance");
      await page.getByLabel("Animate logo").uncheck();
      await clickButton(page, "Back to Looper");
      assert.equal(
        await page.getByLabel("Objective").inputValue(),
        "Keep my draft",
      );

      await page.emulateMedia({ reducedMotion: "no-preference" });
      await loadWithModels(page, null, ["claude", "opencode"]);
      await page.getByLabel("Objective").waitFor();
      assert.equal(await page.locator(".art animate").count(), 0);
      await page
        .getByRole("button", { name: /Model, Claude, Claude Opus/ })
        .click();
      assert.equal(
        await page.getByRole("button", { name: "Codex", exact: true }).count(),
        0,
      );
      await page.keyboard.press("Escape");
      await page.keyboard.press("Control+,");
      assert.equal(
        await page.getByLabel("Default iterations").inputValue(),
        "12",
      );
      await clickButton(page, "Providers");
      await claudeModel.getByText("Claude Opus 5.5", { exact: true }).waitFor();
      assert.equal(await claudeModel.innerText(), "Claude Opus 5.5");
      assert.equal(await openCodeModel.innerText(), "GPT-5.3 · openai");

      for (const name of ["Grok Build", "Antigravity", "T3 Code", "OpenCode"]) {
        await page.getByLabel("Enable " + name).uncheck();
      }

      assert(await page.getByLabel("Enable Claude").isDisabled());
      await page.keyboard.press("Escape");
      await page.getByLabel("Objective").waitFor();
    },
  );
};
