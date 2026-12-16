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
          activity: [
            {
              time: 1000,
              role: "orchestrator",
              kind: "start",
              text: "codex",
              turn: 1000,
            },
            {
              time: 1010,
              role: "orchestrator",
              kind: "output",
              text: "Inspecting the baseline",
              turn: 1000,
            },
            {
              time: 2000,
              role: "experiment",
              kind: "start",
              text: "codex",
              turn: 2000,
            },
            ...Array.from({ length: 50 }, (_, index) => ({
              time: 2010 + index,
              role: "experiment",
              kind: "tool",
              text: "read_file target-" + index,
              turn: 2000,
            })),
          ],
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
              rubric: { criteria: ["Performance: " + evidence] },
            },
            budget: { experiments: 10 },
          },
          run: {
            status: "paused",
            message: evidence,
            baseline_evaluation: evaluation,
            best_evaluation: {
              ...evaluation,
              checks: {
                ...evaluation.checks,
                passed: 1,
                results: [
                  { passed: true, command: "run checks", output: "Done" },
                ],
              },
            },
            baseline: "initial",
            best: "improved",
            count: 0,
          },
          elapsed: "2m",
          gain: "—",
          action: "resume",
          records: [],
        };
        window.addEventListener("next-output", () =>
          snapshot.activity.push({
            time: 3000,
            role: "experiment",
            kind: "output",
            text: "Finished reading",
            turn: 2000,
          }),
        );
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
                  return structuredClone(snapshot);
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
      await page.getByRole("heading", { name: "1 requirement left" }).waitFor();
      await page.getByText("Now passing", { exact: true }).waitFor();
      assert.deepEqual(
        await page.locator(".progress-track-count").allTextContents(),
        ["0/2", "1/2"],
      );

      const transcript = page.getByRole("log");
      await page.waitForFunction(() => {
        const log = document.querySelector("[role=log]")!;

        return (
          log.scrollTop > 0 &&
          log.scrollHeight - log.scrollTop <= log.clientHeight + 1
        );
      });
      await transcript.evaluate((element) => (element.scrollTop = 0));
      const jump = page.getByRole("button", { name: /Jump to latest/ });
      await jump.waitFor();
      await page.evaluate(() => window.dispatchEvent(new Event("next-output")));
      await transcript.getByText("Finished reading").waitFor();
      assert.equal(
        await transcript.evaluate((element) => element.scrollTop),
        0,
      );
      await jump.click();
      await page.getByRole("tab", { name: "Agents" }).click();
      await page
        .locator(".agent-list")
        .getByRole("button", { name: /orchestrator/i })
        .click();
      await transcript.getByText("Inspecting the baseline").waitFor();
      assert.equal(await transcript.getByText("Finished reading").count(), 0);
      await page.getByRole("tab", { name: "Agents" }).click();
      await page
        .locator(".agent-list")
        .getByRole("button", { name: /experiment/i })
        .click();
      await transcript.getByText("Finished reading").waitFor();
      await page.getByRole("tab", { name: /orchestrator/i }).click();
      await transcript.getByText("Inspecting the baseline").waitFor();
      await page.getByRole("button", { name: /Close orchestrator/i }).click();
      await page.getByRole("tab", { name: "Live" }).click();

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
          const rail = await page.locator(".agent-feed").boundingBox();
          assert(rail);

          if (width >= 640) {
            assert(rail.width >= width * 0.2 && rail.width <= width * 0.3);
            assert(Math.abs(rail.x + rail.width - width) < 1);
          }

          const positions = await page.evaluate(() => {
            const heading = document
              .querySelector(".heading")!
              .getBoundingClientRect();
            const verdicts = document
              .querySelector(".progress")!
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
