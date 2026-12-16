import { render } from "@solidjs/web";
import archiveGlyph from "lucide-static/icons/archive.svg?raw";
import backGlyph from "lucide-static/icons/arrow-left.svg?raw";
import forwardGlyph from "lucide-static/icons/arrow-right.svg?raw";
import blocksGlyph from "lucide-static/icons/blocks.svg?raw";
import journalGlyph from "lucide-static/icons/book-open.svg?raw";
import checkGlyph from "lucide-static/icons/check.svg?raw";
import downGlyph from "lucide-static/icons/chevron-down.svg?raw";
import fileGlyph from "lucide-static/icons/file-code.svg?raw";
import folderGlyph from "lucide-static/icons/folder.svg?raw";
import diffGlyph from "lucide-static/icons/git-compare.svg?raw";
import planGlyph from "lucide-static/icons/list-checks.svg?raw";
import memoryGlyph from "lucide-static/icons/memory-stick.svg?raw";
import monitorGlyph from "lucide-static/icons/monitor.svg?raw";
import noteGlyph from "lucide-static/icons/notebook-pen.svg?raw";
import sidebarGlyph from "lucide-static/icons/panel-left.svg?raw";
import plugGlyph from "lucide-static/icons/plug.svg?raw";
import plusGlyph from "lucide-static/icons/plus.svg?raw";
import searchGlyph from "lucide-static/icons/search.svg?raw";
import settingsGlyph from "lucide-static/icons/settings.svg?raw";
import tuneGlyph from "lucide-static/icons/sliders-horizontal.svg?raw";
import timerGlyph from "lucide-static/icons/timer.svg?raw";
import fallGlyph from "lucide-static/icons/trending-down.svg?raw";
import riseGlyph from "lucide-static/icons/trending-up.svg?raw";
import { createMemo, createSignal, For, onSettled, Show } from "solid-js";

import { Activity } from "./activity";
import {
  activeWorkStatus,
  additionalEvidence,
  bestEvaluation,
  canApplyRevision,
  describeGoal,
  evaluationMode,
  excerptOutput,
  experimentTitle,
  formatChangeEvidence,
  formatChecksProgress,
  formatNumber,
  formatQualitativeCompact,
  formatRecordResult,
  hasChecks,
  hasMetric,
  hasRubric,
  recordEvaluation,
  shouldShowChart,
} from "./evaluation";
import antigravityIcon from "./icons/antigravity.svg";
import claudeIcon from "./icons/claude.svg";
import cursorIcon from "./icons/cursor.svg";
import geminiIcon from "./icons/gemini.svg";
import grokIcon from "./icons/grok.svg";
import { LooperMark } from "./icons/looper";
import codexIcon from "./icons/openai.svg";
import opencodeIcon from "./icons/opencode.svg";
import t3Icon from "./icons/t3.png";
import { Loop } from "./loop";
import { Notebook } from "./notebook";
import { pairedLines, parsePatch } from "./patch";
import { Progress } from "./progress";
import {
  buildInitArgs,
  createRepoSettingsGuard,
  DEFAULT_AGENT,
  effectivePatchEffortBase,
  effectivePatchModelBase,
  effectivePatchProvider,
  effectiveRolesForPlan,
  EFFORT_OPTIONS,
  effortLabel,
  hasDefaultOverride,
  hasDistinctRoles,
  hasRoleOverride,
  INHERIT_VALUE,
  MAX_INSTRUCTIONS_BYTES,
  resetBudget,
  resetDefaultPatch,
  resetRolePatch,
  resolveEffectiveProvenance,
  resolveScopeContext,
  ROLE_META,
  ROLE_NAMES,
  scopeLabel,
  scopeSettingsFor,
  updateBudgetField,
  updateDefaultPatch,
  updateRolePatch,
} from "./settings";
import type {
  Agent,
  AgentPatch,
  Choice,
  CommandResult,
  ConfigFile,
  Dashboard,
  DropdownProps,
  Evaluation,
  ExperimentDetail,
  ListProps,
  Method,
  ModelEntry,
  Panel,
  Plan,
  Preferences,
  Provider,
  ProviderId,
  RoleName,
  ScopeUpdate,
  SettingsScope,
  SettingsSnapshot,
} from "./types";

const ariaBoolean = (isEnabled: boolean): "true" | "false" =>
  isEnabled ? "true" : "false";
const labels = {
  init: "Draft plan",
  run: "Start run",
  stop: "Stop",
  resume: "Resume",
  diff: "Review changes",
  plan: "Review plan",
};
const format = formatNumber;
const [snapshot, setSnapshot] = createSignal<Dashboard | null>();
const [busy, setBusy] = createSignal("");
const [failure, setFailure] = createSignal("");
const [offline, setOffline] = createSignal("");
const [panel, setPanel] = createSignal<Panel>();
const run = () => snapshot()!.run;
const plan = () => snapshot()!.plan!;
const records = createMemo(() => snapshot()?.records.toReversed() ?? []);
const invoke = window.__TAURI__?.core.invoke;
const [choosing, setChoosing] = createSignal(false);

interface Repository {
  path: string;
  selected: boolean;
  objective?: string;
  status: string;
  gain: string;
  elapsed: string;
}
const [repositories, setRepositories] = createSignal<Repository[]>([]);
const sidebar = () => preferences().sidebar ?? repositories().length > 1;
const refreshState = { version: 0 };
const sortedRepositories = createMemo(() =>
  repositories().toSorted((left, right) => left.path.localeCompare(right.path)),
);
const repositoryName = (path: string) => path.split("/").at(-1);
const selectedRepoPath = () =>
  repositories().find((entry) => entry.selected)?.path ?? null;

const settingsGuard = createRepoSettingsGuard();
const [externalSettings, setExternalSettings] =
  createSignal<SettingsSnapshot | null>(null);
const [externalSettingsLoading, setExternalSettingsLoading] =
  createSignal(false);
const [externalSettingsSaving, setExternalSettingsSaving] = createSignal(false);
const [externalSettingsError, setExternalSettingsError] = createSignal("");
const [externalSettingsStatus, setExternalSettingsStatus] = createSignal("");
const [settingsScope, setSettingsScope] = createSignal<SettingsScope>("global");
const [oneRunAgent, setOneRunAgent] = createSignal<{
  provider: string;
  model: string;
} | null>(null);

async function loadExternalSettings(repoOverride?: string | null) {
  if (!invoke) {
    return;
  }

  const targetRepo =
    repoOverride !== undefined ? repoOverride : selectedRepoPath();

  if (settingsGuard.syncRepo(targetRepo)) {
    setExternalSettings(null);
    setExternalSettingsStatus("");
  }

  const token = settingsGuard.capture();
  setExternalSettingsLoading(true);
  setExternalSettingsError("");

  try {
    const result = await invoke<SettingsSnapshot>("load_settings", {
      repo: token.repo,
    });

    if (!settingsGuard.isCurrent(token)) {
      return;
    }

    setExternalSettings(result);

    if (settingsScope() === "project" && !result.project) {
      setSettingsScope("global");
    } else if (settingsScope() === "loop" && !result.loop) {
      setSettingsScope(result.project ? "project" : "global");
    }
  } catch (error) {
    if (!settingsGuard.isCurrent(token)) {
      return;
    }

    setExternalSettingsError(
      error instanceof Error ? error.message : String(error),
    );
  } finally {
    if (settingsGuard.isCurrent(token)) {
      setExternalSettingsLoading(false);
    }
  }
}

async function saveExternalSettings(
  scope: SettingsScope,
  patch: Omit<ScopeUpdate, "scope">,
): Promise<boolean> {
  if (!invoke || !externalSettings()) {
    return false;
  }

  const token = settingsGuard.capture();

  if (scope !== "global" && !token.repo) {
    setExternalSettingsError(
      "Select a repository before changing project settings.",
    );

    return false;
  }

  setExternalSettingsSaving(true);
  setExternalSettingsError("");
  setExternalSettingsStatus("");

  try {
    if (!settingsGuard.canWrite(token)) {
      return false;
    }

    const result = await invoke<SettingsSnapshot>("update_settings", {
      repo: token.repo,
      update: { scope, ...patch },
    });

    if (!settingsGuard.isCurrent(token)) {
      return false;
    }

    setExternalSettings(result);
    setExternalSettingsStatus("Saved");

    return true;
  } catch (error) {
    if (settingsGuard.isCurrent(token)) {
      setExternalSettingsError(
        error instanceof Error ? error.message : String(error),
      );
    }

    return false;
  } finally {
    if (settingsGuard.isCurrent(token)) {
      setExternalSettingsSaving(false);
    }
  }
}

function RepositoryList() {
  return (
    <aside
      class="repositories"
      id="repositories"
      inert={!sidebar()}
      aria-label="Repositories"
    >
      <div>
        Repositories
        <button
          title="Open repository"
          aria-label="Add repository"
          disabled={choosing() || !!busy()}
          onClick={() => chooseRepository()}
        >
          <Icon name="plus" />
        </button>
      </div>
      <For each={sortedRepositories()} keyed={(entry) => entry.path}>
        {(entry) => (
          <button
            title={entry().path}
            aria-current={ariaBoolean(entry().selected)}
            disabled={choosing() || !!busy()}
            onClick={() => {
              if (!entry().selected) {
                void chooseRepository(entry().path);
              }
            }}
          >
            <b>
              <Icon name="folder" />
              {repositoryName(entry().path)}
            </b>
            <span>{entry().objective || "No objective"}</span>
            <Show when={entry().objective}>
              <small>
                <i class={entry().status} />
                {entry().status || "Draft"} · {entry().elapsed}
                <Show when={entry().gain && entry().gain !== "—"}>
                  <em>{entry().gain}</em>
                </Show>
              </small>
            </Show>
          </button>
        )}
      </For>
    </aside>
  );
}

async function chooseRepository(maybePath?: string) {
  if (
    !invoke ||
    choosing() ||
    busy() ||
    panel()?.experiment ||
    document.querySelector(".plan-view[data-dirty=true]") ||
    externalSettingsSaving()
  ) {
    return;
  }

  setChoosing(true);
  setFailure("");

  try {
    if (
      maybePath
        ? await invoke("select_repository", { path: maybePath }).then(
            () => true,
          )
        : await invoke("choose_repository")
    ) {
      refreshState.version += 1;
      settingsGuard.invalidate();
      setExternalSettings(null);
      setExternalSettingsError("");
      setExternalSettingsStatus("");
      setOneRunAgent(null);
      document.querySelector(".content")?.scrollTo(0, 0);
      const maybeEditor =
        document.querySelector<HTMLTextAreaElement>(".composer textarea");
      const maybeProject = repositories().find((entry) => entry.selected);

      if (maybeEditor && maybeProject) {
        drafts.set(maybeProject.path, maybeEditor.value);
      }

      setPanel();
      setSnapshot(null);
      await refresh();
    }
  } catch (error) {
    setFailure(String(error));
  } finally {
    setChoosing(false);
  }
}

function request(): Promise<Dashboard | null>;
function request(args: string[]): Promise<CommandResult>;

async function request(
  args?: string[],
): Promise<Dashboard | null | CommandResult> {
  if (invoke) {
    try {
      return await invoke("dashboard", { args: args ?? null });
    } catch (error) {
      throw new Error(String(error));
    }
  }

  const response = await fetch(
    args ? "/api/command" : "/api/state",
    args
      ? {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(args),
        }
      : {},
  );
  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.error || response.statusText);
  }

  return result;
}

async function refresh() {
  const token = ++refreshState.version;

  try {
    const result = await request();

    if (token !== refreshState.version) {
      return;
    }

    let activeRepo: string | null = null;

    if (invoke && result) {
      const entries = await invoke<Repository[]>("repositories");

      if (token !== refreshState.version) {
        return;
      }

      setRepositories(entries);
      activeRepo = entries.find((entry) => entry.selected)?.path ?? null;
    }

    const hadPlan = Boolean(snapshot()?.plan);
    setSnapshot(result);
    setOffline("");

    if (invoke) {
      const repoChanged = settingsGuard.syncRepo(activeRepo);
      const planChanged = hadPlan !== Boolean(result?.plan);

      if (
        repoChanged ||
        planChanged ||
        (!externalSettings() &&
          !externalSettingsLoading() &&
          !externalSettingsError())
      ) {
        void loadExternalSettings(activeRepo);
      }
    }
  } catch (error) {
    if (token !== refreshState.version) {
      return;
    }

    setOffline(
      "Dashboard disconnected · " +
        (error instanceof Error ? error.message : String(error)),
    );
  }
}

const focusReturn: { trigger: Element | null } = { trigger: null };

function closeInspector() {
  const { trigger } = focusReturn;
  const wasTab = !!panel() && !panel()?.experiment;
  document.querySelector("dialog")?.close();
  setFailure("");
  setPanel();
  requestAnimationFrame(() => {
    if (wasTab) {
      document.querySelector<HTMLButtonElement>("#run-Summary")?.focus();

      return;
    }

    if (trigger instanceof HTMLElement && trigger.isConnected && !panel()) {
      trigger.focus({ preventScroll: true });
    }
  });
}

async function execute(title: string, ...args: string[]) {
  if (choosing() || busy()) {
    return;
  }

  if (!panel()) {
    focusReturn.trigger = document.activeElement;
  }

  setBusy(title);
  setFailure("");

  try {
    const response = await request(args);
    const result = typeof response === "string" ? {} : response;
    const [action] = args;

    if (action === "apply") {
      setPanel((previous) =>
        previous ? { ...previous, applied: true } : previous,
      );
    } else if (action === "experiment" && result.result) {
      const { result: record, idea, report } = result;
      setPanel({
        title,
        experiment: {
          record,
          rationale: idea?.idea?.rationale,
          expected: idea?.idea?.expected,
          report,
        },
      });
    } else if (["plan", "init", "revise", "save-plan"].includes(action)) {
      if (action === "init") {
        setOneRunAgent(null);
      }

      setPanel({
        title: "Evaluation plan",
        plan: result.plan,
        digest: result.digest,
      });
    } else if (
      ["run", "resume", "stop", "archive", "approve"].includes(action)
    ) {
      setPanel();
    } else {
      setPanel({
        title,
        text:
          action === "diff"
            ? result.patch || ""
            : typeof response === "string"
              ? response || ""
              : JSON.stringify(result, null, 2),
        apply: action === "diff" && result.patch && result.revision,
      });
    }
  } catch (error) {
    setFailure(error instanceof Error ? error.message : String(error));
  } finally {
    await refresh();
    setBusy("");

    if (["plan", "journal", "scratchpad", "diff"].includes(args.at(0) ?? "")) {
      requestAnimationFrame(() => {
        document.querySelector(".content")?.scrollTo(0, 0);
        document
          .querySelector<HTMLButtonElement>(
            ".run-tabs [aria-selected=true],.run-tabs [aria-pressed=true]",
          )
          ?.focus({ preventScroll: true });
      });
    }
  }
}

const GLYPH_BY_NAME = {
  timer: timerGlyph,
  blocks: blocksGlyph,
  memory: memoryGlyph,
  plan: planGlyph,
  journal: journalGlyph,
  note: noteGlyph,
  diff: diffGlyph,
  archive: archiveGlyph,
  fall: fallGlyph,
  rise: riseGlyph,

  file: fileGlyph,
  sidebar: sidebarGlyph,
  plus: plusGlyph,
  settings: settingsGlyph,
  back: backGlyph,
  plug: plugGlyph,
  monitor: monitorGlyph,
  search: searchGlyph,
  folder: folderGlyph,
  check: checkGlyph,
  down: downGlyph,
  forward: forwardGlyph,
  tune: tuneGlyph,
};

