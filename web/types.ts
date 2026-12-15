export interface Agent {
  provider: string;
  model?: string | null;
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
interface Reading {
  mean: number;
}
export interface Plan {
  objective: string;
  agents: { experiment: Agent; orchestrator?: Agent };
  budget: { seconds: number; experiments: number };
  method: {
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
  };
}
export interface Dashboard {
  project: string;
  plan?: Plan | null;
  records: {
    id: number;
    hypothesis: string;
    outcome: string;
    reading?: Reading | null;
  }[];
  gain: string;
  elapsed: string;
  action: "init" | "run" | "stop" | "resume" | "diff" | "plan";
  run: {
    best?: string;
    initial?: Reading | null;
    score?: Reading | null;
    status: string;
    phase?: string;
    message?: string;
    approved?: string;
    count: number;
    pending?: { idea: { hypothesis: string } } | null;
  };
}
export interface Panel {
  title: string;
  plan?: Plan;
  text?: string;
  digest?: string;
  applied?: boolean;
  apply?: string | false;
}
export type CommandResult =
  | string
  | {
      result?: NonNullable<Dashboard["records"]>[number] & { reason?: string };
      idea?: { idea?: { rationale?: string } };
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
