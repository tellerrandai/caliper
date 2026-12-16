import assert from "node:assert/strict";
import { test } from "node:test";

import {
  buildInitArgs,
  createRepoSettingsGuard,
  DEFAULT_BUDGET,
  effectivePatchEffortBase,
  effectivePatchModelBase,
  effectivePatchProvider,
  effectiveRolesForPlan,
  hasDistinctRoles,
  hasRoleOverride,
  isConfigEmpty,
  resetBudget,
  resetDefaultPatch,
  resetRolePatch,
  resolveEffectiveProvenance,
  resolveScopeContext,
  sanitizeConfigFile,
  updateBudgetField,
  updateDefaultPatch,
  updateRolePatch,
} from "./settings.ts";
import type {
  ConfigFile,
  Plan,
  ScopeSettings,
  SettingsScope,
  SettingsSnapshot,
} from "./types.ts";

function makeScope(
  scope: SettingsScope,
  config: ConfigFile = {},
  instructions = "",
): ScopeSettings {
  return {
    scope,
    config_path: `/home/.looper/${scope}/config.toml`,
    config_exists: Object.keys(config).length > 0,
    config,
    config_toml: "",
    instructions_path: `/home/.looper/${scope}/instructions.md`,
    instructions_exists: instructions.trim().length > 0,
    instructions,
  };
}

function makeSnapshot(options: {
  global?: ConfigFile;
  project?: ConfigFile | null;
  loop?: ConfigFile | null;
}): SettingsSnapshot {
  const global = makeScope("global", options.global ?? {});
  const project =
    options.project === null ? null : makeScope("project", options.project);
  const loop = options.loop ? makeScope("loop", options.loop) : null;

  return {
    paths: {
      home: "/home/.looper",
      global_config: global.config_path,
      global_instructions: global.instructions_path,
      project_dir: project ? "/home/.looper/project" : null,
      project_config: project ? project.config_path : null,
      project_instructions: project ? project.instructions_path : null,
      loop_dir: loop ? "/home/.looper/loop" : null,
      loop_config: loop ? loop.config_path : null,
      loop_instructions: loop ? loop.instructions_path : null,
      loop_active: Boolean(loop),
    },
    global,
    project,
    loop,
    effective: {
      default_agent: { provider: "codex", model: null, effort: null },
      agents: {
        orchestrator: { provider: "codex", model: null, effort: null },
        experiment: { provider: "codex", model: null, effort: null },
        verification: { provider: "codex", model: null, effort: null },
      },
      budget: { ...DEFAULT_BUDGET },
      instructions: "",
      instruction_layers: [],
    },
  };
}

test("resolves scope inheritance across global, project defaults, and role overrides", () => {
  const snapshot = makeSnapshot({
    global: {
      provider: "claude",
      model: "opus",
      effort: "high",
      roles: {
        experiment: { provider: "codex", model: "gpt-5", effort: "medium" },
      },
      budget: { experiments: 35, seconds: 1800 },
    },
    project: {
      model: "sonnet",
      roles: {
        verification: { provider: "grok", model: "grok-test" },
      },
      budget: { experiments: 12 },
    },
  });

  const globalContext = resolveScopeContext(snapshot, "global");
  assert.equal(globalContext.inheritedDefault.provider, "codex");
  assert.equal(globalContext.inheritedDefaultScope, "built-in");
  assert.equal(globalContext.effectiveDefaultInScope.provider, "claude");
  assert.equal(globalContext.effectiveDefaultInScope.model, "opus");
  assert.equal(globalContext.inheritedRoles.orchestrator.provider, "claude");
  assert.equal(globalContext.inheritedRoles.orchestrator.model, "opus");
  assert.equal(globalContext.inheritedRoles.experiment.provider, "claude");
  assert.equal(globalContext.inheritedBudget.experiments, 20);

  const projectContext = resolveScopeContext(snapshot, "project");
  assert.equal(projectContext.inheritedDefault.provider, "claude");
  assert.equal(projectContext.inheritedDefault.model, "opus");
  assert.equal(projectContext.inheritedDefaultScope, "global");
  // Project default model="sonnet" applies to roles sharing the previous default provider (claude),
  // leaving global experiment role on codex untouched.
  assert.equal(projectContext.inheritedRoles.orchestrator.provider, "claude");
  assert.equal(projectContext.inheritedRoles.orchestrator.model, "sonnet");
  assert.equal(projectContext.inheritedRoles.orchestrator.effort, "high");
  assert.equal(projectContext.inheritedRoles.experiment.provider, "codex");
  assert.equal(projectContext.inheritedRoles.experiment.model, "gpt-5");
  assert.equal(projectContext.inheritedRoles.experiment.effort, "medium");
  assert.equal(projectContext.inheritedRoles.verification.provider, "claude");
  assert.equal(projectContext.inheritedRoles.verification.model, "sonnet");
  assert.equal(projectContext.inheritedBudget.experiments, 35);
  assert.equal(projectContext.inheritedBudget.seconds, 1800);

  // Switching provider inside a role patch resets inherited model and effort bases.
  const verificationPatch = snapshot.project!.config.roles!.verification;
  assert.equal(
    effectivePatchProvider(
      projectContext.inheritedRoles.verification,
      verificationPatch,
    ),
    "grok",
  );
  assert.equal(
    effectivePatchModelBase(
      projectContext.inheritedRoles.verification,
      verificationPatch,
    ),
    null,
  );
  assert.equal(
    effectivePatchEffortBase(
      projectContext.inheritedRoles.verification,
      verificationPatch,
    ),
    null,
  );

  const provenance = resolveEffectiveProvenance(snapshot);
  assert.equal(provenance.orchestrator.scope, "project");
  assert.equal(provenance.orchestrator.fromRoleOverride, false);
  assert.equal(provenance.experiment.scope, "global");
  assert.equal(provenance.experiment.fromRoleOverride, true);
  assert.equal(provenance.verification.scope, "project");
  assert.equal(provenance.verification.fromRoleOverride, true);
});