function Icon(props: { name: keyof typeof GLYPH_BY_NAME }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
      innerHTML={GLYPH_BY_NAME[props.name].replace(
        /^[\s\S]*?<svg[^>]*>|<\/svg>\s*$/g,
        "",
      )}
    />
  );
}

function mark(path: string, color = "#efefef") {
  return (
    "data:image/svg+xml," +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="${path}"/></svg>`,
    )
  );
}

const kimiIcon = mark("M5 4v16M19 4L5 15M10 11l9 9");
const glmIcon = mark("M5 5h14L5 19h14M4 12h16");
const deepseekIcon = mark("M3 6q9 0 9 9q0-9 9-9M3 12l9 8 9-8", "#5596ff");
const metaIcon = mark("M12 12C3-5-3 26 9 16L15 8C27-2 21 29 12 12Z", "#448aff");

const providers = [
  { id: "codex", name: "Codex", image: codexIcon },
  { id: "claude", name: "Claude", image: claudeIcon },
  { id: "grok", name: "Grok Build", image: cursorIcon },
  { id: "antigravity", name: "Antigravity", image: antigravityIcon },
  { id: "t3", name: "T3 Code", image: t3Icon },
  { id: "opencode", name: "OpenCode", image: opencodeIcon },
];
const preferencesKey = "looper.preferences.v1";
const defaults: Preferences = {
  provider: "codex",
  iterations: 20,
  disabled: [],
  models: {},
  animate: true,
  wrap: true,
};

function readPreferences(): Preferences {
  try {
    const saved = JSON.parse(localStorage.getItem(preferencesKey) ?? "null");
    const disabled = providers
      .filter(
        ({ id }) =>
          Array.isArray(saved?.disabled) && saved.disabled.includes(id),
      )
      .map(({ id }) => id);
    const available = providers.filter(({ id }) => !disabled.includes(id));

    if (!saved || !available.length) {
      return defaults;
    }

    return {
      provider:
        available.find(({ id }) => id === saved.provider)?.id ??
        available.at(0)!.id,
      disabled,
      iterations:
        Number.isSafeInteger(saved.iterations) && saved.iterations > 0
          ? saved.iterations
          : defaults.iterations,
      models: Object.fromEntries(
        providers
          .filter(({ id }) => typeof saved.models?.[id] === "string")
          .map(({ id }) => [id, saved.models[id]]),
      ),
      animate: saved.animate !== false,
      wrap: saved.wrap !== false,
      sidebar: typeof saved.sidebar === "boolean" ? saved.sidebar : undefined,
    };
  } catch {
    return defaults;
  }
}

const [preferences, setPreferences] = createSignal(readPreferences());
const [saveFailed, setSaveFailed] = createSignal(false);
const [settingsPage, setSettingsPage] = createSignal("");
const enabledProviders = createMemo(() =>
  providers.filter(({ id }) => !preferences().disabled.includes(id)),
);

function savePreferences(changes: Partial<Preferences>) {
  const next = { ...preferences(), ...changes };
  setPreferences(next);

  try {
    localStorage.setItem(preferencesKey, JSON.stringify(next));
    setSaveFailed(false);
  } catch {
    setSaveFailed(true);
  }
}

function toggleProvider(provider: Provider, enabled: boolean) {
  const disabled = enabled
    ? preferences().disabled.filter((id) => id !== provider.id)
    : [...preferences().disabled, provider.id];
  const fallback = providers.find(({ id }) => !disabled.includes(id));

  if (!fallback) {
    return;
  }

  savePreferences({
    disabled,
    provider: disabled.includes(preferences().provider)
      ? fallback.id
      : preferences().provider,
  });

  if (enabled) {
    void loadModels(provider);
  }
}

const browserSections: [string, keyof typeof GLYPH_BY_NAME][] = [
  ["General", "tune"],
  ["Providers", "plug"],
  ["Appearance", "monitor"],
];
const desktopSections: [string, keyof typeof GLYPH_BY_NAME][] = [
  ["General", "tune"],
  ["Roles", "blocks"],
  ["Instructions", "note"],
  ["Providers", "plug"],
  ["Appearance", "monitor"],
];
const sections = () => (invoke ? desktopSections : browserSections);

function openSettings(page = "General") {
  if (page !== "Instructions" && settingsScope() === "loop") {
    setSettingsScope("project");
  }

  setSettingsPage(page);

  if (invoke) {
    setExternalSettingsStatus("");
    void loadExternalSettings(selectedRepoPath());
  }
}

const providerById = (id: string) =>
  providers.find((provider) => provider.id === id);

const providerName = (id: string) => providerById(id)?.name ?? id;

const agentSummary = (agent: Agent) => {
  const parts = [providerName(agent.provider), modelLabel(agent)];

  if (agent.effort) {
    parts.push(effortLabel(agent.effort));
  }

  return parts.join(" · ");
};

const shortPath = (path?: string | null) => {
  if (!path) {
    return "";
  }

  const parts = path.split("/").filter(Boolean);

  if (parts.length <= 3) {
    return path;
  }

  return "…/" + parts.slice(-3).join("/");
};

function DropdownList(props: ListProps) {
  onSettled(() => {
    const list = document.getElementById(props.id);
    const trigger = list?.previousElementSibling;

    if (!list || !trigger) {
      return;
    }

    const position = () => {
      const bounds = trigger.getBoundingClientRect();
      const top =
        document.querySelector(".native.mac .mast")?.getBoundingClientRect()
          .bottom ?? 0;
      const above = bounds.top - top - 14;
      const below = innerHeight - bounds.bottom - 14;
      const upwards =
        below < Math.min(280, list.scrollHeight + 2) && above > below;
      list.style.width =
        Math.min(innerWidth - 20, Math.max(bounds.width, 244)) + "px";
      list.style.left = Math.max(10, bounds.right - list.offsetWidth) + "px";
      list.style.top = (upwards ? bounds.top - 5 : bounds.bottom + 5) + "px";
      list.style.transform = upwards ? "translateY(-100%)" : "none";
      list.style.maxHeight =
        Math.max(0, Math.min(280, upwards ? above : below)) + "px";
    };

    position();
    const events = new AbortController();
    const options = { signal: events.signal };
    window.addEventListener("resize", position, options);
    window.addEventListener("scroll", position, options);

    for (const type of ["pointerdown", "focusin"]) {
      document.addEventListener(
        type,
        (event) => {
          if (
            event.target instanceof Node &&
            !trigger.contains(event.target) &&
            !list.contains(event.target)
          ) {
            props.close();
          }
        },
        options,
      );
    }

    const observer = new ResizeObserver(position);
    observer.observe(list);

    return () => {
      events.abort();
      observer.disconnect();
    };
  });

  return (
    <ul
      class="setting-options"
      role="listbox"
      id={props.id}
      aria-label={props.label}
    >
      <For each={props.items}>
        {(item, index) => (
          <li
            role="option"
            id={props.id + "-" + index()}
            aria-selected={ariaBoolean(item.id === props.value)}
            class={index() === props.active ? "active" : ""}
            title={item.id || item.name}
            onMouseDown={(event) => event.preventDefault()}
            onMouseMove={() => props.highlight(index())}
            onClick={() => props.pick(item)}
          >
            <Show when={item.image}>
              <img src={item.image} alt="" width="16" height="16" />
            </Show>
            <span>{item.name}</span>
            <Show when={item.description}>
              <small>{item.description}</small>
            </Show>
            <Show when={item.id === props.value}>
              <Icon name="check" />
            </Show>
          </li>
        )}
      </For>
    </ul>
  );
}

function Dropdown(props: DropdownProps) {
  const [active, highlight] = createSignal(-1);
  const expanded = () => active() >= 0;
  const selected = () =>
    props.items.findIndex((item) => item.id === props.value);
  const close = () => highlight(-1);

  const pick = (item?: Choice) => {
    close();

    if (item) {
      props.onPick(item.id);
    }
  };

  const move = (index: number) => {
    highlight(Math.max(0, index));
    onSettled(() =>
      document
        .getElementById(props.id + "-" + active())
        ?.scrollIntoView({ block: "nearest" }),
    );
  };

  const search = { prefix: "", time: 0 };

  const navigate = (event: KeyboardEvent) => {
    if (event.ctrlKey || event.metaKey || event.altKey || event.isComposing) {
      return;
    }

    const { key } = event;
    const count = props.items.length;

    if (key === "Tab" || key === "Escape") {
      close();

      return;
    }

    if (key === "Enter" || key === " ") {
      if (expanded()) {
        pick(props.items.at(active()));
      } else {
        move(selected());
      }
    } else if (key === "ArrowDown" || key === "ArrowUp") {
      move(
        expanded()
          ? (active() + (key === "ArrowDown" ? 1 : -1) + count) % count
          : selected(),
      );
    } else if (key === "Home" || key === "End") {
      move(key === "Home" ? 0 : count - 1);
    } else if (key.length === 1) {
      search.prefix =
        (event.timeStamp - search.time < 600 ? search.prefix : "") +
        key.toLowerCase();
      search.time = event.timeStamp;
      const match = props.items.findIndex((item) =>
        item.name.toLowerCase().startsWith(search.prefix),
      );

      if (match >= 0) {
        move(match);
      }
    } else {
      return;
    }

    event.preventDefault();
  };

  return (
    <>
      <button
        type="button"
        class="setting-dropdown"
        role="combobox"
        aria-label={props.label}
        disabled={props.disabled}
        aria-expanded={ariaBoolean(expanded())}
        aria-controls={expanded() ? props.id : undefined}
        aria-activedescendant={
          expanded() ? props.id + "-" + active() : undefined
        }
        onClick={(event) => {
          event.currentTarget.focus({ preventScroll: true });

          if (expanded()) {
            close();
          } else {
            props.onOpen?.();
            move(selected());
          }
        }}
        onKeyDown={navigate}
      >
        <span>{props.displayValue ?? props.items.at(selected())?.name}</span>
        <Icon name="down" />
      </button>
      <Show when={expanded()}>
        <DropdownList
          id={props.id}
          label={props.label}
          items={props.items}
          active={active()}
          value={props.value}
          highlight={highlight}
          close={close}
          pick={pick}
        />
      </Show>
    </>
  );
}

function ProviderRow(props: { provider: Provider }) {
  const provider = props.provider;
  const enabled = () => !preferences().disabled.includes(provider.id);
  const model = () => preferences().models[provider.id] ?? "";
  const choices = createMemo(() => {
    const models = catalog()[provider.id] ?? [];
    const entries = [{ id: "", name: "Default" }];

    if (model() && !models.some((entry) => entry.id === model())) {
      entries.push({ id: model(), name: displayName(provider.id, model()) });
    }

    return entries.concat(
      models.map(({ id, name }) => ({
        id,
        name: displayName(provider.id, id, name),
      })),
    );
  });

  return (
    <div class="setting provider-setting">
      <img width="21" height="21" src={provider.image} alt="" />
      <div>{provider.name}</div>
      <Dropdown
        id={"models-" + provider.id}
        label={provider.name + " model"}
        disabled={!enabled()}
        value={model()}
        items={choices()}
        displayValue={modelLabel({ provider: provider.id, model: model() })}
        onPick={(id) =>
          savePreferences({
            models: { ...preferences().models, [provider.id]: id },
          })
        }
      />
      <input
        type="checkbox"
        role="switch"
        aria-label={"Enable " + provider.name}
        checked={enabled()}
        disabled={enabled() && enabledProviders().length === 1}
        onChange={(event) =>
          toggleProvider(provider, event.currentTarget.checked)
        }
      />
    </div>
  );
}

function ScopeSwitcher(props: { kind: "config" | "instructions" }) {
  const snapshotData = () => externalSettings();
  const activeScopeData = () =>
    scopeSettingsFor(snapshotData(), settingsScope());
  const projectName = () =>
    snapshot()?.project ??
    (selectedRepoPath() ? repositoryName(selectedRepoPath()!) : null);

  const filePath = () => {
    const scope = activeScopeData();

    if (!scope) {
      return "";
    }

    return props.kind === "config"
      ? scope.config_path
      : scope.instructions_path;
  };

  const fileExists = () => {
    const scope = activeScopeData();

    if (!scope) {
      return false;
    }

    return props.kind === "config"
      ? scope.config_exists
      : scope.instructions_exists;
  };

  return (
    <div class="scope-bar">
      <div class="scope-tabs" role="tablist" aria-label="Configuration scope">
        <button
          type="button"
          role="tab"
          aria-selected={ariaBoolean(settingsScope() === "global")}
          disabled={externalSettingsSaving()}
          onClick={() => {
            setSettingsScope("global");
            setExternalSettingsStatus("");
          }}
        >
          Global
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={ariaBoolean(settingsScope() === "project")}
          disabled={externalSettingsSaving() || !snapshotData()?.project}
          title={
            snapshotData()?.project
              ? "Overrides for " + (projectName() ?? "current repository")
              : "Open a repository to configure project overrides"
          }
          onClick={() => {
            setSettingsScope("project");
            setExternalSettingsStatus("");
          }}
        >
          Project
          <Show when={projectName()}>
            <span>{projectName()}</span>
          </Show>
        </button>
        <Show when={props.kind === "instructions" && snapshotData()?.loop}>
          <button
            type="button"
            role="tab"
            aria-selected={ariaBoolean(settingsScope() === "loop")}
            disabled={externalSettingsSaving()}
            onClick={() => {
              setSettingsScope("loop");
              setExternalSettingsStatus("");
            }}
          >
            Loop
          </button>
        </Show>
      </div>
      <div class="scope-meta">
        <Show when={filePath()}>
          <code title={filePath()}>{shortPath(filePath())}</code>
        </Show>
        <Show
          when={externalSettingsSaving()}
          fallback={
            <Show
              when={externalSettingsStatus()}
              fallback={
                <Show when={activeScopeData() && !fileExists()}>
                  <small>Inheriting</small>
                </Show>
              }
            >
              <small class="scope-saved">{externalSettingsStatus()}</small>
            </Show>
          }
        >
          <small>Saving…</small>
        </Show>
      </div>
    </div>
  );
}

const CUSTOM_MODEL_ID = "__custom_model__";

function ModelSettingField(props: {
  id: string;
  label: string;
  providerId: string;
  configuredModel: string | undefined;
  inheritedModel: string | null;
  inheritLabel: string;
  disabled?: boolean;
  onChange: (value: string | null) => void;
}) {
  const [editingCustom, setEditingCustom] = createSignal(false);
  const [customDraft, setCustomDraft] = createSignal("");

  const providerDefaultLabel = () => {
    const entry = defaultModel(props.providerId);

    return entry
      ? "Provider default (" +
          displayName(props.providerId, entry.id, entry.name) +
          ")"
      : "Provider default";
  };

  const inheritedDisplay = () =>
    props.inheritedModel
      ? displayName(props.providerId, props.inheritedModel)
      : modelLabel({ provider: props.providerId, model: null });

  const dropdownValue = () =>
    props.configuredModel === undefined ? INHERIT_VALUE : props.configuredModel;

  const displayText = () => {
    if (props.configuredModel === undefined) {
      return props.inheritLabel + " (" + inheritedDisplay() + ")";
    }

    if (props.configuredModel === "") {
      return providerDefaultLabel();
    }

    return modelLabel({
      provider: props.providerId,
      model: props.configuredModel,
    });
  };

  const items = createMemo<Choice[]>(() => {
    const models = catalog()[props.providerId] ?? [];
    const list: Choice[] = [
      {
        id: INHERIT_VALUE,
        name: props.inheritLabel + " (" + inheritedDisplay() + ")",
      },
    ];

    if (!props.inheritLabel) {
      list.pop();
    }

    if (
      !props.inheritLabel ||
      props.inheritedModel !== null ||
      props.configuredModel === ""
    ) {
      list.push({ id: "", name: providerDefaultLabel() });
    }

    if (
      props.configuredModel &&
      !models.some((entry) => entry.id === props.configuredModel)
    ) {
      list.push({
        id: props.configuredModel,
        name: displayName(props.providerId, props.configuredModel),
      });
    }

    for (const entry of models) {
      list.push({
        id: entry.id,
        name: displayName(props.providerId, entry.id, entry.name),
      });
    }

    list.push({ id: CUSTOM_MODEL_ID, name: "Custom model ID…" });

    return list;
  });

  const commitCustom = () => {
    const trimmed = customDraft().trim();
    setEditingCustom(false);

    if (trimmed) {
      props.onChange(trimmed);
    }
  };

  return (
    <Show
      when={!editingCustom()}
      fallback={
        <div class="custom-model-row">
          <input
            type="text"
            aria-label={props.label + " custom ID"}
            placeholder="Model ID (e.g. opus or provider/model)"
            value={customDraft()}
            disabled={props.disabled}
            onInput={(event) => setCustomDraft(event.currentTarget.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                event.preventDefault();
                commitCustom();
              } else if (event.key === "Escape") {
                event.preventDefault();
                event.stopPropagation();
                setEditingCustom(false);
              }
            }}
          />
          <button
            type="button"
            class="inline-action"
            disabled={props.disabled || !customDraft().trim()}
            onClick={commitCustom}
          >
            Set
          </button>
          <button
            type="button"
            class="inline-action"
            onClick={() => setEditingCustom(false)}
          >
            Cancel
          </button>
        </div>
      }
    >
      <Dropdown
        id={props.id}
        label={props.label}
        disabled={props.disabled}
        value={dropdownValue()}
        displayValue={displayText()}
        items={items()}
        onOpen={() => {
          const maybeProvider = providerById(props.providerId);

          if (maybeProvider) {
            void loadModels(maybeProvider);
          }
        }}
        onPick={(picked) => {
          const maybeProvider = providerById(props.providerId);

          if (maybeProvider) {
            void loadModels(maybeProvider);
          }

          if (picked === CUSTOM_MODEL_ID) {
            setCustomDraft(props.configuredModel ?? "");
            setEditingCustom(true);

            return;
          }

          if (picked === INHERIT_VALUE) {
            props.onChange(null);

            return;
          }

          props.onChange(picked);
        }}
      />
    </Show>
  );
}

function EffortSettingField(props: {
  id: string;
  label: string;
  configuredEffort: string | undefined;
  inheritedEffort: string | null;
  inheritLabel: string;
  disabled?: boolean;
  onChange: (value: string | null) => void;
}) {
  const dropdownValue = () =>
    props.configuredEffort === undefined
      ? INHERIT_VALUE
      : props.configuredEffort;

  const displayText = () => {
    if (props.configuredEffort === undefined) {
      return (
        props.inheritLabel + " (" + effortLabel(props.inheritedEffort) + ")"
      );
    }

    if (props.configuredEffort === "") {
      return "Provider default";
    }

    return effortLabel(props.configuredEffort);
  };

  const items = createMemo<Choice[]>(() => {
    const list: Choice[] = [
      {
        id: INHERIT_VALUE,
        name:
          props.inheritLabel + " (" + effortLabel(props.inheritedEffort) + ")",
      },
    ];

    if (!props.inheritLabel) {
      list.pop();
    }

    if (
      !props.inheritLabel ||
      props.inheritedEffort !== null ||
      props.configuredEffort === ""
    ) {
      list.push({ id: "", name: "Provider default" });
    }

    for (const option of EFFORT_OPTIONS) {
      list.push(option);
    }

    if (
      props.configuredEffort &&
      !EFFORT_OPTIONS.some((option) => option.id === props.configuredEffort)
    ) {
      list.push({ id: props.configuredEffort, name: props.configuredEffort });
    }

    return list;
  });

  return (
    <Dropdown
      id={props.id}
      label={props.label}
      disabled={props.disabled}
      value={dropdownValue()}
      displayValue={displayText()}
      items={items()}
      onPick={(picked) => {
        if (picked === INHERIT_VALUE) {
          props.onChange(null);

          return;
        }

        props.onChange(picked);
      }}
    />
  );
}

function BudgetNumberField(props: {
  label: string;
  ariaLabel: string;
  value: number | undefined;
  inheritedValue: number | null | undefined;
  inheritedFrom: string;
  min?: number;
  step?: string;
  allowZero?: boolean;
  allowFloat?: boolean;
  disabled?: boolean;
  onCommit: (value: number | null) => void;
}) {
  const placeholder = () =>
    props.inheritedValue != null ? String(props.inheritedValue) : "Unset";

  const commit = (input: HTMLInputElement) => {
    const raw = input.value.trim();

    if (!raw) {
      if (props.value !== undefined) {
        props.onCommit(null);
      }

      return;
    }

    const parsed = Number(raw);
    const valid = props.allowFloat
      ? Number.isFinite(parsed) && parsed > 0
      : Number.isSafeInteger(parsed) &&
        (props.allowZero ? parsed >= 0 : parsed > 0);

    if (!valid) {
      input.value = props.value != null ? String(props.value) : "";

      return;
    }

    if (parsed !== props.value) {
      props.onCommit(parsed);
    }
  };

  return (
    <div class="setting budget-setting">
      <div class="setting-label">
        <span>{props.label}</span>
        <small>
          {props.value != null
            ? "Overridden"
            : props.inheritedValue != null
              ? "Inherits " +
                props.inheritedValue +
                " (" +
                props.inheritedFrom +
                ")"
              : "No limit (" + props.inheritedFrom + ")"}
        </small>
      </div>
      <div class="budget-controls">
        <input
          aria-label={props.ariaLabel}
          type="number"
          min={props.min ?? (props.allowZero ? 0 : 1)}
          step={props.step ?? (props.allowFloat ? "any" : "1")}
          placeholder={placeholder()}
          disabled={props.disabled}
          value={props.value != null ? String(props.value) : ""}
          onChange={(event) => commit(event.currentTarget)}
          onBlur={(event) => commit(event.currentTarget)}
        />
        <Show when={props.value !== undefined}>
          <button
            type="button"
            class="reset-button"
            disabled={props.disabled}
            aria-label={"Reset " + props.label}
            onClick={() => props.onCommit(null)}
          >
            Reset
          </button>
        </Show>
      </div>
    </div>
  );
}

function DesktopGeneralSettings() {
  const snapshotData = () => externalSettings();
  const activeScope = () => scopeSettingsFor(snapshotData(), settingsScope());
  const context = createMemo(() => {
    const data = snapshotData();

    return data ? resolveScopeContext(data, settingsScope()) : null;
  });
  const config = (): ConfigFile => activeScope()?.config ?? {};
  const busyState = () =>
    externalSettingsSaving() || externalSettingsLoading() || !activeScope();

  const applyConfig = (next: ConfigFile) => {
    void saveExternalSettings(settingsScope(), { config: next });
  };

  const defaultProviderItems = createMemo<Choice[]>(() => {
    const inherited =
      context()?.inheritedDefault.provider ?? DEFAULT_AGENT.provider;
    const prefix =
      settingsScope() === "global"
        ? "Built-in (" + providerName(inherited) + ")"
        : "Inherit (" + providerName(inherited) + ")";

    return [{ id: INHERIT_VALUE, name: prefix }, ...providers];
  });

  const effectiveDefaultProvider = () =>
    config().provider ??
    context()?.inheritedDefault.provider ??
    DEFAULT_AGENT.provider;

  const defaultModelBase = () => {
    const inherited = context()?.inheritedDefault;

    if (!inherited) {
      return null;
    }

    return config().provider && config().provider !== inherited.provider
      ? null
      : (inherited.model ?? null);
  };

  const defaultEffortBase = () => {
    const inherited = context()?.inheritedDefault;

    if (!inherited) {
      return null;
    }

    return config().provider && config().provider !== inherited.provider
      ? null
      : (inherited.effort ?? null);
  };

  const inheritLabel = () =>
    settingsScope() === "global" ? "Built-in" : "Inherit";

  return (
    <>
      <p>
        External defaults written outside the repository. Project settings
        override Global settings; new plans inherit these unless overridden.
      </p>
      <ScopeSwitcher kind="config" />
      <Show when={externalSettingsError()}>
        <div class="settings-alert" role="alert">
          <span>{externalSettingsError()}</span>
          <button
            type="button"
            class="inline-action"
            onClick={() => void loadExternalSettings()}
          >
            Retry
          </button>
        </div>
      </Show>
      <Show
        when={activeScope() && context()}
        fallback={
          <p class="settings-loading">
            {externalSettingsLoading()
              ? "Loading external settings…"
              : "External settings unavailable."}
          </p>
        }
      >
        <div class="setting-group-head">
          <h2>Default agent</h2>
          <button
            type="button"
            class="reset-button"
            disabled={busyState() || !hasDefaultOverride(config())}
            onClick={() => applyConfig(resetDefaultPatch(config()))}
          >
            Reset default
          </button>
        </div>
        <div class="setting">
          <div class="setting-label">
            <span>Default provider</span>
            <small>
              {config().provider
                ? "Set in " + scopeLabel(settingsScope())
                : "Inherits from " +
                  scopeLabel(context()!.inheritedDefaultScope)}
            </small>
          </div>
          <Dropdown
            id="default-provider"
            label="Default provider"
            disabled={busyState()}
            value={config().provider ?? INHERIT_VALUE}
            items={defaultProviderItems()}
            displayValue={
              config().provider
                ? providerName(config().provider!)
                : inheritLabel() +
                  " (" +
                  providerName(context()!.inheritedDefault.provider) +
                  ")"
            }
            onPick={(picked) => {
              if (picked === INHERIT_VALUE) {
                applyConfig(updateDefaultPatch(config(), { provider: null }));

                return;
              }

              const maybeProvider = providerById(picked);

              if (maybeProvider) {
                void loadModels(maybeProvider);
              }

              applyConfig(
                updateDefaultPatch(config(), {
                  provider: picked as ProviderId,
                }),
              );
            }}
          />
        </div>
        <div class="setting">
          <div class="setting-label">
            <span>Default model</span>
            <small>
              {config().model !== undefined
                ? config().model === ""
                  ? "Cleared to provider default"
                  : "Set in " + scopeLabel(settingsScope())
                : "Inherits from " +
                  (config().provider
                    ? providerName(config().provider!) + " default"
                    : scopeLabel(context()!.inheritedDefaultScope))}
            </small>
          </div>
          <ModelSettingField
            id="default-model"
            label="Default model"
            providerId={effectiveDefaultProvider()}
            configuredModel={config().model}
            inheritedModel={defaultModelBase()}
            inheritLabel={inheritLabel()}
            disabled={busyState()}
            onChange={(value) =>
              applyConfig(updateDefaultPatch(config(), { model: value }))
            }
          />
        </div>
        <div class="setting">
          <div class="setting-label">
            <span>Default effort</span>
            <small>
              {config().effort !== undefined
                ? config().effort === ""
                  ? "Cleared to provider default"
                  : "Set in " + scopeLabel(settingsScope())
                : "Inherits from " +
                  scopeLabel(context()!.inheritedDefaultScope)}
            </small>
          </div>
          <EffortSettingField
            id="default-effort"
            label="Default effort"
            configuredEffort={config().effort}
            inheritedEffort={defaultEffortBase()}
            inheritLabel={inheritLabel()}
            disabled={busyState()}
            onChange={(value) =>
              applyConfig(updateDefaultPatch(config(), { effort: value }))
            }
          />
        </div>
        <div class="setting-group-head">
          <h2 id="part-Budget">Budget</h2>
          <button
            type="button"
            class="reset-button"
            disabled={busyState() || !config().budget}
            onClick={() => applyConfig(resetBudget(config()))}
          >
            Reset budget
          </button>
        </div>
        <BudgetNumberField
          label="Iterations"
          ariaLabel="Default iterations"
          value={config().budget?.experiments}
          inheritedValue={context()!.inheritedBudget.experiments}
          inheritedFrom={scopeLabel(
            context()!.inheritedBudgetSources.experiments,
          )}
          disabled={busyState()}
          onCommit={(value) =>
            applyConfig(updateBudgetField(config(), "experiments", value))
          }
        />
        <BudgetNumberField
          label="Time limit (seconds)"
          ariaLabel="Time limit seconds"
          value={config().budget?.seconds}
          inheritedValue={context()!.inheritedBudget.seconds}
          inheritedFrom={scopeLabel(context()!.inheritedBudgetSources.seconds)}
          disabled={busyState()}
          onCommit={(value) =>
            applyConfig(updateBudgetField(config(), "seconds", value))
          }
        />
        <BudgetNumberField
          label="Step timeout (seconds)"
          ariaLabel="Step timeout seconds"
          value={config().budget?.step_seconds}
          inheritedValue={context()!.inheritedBudget.step_seconds}
          inheritedFrom={scopeLabel(
            context()!.inheritedBudgetSources.step_seconds,
          )}
          disabled={busyState()}
          onCommit={(value) =>
            applyConfig(updateBudgetField(config(), "step_seconds", value))
          }
        />
        <BudgetNumberField
          label="Cost cap (USD)"
          ariaLabel="Cost cap USD"
          value={config().budget?.cost_usd}
          inheritedValue={context()!.inheritedBudget.cost_usd}
          inheritedFrom={scopeLabel(context()!.inheritedBudgetSources.cost_usd)}
          min={0.01}
          step="any"
          allowFloat={true}
          disabled={busyState()}
          onCommit={(value) =>
            applyConfig(updateBudgetField(config(), "cost_usd", value))
          }
        />
        <details class="budget-more">
          <summary>
            More budget limits
            <Icon name="down" />
          </summary>
          <BudgetNumberField
            label="Explore follow-ups"
            ariaLabel="Explore follow-ups"
            value={config().budget?.explore}
            inheritedValue={context()!.inheritedBudget.explore}
            inheritedFrom={scopeLabel(
              context()!.inheritedBudgetSources.explore,
            )}
            allowZero={true}
            disabled={busyState()}
            onCommit={(value) =>
              applyConfig(updateBudgetField(config(), "explore", value))
            }
          />
          <BudgetNumberField
            label="Disk limit (MiB)"
            ariaLabel="Disk limit MiB"
            value={config().budget?.disk_mb}
            inheritedValue={context()!.inheritedBudget.disk_mb}
            inheritedFrom={scopeLabel(
              context()!.inheritedBudgetSources.disk_mb,
            )}
            disabled={busyState()}
            onCommit={(value) =>
              applyConfig(updateBudgetField(config(), "disk_mb", value))
            }
          />
        </details>
      </Show>
    </>
  );
}

function RoleRoutingRow(props: {
  role: RoleName;
  scope: SettingsScope;
  config: ConfigFile;
  inheritedAgent: Agent;
  inheritedSource: string;
  disabled: boolean;
  onUpdate: (next: ConfigFile) => void;
}) {
  const meta = () => ROLE_META[props.role];
  const patch = (): AgentPatch | undefined => props.config.roles?.[props.role];
  const overridden = () => hasRoleOverride(props.config, props.role);
  const effectiveProvider = () =>
    effectivePatchProvider(props.inheritedAgent, patch());
  const modelBase = () =>
    effectivePatchModelBase(props.inheritedAgent, patch());
  const effortBase = () =>
    effectivePatchEffortBase(props.inheritedAgent, patch());

  const providerItems = createMemo<Choice[]>(() => [
    {
      id: INHERIT_VALUE,
      name: "Inherit (" + providerName(props.inheritedAgent.provider) + ")",
    },
    ...providers,
  ]);

  return (
    <div class="role-card" data-role={props.role}>
      <div class="role-card-head">
        <div>
          <h3>{meta().label}</h3>
          <small>{meta().summary}</small>
        </div>
        <div class="role-card-actions">
          <span class={overridden() ? "source-tag active" : "source-tag"}>
            {overridden()
              ? scopeLabel(props.scope) + " override"
              : "Inherits " + props.inheritedSource}
          </span>
          <button
            type="button"
            class="reset-button"
            disabled={props.disabled || !overridden()}
            aria-label={"Reset " + meta().label + " override"}
            onClick={() =>
              props.onUpdate(resetRolePatch(props.config, props.role))
            }
          >
            Reset
          </button>
        </div>
      </div>
      <div class="role-fields">
        <div class="role-field">
          <label>Provider</label>
          <Dropdown
            id={"role-" + props.role + "-provider"}
            label={meta().label + " provider"}
            disabled={props.disabled}
            value={patch()?.provider ?? INHERIT_VALUE}
            displayValue={
              patch()?.provider
                ? providerName(patch()!.provider!)
                : "Inherit (" +
                  providerName(props.inheritedAgent.provider) +
                  ")"
            }
            items={providerItems()}
            onPick={(picked) => {
              if (picked === INHERIT_VALUE) {
                props.onUpdate(
                  updateRolePatch(props.config, props.role, { provider: null }),
                );

                return;
              }

              const maybeProvider = providerById(picked);

              if (maybeProvider) {
                void loadModels(maybeProvider);
              }

              props.onUpdate(
                updateRolePatch(props.config, props.role, {
                  provider: picked as ProviderId,
                }),
              );
            }}
          />
        </div>
        <div class="role-field">
          <label>Model</label>
          <ModelSettingField
            id={"role-" + props.role + "-model"}
            label={meta().label + " model"}
            providerId={effectiveProvider()}
            configuredModel={patch()?.model}
            inheritedModel={modelBase()}
            inheritLabel="Inherit"
            disabled={props.disabled}
            onChange={(value) =>
              props.onUpdate(
                updateRolePatch(props.config, props.role, { model: value }),
              )
            }
          />
        </div>
        <div class="role-field">
          <label>Effort</label>
          <EffortSettingField
            id={"role-" + props.role + "-effort"}
            label={meta().label + " effort"}
            configuredEffort={patch()?.effort}
            inheritedEffort={effortBase()}
            inheritLabel="Inherit"
            disabled={props.disabled}
            onChange={(value) =>
              props.onUpdate(
                updateRolePatch(props.config, props.role, { effort: value }),
              )
            }
          />
        </div>
      </div>
    </div>
  );
}

function DesktopRolesSettings() {
  const snapshotData = () => externalSettings();
  const activeScope = () => scopeSettingsFor(snapshotData(), settingsScope());
  const context = createMemo(() => {
    const data = snapshotData();

    return data ? resolveScopeContext(data, settingsScope()) : null;
  });
  const provenance = createMemo(() => {
    const data = snapshotData();

    return data ? resolveEffectiveProvenance(data) : null;
  });
  const busyState = () =>
    externalSettingsSaving() || externalSettingsLoading() || !activeScope();

  const applyConfig = (next: ConfigFile) => {
    void saveExternalSettings(settingsScope(), { config: next });
  };

  return (
    <>
      <p>
        Route each loop phase to a specific provider, model and reasoning
        effort. Unset fields inherit from the scope default and parent layers.
      </p>
      <ScopeSwitcher kind="config" />
      <Show when={externalSettingsError()}>
        <div class="settings-alert" role="alert">
          <span>{externalSettingsError()}</span>
          <button
            type="button"
            class="inline-action"
            onClick={() => void loadExternalSettings()}
          >
            Retry
          </button>
        </div>
      </Show>
      <Show
        when={activeScope() && context() && provenance()}
        fallback={
          <p class="settings-loading">
            {externalSettingsLoading()
              ? "Loading role routing…"
              : "Role routing unavailable."}
          </p>
        }
      >
        <div class="effective-roles-bar" aria-label="Effective role routing">
          <For each={ROLE_NAMES}>
            {(roleName) => {
              const info = () => provenance()![roleName];
              const providerEntry = () => providerById(info().agent.provider);

              return (
                <div class="effective-role-cell" data-effective-role={roleName}>
                  <div class="effective-role-title">
                    <span>{ROLE_META[roleName].label}</span>
                    <small>
                      {scopeLabel(info().scope)}
                      {info().fromRoleOverride ? " role" : ""}
                    </small>
                  </div>
                  <div class="effective-role-value">
                    <Show when={providerEntry()}>
                      {(entry) => (
                        <img
                          src={entry().image}
                          alt=""
                          width="14"
                          height="14"
                        />
                      )}
                    </Show>
                    <b>{agentSummary(info().agent)}</b>
                  </div>
                </div>
              );
            }}
          </For>
        </div>
        <div class="role-list">
          <For each={ROLE_NAMES}>
            {(roleName) => (
              <RoleRoutingRow
                role={roleName}
                scope={settingsScope()}
                config={activeScope()!.config}
                inheritedAgent={context()!.inheritedRoles[roleName]}
                inheritedSource={scopeLabel(
                  context()!.inheritedRoleSources[roleName],
                )}
                disabled={busyState()}
                onUpdate={applyConfig}
              />
            )}
          </For>
        </div>
      </Show>
    </>
  );
}

function DesktopInstructionsSettings() {
  const snapshotData = () => externalSettings();
  const activeScope = () => scopeSettingsFor(snapshotData(), settingsScope());
  const savedText = () => activeScope()?.instructions ?? "";
  const [edited, setEdited] = createSignal<{
    key: string;
    text: string;
  } | null>(null);

  const currentKey = () =>
    [
      selectedRepoPath() ?? "",
      settingsScope(),
      activeScope()?.instructions_path ?? "",
      savedText(),
    ].join("\0");

  const draft = () => {
    const entry = edited();

    return entry && entry.key === currentKey() ? entry.text : savedText();
  };

  const isDirty = () => draft() !== savedText();
  const byteLength = () => new TextEncoder().encode(draft()).length;
  const tooLarge = () => byteLength() > MAX_INSTRUCTIONS_BYTES;
  const busyState = () =>
    externalSettingsSaving() || externalSettingsLoading() || !activeScope();

  return (
    <>
      <p>
        External agent instructions stored outside the repository. Layered
        Global → Project → Loop; cannot override Looper safety, protected paths
        or benchmark rules.
      </p>
      <ScopeSwitcher kind="instructions" />
      <Show when={externalSettingsError()}>
        <div class="settings-alert" role="alert">
          <span>{externalSettingsError()}</span>
          <button
            type="button"
            class="inline-action"
            onClick={() => void loadExternalSettings()}
          >
            Retry
          </button>
        </div>
      </Show>
      <Show
        when={activeScope()}
        fallback={
          <p class="settings-loading">
            {externalSettingsLoading()
              ? "Loading instructions…"
              : "External instructions unavailable."}
          </p>
        }
      >
        <div class="instructions-editor">
          <textarea
            aria-label={scopeLabel(settingsScope()) + " instructions"}
            placeholder={
              "Optional guidance for " +
              scopeLabel(settingsScope()).toLowerCase() +
              " runs (coding conventions, forbidden patterns, benchmark notes)…"
            }
            rows="10"
            disabled={busyState()}
            value={draft()}
            onInput={(event) => {
              setEdited({
                key: currentKey(),
                text: event.currentTarget.value,
              });
              setExternalSettingsStatus("");
            }}
          />
          <div class="instructions-footer">
            <small class={tooLarge() ? "over-limit" : ""}>
              {byteLength().toLocaleString()} /{" "}
              {MAX_INSTRUCTIONS_BYTES.toLocaleString()} bytes
            </small>
            <div class="instructions-actions">
              <Show when={savedText().trim().length > 0}>
                <button
                  type="button"
                  disabled={busyState()}
                  onClick={() => {
                    setEdited(null);
                    void saveExternalSettings(settingsScope(), {
                      instructions: "",
                    });
                  }}
                >
                  Clear
                </button>
              </Show>
              <Show when={isDirty()}>
                <button
                  type="button"
                  disabled={busyState()}
                  onClick={() => setEdited(null)}
                >
                  Discard
                </button>
              </Show>
              <button
                type="button"
                class="primary"
                disabled={busyState() || !isDirty() || tooLarge()}
                onClick={() => {
                  void saveExternalSettings(settingsScope(), {
                    instructions: draft(),
                  });
                }}
              >
                {externalSettingsSaving() ? "Saving…" : "Save instructions"}
              </button>
            </div>
          </div>
        </div>
        <Show when={snapshotData()?.effective.instructions.trim()}>
          <details class="instructions-preview">
            <summary>
              Effective merged instructions
              <Icon name="down" />
            </summary>
            <pre>{snapshotData()!.effective.instructions}</pre>
          </details>
        </Show>
      </Show>
    </>
  );
}

function Settings() {
  return (
    <section class="settings" aria-label="Settings">
      <aside>
        <button class="back" onClick={() => setSettingsPage("")}>
          <Icon name="back" />
          Back to Looper
        </button>
        <div role="navigation" aria-label="Settings sections">
          <For each={sections()}>
            {([name, icon]) => (
              <button
                aria-current={settingsPage() === name ? "page" : undefined}
                onClick={() => {
                  if (name !== "Instructions" && settingsScope() === "loop") {
                    setSettingsScope("project");
                  }

                  setSettingsPage(name);
                  setExternalSettingsStatus("");
                }}
              >
                <Icon name={icon} />
                {name}
              </button>
            )}
          </For>
        </div>
      </aside>
      <div class="preferences">
        <h1>{settingsPage()}</h1>
        <Show when={settingsPage() === "General"}>
          <Show
            when={invoke}
            fallback={
              <>
                <p>Defaults for new objectives on this device.</p>
                <div class="setting">
                  Default provider
                  <Dropdown
                    id="default-provider"
                    label="Default provider"
                    value={preferences().provider}
                    items={enabledProviders()}
                    onPick={(provider) => savePreferences({ provider })}
                  />
                </div>
                <label class="setting">
                  Iterations
                  <input
                    aria-label="Default iterations"
                    type="number"
                    min="1"
                    required
                    value={preferences().iterations}
                    onInput={(event) => {
                      const input = event.currentTarget;

                      if (
                        input.validity.valid &&
                        Number.isSafeInteger(input.valueAsNumber)
                      ) {
                        savePreferences({ iterations: input.valueAsNumber });
                      }
                    }}
                    onBlur={(event) => {
                      event.currentTarget.value = String(
                        preferences().iterations,
                      );
                    }}
                  />
                </label>
              </>
            }
          >
            <DesktopGeneralSettings />
          </Show>
        </Show>
        <Show when={invoke && settingsPage() === "Roles"}>
          <DesktopRolesSettings />
        </Show>
        <Show when={invoke && settingsPage() === "Instructions"}>
          <DesktopInstructionsSettings />
        </Show>
        <Show when={settingsPage() === "Providers"}>
          <p>
            {invoke
              ? "Choose which providers appear in the quick picker. Configure default and per-role routing in General and Roles."
              : "Choose which providers appear in the model picker and set their preferred models. Sign in through each provider’s CLI."}
          </p>
          <For each={providers}>
            {(provider) => <ProviderRow provider={provider} />}
          </For>
        </Show>
        <Show when={settingsPage() === "Appearance"}>
          <p>Customize the start screen and detail views.</p>
          <label class="setting">
            Animate logo
            <input
              type="checkbox"
              role="switch"
              checked={preferences().animate}
              onChange={(event) =>
                savePreferences({ animate: event.currentTarget.checked })
              }
            />
          </label>
          <label class="setting">
            Wrap long lines in previews
            <input
              type="checkbox"
              role="switch"
              checked={preferences().wrap}
              onChange={(event) =>
                savePreferences({ wrap: event.currentTarget.checked })
              }
            />
          </label>
        </Show>
        <Show when={saveFailed()}>
          <p role="alert">
            Storage unavailable. Changes apply only to this session.
          </p>
        </Show>
      </div>
    </section>
  );
}

const families: Record<string, string> = {
  gpt: codexIcon,
  claude: claudeIcon,
  gemini: geminiIcon,
  grok: grokIcon,
  composer: cursorIcon,
  kimi: kimiIcon,
  glm: glmIcon,
  deepseek: deepseekIcon,
  muse: metaIcon,
};
const [catalog, setCatalog] = createSignal<Record<string, ModelEntry[]>>({});
const loading = new Set<string>();

function modelSlug(provider: string, id: string) {
  if (provider === "opencode") {
    return id.slice(id.lastIndexOf("/") + 1);
  }

  return id.replace(/^(codex|claudeAgent|cursor|antigravity)\//, "");
}

function displayName(
  provider: string,
  id?: string | null,
  name?: string | null,
) {
  if (!id) {
    return "Default";
  }

  const slug = modelSlug(provider, id);
  const label = modelName(slug, name);

  if (provider === "opencode" && id.includes("/")) {
    return label + " · " + id.slice(0, id.lastIndexOf("/"));
  }

  return label;
}

function modelName(id: string, name?: string | null) {
  if (name) {
    return name.replace(/^(opus|sonnet|haiku|fable)\b/i, "Claude $1");
  }

  if (/^(opus|sonnet|haiku|fable)$/.test(id)) {
    return "Claude " + id.charAt(0).toUpperCase() + id.slice(1);
  }

  return id
    .replace(/-\d{8}$/, "")
    .replace(/^(claude-[a-z]+-\d+)-(\d+)/i, "$1.$2")
    .replace(/^glm-(\d+)p(\d+)/, "glm-$1.$2")
    .replace(/^deepseek-v(\d)(\d)/, "deepseek-V$1.$2")
    .replace(/[-_]+/g, " ")
    .replace(/\b[a-z]/g, (letter) => letter.toUpperCase())
    .replace(/^Gpt /, "GPT-")
    .replace(/^Glm /, "GLM-")
    .replace(/^Deepseek /, "DeepSeek ");
}

function defaultModel(provider: string) {
  return catalog()[provider]?.find((entry) => entry.isDefault);
}

function modelLabel(agent: Agent) {
  const entry = agent.model
    ? catalog()[agent.provider]?.find((entry) => entry.id === agent.model)
    : defaultModel(agent.provider);

  return displayName(agent.provider, agent.model || entry?.id, entry?.name);
}

const preloadDelayMs = 150;
const catalogLifetimeMs = 15 * 60 * 1_000;
const emptyCatalogLifetimeMs = 2 * 60 * 1_000;
const catalogKey = (provider: string) => "looper.catalog.v1." + provider;
const localProviders = new Set(["codex", "t3"]);

function cachedModels(provider: string): ModelEntry[] | null {
  try {
    const saved = JSON.parse(
      localStorage.getItem(catalogKey(provider)) ?? "null",
    );
    const ageMs = Date.now() - saved?.timestamp;

    if (
      Array.isArray(saved?.entries) &&
      saved.entries.every(
        (entry: ModelEntry) =>
          typeof entry?.id === "string" &&
          (entry.name == null || typeof entry.name === "string") &&
          (entry.isDefault == null || typeof entry.isDefault === "boolean"),
      ) &&
      ageMs >= 0 &&
      ageMs <
        (saved.entries.length ? catalogLifetimeMs : emptyCatalogLifetimeMs)
    ) {
      return saved.entries;
    }
  } catch {
    return null;
  }

  return null;
}

async function preloadModels(signal: AbortSignal) {
  const pending: Provider[] = [];

  for (const provider of enabledProviders()) {
    if (!invoke || localProviders.has(provider.id)) {
      void loadModels(provider);
      continue;
    }

    const cached = cachedModels(provider.id);

    if (cached !== null) {
      setCatalog((previous) => ({ ...previous, [provider.id]: cached }));
    } else if (provider.id === preferences().provider) {
      pending.unshift(provider);
    } else {
      pending.push(provider);
    }
  }

  for (const provider of pending) {
    await new Promise<void>((resolve) => setTimeout(resolve, preloadDelayMs));

    if (signal.aborted) {
      return;
    }

    if (!preferences().disabled.includes(provider.id)) {
      await loadModels(provider);
    }
  }
}

async function loadModels(provider: Provider) {
  const id = provider.id;

  if (catalog()[id]?.length || loading.has(id)) {
    return;
  }

  loading.add(id);

  try {
    const entries: (string | ModelEntry)[] = invoke
      ? await invoke("models", { provider: id })
      : await fetch("/api/models/" + id).then((response) =>
          response.ok ? response.json() : [],
        );
    const models = entries.map((entry) =>
      typeof entry === "string" ? { id: entry } : entry,
    );
    setCatalog((previous) => ({ ...previous, [id]: models }));

    if (invoke && !localProviders.has(id)) {
      try {
        localStorage.setItem(
          catalogKey(id),
          JSON.stringify({ timestamp: Date.now(), entries: models }),
        );
      } catch {
        // Model discovery still works when storage is unavailable.
      }
    }
  } catch {
    setCatalog((previous) => ({ ...previous, [id]: [] }));
  } finally {
    loading.delete(id);
  }
}

const normalize = (value: string) =>
  value.toLowerCase().replace(/[^a-z0-9]/g, "");

function AgentSettings() {
  const [selection, choose] = createSignal<{
    provider: string;
    model: string;
  } | null>(null);

  const effectiveRoles = () =>
    externalSettings()?.effective.agents ?? {
      orchestrator: DEFAULT_AGENT,
      experiment: DEFAULT_AGENT,
      verification: DEFAULT_AGENT,
    };

  const desktopOverride = () => (invoke ? oneRunAgent() : null);
  const splitRoles = () =>
    Boolean(invoke && !desktopOverride() && hasDistinctRoles(effectiveRoles()));

  const choice = () => {
    if (invoke) {
      const override = desktopOverride();

      if (override) {
        return override;
      }

      const experiment = effectiveRoles().experiment;

      return {
        provider: experiment.provider,
        model: experiment.model ?? "",
      };
    }

    const provider = preferences().provider;
    const maybeSelection = selection();

    if (
      maybeSelection &&
      !preferences().disabled.includes(maybeSelection.provider)
    ) {
      return maybeSelection;
    }

    return { provider, model: preferences().models[provider] ?? "" };
  };

  const [scope, setScope] = createSignal("codex");
  const [query, setQuery] = createSignal("");
  const [open, setOpen] = createSignal(false);
  const [cursor, setCursor] = createSignal(0);
  const source = () =>
    providers.find((provider) => provider.id === choice().provider) ??
    providers[0];
  const triggerLabel = () =>
    splitRoles() ? "Configured roles" : modelLabel(choice());

  const triggerTitle = () => {
    if (invoke) {
      if (desktopOverride()) {
        return (
          "One-run override · " + source().name + " · " + modelLabel(choice())
        );
      }

      if (splitRoles()) {
        const roles = effectiveRoles();

        return [
          "Configured roles",
          "Orchestrator: " + agentSummary(roles.orchestrator),
          "Experiment: " + agentSummary(roles.experiment),
          "Verification: " + agentSummary(roles.verification),
        ].join(" · ");
      }

      return "Configured · " + agentSummary(effectiveRoles().experiment);
    }

    return source().name + " · " + modelLabel(choice());
  };

  const triggerAriaLabel = () => {
    if (invoke && desktopOverride()) {
      return (
        "One-run model override, " + source().name + ", " + modelLabel(choice())
      );
    }

    if (splitRoles()) {
      return "Model, Configured roles";
    }

    return "Model, " + source().name + ", " + modelLabel(choice());
  };

  const options = createMemo(() => {
    if (!open()) {
      return [];
    }

    const term = normalize(query());
    const entries = providers
      .filter((provider) => provider.id === scope())
      .flatMap((provider) => {
        const models = catalog()[provider.id] ?? [];
        const rows = [{ id: "" }, ...models].map(({ id, name }) => ({
          id,
          name: displayName(provider.id, id, name),
          image:
            families[modelSlug(provider.id, id).split("-").at(0) ?? ""] ??
            provider.image,
        }));

        return rows.filter(
          (row) =>
            normalize(row.name).includes(term) ||
            normalize(row.id).includes(term),
        );
      });
    const custom = query().trim();

    if (
      custom &&
      (scope() !== "t3" ||
        /^(codex|claudeAgent|cursor|antigravity)\/[^-]/.test(custom)) &&
      (scope() !== "opencode" ||
        /^[\w.-]+\/[^/-][^/]*(?:\/[^/]+)*$/.test(custom)) &&
      /^[\w][\w.:/@+[\]-]*$/.test(custom) &&
      !entries.some(
        (entry) => entry.id === custom || normalize(entry.name) === term,
      )
    ) {
      entries.push({
        id: custom,
        name: "Use “" + custom + "”",
        image: providers.find((provider) => provider.id === scope())!.image,
      });
    }

    return entries;
  });
  const current = () => Math.min(cursor(), options().length - 1);
  const trigger = () =>
    document.querySelector<HTMLButtonElement>("#model-trigger")!;
  const menu = () => document.getElementById("model-menu");
  const search = () =>
    document.querySelector<HTMLInputElement>("#model-search")!;

  const positionMenu = () => {
    const panel = menu();

    if (!panel || panel.hidden) {
      return;
    }

    const bounds = trigger().getBoundingClientRect();
    const viewport = window.visualViewport;
    const top = viewport?.offsetTop ?? 0;
    const bottom =
      top + (viewport?.height ?? document.documentElement.clientHeight);
    const headerBottom =
      document.querySelector(".native.mac .mast")?.getBoundingClientRect()
        .bottom ?? 0;
    const above = bounds.top - Math.max(top, headerBottom) - 18;
    const below = bottom - bounds.bottom - 18;
    const upwards = above > below && below < 340;
    panel.style.left =
      Math.max(
        10,
        Math.min(
          bounds.left,
          document.documentElement.clientWidth - panel.offsetWidth - 10,
        ),
      ) + "px";
    panel.style.top = (upwards ? bounds.top - 7 : bounds.bottom + 7) + "px";
    panel.style.transform = upwards ? "translateY(-100%)" : "none";
    panel.style.height =
      Math.max(0, Math.min(340, upwards ? above : below)) + "px";
  };

  const close = (restore?: boolean) => {
    setOpen(false);

    if (restore) {
      trigger().focus({ preventScroll: true });
    }
  };

  const reveal = () => {
    const item = document.getElementById("model-row-" + current());

    if (!item) {
      return;
    }

    const list = item.parentElement!;

    if (item.offsetTop < list.scrollTop) {
      list.scrollTop = item.offsetTop;
    } else if (
      item.offsetTop + item.offsetHeight >
      list.scrollTop + list.clientHeight
    ) {
      list.scrollTop = item.offsetTop + item.offsetHeight - list.clientHeight;
    }
  };

  const browse = (provider: Provider) => {
    setScope(provider.id);
    setQuery("");
    setCursor(0);
    loadModels(provider);
    onSettled(() => {
      positionMenu();
      search().focus({ preventScroll: true });
      document.getElementById("model-list")!.scrollTop = 0;

      if (
        provider.id === choice().provider ||
        preferences().models[provider.id]
      ) {
        setCursor(
          Math.max(
            0,
            options().findIndex(
              (entry) =>
                entry.id ===
                (provider.id === choice().provider
                  ? choice().model
                  : preferences().models[provider.id]),
            ),
          ),
        );
        onSettled(reveal);
      }
    });
  };

  const submit = (entry: Choice) => {
    if (invoke) {
      setOneRunAgent({ provider: scope(), model: entry.id });
    } else {
      choose({ provider: scope(), model: entry.id });
    }

    close(true);
  };

  const navigate = (event: KeyboardEvent) => {
    if (event.key === "Escape") {
      event.preventDefault();
      close(true);

      return;
    }

    if (event.key === "Enter") {
      event.preventDefault();
      const maybeEntry = options().at(current());

      if (!event.isComposing && maybeEntry) {
        submit(maybeEntry);
      }

      return;
    }

    const last = options().length - 1;
    const next = {
      ArrowDown: current() === last ? 0 : current() + 1,
      ArrowUp: current() <= 0 ? last : current() - 1,
      Home: 0,
      End: last,
    }[event.key];

    if (
      next == null ||
      last < 0 ||
      (query() && ["Home", "End"].includes(event.key))
    ) {
      return;
    }

    event.preventDefault();
    setCursor(next);
    onSettled(reveal);
  };

  onSettled(() => {
    const events = new AbortController();

    for (const target of [window, window.visualViewport]) {
      for (const type of ["scroll", "resize"]) {
        target?.addEventListener(type, positionMenu, {
          passive: true,
          signal: events.signal,
        });
      }
    }

    for (const type of ["pointerdown", "focusin"]) {
      document.addEventListener(
        type,
        (event) => {
          if (
            open() &&
            event.target instanceof Node &&
            !menu()?.contains(event.target) &&
            !trigger().contains(event.target)
          ) {
            close(false);
          }
        },
        { signal: events.signal },
      );
    }

    return () => events.abort();
  });

  return (
    <div class="provider">
      <input
        type="hidden"
        name="provider"
        value={invoke ? (desktopOverride()?.provider ?? "") : choice().provider}
      />
      <input
        type="hidden"
        name="model"
        value={
          invoke
            ? desktopOverride()
              ? desktopOverride()!.model ||
                (desktopOverride()!.provider === "t3"
                  ? defaultModel("t3")?.id
                  : "") ||
                ""
              : ""
            : choice().model ||
              (choice().provider === "t3" ? defaultModel("t3")?.id : "") ||
              ""
        }
      />
      <button
        id="model-trigger"
        type="button"
        class="trigger"
        aria-haspopup="dialog"
        aria-controls="model-menu"
        aria-expanded={ariaBoolean(open())}
        aria-label={triggerAriaLabel()}
        title={triggerTitle()}
        onClick={() => {
          if (open()) {
            close(true);

            return;
          }

          setOpen(true);
          browse(source());
        }}
      >
        <img src={source().image} alt="" width="17" height="17" />
        <span>{triggerLabel()}</span>
        <Icon name="down" />
      </button>
      <Show when={desktopOverride()}>
        <button
          type="button"
          class="override-chip"
          aria-label="Reset one-run model override"
          title="One-run override active. Click to use configured roles."
          onClick={() => setOneRunAgent(null)}
        >
          1-run ×
        </button>
      </Show>
      <div
        id="model-menu"
        role="dialog"
        aria-label="Select model"
        hidden={!open()}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            close(true);
          }

          if (
            event.key === "Tab" &&
            !event.shiftKey &&
            event.target === search()
          ) {
            event.preventDefault();
            menu()
              ?.querySelector<HTMLButtonElement>(".sources button")
              ?.focus();
          }
        }}
      >
        <div class="sources" role="group" aria-label="Providers">
          <For each={enabledProviders()}>
            {(provider) => (
              <button
                type="button"
                title={provider.name}
                aria-label={provider.name}
                aria-pressed={ariaBoolean(scope() === provider.id)}
                onClick={() => browse(provider)}
              >
                <img src={provider.image} width="21" height="21" alt="" />
              </button>
            )}
          </For>
        </div>
        <div
          class={invoke ? "model-content with-override-bar" : "model-content"}
        >
          <div class="search">
            <Icon name="search" />
            <input
              id="model-search"
              role="combobox"
              aria-label="Search models"
              placeholder="Search models…"
              autocomplete="off"
              spellcheck={false}
              aria-controls="model-list"
              aria-expanded={ariaBoolean(open())}
              aria-activedescendant={
                current() >= 0 ? "model-row-" + current() : undefined
              }
              value={query()}
              onInput={(event) => {
                setQuery(event.currentTarget.value);
                setCursor(0);
                document.getElementById("model-list")!.scrollTop = 0;
              }}
              onKeyDown={navigate}
            />
          </div>
          <ul role="listbox" id="model-list" aria-label="Models">
            <For each={options()}>
              {(entry, index) => (
                <li
                  id={"model-row-" + index()}
                  role="option"
                  aria-selected={ariaBoolean(
                    (!invoke || Boolean(desktopOverride())) &&
                      choice().provider === scope() &&
                      entry.id === choice().model,
                  )}
                  class={current() === index() ? "active" : ""}
                  title={entry.id || entry.name}
                  onMouseMove={() => setCursor(index())}
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={() => submit(entry)}
                >
                  <img src={entry.image} width="17" height="17" alt="" />
                  <span>{entry.name}</span>
                  <Show
                    when={
                      (!invoke || Boolean(desktopOverride())) &&
                      choice().provider === scope() &&
                      entry.id === choice().model
                    }
                  >
                    <Icon name="check" />
                  </Show>
                </li>
              )}
            </For>
            <Show
              when={
                !catalog()[scope()] ||
                !catalog()[scope()].length ||
                !options().length
              }
            >
              <li class="hint">
                {!catalog()[scope()]
                  ? "Loading models…"
                  : !catalog()[scope()].length
                    ? scope() === "t3" || scope() === "opencode"
                      ? "Enter a provider/model ID above."
                      : "No catalog available. Enter a model ID above."
                    : "No matching models"}
              </li>
            </Show>
          </ul>
          <Show when={invoke}>
            <div class="override-bar">
              <span>
                {desktopOverride()
                  ? "One-run override active"
                  : "Overrides all roles for this run only"}
              </span>
              <Show when={desktopOverride()}>
                <button
                  type="button"
                  onClick={() => {
                    setOneRunAgent(null);
                    close(true);
                  }}
                >
                  Use config
                </button>
              </Show>
            </div>
          </Show>
        </div>
      </div>
    </div>
  );
}

const prompts = [
  {
    label: "Latency",
    icon: "timer",
    text: "Reduce p95 request latency under the same load. Keep response bodies and status codes unchanged.",
  },
  {
    label: "Build time",
    icon: "blocks",
    text: "Shorten clean production builds. Keep the same build targets, checks and output.",
  },
  {
    label: "Memory",
    icon: "memory",
    text: "Reduce peak memory on the largest test fixture. Keep output identical and avoid slowing down the run.",
  },
] satisfies { label: string; icon: keyof typeof GLYPH_BY_NAME; text: string }[];
const drafts = new Map<string, string>();

function runTitle(objective: string, title?: string) {
  if (title?.trim()) {
    return title.trim();
  }

  const words = objective.trim().split(/\s+/);
  const short = words.slice(0, 5).join(" ").slice(0, 52);

  return short.length < objective.trim().length ? short + "…" : short;
}

function RunHeading(props: { objective: string; title?: string }) {
  const title = () => runTitle(props.objective, props.title);

  return (
    <>
      <h1>{title()}</h1>
      <Show when={title() !== props.objective}>
        <p class="run-description">{props.objective}</p>
      </Show>
    </>
  );
}

function DraftProgress(props: { objective: string }) {
  const startedAtMs = performance.now();
  const [seconds, setSeconds] = createSignal(0);

  onSettled(() => {
    const timer = setInterval(() => {
      setSeconds(Math.floor((performance.now() - startedAtMs) / 1_000));
    }, 1_000);

    return () => clearInterval(timer);
  });

  return (
    <article class="run-view drafting" aria-label="Plan preparation">
      <section class="heading">
        <div>
          <div class="run-state">
            <i class="running" />
            <b role="status">Drafting plan</b>
            <span role="timer">
              {Math.floor(seconds() / 60)}:
              {String(seconds() % 60).padStart(2, "0")}
            </span>
          </div>
          <RunHeading objective={props.objective} />
        </div>
      </section>
      <div
        class="draft-progress"
        role="progressbar"
        aria-label="Drafting evaluation plan"
      />
    </article>
  );
}

function Setup() {
  const projectKey = () =>
    repositories().find((entry) => entry.selected)?.path ??
    snapshot()?.project ??
    "";
  const [objective, setObjective] = createSignal(
    drafts.get(projectKey()) ?? "",
  );
  const [editor, setEditor] = createSignal<HTMLTextAreaElement>();

  const [isDrafting, setDrafting] = createSignal(false);

  return (
    <>
      <Show when={isDrafting()}>
        <DraftProgress objective={objective().trim()} />
      </Show>
      <form
        hidden={isDrafting()}
        class="setup"
        onSubmit={(event) => {
          event.preventDefault();

          if (!objective().trim() || busy() || choosing()) {
            return;
          }

          drafts.delete(projectKey());
          const form = new FormData(event.currentTarget);
          const args = invoke
            ? buildInitArgs({
                mode: "desktop",
                objective: objective().trim(),
                overrideAgent: oneRunAgent()
                  ? {
                      provider: String(form.get("provider") ?? ""),
                      model: String(form.get("model") ?? ""),
                    }
                  : null,
              })
            : buildInitArgs({
                mode: "browser",
                objective: objective().trim(),
                browserProvider: String(form.get("provider") ?? ""),
                browserModel: String(form.get("model") ?? ""),
                browserExperiments: preferences().iterations,
              });

          setDrafting(true);
          void execute("Drafting plan", ...args).finally(() => {
            setDrafting(false);
          });
        }}
      >
        <Loop
          paused={isDrafting() || !preferences().animate || !!settingsPage()}
        />
        <h1>What are we looping?</h1>
        <div class="composer">
          <textarea
            ref={(element) => {
              setEditor(element);
            }}
            value={objective()}
            onInput={(event) => setObjective(event.currentTarget.value)}
            readonly={!!busy()}
            name="objective"
            aria-label="Objective"
            required
            rows="3"
            placeholder="What should change, and what must stay the same?"
            onKeyDown={(event) => {
              if (
                event.key === "Enter" &&
                (event.metaKey || event.ctrlKey) &&
                !event.isComposing &&
                !busy()
              ) {
                event.preventDefault();
                event.currentTarget.form?.requestSubmit();
              }
            }}
          />
          <div class="tools">
            <AgentSettings />

            <button
              class="primary"
              title="Draft plan (Cmd or Ctrl + Enter)"
              disabled={!!busy() || !objective().trim() || choosing()}
            >
              {busy() || "Draft plan"}
              <Icon name="forward" />
            </button>
          </div>
        </div>
        <div class="starters">
          <Show
            when={!objective().trim()}
            fallback={
              <small>
                {navigator.platform.startsWith("Mac") ? "⌘" : "Ctrl"} + Enter to
                draft
              </small>
            }
          >
            <For each={prompts}>
              {(prompt) => (
                <button
                  type="button"
                  onClick={() => {
                    setObjective(prompt.text);
                    editor()?.focus();
                  }}
                >
                  <Icon name={prompt.icon} />
                  {prompt.label}
                </button>
              )}
            </For>
          </Show>
        </div>
      </form>
    </>
  );
}

const axisNumber = new Intl.NumberFormat("en-US", {
  notation: "compact",
  maximumSignificantDigits: 4,
});

function Chart(props: { focused?: number }) {
  const [hover, setHover] = createSignal<number>();
  const series = createMemo(() => {
    const values = [
      run().initial?.mean,
      ...snapshot()!.records.map((record) => record.reading?.mean),
    ];
    const valid = values.filter(
      (value): value is number => value != null && Number.isFinite(value),
    );
    const low = Math.min(...valid),
      high = Math.max(...valid);
    const points = values.flatMap((value, index) =>
      value == null
        ? []
        : [
            {
              index,
              outcome:
                index === 0
                  ? "Baseline"
                  : snapshot()?.records.at(index - 1)?.outcome,
              accepted:
                index === 0 ||
                snapshot()?.records.at(index - 1)?.outcome === "improved",
              value,
              x: (100 * index) / Math.max(1, values.length - 1),
              y: high === low ? 50 : 90 - (80 * (value - low)) / (high - low),
            },
          ],
    );

    return {
      low,
      high,
      points,
      path:
        points
          .filter((point) => point.accepted)
          .map((point, index) =>
            index === 0
              ? "M" + point.x + " " + point.y
              : "H" + point.x + " V" + point.y,
          )
          .join(" ") +
        (points.some((point) => point.accepted) && values.length > 1
          ? " H100"
          : ""),
    };
  });
  const marker = () =>
    series().points.find((point) => point.index === (hover() ?? props.focused));

  return (
    <div class="plot">
      <Show
        when={series().points.length}
        fallback={
          <small>
            {run().status === "running"
              ? "Measuring baseline…"
              : "Waiting for baseline"}
          </small>
        }
      >
        <div
          class="curve"
          onPointerLeave={() => setHover(undefined)}
          onPointerMove={(event) => {
            const bounds = event.currentTarget.getBoundingClientRect();
            const offset = (100 * (event.clientX - bounds.left)) / bounds.width;
            setHover(
              series().points.reduce((best, point) =>
                Math.abs(point.x - offset) < Math.abs(best.x - offset)
                  ? point
                  : best,
              ).index,
            );
          }}
        >
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M0 10H100 M0 50H100 M0 90H100"
              stroke="var(--line)"
              vector-effect="non-scaling-stroke"
            />
            <path
              d={series().path}
              fill="none"
              stroke="var(--accent)"
              stroke-width="2"
              vector-effect="non-scaling-stroke"
              stroke-linejoin="round"
            />
          </svg>
          <svg
            role="img"
            aria-label="Best verified result with individual measurements"
          >
            <For each={series().points}>
              {(point) => (
                <circle
                  onClick={() => {
                    if (point.index > 0) {
                      const maybeRow = document.getElementById(
                        "iteration-" + point.index,
                      );
                      maybeRow?.focus({ preventScroll: true });
                      maybeRow?.click();
                    }
                  }}
                  style={{ cursor: point.index ? "pointer" : "crosshair" }}
                  cx={point.x + "%"}
                  cy={point.y + "%"}
                  r={point.index === (hover() ?? props.focused) ? 5 : 3.5}
                  stroke={point.accepted ? "var(--accent)" : "var(--faint)"}
                  stroke-width="1.5"
                  fill={point.accepted ? "var(--accent)" : "var(--bg)"}
                >
                  <title>
                    {point.index ? "#" + point.index : "Baseline"} ·{" "}
                    {format(point.value)}
                  </title>
                </circle>
              )}
            </For>
          </svg>
          <Show when={marker()}>
            {(point) => (
              <div class="crosshair" style={{ left: point().x + "%" }}>
                <small class={point().x > 50 ? "flip" : ""}>
                  {point().index ? "#" + point().index : "Baseline"} ·{" "}
                  {format(point().value)} {plan().method.unit}
                  {point().index > 0 && " · " + point().outcome}
                </small>
              </div>
            )}
          </Show>
          <div class="axis">
            <small>{axisNumber.format(series().high)}</small>
            <Show when={series().low !== series().high}>
              <small>{axisNumber.format(series().low)}</small>
            </Show>
          </div>
        </div>
        <div class="ticks">
          <small>Baseline</small>
          <Show when={series().points.some((point) => !point.accepted)}>
            <small class="trial-key">Not kept</small>
          </Show>
          <Show when={run().count}>
            <small>Iteration {run().count}</small>
          </Show>
        </div>
      </Show>
    </div>
  );
}

const runTabs = [
  { name: "Summary", action: "" },
  { name: "Loop", action: "plan" },
  { name: "Journal", action: "journal" },
  { name: "Notes", action: "scratchpad" },
] as const;

function RunTabs(props: { dirty?: boolean }) {
  const active = () =>
    panel()?.plan
      ? "Loop"
      : panel()?.experiment
        ? "Summary"
        : (panel()?.title ?? "Summary");
  const disabled = () => !!busy() || !!props.dirty;

  return (
    <nav class="run-tabs" aria-label="Run">
      <div
        role="tablist"
        aria-label="Run views"
        onKeyDown={(event) => {
          const tabs = Array.from(
            event.currentTarget.querySelectorAll("button"),
          );
          const index = tabs.findIndex((tab) => tab === event.target);
          const target =
            event.key === "ArrowLeft"
              ? index - 1
              : event.key === "ArrowRight"
                ? (index + 1) % tabs.length
                : event.key === "Home"
                  ? 0
                  : event.key === "End"
                    ? tabs.length - 1
                    : null;

          if (target !== null) {
            event.preventDefault();
            tabs.at(target)?.focus();
            tabs.at(target)?.click();
          }
        }}
      >
        <For each={runTabs}>
          {(tab) => (
            <button
              role="tab"
              id={"run-" + tab.name}
              aria-controls="run-panel"
              aria-selected={ariaBoolean(active() === tab.name)}
              tabindex={
                active() === tab.name || (active() === "Diff" && !tab.action)
                  ? 0
                  : -1
              }
              disabled={disabled()}
              onClick={() => {
                if (tab.name === active()) {
                  return;
                }

                if (tab.action) {
                  void execute(tab.name, tab.action);
                } else {
                  closeInspector();
                }
              }}
            >
              {tab.name}
            </button>
          )}
        </For>
      </div>
      <button
        aria-label="Diff"
        title="Review changes"
        aria-pressed={ariaBoolean(active() === "Diff")}
        disabled={disabled()}
        onClick={() =>
          active() === "Diff" ? closeInspector() : execute("Diff", "diff")
        }
      >
        <Icon name="diff" />
      </button>
      <Show when={run().status !== "running"}>
        <button
          title="Archive objective"
          aria-label="Archive"
          disabled={disabled()}
          onClick={() => {
            if (confirm("Archive this objective and keep its history?")) {
              void execute("Archive", "archive");
            }
          }}
        >
          <Icon name="archive" />
        </button>
      </Show>
    </nav>
  );
}

function EvaluationDetails(props: {
  evaluation: Evaluation | null;
  compact?: boolean;
}) {
  const checks = () => props.evaluation?.checks ?? null;
  const qualitative = () => props.evaluation?.qualitative ?? null;
  const extraEvidence = createMemo(() => additionalEvidence(qualitative()));

  return (
    <div class={props.compact ? "eval-details compact" : "eval-details"}>
      <Show when={checks()?.results.length}>
        <div class="eval-block">
          <Show when={!props.compact}>
            <div class="eval-subhead">
              Checks · {formatChecksProgress(checks())}
            </div>
          </Show>
          <ul class="check-list">
            <For each={checks()!.results}>
              {(check) => (
                <li
                  class={
                    check.passed ? "check-item passed" : "check-item failed"
                  }
                >
                  <div class="check-row">
                    <i
                      class={check.passed ? "pass" : "fail"}
                      aria-hidden="true"
                    />
                    <code>{check.command}</code>
                    <span class="check-status">
                      {check.passed
                        ? "pass"
                        : check.exit_code != null
                          ? "exit " + check.exit_code
                          : "fail"}
                    </span>
                  </div>
                  <Show
                    when={props.compact}
                    fallback={
                      <Show when={check.output?.trim()}>
                        <pre class="check-output">{check.output}</pre>
                      </Show>
                    }
                  >
                    <Show when={!check.passed && excerptOutput(check.output)}>
                      <small class="check-excerpt">
                        {excerptOutput(check.output)}
                      </small>
                    </Show>
                  </Show>
                </li>
              )}
            </For>
          </ul>
        </div>
      </Show>
      <Show when={qualitative()}>
        {(assessment) => (
          <div class="eval-block">
            <Show when={!props.compact}>
              <div class="eval-subhead">
                Rubric · {assessment().satisfied ? "Satisfied" : "Unsatisfied"}
                {assessment().verdict ? " · " + assessment().verdict : ""}
              </div>
            </Show>
            <p class="qualitative-summary">{assessment().summary}</p>
            <Show when={assessment().criteria?.length}>
              <ul class="criteria-list">
                <For each={assessment().criteria}>
                  {(item) => (
                    <li class={item.met ? "criterion met" : "criterion unmet"}>
                      <div class="criterion-head">
                        <i
                          class={item.met ? "pass" : "fail"}
                          aria-hidden="true"
                        />
                        <b>{item.criterion}</b>
                        <span>{item.met ? "met" : "unmet"}</span>
                      </div>
                      <small class="criterion-evidence">{item.evidence}</small>
                    </li>
                  )}
                </For>
              </ul>
            </Show>
            <Show when={extraEvidence().length}>
              <ul class="evidence-list">
                <For each={extraEvidence()}>{(entry) => <li>{entry}</li>}</For>
              </ul>
            </Show>
          </div>
        )}
      </Show>
    </div>
  );
}

function activityAgent(role: string) {
  const agents = plan().agents;

  return (
    (role === "orchestrator"
      ? agents.orchestrator
      : role === "verification"
        ? agents.verification
        : agents.experiment) ?? agents.experiment
  );
}

function Overview() {
  const [focused, setFocused] = createSignal<number>();
  const action = () => snapshot()!.action;
  const isRunning = () => run().status === "running";
  const mode = () => evaluationMode(plan().method);
  const numeric = () => shouldShowChart(plan().method);
  const bestEval = createMemo(() => bestEvaluation(run()));
  const activeWork = createMemo(() => activeWorkStatus(run(), plan().method));
  const activeAgent = () =>
    run().phase === "orchestrator"
      ? (plan().agents.orchestrator ?? plan().agents.experiment)
      : run().phase === "verification" && plan().agents.verification
        ? plan().agents.verification!
        : plan().agents.experiment;
  const provider = () =>
    providers.find((entry) => entry.id === activeAgent().provider);

  return (
    <article
      class="run-view"
      data-running={ariaBoolean(isRunning())}
      data-mode={mode()}
    >
      <section class="heading">
        <div>
          <div class="run-state">
            <i class={run().status} />
            <b>{run().status || "Draft"}</b>
            <Show when={provider()}>
              {(entry) => <img src={entry().image} alt={entry().name} />}
            </Show>
            {modelLabel(activeAgent())}
            <Show when={activeAgent().effort}>
              {" · " + effortLabel(activeAgent().effort)}
            </Show>
            <span>{snapshot()!.elapsed}</span>
          </div>
          <RunHeading objective={plan().objective} title={plan().title} />
        </div>
        <button
          hidden={action() === "diff"}
          class={isRunning() ? "stop" : "primary"}
          disabled={!!busy()}
          onClick={() => execute(labels[action()], action())}
        >
          <Show when={isRunning()}>
            <i />
          </Show>
          {busy() || labels[action()]}
        </button>
      </section>
      <Show when={run().message}>
        <details class="run-notice">
          <summary>
            <b>{run().message?.replaceAll("`", "")}</b>
          </summary>
          <p>{run().message}</p>
        </details>
      </Show>
      <Show when={numeric()}>
        <section class="telemetry">
          <div class="stats">
            <div>
              <small class="metric-label">Best result</small>
              <div class="score">
                <strong>{format(run().score?.mean)}</strong>
                <span>{plan().method.unit}</span>
              </div>
            </div>
            <Show when={snapshot()!.gain !== "—"}>
              <div class="gain" title="Improvement over baseline">
                <Icon
                  name={
                    plan().method.direction === "minimize" ? "fall" : "rise"
                  }
                />
                {snapshot()!.gain}
              </div>
            </Show>
            <div class="benchmark">
              <small>Baseline</small>
              <b>
                {format(run().initial?.mean)} {plan().method.unit}
              </b>
            </div>
            <Show when={plan().method.target != null}>
              <div class="benchmark">
                <small>Target</small>
                <b>
                  {format(plan().method.target)} {plan().method.unit}
                </b>
              </div>
            </Show>
            <Show when={hasRubric(plan().method)}>
              <Show when={hasChecks(plan().method)}>
                <div class="benchmark">
                  <small>Checks</small>
                  <b>{formatChecksProgress(bestEval()?.checks)}</b>
                </div>
              </Show>
              <div class="benchmark">
                <small>Rubric</small>
                <b>{formatQualitativeCompact(bestEval()?.qualitative)}</b>
              </div>
            </Show>
          </div>
          <Chart focused={focused()} />
        </section>
      </Show>
      <Show when={!numeric() || mode() === "hybrid"}>
        <Progress run={run()} method={plan().method} />
      </Show>
      <div class="iteration-head">
        <h2>Iterations</h2>
        <small>
          {run().count} / {plan().budget.experiments}
        </small>
      </div>
      <Show when={isRunning() || run().pending}>
        <div class="row active-work">
          <span>{run().pending ? "#" + (run().count + 1) : "—"}</span>
          <b title={run().pending?.idea.hypothesis}>{activeWork().title}</b>
          <span>{activeWork().state}</span>
          <em aria-hidden="true">—</em>
        </div>
      </Show>
      <For
        each={records()}
        keyed={(record) => record.id}
        fallback={isRunning() ? null : <p>No completed iterations yet.</p>}
      >
        {(record) => (
          <button
            class="row"
            id={"iteration-" + record().id}
            onFocus={() => {
              if (numeric()) {
                setFocused(record().id);
              }
            }}
            onBlur={() => setFocused(undefined)}
            disabled={!!busy()}
            onClick={() =>
              execute(
                "Iteration " + record().id,
                "experiment",
                "show",
                String(record().id),
              )
            }
          >
            <span>#{record().id}</span>
            <b title={record().hypothesis}>{experimentTitle(record())}</b>
            <span class={record().outcome}>{record().outcome}</span>
            <em>{formatRecordResult(record(), plan().method)}</em>
          </button>
        )}
      </For>
    </article>
  );
}

