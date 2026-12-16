import { createMemo, createSignal, For, onSettled, Show } from "solid-js";

import { markdown } from "./notebook";
import type { ActivityEntry } from "./types";

interface AgentInfo {
  image?: string;
  name: string;
}
interface ActivityProps {
  entries: ActivityEntry[];
  running: boolean;
  phase?: string;
  agent: (role: string) => AgentInfo;
  load: (page: number) => Promise<ActivityEntry[]>;
}
interface Turn {
  id: string;
  role: string;
  time: number;
  entries: ActivityEntry[];
}

const clock = new Intl.DateTimeFormat(undefined, {
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
});

function toolDescription(text: string) {
  const [name, ...parts] = text.split(" ");
  const label = name.replaceAll("_", " ").replace(/([a-z])([A-Z])/g, "$1 $2");

  return [label.charAt(0).toUpperCase() + label.slice(1), ...parts].join(" ");
}

function latestAction(turn: Turn) {
  const maybeEntry = turn.entries.at(-1);

  if (!maybeEntry || maybeEntry.kind === "start") {
    return "Starting…";
  }

  return maybeEntry.kind === "tool"
    ? toolDescription(maybeEntry.text)
    : maybeEntry.text.slice(0, 160);
}

function groupEntries(entries: ActivityEntry[]) {
  const turns: Turn[] = [];

  for (const entry of entries) {
    const maybeLast = turns.at(-1);
    const id = entry.turn ? String(entry.turn) : undefined;

    if (
      !maybeLast ||
      entry.kind === "start" ||
      entry.role !== maybeLast.role ||
      (id && id !== maybeLast.id)
    ) {
      turns.push({
        id: id ?? entry.role + entry.time,
        role: entry.role,
        time: entry.turn || entry.time,
        entries: [entry],
      });
    } else {
      maybeLast.entries.push(entry);
    }
  }

  return turns;
}

function AgentLabel(props: { turn: Turn; info: AgentInfo; working: boolean }) {
  return (
    <div class="feed-agent">
      <img width="16" height="16" alt="" src={props.info.image} />
      <b>{props.turn.role}</b>
      <Show
        when={props.working}
        fallback={<time>{clock.format(props.turn.time)}</time>}
      >
        <span class="working-label">Working</span>
      </Show>
      <small>{props.info.name}</small>
    </div>
  );
}

