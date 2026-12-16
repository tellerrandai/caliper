import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";

import type { Browser } from "playwright";

import { clickButton, loadWithModels, withPage } from "./page.ts";
import type { RunningServer } from "./server.ts";

export const testSetupAndModelPicker = async (
  browser: Browser,
  server: RunningServer,
) => {
  await withPage(browser, { server }, async (page) => {
    const responses = await loadWithModels(page, server.url);
    await page.getByRole("heading", { name: "What are we looping?" }).waitFor();

    for (const response of responses) {
      assert(
        (await response.json()).length > 0,
        `Expected non-empty model catalog from ${response.url()}`,
      );
    }

    await fetch(server.url + "/api/models/antigravity");
    assert.equal(
      readFileSync(join(server.fixture.root, "discovery"), "utf8"),
      "agy\n",
    );
    assert(
      await page
        .getByRole("button", { name: "Draft plan", exact: true })
        .isDisabled(),
    );
    await clickButton(page, "Latency");
    assert.match(await page.getByLabel("Objective").inputValue(), /p95/);
    await page.getByLabel("Objective").fill("Reduce workload");
    assert.equal(
      await page
        .locator(".mast b svg")
        .evaluate((element) => getComputedStyle(element).color),
      "rgb(255, 255, 255)",
    );

    const loopLogo = page.locator(".art");
    const sample = (seconds: number) =>
      loopLogo.evaluate((svg, time) => {
        if (!(svg instanceof SVGSVGElement)) {
          throw new Error("Missing loopLogo SVG");
        }

        svg.setCurrentTime(time);

        return svg.querySelector("path")!.getBBox().width;
      }, seconds);

    await page.emulateMedia({ reducedMotion: "no-preference" });
    await loopLogo.locator("animate").first().waitFor({ state: "attached" });
    assert(Math.abs((await sample(0)) - (await sample(3.5))) > 1);
    await page.emulateMedia({ reducedMotion: "reduce" });
    await loopLogo.locator("animate").first().waitFor({ state: "detached" });
    assert.equal(await sample(0), await sample(3.5));

    const models = page.locator("#model-trigger");
    await models.getByText("Model 2", { exact: true }).waitFor();
    assert.equal(await models.innerText(), "Model 2");
    await models.hover();
    assert(
      await models.evaluate((trigger) =>
        [trigger, trigger.parentElement!].every((element) => {
          const style = getComputedStyle(element);

          return (
            style.backgroundColor === "rgba(0, 0, 0, 0)" &&
            style.borderWidth === "0px"
          );
        }),
      ),
    );
    assert(
      await models.evaluate(
        (trigger) =>
          trigger.querySelector("svg")!.getBoundingClientRect().left -
            trigger.querySelector("span")!.getBoundingClientRect().right <=
          8,
      ),
    );
    assert.equal(await page.locator("[name=model]").inputValue(), "");

    const search = page.getByRole("combobox", { name: "Search models" });
    const geometry = () =>
      page.evaluate(() => [
        window.scrollY,
        document.documentElement.scrollHeight,
        document.documentElement.clientWidth,
        ...Array.from(
          document.querySelectorAll(".composer,.trigger,.primary"),
          (element) => element.getBoundingClientRect().toJSON(),
        ),
      ]);

    await page.evaluate(() => document.fonts.ready);

    for (const [width, height] of [
      [1280, 720],
      [760, 530],
      [375, 667],
      [320, 460],
    ]) {
      await page.setViewportSize({ width, height });
      await models.scrollIntoViewIfNeeded();
      const before = await geometry();
      assert(
        await page
          .locator(".tools")
          .evaluate(
            (tools) =>
              tools.scrollWidth <= tools.clientWidth &&
              tools.clientHeight <= 42,
          ),
        `Expected .tools to fit without wrapping at ${width}x${height}`,
      );
      await models.click();
      await search.press("End");
      const menu = page.getByRole("listbox");
      await page.waitForFunction(() => {
        const list = document.querySelector("[role=listbox]:not([hidden])");

        return (
          list && list.scrollTop + list.clientHeight >= list.scrollHeight - 6
        );
      });
      const bounds = await page.locator("#model-menu").boundingBox();
      assert(bounds, `Expected visible #model-menu at ${width}x${height}`);
      assert(
        await menu.evaluate((element) => {
          const styles = getComputedStyle(element);

          return (
            ((styles.scrollbarWidth === "thin" ||
              (styles.scrollbarWidth === "none" &&
                getComputedStyle(document.documentElement).scrollbarWidth ===
                  "none")) &&
              styles.scrollbarColor.endsWith("rgba(0, 0, 0, 0)")) ||
            (getComputedStyle(element, "::-webkit-scrollbar").width === "6px" &&
              getComputedStyle(element, "::-webkit-scrollbar-track")
                .backgroundColor === "rgba(0, 0, 0, 0)")
          );
        }),
      );
      assert(
        bounds.y >= 0 &&
          bounds.y + bounds.height <= height &&
          bounds.x >= 0 &&
          bounds.x + bounds.width <= width,
        `Expected #model-menu within ${width}x${height} viewport, got ${JSON.stringify(bounds)}`,
      );
      assert.deepEqual(await geometry(), before);
      await search.press("Tab");
      assert(
        await page
          .locator(".sources button")
          .first()
          .evaluate((element) => element === document.activeElement),
      );
      await page.keyboard.press("Escape");
      assert.deepEqual(await geometry(), before);
      assert(
        await models.evaluate((element) => element === document.activeElement),
      );
      assert.equal(
        await models.evaluate(
          (element) => getComputedStyle(element).outlineStyle,
        ),
        "solid",
      );
    }

    await page.setViewportSize({ width: 1280, height: 720 });
    await models.click();
    await search.fill("test-codex");
    await page.getByRole("option", { name: "Test Codex", exact: true }).click();
    assert.equal(await models.innerText(), "Test Codex");

    await models.click();
    await clickButton(page, "Claude");
    await page.getByRole("option", { name: "Claude Fable 5.1" }).waitFor();
    await search.fill("opus");
    await search.press("Enter");
    assert.equal(await models.innerText(), "Claude Opus 5.5");
    assert.equal(await page.locator("[name=model]").inputValue(), "opus");

    await models.click();
    await search.fill("my-custom-id");
    await search.press("Enter");
    assert.equal(
      await page.locator("[name=model]").inputValue(),
      "my-custom-id",
    );

    await models.click();
    await clickButton(page, "Antigravity");
    await page.getByRole("option", { name: "Claude Opus 5.5 (Low)" }).waitFor();
    await page.getByRole("option", { name: "Gemini 4 Neon (High)" }).click();
    assert.equal(
      await page.locator("[name=provider]").inputValue(),
      "antigravity",
    );
    assert.equal(
      await page.locator("[name=model]").inputValue(),
      "gemini-4-neon-high",
    );

    await models.click();
    await page.getByRole("button", { name: "T3 Code" }).click();
    assert.deepEqual(
      await page.locator("#model-list [role=option] span").allTextContents(),
      [
        "Default",
        "Gemini 4 Neon",
        "Claude Opus 5.5",
        "Newest",
        "Older",
        "Unused",
      ],
    );
    assert.equal(
      await page.getByRole("option", { name: "Retired model" }).count(),
      0,
    );
    await page.getByRole("option", { name: "Default", exact: true }).click();
    assert.equal(await models.innerText(), "Claude Opus 5.5");
    assert.equal(
      await page.locator("[name=model]").inputValue(),
      "claudeAgent/claude-opus-5-5",
    );

    await models.click();
    await page
      .getByRole("option", { name: "Claude Opus 5.5", exact: true })
      .click();
    assert.equal(await page.locator("[name=provider]").inputValue(), "t3");
    assert.equal(
      await page.locator("[name=model]").inputValue(),
      "claudeAgent/claude-opus-5-5",
    );

    await models.click();
    await clickButton(page, "OpenCode");
    assert.deepEqual(
      await page.locator("#model-list [role=option] span").allTextContents(),
      ["Default", "GPT-5.3 · openai", "GPT-5.3 · openrouter/openai"],
    );
    await search.fill("missing-model");
    assert.equal(await page.getByRole("option").count(), 0);
    await search.fill("openrouter");
    await search.press("Enter");
    assert.equal(
      await page.locator("[name=provider]").inputValue(),
      "opencode",
    );
    assert.equal(
      await page.locator("[name=model]").inputValue(),
      "openrouter/openai/gpt-5.3",
    );
    assert.equal(await models.innerText(), "GPT-5.3 · openrouter/openai");

    await models.click();
    await search.fill("local/custom_model:latest");
    await search.press("Enter");
    assert.equal(
      await page.locator("[name=model]").inputValue(),
      "local/custom_model:latest",
    );

    await models.click();
    const grokBuild = page.getByRole("button", {
      name: "Grok Build",
      exact: true,
    });
    await grokBuild.click();
    const providerIcon = await grokBuild.locator("img").getAttribute("src");
    assert.notEqual(
      providerIcon,
      await page
        .getByRole("option", { name: "Grok Test" })
        .locator("img")
        .getAttribute("src"),
    );
    await page.getByRole("option", { name: "Claude Sonnet 5.5" }).waitFor();
    await page.getByRole("option", { name: "Grok Test" }).click();
    assert.equal(await models.innerText(), "Grok Test");
    assert.equal(await models.locator("img").getAttribute("src"), providerIcon);
    await page.locator(".provider img").evaluateAll((images) =>
      Promise.all(
        images.map((image) => {
          if (!(image instanceof HTMLImageElement)) {
            throw new Error("Expected image");
          }

          return image.decode();
        }),
      ),
    );
    assert.equal(
      await page
        .locator(
          '.composer [name="experiments"], .composer [aria-label*="iteration" i]',
        )
        .count(),
      0,
    );
  });
};