test("mutates and resets config patches cleanly without unknown or empty fields", () => {
  let config: ConfigFile = {};
  assert.equal(isConfigEmpty(config), true);

  config = updateDefaultPatch(config, {
    provider: "claude",
    model: "opus",
    effort: "high",
  });
  assert.deepEqual(config, {
    provider: "claude",
    model: "opus",
    effort: "high",
  });

  // Changing default provider clears stale model/effort from the previous provider.
  config = updateDefaultPatch(config, { provider: "codex" });
  assert.deepEqual(config, { provider: "codex" });

  // Setting explicit empty string preserves clearing an inherited model/effort.
  config = updateRolePatch(config, "verification", {
    model: "",
    effort: "low",
  });
  assert.equal(hasRoleOverride(config, "verification"), true);
  assert.deepEqual(config.roles?.verification, { model: "", effort: "low" });

  // Resetting role removes the role and collapses empty roles container.
  config = resetRolePatch(config, "verification");
  assert.equal(hasRoleOverride(config, "verification"), false);
  assert.equal(config.roles, undefined);

  // Budget updates and resets collapse cleanly.
  config = updateBudgetField(config, "experiments", 15);
  config = updateBudgetField(config, "cost_usd", 4.5);
  assert.deepEqual(config.budget, { experiments: 15, cost_usd: 4.5 });
  config = updateBudgetField(config, "experiments", null);
  assert.deepEqual(config.budget, { cost_usd: 4.5 });
  config = resetBudget(config);
  assert.equal(config.budget, undefined);

  config = resetDefaultPatch(config);
  assert.equal(isConfigEmpty(config), true);
  assert.deepEqual(sanitizeConfigFile(config), {});
});

test("buildInitArgs respects external config in desktop mode and supports deliberate overrides", () => {
  // Desktop mode with no override omits --provider, --model, and --experiments.
  assert.deepEqual(
    buildInitArgs({
      mode: "desktop",
      objective: "  Reduce latency  ",
    }),
    ["init", "--", "Reduce latency"],
  );

  // Desktop mode with deliberate one-run agent override passes provider/model only.
  assert.deepEqual(
    buildInitArgs({
      mode: "desktop",
      objective: "Reduce latency",
      overrideAgent: { provider: "claude", model: "opus" },
    }),
    ["init", "--provider", "claude", "--model", "opus", "--", "Reduce latency"],
  );

  // Browser mode preserves existing --provider / --experiments / --model CLI flags.
  assert.deepEqual(
    buildInitArgs({
      mode: "browser",
      objective: "Reduce workload",
      browserProvider: "grok",
      browserModel: "grok-test",
      browserExperiments: 7,
    }),
    [
      "init",
      "--provider",
      "grok",
      "--experiments",
      "7",
      "--model",
      "grok-test",
      "--",
      "Reduce workload",
    ],
  );
});

test("detects effective roles and distinct role routing for plan review", () => {
  const basePlan: Plan = {
    objective: "Optimize query",
    agents: {
      orchestrator: { provider: "claude", model: "opus", effort: "high" },
      experiment: { provider: "codex", model: "gpt-5", effort: "medium" },
      verification: { provider: "claude", model: "sonnet", effort: null },
    },
    budget: { experiments: 20, seconds: 3600 },
    method: {
      direction: "minimize",
      unit: "ms",
      metric: "cat score",
      checks: [],
      protect: [],
      samples: 1,
      warmups: 0,
    },
  };

  const roles = effectiveRolesForPlan(basePlan);
  assert.equal(roles.orchestrator.provider, "claude");
  assert.equal(roles.orchestrator.effort, "high");
  assert.equal(roles.experiment.provider, "codex");
  assert.equal(roles.verification.model, "sonnet");
  assert.equal(hasDistinctRoles(roles), true);

  const uniformPlan: Plan = {
    ...basePlan,
    agents: {
      experiment: { provider: "codex", model: "gpt-5", effort: "medium" },
    },
  };
  assert.equal(hasDistinctRoles(effectiveRolesForPlan(uniformPlan)), false);
});

test("repo settings guard invalidates stale requests and writes after repo switch", () => {
  const guard = createRepoSettingsGuard();
  assert.equal(guard.syncRepo("/repo-a"), true);
  const tokenA = guard.capture();
  assert.equal(guard.isCurrent(tokenA), true);
  assert.equal(guard.canWrite(tokenA), true);

  // No-op sync with same repo preserves generation.
  assert.equal(guard.syncRepo("/repo-a"), false);
  assert.equal(guard.isCurrent(tokenA), true);

  // Switching to repo-b invalidates tokenA for both loads and writes.
  assert.equal(guard.syncRepo("/repo-b"), true);
  assert.equal(guard.isCurrent(tokenA), false);
  assert.equal(guard.canWrite(tokenA), false);

  const tokenB = guard.capture();
  assert.equal(tokenB.repo, "/repo-b");
  assert.equal(guard.isCurrent(tokenB), true);
  assert.equal(guard.canWrite(tokenB), true);
});
