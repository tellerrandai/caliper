import assert from "node:assert/strict";

import type { Browser } from "playwright";

import { clickButton, withPage } from "./page.ts";
import type { RunningServer } from "./server.ts";

const installNativeMock = () => {
  Object.defineProperty(navigator, "platform", { value: "MacIntel" });
  const project = { selected: false, name: "native-test" };
  Object.assign(window, {
    __TAURI__: {
      core: {
        invoke: async (
          name: string,
          args?: { inset?: number; path?: string; provider?: string },
        ) => {
          if (name === "set_header_inset") {
            if (document.body.dataset.inset === String(args?.inset)) {
              document.documentElement.dataset.duplicateInset = "true";
            }

            document.body.dataset.inset = String(args?.inset);

            return;
          }

          if (name === "models") {
            const { dataset } = document.documentElement;

            if (!dataset.dashboardLoaded) {
              dataset.earlyModels = "true";
            }

            if (args?.provider === "codex" || args?.provider === "t3") {
              return ["local-model"];
            }

            if (dataset.discovering) {
              dataset.overlap = "true";
            }

            dataset.discovering = args?.provider;
            await new Promise((resolveFrame) =>
              requestAnimationFrame(resolveFrame),
            );
            delete dataset.discovering;
            dataset.loads = String(Number(dataset.loads ?? 0) + 1);

            return args?.provider === "grok" ? [] : ["cached-model"];
          }

          if (name === "repositories") {
            return ["native-test", "other"].map((repoName) => ({
              path: "/" + repoName,
              selected: repoName === project.name,
              objective: "Reduce latency",
              status: "running",
              elapsed: "12m",
              gain: "14%",
            }));
          }

          if (name === "select_repository") {
            project.name = args!.path!.slice(1);

            return;
          }

          if (name === "choose_repository") {
            project.selected = true;

            return true;
          }

          if (name === "dashboard") {
            document.documentElement.dataset.dashboardLoaded = "true";

            return project.selected
              ? { project: project.name, records: [] }
              : null;
          }

          throw new Error(`Unexpected native invoke: ${name}`);
        },
      },
    },
  });
};

export const testNativeDesktop = async (
  browser: Browser,
  server: RunningServer,
) => {
  await withPage(
    browser,
    {
      viewport: { width: 760, height: 560 },
      reducedMotion: "no-preference",
      initScript: installNativeMock,
      server,
    },
    async (page) => {
      await page.goto(server.url);
      await page.getByText("Choose a repository").waitFor();
      await page.waitForFunction(
        () => document.documentElement.dataset.loads === "4",
      );
      assert.equal(
        await page.locator("html").getAttribute("data-overlap"),
        null,
      );
      assert.equal(
        await page.locator("html").getAttribute("data-early-models"),
        null,
      );
      assert.equal(
        await page.locator("html").getAttribute("data-duplicate-inset"),
        null,
      );

      await page.reload();
      await page.getByText("Choose a repository").waitFor();
      assert.equal(
        await page.locator(".mast").getAttribute("data-tauri-drag-region"),
        "false",
      );
      await page.waitForFunction(() => Number(document.body.dataset.inset) > 0);
      await clickButton(page, "Settings");
      await clickButton(page, "Back to Looper");
      await page.keyboard.press("Control+o");
      await page.locator(".project").getByText("native-test").waitFor();

      await page.getByLabel("Objective").fill("Native draft");
      await page
        .locator(".repositories")
        .getByText("other", { exact: true })
        .click();
      await page.locator(".project").getByText("other").waitFor();
      assert.equal(await page.getByLabel("Objective").inputValue(), "");
      await page
        .locator(".repositories")
        .getByText("native-test", { exact: true })
        .click();
      await page.locator(".project").getByText("native-test").waitFor();
      assert.equal(
        await page.getByLabel("Objective").inputValue(),
        "Native draft",
      );

      const sidebar = page.locator(".repositories");
      await sidebar.evaluate((element) => {
        delete element.dataset.transitioned;
        element.addEventListener("transitionend", (event) => {
          if (event.target === element) {
            element.dataset.transitioned = "true";
          }
        });
      });
      await clickButton(page, "Toggle repositories");
      assert(
        await sidebar.evaluate((element) => element.hasAttribute("inert")),
      );
      assert.equal(
        await page.evaluate(
          () => getComputedStyle(document.documentElement).overscrollBehavior,
        ),
        "none",
      );
      assert.equal(
        await page.evaluate(() => document.documentElement.scrollHeight),
        560,
      );
      await sidebar.waitFor({ state: "hidden" });
      await page.waitForFunction(
        () =>
          document.querySelector<HTMLElement>(".repositories")?.dataset
            .transitioned === "true",
      );

      await page.emulateMedia({ reducedMotion: "reduce" });
      await sidebar.evaluate((element) => {
        delete element.dataset.transitionStarted;
        element.addEventListener("transitionrun", (event) => {
          if (event.target === element) {
            element.dataset.transitionStarted = "true";
          }
        });
      });
      await clickButton(page, "Toggle repositories");
      assert(await sidebar.isVisible());
      assert.equal(
        await sidebar.evaluate((element) => element.hasAttribute("inert")),
        false,
      );
      assert.equal(
        await sidebar.evaluate((element) => element.getAnimations().length),
        0,
      );
      await clickButton(page, "Toggle repositories");
      assert(await sidebar.isHidden());
      assert(
        await sidebar.evaluate((element) => element.hasAttribute("inert")),
      );
      assert.equal(
        await sidebar.evaluate((element) => element.dataset.transitionStarted),
        undefined,
      );

      await page.setViewportSize({ width: 640, height: 480 });
      const switcher = page.getByRole("combobox", {
        name: "Switch repository",
      });
      await switcher.press("Enter");
      await switcher.press("ArrowDown");
      await switcher.press("Enter");
      await page.locator(".project").getByText("other").waitFor();
      await page.waitForFunction(
        () =>
          Number(document.body.dataset.inset) ===
          Math.ceil(
            innerWidth -
              document.querySelector(".mast-actions")!.getBoundingClientRect()
                .left,
          ),
      );
      await page.getByLabel("Objective").waitFor();
      assert.equal(await page.locator("html").getAttribute("data-loads"), null);
      assert.equal(
        await page.locator("html").getAttribute("data-early-models"),
        null,
      );
      assert.equal(
        await page.locator("html").getAttribute("data-duplicate-inset"),
        null,
      );
      assert.equal(
        await page.locator("#model-list li[role=option]").count(),
        0,
      );
      await page.locator("#model-trigger").click();
      await clickButton(page, "Grok Build");
      await page.waitForFunction(
        () => document.documentElement.dataset.loads === "1",
      );
      await page.keyboard.press("Escape");
    },
  );
};
