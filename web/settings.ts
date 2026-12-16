import type {
  Agent,
  AgentPatch,
  Budget,
  BudgetOverrides,
  ConfigFile,
  Plan,
  ProviderId,
  RoleName,
  RoleOverrides,
  Roles,
  ScopeSettings,
  SettingsScope,
  SettingsSnapshot,
} from "./types.ts";

export const ROLE_NAMES: readonly RoleName[] = [
  "orchestrator",
  "experiment",
  "verification",
] as const;

export const ROLE_META: Record<RoleName, { label: string; summary: string }> = {
  orchestrator: {
    label: "Orchestrator",
    summary: "Chooses what to try next",
  },
  experiment: {
    label: "Experiment",
    summary: "Implements candidate changes in isolated worktrees",
  },
  verification: {
    label: "Verification",
    summary: "Drafts, revises and audits evaluation criteria",
  },
};

export const EFFORT_OPTIONS: readonly { id: string; name: string }[] = [
  { id: "low", name: "Low" },
  { id: "medium", name: "Medium" },
  { id: "high", name: "High" },
  { id: "xhigh", name: "Extra high" },
  { id: "max", name: "Max" },
];

export const INHERIT_VALUE = "__inherit__";
export const MAX_INSTRUCTIONS_BYTES = 64 * 1024;

export const DEFAULT_AGENT: Agent = {
  provider: "codex",
  model: null,
  effort: null,
};

export const DEFAULT_BUDGET: Budget = {
  experiments: 20,
  seconds: 3600,
  step_seconds: 900,
  explore: 3,
  reflect_after: 4,
  reflections: 2,
  disk_mb: 2048,
  cost_usd: null,
};

export type ProvenanceScope = "built-in" | SettingsScope;

export interface RoleProvenance {
  agent: Agent;
  scope: ProvenanceScope;
  fromRoleOverride: boolean;
}

export interface ScopeResolutionContext {
  scope: SettingsScope;
  inheritedDefault: Agent;
  inheritedDefaultScope: ProvenanceScope;
  effectiveDefaultInScope: Agent;
  inheritedRoles: Record<RoleName, Agent>;
  inheritedRoleSources: Record<RoleName, ProvenanceScope>;
  inheritedBudget: Budget;
  inheritedBudgetSources: Record<keyof BudgetOverrides, ProvenanceScope>;
}

const cloneAgent = (agent: Agent): Agent => ({
  provider: agent.provider,
  model: agent.model ?? null,
  effort: agent.effort ?? null,
});

const normalizeOpt = (value: string): string | null => {
  const trimmed = value.trim();

  return trimmed.length > 0 ? trimmed : null;
};

const isPatchEmpty = (patch?: AgentPatch | null): boolean =>
  !patch ||
  (patch.provider == null && patch.model == null && patch.effort == null);

const applyPatch = (target: Agent, patch: AgentPatch): void => {
  if (patch.provider != null && target.provider !== patch.provider) {
    target.provider = patch.provider;
    target.model = null;
    target.effort = null;
  }

  if (patch.model != null) {
    target.model = normalizeOpt(patch.model);
  }

  if (patch.effort != null) {
    target.effort = normalizeOpt(patch.effort);
  }
};

const defaultPatchOf = (config: ConfigFile): AgentPatch => ({
  provider: config.provider,
  model: config.model,
  effort: config.effort,
});

const applyDefaultPatch = (
  defaultAgent: Agent,
  roles: Roles,
  patch: AgentPatch,
  scope: ProvenanceScope,
  roleSources?: Record<RoleName, { scope: ProvenanceScope; override: boolean }>,
): void => {
  if (isPatchEmpty(patch)) {
    return;
  }

  const previousProvider = defaultAgent.provider;
  applyPatch(defaultAgent, patch);

  for (const roleName of ROLE_NAMES) {
    const role = roles[roleName];

    if (patch.provider != null) {
      applyPatch(role, patch);

      if (roleSources) {
        roleSources[roleName] = { scope, override: false };
      }
    } else if (role.provider === previousProvider) {
      let touched = false;

      if (patch.model != null) {
        role.model = normalizeOpt(patch.model);
        touched = true;
      }

      if (patch.effort != null) {
        role.effort = normalizeOpt(patch.effort);
        touched = true;
      }

      if (touched && roleSources) {
        roleSources[roleName] = { scope, override: false };
      }
    }
  }
};

