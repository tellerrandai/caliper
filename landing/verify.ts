import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

import { chromium } from "playwright";

import { setupPrompt } from "./prompt.ts";
import { origin, pages, repository } from "./resources.ts";

const testGpu = process.env.TEST_WEBGPU === "1";
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM,
  args: testGpu ? ["--enable-gpu"] : [],
});

try {
  const downloads = await browser.newPage({ reducedMotion: "reduce" });
  const requests: string[] = [];
  const homePage = await readFile("dist/index.html", "utf8");
  const manifest = await readFile("dist/downloads.json", "utf8");
  const redirects = await readFile("dist/_redirects", "utf8");
  const blocked = [
    "https://static.cloudflareinsights.com/beacon.min.js",
    origin + "/cdn-cgi/zaraz/s.js",
  ];
  await downloads.route("**/*", (route) => {
    const url = route.request().url();
    requests.push(url);

    if (url === origin + "/") {
      return route.fulfill({
        contentType: "text/html",
        body: homePage.replace(
          "</body>",
          blocked
            .map((src) => `<script async src="${src}"></script>`)
            .join("") + "</body>",
        ),
      });
    }

    if (url === origin + "/downloads.json") {
      return route.fulfill({
        contentType: "application/json",
        body: manifest.replace(JSON.parse(manifest).version, "v0.99.0"),
      });
    }

    return route.abort("blockedbyclient");
  });
  await downloads.goto(origin);
  assert(blocked.every((url) => requests.includes(url)));
  assert(!requests.includes(origin + "/downloads.json"));

  for (const name of ["Download Looper", "Download app"]) {
    await Promise.all([
      downloads.waitForResponse(origin + "/downloads.json"),
      downloads.getByRole("button", { name }).click(),
    ]);
    await downloads
      .getByText("v0.99.0 release notes", { exact: false })
      .waitFor({ timeout: 3000 });
    const links = await downloads
      .locator("dialog a.build")
      .evaluateAll((anchors) =>
        anchors.map((anchor) => anchor.getAttribute("href")),
      );
    assert.equal(new Set(links).size, 4);

    for (const route of links) {
      assert(route && route.startsWith("/download/"));
      const file = route.split("/").at(-1);
      assert(
        redirects
          .split("\n")
          .includes(
            `${route} ${repository}/releases/download/${JSON.parse(manifest).version}/${file} 302`,
          ),
      );
    }

    await downloads.keyboard.press("Escape");
  }

  assert.equal(
    requests.filter((url) => url === origin + "/downloads.json").length,
    2,
  );
  assert(!requests.some((url) => url.includes("/_events/")));
  await downloads.addInitScript(() =>
    Object.defineProperty(navigator, "globalPrivacyControl", { value: true }),
  );
  await downloads.reload();
  await downloads.getByRole("button", { name: "Download Looper" }).click();
  assert(
    (
      await downloads.locator("dialog a.build").first().getAttribute("href")
    )?.startsWith(repository + "/releases/download/"),
  );
  assert.equal(
    requests.filter((url) => url === origin + "/downloads.json").length,
    2,
  );
  await downloads.close();
  const crawler = await browser.newPage({ javaScriptEnabled: false });
  const favicon = await readFile("dist/favicon.svg", "utf8");
  const desktopIcon = await readFile("../desktop/app-icon.svg", "utf8");
  const sitemap = await readFile("dist/sitemap.xml", "utf8");
  const index = await readFile("dist/llms.txt", "utf8");
  const full = await readFile("dist/llms-full.txt", "utf8");
  const robots = await readFile("dist/robots.txt", "utf8");
  assert(robots.includes("Sitemap: " + origin + "/sitemap.xml"));

  for (const entry of pages) {
    const isHome = entry.path === "/";
    const url = origin + entry.path;
    assert(sitemap.includes("<loc>" + url + "</loc>"));
    await crawler.goto(
      new URL(
        "./dist" + (isHome ? "/index.html" : entry.path + ".html"),
        import.meta.url,
      ).href,
    );
    assert.equal(await crawler.title(), entry.title);
    assert.deepEqual(
      await crawler
        .locator('link[rel$="icon"]')
        .evaluateAll((icons) => icons.map((icon) => icon.getAttribute("href"))),
      ["/favicon.ico", "/favicon.svg", "/apple-touch-icon.png"],
    );
    assert.equal(
      await crawler.locator('link[rel="canonical"]').getAttribute("href"),
      url,
    );
    assert.equal(
      await crawler.locator('meta[name="description"]').getAttribute("content"),
      entry.summary,
    );
    assert.equal(
      JSON.parse(
        await crawler.locator('script[type="application/ld+json"]').innerText(),
      ).url,
      url,
    );
    const mark = await crawler
      .locator("header .brand svg path")
      .getAttribute("d");
    assert(mark && favicon.includes(mark) && desktopIcon.includes(mark));
    const heading = await crawler.locator("h1").innerText();
    assert(heading.length > 0);
    const path = isHome ? "/index.md" : entry.path + ".md";
    assert.equal(
      await crawler.locator('link[type="text/markdown"]').getAttribute("href"),
      origin + path,
    );
    const markdown = await readFile("dist" + path, "utf8");
    assert(full.includes(markdown));

    if (!isHome) {
      assert(index.includes(url + ".md"));
      assert(markdown.startsWith("# " + heading + "\n"));

      if (entry.path === "/changelog") {
        assert.equal(
          await crawler.locator(".changelog article").count(),
          markdown.split("\n## v").length - 1,
        );
        assert((await crawler.locator(".notes li").count()) > 0);
        continue;
      }

      assert.equal(
        await crawler.locator("article section").count(),
        markdown.split("\n## ").length - 1,
      );
    }
  }

  await crawler.close();
  const page = await browser.newPage();
  const errors: Error[] = [];
  page.on("pageerror", (error) => errors.push(error));
  page.setDefaultTimeout(4_000);

  for (const width of [1440, 900, 390, 320]) {
    await page.setViewportSize({ width, height: 850 });
    await page.goto(new URL("./dist/index.html", import.meta.url).href);
    await page.getByRole("heading", { level: 1 }).waitFor();
    await page.evaluate(() => document.fonts.ready);
    const loop = page.locator(".art");
    await loop.locator("animate").first().waitFor({ state: "attached" });
    assert.equal(
      await loop.locator('animate[attributeName="stroke-dashoffset"]').count(),
      0,
    );
    assert(
      await loop.evaluate((element) => {
        if (!(element instanceof SVGSVGElement)) {
          return false;
        }

        const path = element.querySelector("path");
        element.pauseAnimations();
        element.setCurrentTime(0);
        const initialWidth = path?.getBBox().width;
        element.setCurrentTime(4);

        return initialWidth !== path?.getBBox().width;
      }),
    );
    const canvas = page.locator(".hero-loop canvas");

    if (testGpu) {
      await canvas.waitFor({ timeout: 15_000 });
      await canvas.hover();
      assert(await loop.isHidden());
      await page.mouse.move(0, 0);
    }

    await page.emulateMedia({ reducedMotion: "reduce" });
    await canvas.waitFor({ state: "hidden" });
    await loop.locator("animate").first().waitFor({ state: "detached" });
    assert(await loop.locator("path").first().isVisible());
    await page.emulateMedia({ reducedMotion: "no-preference" });
    assert(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
    assert.deepEqual(
      await page.locator(".hero .actions > button").allInnerTexts(),
      ["Download Looper", "Copy prompt", "Install CLI"],
    );
    const actionRows = await page
      .locator(".hero .actions > button")
      .evaluateAll((buttons) =>
        buttons.map((button) => button.getBoundingClientRect().top),
      );
    assert.equal(new Set(actionRows).size, width >= 821 ? 1 : 2);
    const sectionEdges = await page
      .locator(".landing > section, .providers, header, footer")
      .evaluateAll((sections) =>
        sections.map((section) => section.getBoundingClientRect().left),
      );
    assert.equal(new Set(sectionEdges).size, 1);
    const promptButton = page.getByRole("button", {
      name: "Copy prompt",
      exact: true,
    });
    await page
      .context()
      .grantPermissions(["clipboard-read", "clipboard-write"]);
    await promptButton.click();
    await page.getByRole("button", { name: "Copied", exact: true }).waitFor();
    assert.equal(
      await page.evaluate(() => navigator.clipboard.readText()),
      setupPrompt,
    );
    await page.evaluate(() => {
      Object.defineProperty(navigator, "clipboard", {
        value: undefined,
        configurable: true,
      });
    });
    await page.locator(".copy-prompt").click();
    const fallback = page.getByRole("dialog", { name: "Setup prompt" });
    assert.equal(
      await fallback
        .locator("textarea")
        .evaluate(
          (element) =>
            element instanceof HTMLTextAreaElement &&
            element.value.slice(element.selectionStart, element.selectionEnd),
        ),
      setupPrompt,
    );
    await page.keyboard.press("Escape");
    await page.getByRole("button", { name: "Download Looper" }).click();
    const dialog = page.getByRole("dialog");
    await dialog.waitFor();
    assert.equal(await dialog.locator("a.build").count(), 4);
    assert(
      await dialog.evaluate(
        (element) => element.scrollWidth <= element.clientWidth,
      ),
    );
    await dialog.getByRole("link", { name: "Desktop guide" }).waitFor();
    await page.keyboard.press("Escape");
    await page.getByRole("button", { name: "Download app" }).click();
    await dialog.getByRole("link", { name: "Desktop guide" }).waitFor();
    await page.keyboard.press("Escape");
    await page.getByRole("button", { name: "Install CLI" }).click();
    await dialog.waitFor();
    assert.match(await dialog.innerText(), /install.sh/);
    assert(
      await dialog.evaluate(
        (element) => element.scrollWidth <= element.clientWidth,
      ),
    );

    if (width > 900) {
      assert(await dialog.evaluate((element) => element.clientWidth >= 760));
      assert(
        await dialog
          .locator("code")
          .evaluate(
            (element) =>
              element.getBoundingClientRect().height <=
              parseFloat(getComputedStyle(element).lineHeight) + 1,
          ),
      );
    }

    await page.locator(".tellerrand img").evaluateAll((images) =>
      Promise.all(
        images.map((image) => {
          if (!(image instanceof HTMLImageElement)) {
            throw new Error("Missing Tellerrand asset");
          }

          return image.decode();
        }),
      ),
    );

    await dialog.getByRole("button", { name: "Close" }).click();

    for (const [name, score] of Object.entries({
      "Build time": "32 s",
      Memory: "312 MB",
      Throughput: "42 k/s",
      Latency: "46 ms",
    })) {
      await page.getByRole("button", { name, exact: true }).click();
      await page
        .locator(".endpoints")
        .getByText(score, { exact: true })
        .waitFor();
      assert(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      );
    }

    assert(
      await page
        .locator("header")
        .evaluate(
          (element) =>
            element.getBoundingClientRect().top === 0 &&
            element.getBoundingClientRect().height <= 60,
        ),
    );
    await page.locator(".measurement").nth(1).locator("circle").hover();
    assert.equal(
      await page.locator(".reading:visible text").textContent(),
      "81 ms",
    );
    const provider = page.getByText("OpenCode", { exact: true });
    await provider.hover();
    assert.equal(
      await provider.evaluate((element) => getComputedStyle(element).cursor),
      "default",
    );
    assert.equal(
      await provider.evaluate((element) => getComputedStyle(element).color),
      "rgb(255, 255, 255)",
    );
    assert.equal(
      await page.getByRole("link", { name: /GitHub/ }).getAttribute("target"),
      "_blank",
    );
    await page.getByText("OpenCode", { exact: true }).waitFor();
    assert(
      await page
        .locator(".providers")
        .evaluate(
          (row) =>
            getComputedStyle(row).userSelect === "none" &&
            Array.from(row.querySelectorAll("img")).every(
              (logo) => !logo.draggable,
            ),
        ),
    );

    await page.route("https://api.github.com/**", (route) => route.abort());
    await page.getByRole("link", { name: "Changelog" }).click();
    await page.locator(".changelog article").first().waitFor();
    assert(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
    await page.getByRole("link", { name: "Docs", exact: true }).click();
    await page.getByRole("heading", { name: "Quickstart" }).waitFor();
    assert(
      await page
        .locator(".docs code")
        .first()
        .evaluate((element) =>
          getComputedStyle(element).fontFamily.includes("Geist"),
        ),
    );
    await page.getByRole("link", { name: "Desktop app", exact: true }).click();
    const images = page.locator(".doc-shot img");
    await images.first().waitFor();
    assert.equal(await images.count(), 5);

    for (const image of await images.all()) {
      await image.scrollIntoViewIfNeeded();
      await image.evaluate(async (element) => {
        if (!(element instanceof HTMLImageElement) || !element.alt) {
          throw new Error("Missing screenshot or alternative text");
        }

        await element.decode();
      });
    }

    const search = page.getByRole("searchbox");
    await search.fill("landlock");
    await search.press("Enter");
    await page.getByRole("heading", { name: "Troubleshooting" }).waitFor();
    await page.reload();
    await page.getByRole("heading", { name: "Troubleshooting" }).waitFor();
    const navigation = page.getByRole("navigation", { name: "Documentation" });

    for (const title of await navigation.getByRole("link").allTextContents()) {
      await navigation.getByRole("link", { name: title, exact: true }).click();
      await page.getByRole("heading", { name: title, exact: true }).waitFor();
      assert(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        title,
      );
      assert.equal(await page.title(), title + " · Looper Docs");
    }

    await page.locator("header .brand").click();
    await page.getByRole("heading", { name: "Run loops." }).waitFor();
  }

  await page.unroute("https://api.github.com/**");
  const release = {
    draft: false,
    tag_name: "v0.0.0-test",
    published_at: "2026-01-01T00:00:00Z",
    body: "**Updated**\n\n<script>alert(1)</script>",
  };
  await page.route("https://api.github.com/**", (route) =>
    route.fulfill({
      json: [release, { ...release, draft: true, tag_name: "hidden" }],
    }),
  );
  await page.getByRole("link", { name: "Changelog" }).click();
  await page.locator(".notes strong").getByText("Updated").waitFor();
  assert.equal(await page.locator(".changelog article").count(), 1);
  assert.equal(await page.locator(".notes script").count(), 0);
  assert.equal(await page.title(), "Changelog · Looper");
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