function Transcript(props: {
  turns: Turn[];
  working?: string;
  running: boolean;
  agent: ActivityProps["agent"];
  open: (id: string) => void;
  page: number;
  load: () => Promise<void>;
  loading: boolean;
  error: boolean;
}) {
  const [following, setFollowing] = createSignal(true);
  const scroll: { element?: HTMLDivElement; follow: boolean; anchor: number } =
    { follow: true, anchor: 0 };
  const thresholdInPx = 24;

  return (
    <>
      <div
        class="feed-scroll"
        tabindex={0}
        role="log"
        aria-label="Agent transcript"
        aria-live="off"
        ref={(element) => {
          scroll.element = element;
          onSettled(() => {
            const observer = new ResizeObserver(() => {
              if (!element.clientHeight) {
                return;
              }

              if (scroll.anchor) {
                element.scrollTop = element.scrollHeight - scroll.anchor;
                scroll.anchor = 0;
              } else if (scroll.follow) {
                element.scrollTop = element.scrollHeight;
              }
            });
            observer.observe(element);
            observer.observe(element.firstElementChild!);

            return () => observer.disconnect();
          });
        }}
        onScroll={(event) => {
          const element = event.currentTarget;

          if (!element.clientHeight) {
            return;
          }

          scroll.follow =
            element.scrollHeight - element.scrollTop - element.clientHeight <
            thresholdInPx;
          setFollowing(scroll.follow);
        }}
      >
        <div class="feed-body">
          <Show when={props.page > 0}>
            <button
              disabled={props.loading}
              onClick={async () => {
                if (scroll.element) {
                  scroll.anchor =
                    scroll.element.scrollHeight - scroll.element.scrollTop;
                }

                await props.load();

                if (props.error) {
                  scroll.anchor = 0;
                }
              }}
            >
              {props.error
                ? "Retry earlier activity"
                : props.loading
                  ? "Loading…"
                  : "Load earlier activity"}
            </button>
          </Show>
          <ol aria-label="Recent agent activity">
            <For
              each={props.turns}
              keyed={(turn) => turn.id}
              fallback={
                <li class="feed-empty">
                  {props.running
                    ? "Waiting for agent output…"
                    : "No activity yet."}
                </li>
              }
            >
              {(turn) => (
                <li class="feed-event">
                  <button
                    class="agent-link"
                    onClick={() => props.open(turn().id)}
                  >
                    <AgentLabel
                      turn={turn()}
                      info={props.agent(turn().role)}
                      working={props.working === turn().id}
                    />
                  </button>
                  <For each={turn().entries}>
                    {(entry) => (
                      <Show when={entry.kind !== "start"}>
                        <Show
                          when={entry.kind === "tool"}
                          fallback={
                            <div class="prose">
                              <Show
                                when={[
                                  "hypothesis",
                                  "rationale",
                                  "expected",
                                  "summary",
                                  "reason",
                                ].includes(entry.kind)}
                              >
                                <small>{entry.kind}</small>
                              </Show>
                              <div innerHTML={markdown.render(entry.text)} />
                            </div>
                          }
                        >
                          <div class="feed-tool">
                            {toolDescription(entry.text)}
                          </div>
                        </Show>
                      </Show>
                    )}
                  </For>
                </li>
              )}
            </For>
          </ol>
          <Show
            when={props.working && props.turns.at(-1)?.id === props.working}
          >
            <div class="feed-working" role="status">
              <i />
              Working…
            </div>
          </Show>
        </div>
      </div>
      <Show when={!following()}>
        <button
          class="feed-jump"
          onClick={() => {
            scroll.follow = true;
            setFollowing(true);
            scroll.element?.scrollTo(0, scroll.element.scrollHeight);
          }}
        >
          ↓ Jump to latest
        </button>
      </Show>
    </>
  );
}

function selectTab(id: string) {
  requestAnimationFrame(() => {
    const maybeTab = document.getElementById("activity-" + id);
    maybeTab?.focus({ preventScroll: true });
    maybeTab?.scrollIntoView({ block: "nearest", inline: "nearest" });
  });
}