const applyBudgetPatch = (
  budget: Budget,
  overrides: BudgetOverrides | undefined,
  scope: ProvenanceScope,
  sources?: Record<keyof BudgetOverrides, ProvenanceScope>,
): void => {
  if (!overrides) {
    return;
  }

  const keys: (keyof BudgetOverrides)[] = [
    "experiments",
    "seconds",
    "step_seconds",
    "explore",
    "disk_mb",
    "cost_usd",
  ];

  for (const key of keys) {
    const value = overrides[key];

    if (value != null) {
      budget[key] = value;

      if (sources) {
        sources[key] = scope;
      }
    }
  }
};

export const scopeSettingsFor = (
  snapshot: SettingsSnapshot | null | undefined,
  scope: SettingsScope,
): ScopeSettings | null => {
  if (!snapshot) {
    return null;
  }

  if (scope === "global") {
    return snapshot.global;
  }

  if (scope === "project") {
    return snapshot.project ?? null;
  }

  return snapshot.loop ?? null;
};

export const scopeLabel = (scope: ProvenanceScope): string => {
  switch (scope) {
    case "built-in":
      return "Built-in";
    case "global":
      return "Global";
    case "project":
      return "Project";
    case "loop":
      return "Loop";
  }
};

export const effortLabel = (effort?: string | null): string => {
  if (!effort) {
    return "Default";
  }

  const found = EFFORT_OPTIONS.find((option) => option.id === effort);

  return found ? found.name : effort;
};

const activeScopeEntries = (
  snapshot: SettingsSnapshot,
): { scope: SettingsScope; config: ConfigFile }[] => {
  const entries: { scope: SettingsScope; config: ConfigFile }[] = [
    { scope: "global", config: snapshot.global.config },
  ];

  if (snapshot.project) {
    entries.push({ scope: "project", config: snapshot.project.config });
  }

  if (snapshot.loop) {
    entries.push({ scope: "loop", config: snapshot.loop.config });
  }

  return entries;
};

export const resolveScopeContext = (
  snapshot: SettingsSnapshot,
  targetScope: SettingsScope,
): ScopeResolutionContext => {
  const defaultAgent = cloneAgent(DEFAULT_AGENT);
  let defaultScope: ProvenanceScope = "built-in";
  const roles: Roles = {
    orchestrator: cloneAgent(DEFAULT_AGENT),
    experiment: cloneAgent(DEFAULT_AGENT),
    verification: cloneAgent(DEFAULT_AGENT),
  };
  const roleSources: Record<
    RoleName,
    { scope: ProvenanceScope; override: boolean }
  > = {
    orchestrator: { scope: "built-in", override: false },
    experiment: { scope: "built-in", override: false },
    verification: { scope: "built-in", override: false },
  };
  const budget: Budget = { ...DEFAULT_BUDGET };
  const budgetSources: Record<keyof BudgetOverrides, ProvenanceScope> = {
    experiments: "built-in",
    seconds: "built-in",
    step_seconds: "built-in",
    explore: "built-in",
    disk_mb: "built-in",
    cost_usd: "built-in",
  };

  for (const entry of activeScopeEntries(snapshot)) {
    if (entry.scope === targetScope) {
      const inheritedDefault = cloneAgent(defaultAgent);
      const inheritedDefaultScope = defaultScope;
      const inheritedBudget = { ...budget };
      const inheritedBudgetSources = { ...budgetSources };
      const defaultPatch = defaultPatchOf(entry.config);

      if (!isPatchEmpty(defaultPatch)) {
        applyDefaultPatch(
          defaultAgent,
          roles,
          defaultPatch,
          entry.scope,
          roleSources,
        );
      }

      return {
        scope: targetScope,
        inheritedDefault,
        inheritedDefaultScope,
        effectiveDefaultInScope: cloneAgent(defaultAgent),
        inheritedRoles: {
          orchestrator: cloneAgent(roles.orchestrator),
          experiment: cloneAgent(roles.experiment),
          verification: cloneAgent(roles.verification),
        },
        inheritedRoleSources: {
          orchestrator: roleSources.orchestrator.scope,
          experiment: roleSources.experiment.scope,
          verification: roleSources.verification.scope,
        },
        inheritedBudget,
        inheritedBudgetSources,
      };
    }

    const defaultPatch = defaultPatchOf(entry.config);

    if (!isPatchEmpty(defaultPatch)) {
      defaultScope = entry.scope;
      applyDefaultPatch(
        defaultAgent,
        roles,
        defaultPatch,
        entry.scope,
        roleSources,
      );
    }

    for (const roleName of ROLE_NAMES) {
      const patch = entry.config.roles?.[roleName];

      if (patch && !isPatchEmpty(patch)) {
        applyPatch(roles[roleName], patch);
        roleSources[roleName] = { scope: entry.scope, override: true };
      }
    }

    applyBudgetPatch(budget, entry.config.budget, entry.scope, budgetSources);
  }

  return {
    scope: targetScope,
    inheritedDefault: cloneAgent(defaultAgent),
    inheritedDefaultScope: defaultScope,
    effectiveDefaultInScope: cloneAgent(defaultAgent),
    inheritedRoles: {
      orchestrator: cloneAgent(roles.orchestrator),
      experiment: cloneAgent(roles.experiment),
      verification: cloneAgent(roles.verification),
    },
    inheritedRoleSources: {
      orchestrator: roleSources.orchestrator.scope,
      experiment: roleSources.experiment.scope,
      verification: roleSources.verification.scope,
    },
    inheritedBudget: budget,
    inheritedBudgetSources: budgetSources,
  };
};

