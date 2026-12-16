import assert from "node:assert/strict";

import type { Browser } from "playwright";

import { withPage } from "./page.ts";
import type { RunningServer } from "./server.ts";

export const testLongEvidence = async (
  browser: Browser,
  server: RunningServer,
) => {
  await withPage(
    browser,
    {
      viewport: { width: 1030, height: 740 },
      reducedMotion: "reduce",
      server,
      initScript: () => {
        const agent = { provider: "codex", model: "model-with-long-name" };
        const evidence = "line of detailed evidence ".repeat(120);
        const evaluation = {
          checks: {
            passed: 0,
            total: 1,
            results: [
              {
                passed: false,
                command: "run checks",
                output: "failure".repeat(200),
              },
            ],
          },
          qualitative: {
            satisfied: false,
            summary: evidence,
            criteria: [
              { criterion: "Performance: " + evidence, met: false, evidence },
            ],
          },
        };
        const project = "fixture";
        const snapshot = {
          project,
          plan: {
            title: "Improve performance",
            objective: "Preserve correctness. ".repeat(10),
            agents: {
              experiment: agent,
              verification: agent,
              orchestrator: agent,
            },
            method: {
              checks: ["run checks"],
              metric: "",
              rubric: { criteria: ["Performance"] },
            },
            budget: { experiments: 10 },
          },
          run: {
            status: "paused",
            message: evidence,
            baseline_evaluation: evaluation,
            best_evaluation: evaluation,
            count: 0,
          },
          elapsed: "2m",
          gain: "—",
          action: "resume",
          records: [],
        };
        Object.assign(window, {
          __TAURI__: {
            core: {
              invoke: async (name: string) => {
                if (name === "repositories") {
                  return [
                    { path: "/fixture", selected: true, status: "paused" },
                  ];
                }

                if (name === "dashboard") {
                  return snapshot;
                }

                if (name === "models") {
                  return [];
                }

                return null;
              },
            },
          },
        });
      },
    },
    async (page) => {
      await page.goto(server.url);
      const criterion = page.getByText("Performance", { exact: true });
      await criterion.waitFor();

      for (const width of [1030, 840, 770, 640, 375]) {
        await page.setViewportSize({ width, height: 640 });
        const sidebar = page.getByRole("button", {
          name: "Toggle repositories",
        });

        for (const expanded of [true, false]) {
          if (
            (await sidebar.isVisible()) &&
            ((await sidebar.getAttribute("aria-expanded")) === "true") !==
              expanded
          ) {
            await sidebar.click();
          }

          await criterion.click();
          await page.evaluate(
            () =>
              new Promise<void>((resolve) =>
                requestAnimationFrame(() => resolve()),
              ),
          );
          const positions = await page.evaluate(() => {
            const heading = document
              .querySelector(".heading")!
              .getBoundingClientRect();
            const verdicts = document
              .querySelector(".verdicts")!
              .getBoundingClientRect();
            const iterations = document
              .querySelector(".iteration-head")!
              .getBoundingClientRect();
            const content = document.querySelector(".content")!;

            return {
              overlap:
                heading.bottom > verdicts.top ||
                verdicts.bottom > iterations.top,
              overflow: content.scrollWidth - content.clientWidth,
            };
          });
          assert.deepEqual(
            positions,
            { overlap: false, overflow: 0 },
            JSON.stringify({ width, expanded, positions }),
          );
        }
      }
    },
  );
};
