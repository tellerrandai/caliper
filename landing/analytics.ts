const seen = new Set<string>();

function isRepeat(event: string) {
  const key = "looper.visit." + event;

  try {
    if (sessionStorage.getItem(key)) {
      return true;
    }

    sessionStorage.setItem(key, "1");
  } catch {
    // When storage is blocked, deduplicate within this page only.
  }

  const hasSeen = seen.has(event);
  seen.add(event);

  return hasSeen;
}

export function record(
  event: "page" | "download" | "build" | "source" | "cli",
  detail: string,
) {
  if (
    location.origin !== "https://looper.tellerrand.ai" ||
    navigator.doNotTrack === "1"
  ) {
    return;
  }

  const frequency = isRepeat(event) ? "repeat" : "first";
  if (event === "page" && frequency === "first") {
    record("source", entrySource());
  }
  void fetch("/_events/" + event + "/" + frequency + "/" + detail, {
    method: "POST",
    credentials: "omit",
    referrerPolicy: "same-origin",
    keepalive: true,
  }).catch(() => undefined);
}

function entrySource() {
  const host = document.referrer
    ? new URL(document.referrer).hostname
    : undefined;
  if (!host) {
    return "direct";
  }
  if (/(^|\.)github\.com$/.test(host)) {
    return "github";
  }
  if (/(^|\.)(google|bing|duckduckgo|brave)\./.test(host)) {
    return "search";
  }
  if (
    /(^|\.)(x\.com|t\.co|reddit\.com|linkedin\.com|bsky\.app|news\.ycombinator\.com)$/.test(
      host,
    )
  ) {
    return "social";
  }

  return "other";
}