export const resolveEffectiveProvenance = (
  snapshot: SettingsSnapshot,
): Record<RoleName, RoleProvenance> => {
  const defaultAgent = cloneAgent(DEFAULT_AGENT);
  const roles: Roles = {
    orchestrator: cloneAgent(DEFAULT_AGENT),
    experiment: cloneAgent(DEFAULT_AGENT),
    verification: cloneAgent(DEFAULT_AGENT),
  };
  const sources: Record<
    RoleName,
    { scope: ProvenanceScope; override: boolean }
  > = {
    orchestrator: { scope: "built-in", override: false },
    experiment: { scope: "built-in", override: false },
    verification: { scope: "built-in", override: false },
  };

  for (const entry of activeScopeEntries(snapshot)) {
    const defaultPatch = defaultPatchOf(entry.config);

    if (!isPatchEmpty(defaultPatch)) {
      applyDefaultPatch(
        defaultAgent,
        roles,
        defaultPatch,
        entry.scope,
        sources,
      );
    }

    for (const roleName of ROLE_NAMES) {
      const patch = entry.config.roles?.[roleName];

      if (patch && !isPatchEmpty(patch)) {
        applyPatch(roles[roleName], patch);
        sources[roleName] = { scope: entry.scope, override: true };
      }
    }
  }

  return {
    orchestrator: {
      agent: cloneAgent(snapshot.effective.agents.orchestrator),
      scope: sources.orchestrator.scope,
      fromRoleOverride: sources.orchestrator.override,
    },
    experiment: {
      agent: cloneAgent(snapshot.effective.agents.experiment),
      scope: sources.experiment.scope,
      fromRoleOverride: sources.experiment.override,
    },
    verification: {
      agent: cloneAgent(snapshot.effective.agents.verification),
      scope: sources.verification.scope,
      fromRoleOverride: sources.verification.override,
    },
  };
};

export const effectivePatchProvider = (
  inherited: Agent,
  patch?: AgentPatch | null,
): string => patch?.provider ?? inherited.provider;

export const effectivePatchModelBase = (
  inherited: Agent,
  patch?: AgentPatch | null,
): string | null =>
  patch?.provider && patch.provider !== inherited.provider
    ? null
    : (inherited.model ?? null);

export const effectivePatchEffortBase = (
  inherited: Agent,
  patch?: AgentPatch | null,
): string | null =>
  patch?.provider && patch.provider !== inherited.provider
    ? null
    : (inherited.effort ?? null);