const countLabel = (count: number, unit: string) =>
  format(count) + " " + unit + (count === 1 ? "" : "s");

function PlanList(props: {
  label: string;
  values: string[];
  change: (values: string[]) => void;
}) {
  return (
    <section class="plan-list">
      <For each={props.values.map((_, index) => index)}>
        {(index) => (
          <div>
            <textarea
              aria-label={props.label + " " + (index + 1)}
              rows={1}
              value={props.values.at(index) ?? ""}
              onInput={(event) =>
                props.change(
                  props.values.with(index, event.currentTarget.value),
                )
              }
            />
            <button
              type="button"
              aria-label={"Remove " + props.label + " " + (index + 1)}
              onClick={() => props.change(props.values.toSpliced(index, 1))}
            >
              ×
            </button>
          </div>
        )}
      </For>
      <button
        type="button"
        class="plan-add"
        onClick={() => props.change([...props.values, ""])}
      >
        + Add {props.label.toLowerCase()}
      </button>
    </section>
  );
}

function Review(props: { plan: Plan }) {
  const [draft, setDraft] = createSignal(props.plan);
  const [reason, setReason] = createSignal("");
  const method = () => draft().method;
  const budget = () => draft().budget;
  const roles = () => effectiveRolesForPlan(draft());
  const dirty = () => JSON.stringify(draft()) !== JSON.stringify(props.plan);
  const locked = () => run().status === "running" || Boolean(run().pending);
  const updateMethod = (patch: Partial<Method>) =>
    setDraft((previous) => ({
      ...previous,
      method: { ...previous.method, ...patch },
    }));
  const updateRole = (role: RoleName, agent: Agent) =>
    setDraft((previous) => ({
      ...previous,
      agents: { ...previous.agents, [role]: agent },
    }));
  const approved = () => panel()?.digest === run().approved;
  const fields = [
    ["experiments", "Iterations", 1],
    ["seconds", "Total seconds", 1],
    ["step_seconds", "Seconds per command", 1],
    ["cost_usd", "Cost limit (USD)", 0.01],
    ["explore", "Follow-ups", 0],
    ["disk_mb", "Disk (MiB)", 1],
  ] as const;

  return (
    <>
      <RunTabs dirty={dirty()} />
      <div role="tabpanel" id="run-panel" aria-labelledby="run-Loop">
        <article
          class="run-view plan-view"
          data-dirty={ariaBoolean(dirty())}
          aria-label="Evaluation plan"
        >
          <header class="plan-actions">
            <strong>Evaluation plan</strong>
            <Show when={dirty()}>
              <button disabled={!!busy()} onClick={() => setDraft(props.plan)}>
                Discard
              </button>
            </Show>
            <Show when={!locked() && (dirty() || !approved())}>
              <button
                class="primary"
                type="submit"
                form="plan-form"
                disabled={!!busy()}
              >
                {busy() || (dirty() ? "Save plan" : "Approve plan")}
              </button>
            </Show>
          </header>
          <Show when={failure()}>
            <p role="alert">{failure()}</p>
          </Show>
          <div class="plan-layout">
            <aside aria-label="Plan sections">
              <For
                each={["Objective", "Agents", "Evaluation", "Rubric", "Budget"]}
              >
                {(label) => (
                  <button
                    onClick={() =>
                      document
                        .getElementById("part-" + label)
                        ?.scrollIntoView({ block: "start" })
                    }
                  >
                    {label}
                  </button>
                )}
              </For>
            </aside>
            <form
              id="plan-form"
              onSubmit={(event) => {
                event.preventDefault();
                const digest = panel()?.digest;

                if (!digest || locked() || busy()) {
                  return;
                }

                if (dirty()) {
                  void execute(
                    "Saving",
                    "save-plan",
                    digest,
                    JSON.stringify(draft()),
                  );
                } else if (!approved()) {
                  void execute("Approving", "approve", digest);
                }
              }}
            >
              <fieldset disabled={locked() || !!busy()}>
                <input
                  id="part-Objective"
                  class="plan-title"
                  aria-label="Run title"
                  placeholder={runTitle(draft().objective)}
                  value={draft().title ?? ""}
                  maxlength={60}
                  onInput={(event) =>
                    setDraft({
                      ...draft(),
                      title: event.currentTarget.value || undefined,
                    })
                  }
                />
                <textarea
                  aria-label="Description"
                  required
                  rows={2}
                  value={draft().objective}
                  onInput={(event) =>
                    setDraft({
                      ...draft(),
                      objective: event.currentTarget.value,
                    })
                  }
                />
                <h2 id="part-Agents">Agents</h2>
                <For each={ROLE_NAMES}>
                  {(role) => {
                    const agent = () => roles()[role];
                    const label = ROLE_META[role].label;

                    return (
                      <div data-review-role={role} class="plan-agent">
                        <span>{label}</span>
                        <Dropdown
                          id={"plan-provider-" + role}
                          label={label + " provider"}
                          items={providers}
                          value={agent().provider}
                          onPick={(provider) => {
                            if (provider !== agent().provider) {
                              updateRole(role, {
                                provider,
                                model: null,
                                effort: null,
                              });
                            }
                          }}
                        />
                        <ModelSettingField
                          id={"plan-model-" + role}
                          label={label + " model"}
                          providerId={agent().provider}
                          configuredModel={agent().model ?? ""}
                          inheritedModel={null}
                          inheritLabel=""
                          onChange={(model) =>
                            updateRole(role, {
                              ...agent(),
                              model: model || null,
                            })
                          }
                        />
                        <EffortSettingField
                          id={"plan-effort-" + role}
                          label={label + " effort"}
                          configuredEffort={agent().effort ?? ""}
                          inheritedEffort={null}
                          inheritLabel=""
                          onChange={(effort) =>
                            updateRole(role, {
                              ...agent(),
                              effort: effort || null,
                            })
                          }
                        />
                      </div>
                    );
                  }}
                </For>
                <h2 id="part-Evaluation">
                  Evaluation <small>{describeGoal(method())}</small>
                </h2>
                <label>
                  Setup
                  <textarea
                    aria-label="Setup"
                    rows={1}
                    placeholder="Optional setup command"
                    value={method().setup ?? ""}
                    onInput={(event) =>
                      updateMethod({ setup: event.currentTarget.value })
                    }
                  />
                </label>
                <div class="plan-field">
                  Checks
                  <PlanList
                    label="Check"
                    values={method().checks}
                    change={(checks) => updateMethod({ checks })}
                  />
                </div>
                <label>
                  Metric
                  <textarea
                    aria-label="Metric"
                    rows={1}
                    placeholder="Optional command returning a number"
                    value={method().metric}
                    onInput={(event) => {
                      const metric = event.currentTarget.value;
                      updateMethod(
                        metric.trim()
                          ? { metric }
                          : { metric, target: null, min_gain: 0 },
                      );
                    }}
                  />
                </label>
                <Show when={hasMetric(method())}>
                  <div class="plan-grid">
                    <div>
                      Direction
                      <Dropdown
                        id="plan-direction"
                        label="Direction"
                        items={[
                          { id: "minimize", name: "Minimize" },
                          { id: "maximize", name: "Maximize" },
                        ]}
                        value={method().direction}
                        onPick={(direction) => updateMethod({ direction })}
                      />
                    </div>
                    <label>
                      Unit
                      <input
                        value={method().unit}
                        onInput={(event) =>
                          updateMethod({ unit: event.currentTarget.value })
                        }
                      />
                    </label>
                    <label>
                      Target
                      <input
                        type="number"
                        step="any"
                        value={method().target ?? ""}
                        placeholder="Optional"
                        onInput={(event) =>
                          updateMethod({
                            target: event.currentTarget.value
                              ? event.currentTarget.valueAsNumber
                              : null,
                          })
                        }
                      />
                    </label>
                    <label>
                      Minimum gain
                      <input
                        type="number"
                        min="0"
                        required
                        step="any"
                        value={method().min_gain ?? 0}
                        onInput={(event) =>
                          updateMethod({
                            min_gain: event.currentTarget.valueAsNumber,
                          })
                        }
                      />
                    </label>
                    <label>
                      Samples
                      <input
                        type="number"
                        min="1"
                        max="1000"
                        required
                        value={method().samples}
                        onInput={(event) =>
                          updateMethod({
                            samples: event.currentTarget.valueAsNumber,
                          })
                        }
                      />
                    </label>
                    <label>
                      Warmups
                      <input
                        type="number"
                        min="0"
                        max="1000"
                        required
                        value={method().warmups}
                        onInput={(event) =>
                          updateMethod({
                            warmups: event.currentTarget.valueAsNumber,
                          })
                        }
                      />
                    </label>
                  </div>
                </Show>
                <h2 id="part-Rubric">Rubric</h2>
                <div class="plan-field">
                  <PlanList
                    label="Criterion"
                    values={method().rubric?.criteria ?? []}
                    change={(criteria) =>
                      updateMethod({
                        rubric: criteria.length
                          ? { ...method().rubric, criteria }
                          : null,
                      })
                    }
                  />
                </div>
                <Show when={method().rubric}>
                  <label>
                    Instructions
                    <textarea
                      rows={2}
                      value={method().rubric?.instructions ?? ""}
                      onInput={(event) =>
                        updateMethod({
                          rubric: {
                            criteria: method().rubric!.criteria,
                            instructions: event.currentTarget.value,
                          },
                        })
                      }
                    />
                  </label>
                </Show>
                <div class="plan-field">
                  Protected paths
                  <PlanList
                    label="Path"
                    values={method().protect}
                    change={(protect) => updateMethod({ protect })}
                  />
                </div>
                <label>
                  Rationale
                  <textarea
                    rows={2}
                    value={method().rationale ?? ""}
                    onInput={(event) =>
                      updateMethod({ rationale: event.currentTarget.value })
                    }
                  />
                </label>
                <h2 id="part-Budget">Budget</h2>
                <div class="plan-grid">
                  <For each={fields}>
                    {([field, label, minimum]) => (
                      <label>
                        {label}
                        <input
                          aria-label={label}
                          type="number"
                          min={minimum}
                          step={field === "cost_usd" ? "any" : 1}
                          required={field !== "cost_usd"}
                          placeholder="Unlimited"
                          value={budget()[field] ?? ""}
                          onInput={(event) =>
                            setDraft({
                              ...draft(),
                              budget: {
                                ...budget(),
                                [field]: event.currentTarget.value
                                  ? event.currentTarget.valueAsNumber
                                  : null,
                              },
                            })
                          }
                        />
                      </label>
                    )}
                  </For>
                </div>
                <details>
                  <summary>Ask the verifier to revise</summary>
                  <textarea
                    aria-label="Revision request"
                    rows={2}
                    value={reason()}
                    onInput={(event) => setReason(event.currentTarget.value)}
                  />
                  <button
                    type="button"
                    disabled={dirty() || !reason().trim()}
                    onClick={() =>
                      execute("Revising", "revise", reason().trim())
                    }
                  >
                    Revise
                  </button>
                </details>
              </fieldset>
              <details>
                <summary>Full plan</summary>
                <pre>{JSON.stringify(draft(), null, 2)}</pre>
              </details>
            </form>
          </div>
        </article>
      </div>
    </>
  );
}