export function Activity(props: ActivityProps) {
  const [selected, setSelected] = createSignal("Live");
  const [opened, setOpened] = createSignal<string[]>([]);
  const [older, setOlder] = createSignal<ActivityEntry[]>([]);
  const [loading, setLoading] = createSignal(false);
  const [hasError, setHasError] = createSignal(false);
  const recent = createMemo(() => props.entries, {
    equals: (left, right) => JSON.stringify(left) === JSON.stringify(right),
  });
  const tail = createMemo<ActivityEntry[]>((previous) => {
    const next = recent();
    const page = next.at(0)?.page ?? 0;
    const archived =
      previous?.filter((entry) => (entry.page ?? 0) < page) ?? [];

    if (page && archived.at(-1)?.page !== page - 1) {
      return next;
    }

    return [...archived, ...next];
  });
  const entries = createMemo(() => [...older(), ...tail()]);
  const page = () => entries().at(0)?.page ?? 0;
  const turns = createMemo(() => groupEntries(entries()));
  const working = createMemo(() => {
    const maybeLast = turns().at(-1);

    return props.running &&
      maybeLast &&
      !maybeLast.entries.at(-1)?.finished &&
      (!props.phase || props.phase === maybeLast.role)
      ? maybeLast.id
      : undefined;
  });
  const tabs = createMemo(() => ["Live", "Agents", ...opened()]);

  const open = (id: string) => {
    if (!tabs().includes(id)) {
      setOpened([...opened(), id]);
    }

    setSelected(id);
    selectTab(id);
  };

  const load = async () => {
    if (loading() || page() === 0) {
      return;
    }

    setLoading(true);

    try {
      const olderEntries = await props.load(page() - 1);
      setOlder([...olderEntries, ...older()]);
      setHasError(false);
    } catch {
      setHasError(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <aside class="agent-feed" aria-label="Agent activity">
      <div
        role="tablist"
        aria-label="Activity views"
        class="feed-title"
        onKeyDown={(event) => {
          if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") {
            return;
          }

          event.preventDefault();
          const index = tabs().indexOf(selected());
          open(
            tabs().at(
              event.key === "ArrowLeft"
                ? index - 1
                : (index + 1) % tabs().length,
            )!,
          );
        }}
      >
        <For each={tabs()}>
          {(id) => {
            const turn = () => turns().find((item) => item.id === id);
            const label = () => turn()?.role ?? id;
            const time = () => clock.format(turn()?.time ?? 0);

            return (
              <div class="feed-tab">
                <button
                  id={"activity-" + id}
                  role="tab"
                  aria-controls={"transcript-" + id}
                  aria-selected={selected() === id ? "true" : "false"}
                  tabindex={selected() === id ? 0 : -1}
                  onClick={() => open(id)}
                >
                  <Show
                    when={id === working() || (id === "Live" && props.running)}
                  >
                    <i />
                  </Show>
                  {label()}
                  <Show when={turn()}>
                    <time>{time()}</time>
                  </Show>
                </button>
                <Show when={turn()}>
                  <button
                    aria-label={"Close " + label() + " " + time()}
                    onClick={() => {
                      setOpened(opened().filter((item) => item !== id));

                      if (selected() === id) {
                        open("Live");
                      }
                    }}
                  >
                    ×
                  </button>
                </Show>
              </div>
            );
          }}
        </For>
      </div>
      <div
        role="tabpanel"
        id="transcript-Agents"
        aria-labelledby="activity-Agents"
        hidden={selected() !== "Agents"}
        class="agent-list"
      >
        <For each={["Working", "Settled"]}>
          {(group) => {
            const items = createMemo(() =>
              turns()
                .filter(
                  (turn) => (turn.id === working()) === (group === "Working"),
                )
                .toReversed(),
            );

            return (
              <Show when={items().length}>
                <details open>
                  <summary>
                    {group}
                    <span>{items().length}</span>
                  </summary>
                  <For each={items()} keyed={(turn) => turn.id}>
                    {(turn) => (
                      <button
                        class="agent-link"
                        onClick={() => open(turn().id)}
                      >
                        <AgentLabel
                          turn={turn()}
                          info={props.agent(turn().role)}
                          working={turn().id === working()}
                        />
                        <span>{latestAction(turn())}</span>
                      </button>
                    )}
                  </For>
                </details>
              </Show>
            );
          }}
        </For>
        <Show when={!turns().length}>
          <p>No agents yet.</p>
        </Show>
        <Show when={page() > 0}>
          <button disabled={loading()} onClick={load}>
            {hasError() ? "Retry" : "Earlier agents"}
          </button>
        </Show>
      </div>
      <For each={["Live", ...opened()]}>
        {(id) => (
          <div
            role="tabpanel"
            id={"transcript-" + id}
            aria-labelledby={"activity-" + id}
            hidden={selected() !== id}
            class="transcript"
          >
            <Transcript
              turns={
                id === "Live"
                  ? turns()
                  : turns().filter((turn) => turn.id === id)
              }
              agent={props.agent}
              working={working()}
              running={props.running}
              page={id === "Live" || turns().at(0)?.id === id ? page() : 0}
              load={load}
              loading={loading()}
              error={hasError()}
              open={open}
            />
          </div>
        )}
      </For>
    </aside>
  );
}
