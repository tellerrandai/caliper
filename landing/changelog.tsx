import { createSignal, For, onSettled } from "solid-js";
import MarkdownIt from "markdown-it";
import snapshot from "./releases.json";
import "./changelog.css";

const endpoint =
  "https://api.github.com/repos/tellerrandai/looper/releases?per_page=100";
const markdown = new MarkdownIt();
const dateFormat = new Intl.DateTimeFormat("en", {
  dateStyle: "long",
  timeZone: "UTC",
});

async function getReleases() {
  const response = await fetch(endpoint, {
    signal: AbortSignal.timeout(5_000),
  });
  if (!response.ok) {
    return snapshot;
  }
  const releases: unknown = await response.json();
  if (!Array.isArray(releases)) {
    return snapshot;
  }
  const published = releases.flatMap((release: unknown) => {
    if (
      !release ||
      typeof release !== "object" ||
      !("draft" in release) ||
      release.draft !== false ||
      !("tag_name" in release) ||
      typeof release.tag_name !== "string" ||
      !("published_at" in release) ||
      typeof release.published_at !== "string" ||
      !Number.isFinite(Date.parse(release.published_at)) ||
      !("body" in release) ||
      typeof release.body !== "string"
    ) {
      return [];
    }
    return [
      {
        version: release.tag_name,
        date: release.published_at,
        body: release.body,
      },
    ];
  });
  return published.length ? published : snapshot;
}

export function Changelog() {
  const [releases, setReleases] = createSignal(snapshot);
  onSettled(() => {
    document.title = "Changelog · Looper";
    void getReleases()
      .then(setReleases)
      .catch(() => setReleases(snapshot));
    return () => {
      document.title = "Looper · Run agents in a loop.";
    };
  });
  return (
    <main class="changelog">
      <h1>Changelog</h1>
      <For each={releases()}>
        {(release) => (
          <article id={release.version}>
            <div>
              <h2>
                <a
                  href={
                    "https://github.com/tellerrandai/looper/releases/tag/" +
                    encodeURIComponent(release.version)
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {release.version}
                </a>
              </h2>
              <time datetime={release.date}>
                {dateFormat.format(new Date(release.date))}
              </time>
            </div>
            <div class="notes" innerHTML={markdown.render(release.body)} />
          </article>
        )}
      </For>
    </main>
  );
}