function ExperimentInspector(props: {
  detail: ExperimentDetail;
  method: Method;
}) {
  const record = () => props.detail.record;
  const evaluation = () => recordEvaluation(record());
  const summary = () => formatRecordResult(record(), props.method);

  const reason = () => {
    const text = record().reason?.trim() ?? "";
    const qualSummary = evaluation()?.qualitative?.summary?.trim() ?? "";

    return text && text !== qualSummary ? text : "";
  };

  return (
    <section class="review experiment-detail">
      <h3>{experimentTitle(record())}</h3>
      <Show when={experimentTitle(record()) !== record().hypothesis}>
        <p>{record().hypothesis}</p>
      </Show>
      <div class="experiment-meta">
        <span class={record().outcome}>{record().outcome}</span>
        <Show when={summary() !== "—"}>
          <b>{summary()}</b>
        </Show>
        <Show
          when={
            record().reading?.samples && record().reading!.samples!.length > 1
          }
        >
          <small>
            samples{" "}
            {record()
              .reading!.samples!.map((value) => format(value))
              .join(", ")}
          </small>
        </Show>
      </div>
      <Show when={reason()}>
        <p class="experiment-reason">{reason()}</p>
      </Show>
      <Show
        when={evaluation()?.checks?.results.length || evaluation()?.qualitative}
      >
        <div class="experiment-evaluation">
          <EvaluationDetails evaluation={evaluation()} compact={false} />
        </div>
      </Show>
      <Show when={props.detail.rationale || props.detail.expected}>
        <dl>
          <Show when={props.detail.rationale}>
            <dt>Rationale</dt>
            <dd>{props.detail.rationale}</dd>
          </Show>
          <Show when={props.detail.expected}>
            <dt>Expected</dt>
            <dd>{props.detail.expected}</dd>
          </Show>
        </dl>
      </Show>
      <Show when={props.detail.report?.trim()}>
        <div class="eval-subhead">Report</div>
        <pre>{props.detail.report}</pre>
      </Show>
    </section>
  );
}