const sanitizeAgentPatch = (patch?: AgentPatch | null): AgentPatch | null => {
  if (!patch) {
    return null;
  }

  const next: AgentPatch = {};

  if (patch.provider != null) {
    next.provider = patch.provider;
  }

  if (patch.model != null) {
    next.model = patch.model.trim();
  }

  if (patch.effort != null) {
    next.effort = patch.effort.trim();
  }

  return isPatchEmpty(next) ? null : next;
};

const sanitizeBudget = (
  budget?: BudgetOverrides | null,
): BudgetOverrides | null => {
  if (!budget) {
    return null;
  }

  const next: BudgetOverrides = {};
  const keys: (keyof BudgetOverrides)[] = [
    "experiments",
    "seconds",
    "step_seconds",
    "explore",
    "disk_mb",
    "cost_usd",
  ];

  for (const key of keys) {
    const value = budget[key];

    if (typeof value === "number" && Number.isFinite(value)) {
      next[key] = value;
    }
  }

  return Object.keys(next).length > 0 ? next : null;
};

export const sanitizeConfigFile = (config?: ConfigFile | null): ConfigFile => {
  const next: ConfigFile = {};

  if (!config) {
    return next;
  }

  if (config.provider != null) {
    next.provider = config.provider;
  }

  if (config.model != null) {
    next.model = config.model.trim();
  }

  if (config.effort != null) {
    next.effort = config.effort.trim();
  }

  const roles: RoleOverrides = {};

  for (const roleName of ROLE_NAMES) {
    const clean = sanitizeAgentPatch(config.roles?.[roleName]);

    if (clean) {
      roles[roleName] = clean;
    }
  }

  if (Object.keys(roles).length > 0) {
    next.roles = roles;
  }

  const budget = sanitizeBudget(config.budget);

  if (budget) {
    next.budget = budget;
  }

  return next;
};

export const isConfigEmpty = (config?: ConfigFile | null): boolean =>
  Object.keys(sanitizeConfigFile(config)).length === 0;

export const hasRoleOverride = (
  config: ConfigFile | undefined | null,
  role: RoleName,
): boolean => !isPatchEmpty(config?.roles?.[role]);

export const hasDefaultOverride = (
  config: ConfigFile | undefined | null,
): boolean =>
  config?.provider != null || config?.model != null || config?.effort != null;

export const updateDefaultPatch = (
  config: ConfigFile,
  changes: {
    provider?: ProviderId | null;
    model?: string | null;
    effort?: string | null;
  },
): ConfigFile => {
  const next: ConfigFile = sanitizeConfigFile(config);
  const providerChanged =
    changes.provider !== undefined &&
    changes.provider !== (next.provider ?? null);

  if (changes.provider !== undefined) {
    if (changes.provider === null) {
      delete next.provider;
    } else {
      next.provider = changes.provider;
    }

    if (providerChanged) {
      if (changes.model === undefined) {
        delete next.model;
      }

      if (changes.effort === undefined) {
        delete next.effort;
      }
    }
  }

  if (changes.model !== undefined) {
    if (changes.model === null) {
      delete next.model;
    } else {
      next.model = changes.model.trim();
    }
  }

  if (changes.effort !== undefined) {
    if (changes.effort === null) {
      delete next.effort;
    } else {
      next.effort = changes.effort.trim();
    }
  }

  return sanitizeConfigFile(next);
};

export const resetDefaultPatch = (config: ConfigFile): ConfigFile =>
  updateDefaultPatch(config, { provider: null, model: null, effort: null });

