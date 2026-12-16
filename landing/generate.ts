import { mkdir, readFile, writeFile } from "node:fs/promises";

import { chromium } from "playwright";

import { builds, version } from "./downloads.ts";
import { origin, pages, repository, resources } from "./resources.ts";

const template = await readFile("dist/index.html", "utf8");
await mkdir("dist/docs", { recursive: true });

for (const [path, content] of resources) {
  await writeFile("dist" + path, content);
}

await writeFile("dist/downloads.json", JSON.stringify({ version, builds }));
await writeFile(
  "dist/_redirects",
  [
    "/docs /docs/quickstart 301",
    ...builds.map(
      ([, , file]) =>
        `/download/${file} ${repository}/releases/download/${version}/${file} 302`,
    ),
    "",
  ].join("\n"),
);
await writeFile(
  "dist/_headers",
  "/downloads.json\n  Cache-Control: no-store\n  X-Robots-Tag: noindex\n/docs/*.md\n  X-Robots-Tag: noindex\n/changelog.md\n  X-Robots-Tag: noindex\n/index.md\n  X-Robots-Tag: noindex\n/llms-full.txt\n  X-Robots-Tag: noindex\n",
);
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM });

try {
  const page = await browser.newPage({
    reducedMotion: "reduce",
    viewport: { width: 1200, height: 630 },
  });
  await page.route(origin + "/**", (route) =>
    route.fulfill({ contentType: "text/html", body: template }),
  );
  await page.route("https://api.github.com/**", (route) => route.abort());

  for (const entry of pages) {
    const url = origin + entry.path;
    const isHome = entry.path === "/";
    await page.goto(url);
    await page.locator("main h1").waitFor();

    if (isHome) {
      await page.evaluate(() => document.fonts.ready);
      await page.screenshot({ path: "dist/looper.png" });
    }

    const html = await page.evaluate(
      ({ url, entry, origin, repository, isHome }) => {
        document.title = entry.title;

        for (const icon of document.querySelectorAll<HTMLLinkElement>(
          'link[rel$="icon"]',
        )) {
          icon.href = new URL(icon.getAttribute("href") ?? "", origin).pathname;
        }

        document
          .querySelector('meta[name="description"]')
          ?.setAttribute("content", entry.summary);
        const tags = {
          "og:title": entry.title,
          "og:description": entry.summary,
          "og:url": url,
          "og:type": isHome ? "website" : "article",
          "og:site_name": "Looper",
          "og:image": origin + "/looper.png",
          "og:image:alt": "Looper – Run loops.",
          "twitter:card": "summary_large_image",
        };

        for (const [name, content] of Object.entries(tags)) {
          const meta = document.createElement("meta");
          meta.setAttribute(name.startsWith("og:") ? "property" : "name", name);
          meta.content = content;
          document.head.append(meta);
        }

        const canonical = document.createElement("link");
        canonical.rel = "canonical";
        canonical.href = url;
        document.head.append(canonical);
        const alternate = document.createElement("link");
        alternate.rel = "alternate";
        alternate.type = "text/markdown";
        alternate.href = isHome ? origin + "/index.md" : url + ".md";
        document.head.append(alternate);
        const schema = document.createElement("script");
        schema.type = "application/ld+json";
        schema.textContent = JSON.stringify({
          "@context": "https://schema.org",
          url,
          description: entry.summary,
          ...(isHome
            ? {
                "@type": "SoftwareApplication",
                name: "Looper",
                operatingSystem: "macOS, Linux",
                applicationCategory: "DeveloperApplication",
                downloadUrl: repository + "/releases",
                sameAs: repository,
                license: repository + "/blob/main/LICENSE",
              }
            : {
                "@type": "TechArticle",
                headline: document.querySelector("h1")?.textContent,
                isPartOf: { "@type": "WebSite", name: "Looper", url: origin },
              }),
        });
        document.head.append(schema);

        return "<!doctype html>\n" + document.documentElement.outerHTML;
      },
      { url, entry, origin, repository, isHome },
    );
    await writeFile(
      isHome ? "dist/index.html" : "dist" + entry.path + ".html",
      html,
    );
  }
} finally {
  await browser.close();
}
