import MarkdownIt from "markdown-it";
import { createMemo, createSignal, For, Show } from "solid-js";

import type { Evaluation } from "./types";

const markdown = new MarkdownIt({ html: false, linkify: false }).disable([
  "image",
  "link",
  "autolink",
  "html_inline",
  "html_block",
]);
const clock = new Intl.DateTimeFormat(undefined, {
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
});
const date = new Intl.DateTimeFormat(undefined, {
  day: "numeric",
  month: "short",
});
const timestampPattern = /^- (\d{13}) /m;

function getEntries(source: string) {
  return source
    .trim()
    .split(/\n(?=- \d{13} )/)
    .filter(Boolean)
    .map((entry) => {
      const [, timestamp] = entry.match(timestampPattern) ?? [];
      const body = entry.replace(timestampPattern, "").trim();
      const [title] = body.split(/\n| — /);

      return {
        time: Number(timestamp),
        body,
        title: title
          .replaceAll("`", "")
          .replace(/\b[a-f0-9]{40}\b/g, (hash) => hash.slice(0, 8)),
      };
    })
    .reverse();
}

export function Notebook(props: {
  title: string;
  text: string;
  back: () => void;
}) {
  const [query, setQuery] = createSignal("");
  const entries = createMemo(() =>
    getEntries(props.text).filter((entry) =>
      entry.body.toLowerCase().includes(query().trim().toLowerCase()),
    ),
  );
  const sections = createMemo(() =>
    props.text
      .replace(/^# Scratchpad\s*/i, "")
      .trim()
      .split(/\n(?=## )/)
      .filter(Boolean),
  );

  return (
    <article class="notebook" aria-label={props.title}>
      <header class="plan-actions">
        <button aria-label="Close" onClick={props.back}>
          ← Run
        </button>
        <strong>{props.title}</strong>
        <Show when={props.title === "Journal"}>
          <input
            type="search"
            aria-label="Search journal"
            placeholder="Search journal…"
            value={query()}
            onInput={(event) => setQuery(event.currentTarget.value)}
          />
        </Show>
      </header>
      <Show
        when={props.title === "Journal"}
        fallback={
          <div class="notes">
            <For each={sections()} fallback={<p>No notes yet.</p>}>
              {(section) => (
                <section class="prose" innerHTML={markdown.render(section)} />
              )}
            </For>
          </div>
        }
      >
        <div class="timeline">
          <For
            each={entries()}
            fallback={
              <p>{query() ? "No matching entries." : "No entries yet."}</p>
            }
          >
            {(entry) => (
              <details>
                <summary>
                  <time>
                    {entry.time
                      ? date.format(entry.time) +
                        " · " +
                        clock.format(entry.time)
                      : "Entry"}
                  </time>
                  <b>{entry.title}</b>
                </summary>
                <div class="prose" innerHTML={markdown.render(entry.body)} />
              </details>
            )}
          </For>
        </div>
      </Show>
    </article>
  );
}

export function Evidence(props: { evaluation: Evaluation | null }) {
  const stable = createMemo(() => props.evaluation, {
    equals: (left, right) => JSON.stringify(left) === JSON.stringify(right),
  });
  const checks = () => stable()?.checks?.results ?? [];
  const rubric = () => stable()?.qualitative;

  return (
    <div class="verdicts">
      <For each={checks()}>
        {(check) => (
          <details>
            <summary>
              <b>{check.command}</b>
              <span class={check.passed ? "" : "failed"}>
                {check.passed ? "Passed" : "Failed"}
              </span>
            </summary>
            <pre>{check.output || "Exit " + check.exit_code}</pre>
          </details>
        )}
      </For>
      <For each={rubric()?.criteria}>
        {(criterion) => (
          <details>
            <summary>
              <b>{criterion.criterion.split(": ").at(0)}</b>
              <span>{criterion.met ? "Met" : "Unmet"}</span>
            </summary>
            <p>{criterion.criterion}</p>
            <p>{criterion.evidence}</p>
          </details>
        )}
      </For>
      <Show when={rubric()}>
        {(assessment) => (
          <details>
            <summary>
              <b>Verifier notes</b>
            </summary>
            <p>{assessment().summary}</p>
            <For each={assessment().evidence}>{(line) => <p>{line}</p>}</For>
          </details>
        )}
      </Show>
    </div>
  );
}
