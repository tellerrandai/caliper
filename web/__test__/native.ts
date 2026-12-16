import assert from "node:assert/strict";

import type { Browser } from "playwright";

import { clickButton, withPage } from "./page.ts";
import type { RunningServer } from "./server.ts";

const installNativeMock = () => {
  Object.defineProperty(navigator, "platform", { value: "MacIntel" });
  const project = { selected: false, name: "native-test" };

  interface MockAgent {
    provider: string;
    model: string | null;
    effort: string | null;
  }

  interface MockAgentPatch {
    provider?: string;
    model?: string;
    effort?: string;
  }

  interface MockBudget {
    experiments: number;
    seconds: number;
    step_seconds: number;
    explore: number;
    reflect_after: number;
    reflections: number;
    disk_mb: number;
    cost_usd: number | null;
  }

  interface MockConfig {
    provider?: string;
    model?: string;
    effort?: string;
    roles?: {
      orchestrator?: MockAgentPatch;
      experiment?: MockAgentPatch;
      verification?: MockAgentPatch;
    };
    budget?: Partial<MockBudget>;
  }

  const globalState: { config: MockConfig; instructions: string } = {
    config: {},
    instructions: "",
  };
  const projectStates: Record<
    string,
    { config: MockConfig; instructions: string }
  > = {
    "/native-test": { config: {}, instructions: "" },
    "/other": { config: {}, instructions: "" },
  };
  const recordedCommands: string[][] = [];
  const staleErrors: string[] = [];

  const normalizeOpt = (value: string): string | null => {
    const trimmed = value.trim();

    return trimmed ? trimmed : null;
  };

  const applyPatch = (target: MockAgent, patch?: MockAgentPatch) => {
    if (!patch) {
      return;
    }

    if (patch.provider && target.provider !== patch.provider) {
      target.provider = patch.provider;
      target.model = null;
      target.effort = null;
    }

    if (patch.model !== undefined) {
      target.model = normalizeOpt(patch.model);
    }

    if (patch.effort !== undefined) {
      target.effort = normalizeOpt(patch.effort);
    }
  };

  const resolveSnapshot = (repo: string | null) => {
    const layers = [globalState.config];

    if (repo) {
      projectStates[repo] ??= { config: {}, instructions: "" };
      layers.push(projectStates[repo].config);
    }

    const defaultAgent: MockAgent = {
      provider: "codex",
      model: null,
      effort: null,
    };
    const agents = {
      orchestrator: { ...defaultAgent },
      experiment: { ...defaultAgent },
      verification: { ...defaultAgent },
    };
    const budget: MockBudget = {
      experiments: 20,
      seconds: 3600,
      step_seconds: 900,
      explore: 3,
      reflect_after: 4,
      reflections: 2,
      disk_mb: 2048,
      cost_usd: null,
    };

    for (const layer of layers) {
      const defaultPatch: MockAgentPatch = {
        provider: layer.provider,
        model: layer.model,
        effort: layer.effort,
      };

      if (
        defaultPatch.provider != null ||
        defaultPatch.model != null ||
        defaultPatch.effort != null
      ) {
        const previousProvider = defaultAgent.provider;
        applyPatch(defaultAgent, defaultPatch);

        for (const role of [
          agents.orchestrator,
          agents.experiment,
          agents.verification,
        ]) {
          if (defaultPatch.provider != null) {
            applyPatch(role, defaultPatch);
          } else if (role.provider === previousProvider) {
            if (defaultPatch.model !== undefined) {
              role.model = normalizeOpt(defaultPatch.model);
            }

            if (defaultPatch.effort !== undefined) {
              role.effort = normalizeOpt(defaultPatch.effort);
            }
          }
        }
      }

      applyPatch(agents.orchestrator, layer.roles?.orchestrator);
      applyPatch(agents.experiment, layer.roles?.experiment);
      applyPatch(agents.verification, layer.roles?.verification);

      if (layer.budget) {
        Object.assign(budget, layer.budget);
      }
    }

    const instructionLayers: {
      scope: string;
      path: string;
      content: string;
    }[] = [];

    if (globalState.instructions.trim()) {
      instructionLayers.push({
        scope: "global",
        path: "/home/.looper/instructions.md",
        content: globalState.instructions.trim(),
      });
    }

    if (repo && projectStates[repo]?.instructions.trim()) {
      instructionLayers.push({
        scope: "project",
        path: `/home/.looper/projects${repo}/instructions.md`,
        content: projectStates[repo].instructions.trim(),
      });
    }

    const instructions = instructionLayers
      .map(
        (layer) =>
          `## ${layer.scope === "global" ? "Global" : "Project"} instructions\n${layer.content}`,
      )
      .join("\n\n");

    return {
      paths: {
        home: "/home/.looper",
        global_config: "/home/.looper/config.toml",
        global_instructions: "/home/.looper/instructions.md",
        project_dir: repo ? `/home/.looper/projects${repo}` : null,
        project_config: repo
          ? `/home/.looper/projects${repo}/config.toml`
          : null,
        project_instructions: repo
          ? `/home/.looper/projects${repo}/instructions.md`
          : null,
        loop_dir: null,
        loop_config: null,
        loop_instructions: null,
        loop_active: false,
      },
      global: {
        scope: "global",
        config_path: "/home/.looper/config.toml",
        config_exists: Object.keys(globalState.config).length > 0,
        config: structuredClone(globalState.config),
        config_toml: "",
        instructions_path: "/home/.looper/instructions.md",
        instructions_exists: globalState.instructions.trim().length > 0,
        instructions: globalState.instructions,
      },
      project: repo
        ? {
            scope: "project",
            config_path: `/home/.looper/projects${repo}/config.toml`,
            config_exists: Object.keys(projectStates[repo].config).length > 0,
            config: structuredClone(projectStates[repo].config),
            config_toml: "",
            instructions_path: `/home/.looper/projects${repo}/instructions.md`,
            instructions_exists:
              projectStates[repo].instructions.trim().length > 0,
            instructions: projectStates[repo].instructions,
          }
        : null,
      loop: null,
      effective: {
        default_agent: defaultAgent,
        agents,
        budget,
        instructions,
        instruction_layers: instructionLayers,
      },
    };
  };

  Object.assign(window, {
    __LOOPER_NATIVE_DEBUG__: {
      commands: recordedCommands,
      staleErrors,
      projectStates,
      globalState,
    },
    __TAURI__: {
      core: {
        invoke: async (
          name: string,
          args?: {
            args?: string[] | null;
            inset?: number;
            path?: string;
            provider?: string;
            repo?: string | null;
            update?: {
              scope: string;
              config?: MockConfig;
              instructions?: string;
            };
          },
        ) => {
          const activeRepo = project.selected ? "/" + project.name : null;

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

          if (name === "load_settings") {
            if (args?.repo != null && args.repo !== activeRepo) {
              staleErrors.push(`load:${args.repo}!=${activeRepo}`);

              throw new Error("Selected repository changed");
            }

            return resolveSnapshot(args?.repo ?? activeRepo);
          }

          if (name === "update_settings") {
            const targetRepo = args?.repo ?? null;

            if (targetRepo !== activeRepo) {
              staleErrors.push(`write:${targetRepo}!=${activeRepo}`);

              throw new Error("Selected repository changed");
            }

            const update = args?.update;

            if (!update) {
              throw new Error("Missing update payload");
            }

            if (update.scope === "global") {
              if (update.config !== undefined) {
                globalState.config = structuredClone(update.config);
              }

              if (update.instructions !== undefined) {
                globalState.instructions = update.instructions;
              }
            } else if (update.scope === "project") {
              if (!activeRepo) {
                throw new Error("Select a repository for project settings");
              }

              projectStates[activeRepo] ??= { config: {}, instructions: "" };

              if (update.config !== undefined) {
                projectStates[activeRepo].config = structuredClone(
                  update.config,
                );
              }

              if (update.instructions !== undefined) {
                projectStates[activeRepo].instructions = update.instructions;
              }
            }

            return resolveSnapshot(activeRepo);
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

            if (args?.args) {
              recordedCommands.push([...args.args]);
              const settings = resolveSnapshot(activeRepo);
              const agents = structuredClone(settings.effective.agents);
              const budget = structuredClone(settings.effective.budget);
              const providerFlag = args.args.indexOf("--provider");
              const modelFlag = args.args.indexOf("--model");
              const expFlag = args.args.indexOf("--experiments");

              if (providerFlag >= 0) {
                const provider = args.args[providerFlag + 1];
                const model = modelFlag >= 0 ? args.args[modelFlag + 1] : null;

                for (const role of [
                  agents.orchestrator,
                  agents.experiment,
                  agents.verification,
                ]) {
                  role.provider = provider;
                  role.model = model;
                  role.effort = null;
                }
              }

              if (expFlag >= 0) {
                budget.experiments = Number(args.args[expFlag + 1]);
              }

              const separator = args.args.indexOf("--");
              const objective =
                separator >= 0 ? args.args[separator + 1] : "Objective";

              return {
                digest: "digest-1",
                plan: {
                  objective,
                  agents,
                  budget,
                  method: {
                    direction: "minimize",
                    unit: "ms",
                    metric: "cat score",
                    checks: [],
                    protect: [],
                    samples: 1,
                    warmups: 0,
                  },
                },
              };
            }

            return project.selected
              ? { project: project.name, records: [], run: { status: "" } }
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

      // Configure global budget + project role routing & instructions in desktop Settings.
      await clickButton(page, "Settings");
      await page.getByRole("tab", { name: "Global" }).waitFor();
      const globalIterations = page.getByLabel("Default iterations");
      await globalIterations.fill("14");
      await globalIterations.blur();
      await page.locator(".scope-saved").waitFor();

      await clickButton(page, "Roles");
      await page.getByRole("tab", { name: /Project/ }).click();

      const orchProvider = page.getByRole("combobox", {
        name: "Orchestrator provider",
      });
      await orchProvider.click();
      await page.getByRole("option", { name: "Claude", exact: true }).click();

      const orchModel = page.getByRole("combobox", {
        name: "Orchestrator model",
      });
      await orchModel.click();
      await page
        .getByRole("option", { name: "Cached Model", exact: true })
        .click();

      const orchEffort = page.getByRole("combobox", {
        name: "Orchestrator effort",
      });
      await orchEffort.click();
      await page.getByRole("option", { name: "High", exact: true }).click();

      const verifyProvider = page.getByRole("combobox", {
        name: "Verification provider",
      });
      await verifyProvider.click();
      await page.getByRole("option", { name: "T3 Code", exact: true }).click();

      await page
        .locator('[data-effective-role="orchestrator"]')
        .getByText(/Claude · Cached Model · High/)
        .waitFor();
      await page
        .locator('[data-effective-role="experiment"]')
        .getByText(/Codex ·/)
        .waitFor();
      await page
        .locator('[data-effective-role="verification"]')
        .getByText(/T3 Code ·/)
        .waitFor();

      // Reset verification override and verify it returns to inheriting Codex.
      await page
        .getByRole("button", { name: "Reset Verification override" })
        .click();
      await page
        .locator('[data-effective-role="verification"]')
        .getByText(/Codex ·/)
        .waitFor();

      // Re-apply verification override so all roles are tested in review.
      await verifyProvider.click();
      await page.getByRole("option", { name: "OpenCode", exact: true }).click();
      await page
        .locator('[data-effective-role="verification"]')
        .getByText(/OpenCode ·/)
        .waitFor();

      // Edit project external instructions and verify merged preview.
      await clickButton(page, "Instructions");
      await page
        .getByLabel("Project instructions")
        .fill("Never touch generated files.");
      await clickButton(page, "Save instructions");
      await page.locator(".scope-saved").waitFor();
      await page.getByText("Effective merged instructions").click();
      assert.match(
        await page.locator(".instructions-preview pre").innerText(),
        /Never touch generated files\./,
      );

      await clickButton(page, "Back to Looper");

      // Composer should show configured roles and submit init without silent overrides.
      await page
        .locator("#model-trigger")
        .getByText("Configured roles", { exact: true })
        .waitFor();

      await page.getByLabel("Objective").fill("Respect configured roles");
      await clickButton(page, "Draft plan");

      const review = page.getByRole("article", { name: "Evaluation plan" });
      assert.equal(await page.getByRole("dialog").count(), 0);
      await review
        .getByLabel("Orchestrator model")
        .getByText(/Cached Model/)
        .waitFor();
      await review
        .getByLabel("Orchestrator effort")
        .getByText(/High/)
        .waitFor();
      await review
        .getByLabel("Experiment provider")
        .getByText(/Codex/)
        .waitFor();
      await review
        .getByLabel("Verification provider")
        .getByText(/OpenCode/)
        .waitFor();
      assert.equal(
        await review.getByLabel("Iterations", { exact: true }).inputValue(),
        "14",
      );
      await page.getByRole("tab", { name: "Summary" }).click();

      // Verify exact CLI args sent: no --provider, --model, or --experiments.
      const commandsAfterConfig = await page.evaluate(
        () =>
          (
            window as unknown as {
              __LOOPER_NATIVE_DEBUG__: {
                commands: string[][];
                staleErrors: string[];
              };
            }
          ).__LOOPER_NATIVE_DEBUG__,
      );
      assert.deepEqual(commandsAfterConfig.commands.at(-1), [
        "init",
        "--",
        "Respect configured roles",
      ]);
      assert.deepEqual(commandsAfterConfig.staleErrors, []);

      // Deliberate one-run overrides in composer pass --provider/--model.
      await page.locator("#model-trigger").click();
      await clickButton(page, "Claude");
      await page
        .getByRole("option", { name: "Cached Model", exact: true })
        .click();
      await page
        .getByRole("button", { name: "Reset one-run model override" })
        .waitFor();

      await page.getByLabel("Objective").fill("One-run override check");
      await clickButton(page, "Draft plan");
      assert.equal(
        await review.getByLabel("Iterations", { exact: true }).inputValue(),
        "14",
      );
      await page.getByRole("tab", { name: "Summary" }).click();

      const commandsAfterOverride = await page.evaluate(
        () =>
          (
            window as unknown as {
              __LOOPER_NATIVE_DEBUG__: { commands: string[][] };
            }
          ).__LOOPER_NATIVE_DEBUG__.commands,
      );
      assert.deepEqual(commandsAfterOverride.at(-1), [
        "init",
        "--provider",
        "claude",
        "--model",
        "cached-model",
        "--",
        "One-run override check",
      ]);

      // Switch back to native-test and confirm project overrides from "other" did not leak.
      await switcher.click();
      await page
        .getByRole("option", { name: /native-test/ })
        .first()
        .click();
      await page.locator(".project").getByText("native-test").waitFor();
      await page
        .locator("#model-trigger")
        .getByText("Default", { exact: true })
        .waitFor();
    },
  );
};