function Changes() {
  const files = createMemo(() => parsePatch(panel()?.text ?? ""));
  const [selected, setSelected] = createSignal(0);
  const [viewed, setViewed] = createSignal(new Set<number>());
  const [raw, setRaw] = createSignal(false);
  const [split, setSplit] = createSignal(false);
  const [confirming, setConfirming] = createSignal(false);
  const file = () => files().at(selected())!;
  const stats = createMemo(() =>
    files().reduce<{ added: number; removed: number }>(
      (total, entry) => ({
        added: total.added + entry.added,
        removed: total.removed + entry.removed,
      }),
      { added: 0, removed: 0 },
    ),
  );

  const isCurrent = () => run().best === panel()?.apply;
  const applicable = () => canApplyRevision(run(), panel()?.apply);
  const bestEval = createMemo(() => bestEvaluation(run()));
  const hasNonNumericEvidence = () =>
    (!hasMetric(plan().method) || hasRubric(plan().method)) &&
    Boolean(bestEval()?.checks?.results.length || bestEval()?.qualitative);

  return (
    <div class="changes" role="region" aria-label="Changes">
      <header>
        <button aria-label="Close" title="Back to run" onClick={closeInspector}>
          <Icon name="back" />
        </button>
        <div>
          <h2 title={panel()?.apply?.toString()}>
            {countLabel(files().length, "file")} changed
          </h2>
          <Show
            when={isCurrent()}
            fallback={<small>A newer result is available.</small>}
          >
            <small class="evidence">
              {formatChangeEvidence(run(), plan().method, snapshot()?.gain)}
            </small>
          </Show>
        </div>
        <Show
          when={!panel()?.applied && run().applied_revision !== panel()?.apply}
          fallback={<b class="added">Applied to working tree</b>}
        >
          <Show
            when={isCurrent()}
            fallback={
              <button
                disabled={!!busy()}
                onClick={() => {
                  setRaw(false);
                  setSelected(0);
                  setViewed(new Set<number>());
                  setConfirming(false);
                  void execute("Diff", "diff");
                }}
              >
                Reload diff
              </button>
            }
          >
            <Show when={applicable()}>
              <Show
                when={!confirming()}
                fallback={
                  <button
                    disabled={!!busy()}
                    onClick={() => setConfirming(false)}
                  >
                    Cancel
                  </button>
                }
              >
                <button
                  class="primary"
                  disabled={!!busy()}
                  onClick={() => setConfirming(true)}
                >
                  Apply changes
                </button>
              </Show>
            </Show>
          </Show>
        </Show>
      </header>
      <Show when={confirming() && !panel()?.applied && applicable()}>
        <div class="confirm-patch" role="group" aria-label="Confirm patch">
          <p>
            Apply {countLabel(files().length, "file")} to{" "}
            <b>{snapshot()?.project}</b>?
            <Show when={files().length > 1 && viewed().size < files().length}>
              {" "}
              · {files().length - viewed().size} unviewed
            </Show>
          </p>
          <button
            class="primary"
            disabled={!!busy()}
            onClick={() => {
              const maybeRevision = panel()?.apply;

              if (maybeRevision) {
                void execute("Apply", "apply", "--expected", maybeRevision);
              }
            }}
          >
            {busy() || "Confirm apply"}
          </button>
        </div>
      </Show>
      <Show when={failure()}>
        <p role="alert">{failure()}</p>
      </Show>
      <Show when={isCurrent() && hasNonNumericEvidence()}>
        <details class="change-evidence">
          <summary>
            Verification evidence
            <Icon name="down" />
          </summary>
          <div class="change-evidence-body">
            <EvaluationDetails evaluation={bestEval()} compact={false} />
          </div>
        </details>
      </Show>
      <div class="change-body">
        <Show when={files().length > 1}>
          <aside>
            <div>
              <b>{countLabel(files().length, "file")} changed</b>
              <span class="added">+{stats().added}</span>
              <span class="removed">−{stats().removed}</span>
            </div>

            <small>
              {viewed().size} of {files().length} viewed
            </small>
            <For each={files()}>
              {(entry, index) => (
                <button
                  aria-current={ariaBoolean(index() === selected())}
                  onClick={() => {
                    setSelected(index());
                    document.querySelector(".patch-scroll")?.scrollTo(0, 0);
                  }}
                  title={entry.path}
                >
                  <Icon name={viewed().has(index()) ? "check" : "file"} />
                  <span>{entry.path}</span>
                </button>
              )}
            </For>
          </aside>
        </Show>
        <section>
          <div class="patch-head">
            <b title={file().path}>{file().path}</b>
            <span class="added">+{file().added}</span>
            <span class="removed">−{file().removed}</span>
            <button
              aria-pressed={ariaBoolean(split() && !raw())}
              disabled={file().rows.length >= 5_000}
              onClick={() => {
                setSplit(!split() || raw());
                setRaw(false);
              }}
            >
              Split
            </button>
            <button
              aria-pressed={ariaBoolean(raw())}
              onClick={() => setRaw(!raw())}
            >
              Raw
            </button>
            <Show when={files().length > 1}>
              <label>
                <input
                  type="checkbox"
                  checked={viewed().has(selected())}
                  onChange={(event) => {
                    const next = new Set(viewed());

                    if (event.currentTarget.checked) {
                      next.add(selected());
                    } else {
                      next.delete(selected());
                    }

                    setViewed(next);
                  }}
                />
                Viewed
              </label>
            </Show>
          </div>
          <div class="patch-scroll">
            <Show
              when={!raw() && file().rows.length < 5_000}
              fallback={<pre>{file().section}</pre>}
            >
              <Show
                when={!split()}
                fallback={
                  <div class="patch-code split-patch">
                    <For each={pairedLines(file().rows)}>
                      {(pair) => (
                        <div>
                          <div class={pair.before?.kind ?? "gap"}>
                            <i>{pair.before?.before}</i>
                            <code>{pair.before?.line}</code>
                          </div>
                          <div class={pair.after?.kind ?? "gap"}>
                            <i>{pair.after?.after}</i>
                            <code>{pair.after?.line}</code>
                          </div>
                        </div>
                      )}
                    </For>
                  </div>
                }
              >
                <div class="patch-code">
                  <For each={file().rows}>
                    {(row) => (
                      <div class={row.kind}>
                        <i>{row.before}</i>
                        <i>{row.after}</i>
                        <code>{row.line}</code>
                      </div>
                    )}
                  </For>
                </div>
              </Show>
            </Show>
          </div>
        </section>
      </div>
    </div>
  );
}

