import { link } from "./routes";
import { createMemo, createSignal, For, Show, createEffect } from "solid-js";
import { guides } from "./guides";
import copy from "lucide-static/icons/copy.svg";
import check from "lucide-static/icons/check.svg";
import search from "lucide-static/icons/search.svg";
import "./docs.css";

const groups = Array.from(new Set(guides.map((guide) => guide.group)));
const searchIndex = new Map(
  guides.map((guide) => [
    guide,
    [
      guide.title,
      guide.summary,
      ...guide.sections.flatMap((section) => [
        section.title,
        section.body,
        section.command,
        section.note,
      ]),
    ]
      .join(" ")
      .toLowerCase(),
  ]),
);
const [firstGuide] = guides;

function Command(props: { command: string }) {
  const [state, setState] = createSignal("Copy");
  createEffect(state, (status) => {
    if (status === "Copy") {
      return;
    }
    const timeout = window.setTimeout(() => setState("Copy"), 2_000);
    return () => clearTimeout(timeout);
  });
  return (
    <div class="snippet">
      <pre>
        <code>{props.command}</code>
      </pre>
      <button
        aria-label="Copy example"
        title={state()}
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(props.command);
            setState("Copied");
          } catch {
            setState("Select text to copy");
          }
        }}
      >
        <img
          width="15"
          height="15"
          class="icon"
          alt=""
          src={state() === "Copied" ? check : copy}
        />
      </button>
      <span role="status">{state() === "Copy" ? "" : state()}</span>
    </div>
  );
}

export function Docs(props: { route: string }) {
  const [query, setQuery] = createSignal("");
  const guide = () =>
    guides.find((item) => link(item.slug) === props.route) ?? firstGuide;
  const position = () => guides.indexOf(guide());
  const matches = createMemo(() => {
    const terms = query().trim().toLowerCase().split(/\s+/);
    return guides.filter((item) =>
      terms.every((term) => searchIndex.get(item)?.includes(term)),
    );
  });
  createEffect(guide, ({ title }) => {
    document.title = title + " · Looper Docs";
    setQuery("");
    document
      .querySelector<HTMLElement>(".docs article")
      ?.focus({ preventScroll: true });
    document
      .querySelector(".docs [aria-current]")
      ?.scrollIntoView({ block: "nearest", inline: "nearest" });
    window.scrollTo(0, 0);
    return () => {
      document.title = "Looper · Run agents in a loop.";
    };
  });
  return (
    <main class="docs">
      <aside>
        <label>
          <img class="icon" src={search} alt="" width="16" height="16" />
          <input
            type="search"
            aria-label="Search docs"
            placeholder="Search docs"
            value={query()}
            onInput={(event) => setQuery(event.currentTarget.value)}
            onKeyDown={(event) => {
              const [maybeMatch] = matches();
              if (event.key === "Enter" && maybeMatch) {
                location.assign(link(maybeMatch.slug));
                setQuery("");
              }
            }}
          />
        </label>
        <nav aria-label="Documentation">
          <For each={groups}>
            {(group) => {
              const entries = () =>
                matches().filter((item) => item.group === group);
              return (
                <Show when={entries().length}>
                  <div>
                    <small>{group}</small>
                    <For each={entries()}>
                      {(item) => (
                        <a
                          href={link(item.slug)}
                          aria-current={item === guide() ? "page" : undefined}
                          onClick={() => setQuery("")}
                        >
                          {item.title}
                        </a>
                      )}
                    </For>
                  </div>
                </Show>
              );
            }}
          </For>
          <Show when={!matches().length}>
            <p>No matching guides</p>
          </Show>
        </nav>
      </aside>
      <article tabindex="-1">
        <div class="guide-bar">
          <small>Docs / {guide().group}</small>
          <Show when={location.protocol !== "file:"}>
            <a href={link(guide().slug) + ".md"}>Markdown</a>
          </Show>
        </div>
        <h1>{guide().title}</h1>
        <p class="intro">{guide().summary}</p>
        <For each={guide().sections}>
          {(section) => (
            <section>
              <h2>{section.title}</h2>
              <p>{section.body}</p>
              <Show when={section.command}>
                {(command) => <Command command={command()} />}
              </Show>
              <Show when={section.screenshot}>
                {(image) => (
                  <a
                    class="doc-shot"
                    href={
                      (location.protocol === "file:" ? "./" : "/") +
                      "screenshots/" +
                      image().file
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Open full-size screenshot"
                  >
                    <img
                      src={
                        (location.protocol === "file:" ? "./" : "/") +
                        "screenshots/" +
                        image().file
                      }
                      alt={image().alt}
                      width="1960"
                      height={image().height}
                      loading="lazy"
                      decoding="async"
                    />
                  </a>
                )}
              </Show>
              <Show when={section.note}>
                <p class="note">{section.note}</p>
              </Show>
            </section>
          )}
        </For>
        <div class="pager">
          <Show when={position() > 0 && guides.at(position() - 1)}>
            {(previous) => (
              <a href={link(previous().slug)}>← {previous().title}</a>
            )}
          </Show>
          <Show when={guides.at(position() + 1)}>
            {(next) => (
              <a class="next-guide" href={link(next().slug)}>
                {next().title} →
              </a>
            )}
          </Show>
        </div>
      </article>
    </main>
  );
}
