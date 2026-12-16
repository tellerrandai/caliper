export interface Agent {
  provider: string;
  model?: string | null;
  effort?: string | null;
}
export type ProviderId =
  | "codex"
  | "claude"
  | "grok"
  | "antigravity"
  | "opencode"
  | "t3";
export type RoleName = "orchestrator" | "experiment" | "verification";
export type SettingsScope = "global" | "project" | "loop";
export interface Roles {
  orchestrator: Agent;
  experiment: Agent;
  verification: Agent;
}
export interface AgentPatch {
  provider?: ProviderId;
  model?: string;
  effort?: string;
}
export interface RoleOverrides {
  orchestrator?: AgentPatch;
  experiment?: AgentPatch;
  verification?: AgentPatch;
}
export interface Budget {
  experiments: number;
  seconds: number;
  step_seconds: number;
  explore: number;
  reflect_after: number;
  reflections: number;
  disk_mb: number;
  cost_usd?: number | null;
}
export interface BudgetOverrides {
  experiments?: number;
  seconds?: number;
  step_seconds?: number;
  explore?: number;
  disk_mb?: number;
  cost_usd?: number;
}
export interface ConfigFile {
  provider?: ProviderId;
  model?: string;
  effort?: string;
  roles?: RoleOverrides;
  budget?: BudgetOverrides;
}
export interface InstructionLayer {
  scope: SettingsScope;
  path: string;
  content: string;
}
export interface ConfigPaths {
  home: string;
  global_config: string;
  global_instructions: string;
  project_dir?: string | null;
  project_config?: string | null;
  project_instructions?: string | null;
  loop_dir?: string | null;
  loop_config?: string | null;
  loop_instructions?: string | null;
  loop_active: boolean;
}
export interface ScopeSettings {
  scope: SettingsScope;
  config_path: string;
  config_exists: boolean;
  config: ConfigFile;
  config_toml: string;
  instructions_path: string;
  instructions_exists: boolean;
  instructions: string;
}
export interface ResolvedSettings {
  default_agent: Agent;
  agents: Roles;
  budget: Budget;
  instructions: string;
  instruction_layers: InstructionLayer[];
}
export interface SettingsSnapshot {
  paths: ConfigPaths;
  global: ScopeSettings;
  project?: ScopeSettings | null;
  loop?: ScopeSettings | null;
  effective: ResolvedSettings;
}
export interface ScopeUpdate {
  scope: SettingsScope;
  config?: ConfigFile;
  config_toml?: string;
  instructions?: string;
}
export interface ModelEntry {
  id: string;
  name?: string | null;
  isDefault?: boolean;
}
export interface Choice {
  id: string;
  name: string;
  image?: string;
  description?: string;
}
export interface Provider extends Choice {
  image: string;
}
export interface DropdownProps {
  id: string;
  label: string;
  items: Choice[];
  value: string;
  disabled?: boolean;
  onPick: (id: string) => void;
  onOpen?: () => void;
  displayValue?: string;
}
export interface ListProps extends Omit<DropdownProps, "onPick"> {
  active: number;
  highlight: (index: number) => void;
  pick: (entry: Choice) => void;
  close: () => void;
}
export interface Preferences {
  provider: string;
  disabled: string[];
  models: Record<string, string>;
  iterations: number;
  animate: boolean;
  wrap: boolean;
  sidebar?: boolean;
}
export interface Reading {
  samples?: number[];
  mean: number;
  margin?: number;
}
export interface Rubric {
  criteria: string[];
  instructions?: string;
}
export interface CheckResult {
  command: string;
  passed: boolean;
  exit_code?: number | null;
  output?: string;
}
export interface CheckSummary {
  passed: number;
  total: number;
  results: CheckResult[];
}
export type QualitativeVerdict =
  | "improved"
  | "regressed"
  | "inconclusive"
  | "invalid";
export interface CriterionAssessment {
  criterion: string;
  met: boolean;
  evidence: string;
}
export interface QualitativeAssessment {
  verdict?: QualitativeVerdict | null;
  satisfied: boolean;
  summary: string;
  evidence?: string[];
  criteria?: CriterionAssessment[];
}
export interface Evaluation {
  checks?: CheckSummary | null;
  reading?: Reading | null;
  qualitative?: QualitativeAssessment | null;
}
export interface Method {
  direction: string;
  unit: string;
  target?: number | null;
  setup?: string;
  metric: string;
  checks: string[];
  protect: string[];
  rationale?: string;
  samples: number;
  warmups: number;
  min_gain?: number;
  rubric?: Rubric | null;
}
export interface Plan {
  title?: string;
  objective: string;
  agents: { experiment: Agent; orchestrator?: Agent; verification?: Agent };
  budget: {
    seconds: number;
    experiments: number;
    step_seconds?: number;
    explore?: number;
    reflect_after?: number;
    reflections?: number;
    disk_mb?: number;
    cost_usd?: number | null;
  };
  method: Method;
}
export interface RecordEntry {
  id: number;
  title?: string;
  hypothesis: string;
  outcome: string;
  reading?: Reading | null;
  evaluation?: Evaluation | null;
  reason?: string;
}
export interface RunState {
  baseline?: string;
  best?: string;
  applied_revision?: string | null;
  initial?: Reading | null;
  score?: Reading | null;
  baseline_evaluation?: Evaluation | null;
  best_evaluation?: Evaluation | null;
  status: string;
  phase?: string;
  message?: string;
  approved?: string;
  count: number;
  pending?: { idea: { title?: string; hypothesis: string } } | null;
}
export interface ActivityEntry {
  page?: number;
  turn?: number;
  finished?: boolean;
  time: number;
  role: string;
  kind: string;
  text: string;
}
export interface Dashboard {
  activity?: ActivityEntry[];
  project: string;
  plan?: Plan | null;
  records: RecordEntry[];
  gain: string;
  elapsed: string;
  action: "init" | "run" | "stop" | "resume" | "diff" | "plan";
  run: RunState;
}
export interface ExperimentDetail {
  record: RecordEntry;
  rationale?: string;
  expected?: string;
  report?: string;
}
export interface Panel {
  title: string;
  plan?: Plan;
  experiment?: ExperimentDetail;
  text?: string;
  digest?: string;
  applied?: boolean;
  apply?: string | false;
}
export type CommandResult =
  | string
  | {
      activity?: ActivityEntry[];
      result?: RecordEntry;
      idea?: { idea?: { rationale?: string; expected?: string } };
      report?: string;
      patch?: string;
      revision?: string;
      plan?: Plan;
      digest?: string;
    };
declare global {
  interface Window {
    __TAURI__?: {
      core: { invoke<T = unknown>(name: string, args?: object): Promise<T> };
    };
  }
}