function Inspector() {
  return (
    <dialog
      aria-label={panel()?.title}
      ref={(element) => {
        onSettled(() => element.showModal());
      }}
      onCancel={closeInspector}
    >
      <header>
        <h2>{panel()?.title}</h2>
        <button onClick={closeInspector}>Close</button>
      </header>
      <Show when={panel()?.experiment} fallback={<pre>{panel()?.text}</pre>}>
        {(detail) => (
          <ExperimentInspector detail={detail()} method={plan().method} />
        )}
      </Show>
      <Show when={failure()}>
        <p role="alert">{failure()}</p>
      </Show>
    </dialog>
  );
}

const navigationKeys = new Set([
  "Tab",
  "ArrowDown",
  "ArrowUp",
  "ArrowLeft",
  "ArrowRight",
  "Home",
  "End",
  "PageUp",
  "PageDown",
  "Escape",
]);

function observeTitleBar() {
  const header = document.querySelector(".mast")!;
  const headerState = { inset: -1 };
  const observer = new ResizeObserver(() => {
    const picker = header.querySelector(".mast-actions");
    const inset = picker
      ? Math.ceil(innerWidth - picker.getBoundingClientRect().left)
      : 0;

    if (inset === headerState.inset) {
      return;
    }

    headerState.inset = inset;
    void invoke?.("set_header_inset", { inset });
  });
  observer.observe(header.querySelector("b")!);

  return observer;
}