export const updateRolePatch = (
  config: ConfigFile,
  role: RoleName,
  changes: {
    provider?: ProviderId | null;
    model?: string | null;
    effort?: string | null;
  },
): ConfigFile => {
  const next = sanitizeConfigFile(config);
  const existing: AgentPatch = { ...next.roles?.[role] };
  const providerChanged =
    changes.provider !== undefined &&
    changes.provider !== (existing.provider ?? null);

  if (changes.provider !== undefined) {
    if (changes.provider === null) {
      delete existing.provider;
    } else {
      existing.provider = changes.provider;
    }

    if (providerChanged) {
      if (changes.model === undefined) {
        delete existing.model;
      }

      if (changes.effort === undefined) {
        delete existing.effort;
      }
    }
  }

  if (changes.model !== undefined) {
    if (changes.model === null) {
      delete existing.model;
    } else {
      existing.model = changes.model.trim();
    }
  }

  if (changes.effort !== undefined) {
    if (changes.effort === null) {
      delete existing.effort;
    } else {
      existing.effort = changes.effort.trim();
    }
  }

  const roles: RoleOverrides = { ...next.roles };
  const clean = sanitizeAgentPatch(existing);

  if (clean) {
    roles[role] = clean;
  } else {
    delete roles[role];
  }

  next.roles = roles;

  return sanitizeConfigFile(next);
};

export const resetRolePatch = (
  config: ConfigFile,
  role: RoleName,
): ConfigFile => {
  const next = sanitizeConfigFile(config);

  if (next.roles) {
    delete next.roles[role];
  }

  return sanitizeConfigFile(next);
};

export const updateBudgetField = (
  config: ConfigFile,
  field: keyof BudgetOverrides,
  value: number | null,
): ConfigFile => {
  const next = sanitizeConfigFile(config);
  const budget: BudgetOverrides = { ...next.budget };

  if (value === null) {
    delete budget[field];
  } else {
    budget[field] = value;
  }

  next.budget = budget;

  return sanitizeConfigFile(next);
};

export const resetBudget = (config: ConfigFile): ConfigFile => {
  const next = sanitizeConfigFile(config);
  delete next.budget;

  return sanitizeConfigFile(next);
};

export const isSameAgent = (left: Agent, right: Agent): boolean =>
  left.provider === right.provider &&
  (left.model ?? "") === (right.model ?? "") &&
  (left.effort ?? "") === (right.effort ?? "");

export const effectiveRolesForPlan = (plan: Plan): Roles => ({
  orchestrator: plan.agents.orchestrator ?? plan.agents.experiment,
  experiment: plan.agents.experiment,
  verification: plan.agents.verification ?? plan.agents.experiment,
});

export const hasDistinctRoles = (roles: Roles): boolean =>
  !isSameAgent(roles.orchestrator, roles.experiment) ||
  !isSameAgent(roles.verification, roles.experiment);

export const buildInitArgs = (options: {
  mode: "desktop" | "browser";
  objective: string;
  browserProvider?: string;
  browserModel?: string;
  browserExperiments?: number;
  overrideAgent?: { provider: string; model: string } | null;
}): string[] => {
  const args: string[] = ["init"];

  if (options.mode === "desktop") {
    if (options.overrideAgent?.provider) {
      args.push("--provider", options.overrideAgent.provider);
      const model = options.overrideAgent.model.trim();

      if (model) {
        args.push("--model", model);
      }
    }
  } else {
    args.push(
      "--provider",
      options.browserProvider ?? "",
      "--experiments",
      String(options.browserExperiments ?? DEFAULT_BUDGET.experiments),
    );
    const model = (options.browserModel ?? "").trim();

    if (model) {
      args.push("--model", model);
    }
  }

  args.push("--", options.objective.trim());

  return args;
};

export interface SettingsRequestToken {
  generation: number;
  repo: string | null;
}

export const createRepoSettingsGuard = () => {
  let generation = 0;
  let activeRepo: string | null = null;

  return {
    currentRepo: () => activeRepo,
    currentGeneration: () => generation,
    syncRepo: (repo: string | null): boolean => {
      if (repo === activeRepo) {
        return false;
      }

      activeRepo = repo;
      generation += 1;

      return true;
    },
    invalidate: (): number => {
      generation += 1;

      return generation;
    },
    capture: (): SettingsRequestToken => ({
      generation,
      repo: activeRepo,
    }),
    isCurrent: (token: SettingsRequestToken): boolean =>
      token.generation === generation && token.repo === activeRepo,
    canWrite: (token: SettingsRequestToken): boolean =>
      token.generation === generation && token.repo === activeRepo,
  };
};