function App() {
  onSettled(() => {
    const inputEvents = new AbortController();
    const options = { capture: true, signal: inputEvents.signal };
    const root = document.documentElement;

    if (invoke) {
      root.classList.add("native");
      root.classList.toggle("mac", navigator.platform.startsWith("Mac"));
      document.addEventListener(
        "keydown",
        (event) => {
          if (
            (event.metaKey || event.ctrlKey) &&
            !settingsPage() &&
            event.key.toLowerCase() === "o"
          ) {
            event.preventDefault();
            void chooseRepository();
          }
        },
        options,
      );
    }

    document.addEventListener(
      "pointerdown",
      () => root.classList.add("pointer-focus"),
      options,
    );
    document.addEventListener(
      "keydown",
      (event) => {
        if (
          event.key === "," &&
          (event.metaKey || event.ctrlKey) &&
          !panel() &&
          !choosing()
        ) {
          event.preventDefault();
          document
            .querySelector<HTMLButtonElement>(".settings-button")
            ?.focus();
          openSettings("General");
        } else if (
          event.key === "Escape" &&
          ["Journal", "Notes", "Diff"].includes(panel()?.title ?? "")
        ) {
          closeInspector();
        } else if (
          event.key === "Escape" &&
          settingsPage() &&
          !document.querySelector(".setting-options")
        ) {
          setSettingsPage("");
        }

        if (
          navigationKeys.has(event.key) ||
          (event.target instanceof Element &&
            event.target.matches('[role="combobox"]'))
        ) {
          root.classList.remove("pointer-focus");
        }
      },
      options,
    );
    const titleBar =
      invoke && root.classList.contains("mac") ? observeTitleBar() : null;
    void refresh().finally(() => {
      if (!inputEvents.signal.aborted) {
        void preloadModels(inputEvents.signal);
      }
    });
    const timer = setInterval(() => {
      if (!document.hidden && !busy() && !choosing() && snapshot() !== null) {
        refresh();
      }
    }, 2000);

    return () => {
      clearInterval(timer);
      titleBar?.disconnect();
      inputEvents.abort();
      root.classList.remove("pointer-focus");
    };
  });

  return (
    <>
      <header
        class="mast"
        data-tauri-drag-region={
          invoke && navigator.platform.startsWith("Mac") ? "false" : "deep"
        }
      >
        <b>
          <LooperMark />
          Looper
        </b>
        <div class="mast-actions" data-tauri-drag-region="false">
          <Show when={!settingsPage()}>
            <Show
              when={invoke}
              fallback={
                <div class="context">
                  <Icon name="folder" />
                  <span>{snapshot()?.project}</span>
                  <div class={offline() ? "connection offline" : "connection"}>
                    {offline()
                      ? "Offline"
                      : snapshot()
                        ? "Local"
                        : "Connecting"}
                  </div>
                </div>
              }
            >
              <Show when={snapshot() || offline()}>
                <button
                  class="settings-button"
                  title="Toggle repositories"
                  aria-label="Toggle repositories"
                  aria-expanded={ariaBoolean(sidebar())}
                  aria-controls="repositories"
                  onClick={() => {
                    savePreferences({ sidebar: !sidebar() });
                  }}
                >
                  <Icon name="sidebar" />
                </button>
                <div class="context project">
                  <Icon name="folder" />
                  <Dropdown
                    id="repo-menu"
                    label="Switch repository"
                    value={
                      repositories().find((entry) => entry.selected)?.path ?? ""
                    }
                    displayValue={snapshot()?.project || "Open repository"}
                    disabled={choosing() || !!busy()}
                    items={[
                      ...sortedRepositories().map((entry) => ({
                        id: entry.path,
                        name: repositoryName(entry.path) ?? entry.path,
                        description: entry.objective
                          ? [
                              entry.status,
                              entry.gain && entry.gain !== "—"
                                ? entry.gain
                                : "",
                            ]
                              .filter(Boolean)
                              .join(" · ")
                          : undefined,
                      })),
                      { id: "", name: "Open repository…" },
                    ]}
                    onPick={(path) => {
                      if (
                        !path ||
                        !repositories().some(
                          (entry) => entry.selected && entry.path === path,
                        )
                      ) {
                        void chooseRepository(path);
                      }
                    }}
                  />
                </div>
              </Show>
            </Show>
          </Show>
          <button
            class="settings-button"
            aria-label="Settings"
            title="Settings"
            aria-keyshortcuts="Meta+, Control+,"
            aria-pressed={ariaBoolean(!!settingsPage())}
            disabled={choosing()}
            onClick={() => {
              if (settingsPage()) {
                setSettingsPage("");
              } else {
                openSettings("General");
              }
            }}
          >
            <Icon name="settings" />
          </button>
        </div>
      </header>
      <Show when={settingsPage()}>
        <Settings />
      </Show>
      <div
        hidden={!!settingsPage()}
        class={preferences().wrap ? "workspace" : "workspace nowrap"}
      >
        <Show when={invoke && repositories().length > 0}>
          <RepositoryList />
        </Show>
        <div class="content">
          <Show when={!panel() && (offline() || failure())}>
            <p role="alert">{offline() || failure()}</p>
          </Show>
          <Show
            when={snapshot()}
            fallback={
              <Show
                when={invoke && snapshot() === null}
                fallback={<p>Connecting…</p>}
              >
                <section class="setup welcome">
                  <Loop paused={!preferences().animate || !!settingsPage()} />
                  <h1>Choose a repository</h1>
                  <button
                    type="button"
                    class="primary"
                    disabled={choosing()}
                    onClick={() => chooseRepository()}
                  >
                    <Icon name="folder" />
                    Open repository
                    <kbd>
                      {navigator.platform.startsWith("Mac") ? "⌘ O" : "Ctrl O"}
                    </kbd>
                  </button>
                </section>
              </Show>
            }
          >
            <For
              each={panel()?.plan ? [panel()!.plan!] : []}
              fallback={
                <>
                  <Show when={plan()} fallback={<Setup />}>
                    <RunTabs />
                    <div
                      role="tabpanel"
                      id="run-panel"
                      aria-label={
                        panel()?.experiment
                          ? "Summary"
                          : (panel()?.title ?? "Summary")
                      }
                    >
                      <Show
                        when={
                          panel()?.title === "Journal" ||
                          panel()?.title === "Notes"
                        }
                        fallback={
                          <Show
                            when={panel()?.title === "Diff"}
                            fallback={
                              <>
                                <Overview />
                                <Show when={panel()?.experiment}>
                                  <Inspector />
                                </Show>
                              </>
                            }
                          >
                            <Show
                              when={panel()?.text}
                              fallback={
                                <p class="feed-empty">No changes yet.</p>
                              }
                            >
                              <Changes />
                            </Show>
                          </Show>
                        }
                      >
                        <Notebook
                          title={panel()!.title}
                          text={panel()!.text ?? ""}
                        />
                      </Show>
                    </div>
                  </Show>
                </>
              }
            >
              {(review) => <Review plan={review} />}
            </For>
          </Show>
        </div>
        <For
          each={
            snapshot()?.plan ? [selectedRepoPath() ?? snapshot()!.project] : []
          }
        >
          {() => (
            <Activity
              entries={snapshot()?.activity ?? []}
              running={run().status === "running"}
              phase={run().phase}
              agent={(role) => {
                const agent = activityAgent(role);

                return {
                  image: providerById(agent.provider)?.image,
                  name: modelLabel(agent),
                };
              }}
              load={async (page) => {
                const result = await request(["activity-page", String(page)]);

                if (typeof result === "string" || !result.activity) {
                  throw new Error("Missing activity");
                }

                return result.activity;
              }}
            />
          )}
        </For>
      </div>
    </>
  );
}

render(App, document.querySelector("main")!);
