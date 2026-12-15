import { chromium } from "playwright";
import assert from "node:assert/strict";

const browser = await chromium.launch({ executablePath: process.env.CHROMIUM });
try {
  const page = await browser.newPage();
  const errors: Error[] = [];
  page.on("pageerror", (error) => errors.push(error));
  page.setDefaultTimeout(4_000);
  for (const width of [1440, 390, 320]) {
    await page.setViewportSize({ width, height: 850 });
    await page.goto(new URL("./dist/index.html", import.meta.url).href);
    await page.getByRole("heading", { level: 1 }).waitFor();
    await page.evaluate(() => document.fonts.ready);
    const loop = page.locator(".art");
    await loop.locator("animate").first().waitFor({ state: "attached" });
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
    await page.emulateMedia({ reducedMotion: "reduce" });
    await loop.locator("animate").first().waitFor({ state: "detached" });
    assert(await loop.locator("path").first().isVisible());
    await page.emulateMedia({ reducedMotion: "no-preference" });
    assert(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
    await page.getByRole("button", { name: "Download Looper" }).click();
    const dialog = page.getByRole("dialog");
    await dialog.waitFor();
    assert.equal(await dialog.locator("a.build").count(), 4);
    assert(
      await dialog.evaluate(
        (element) => element.scrollWidth <= element.clientWidth,
      ),
    );
    await page.keyboard.press("Escape");
    await page.getByRole("button", { name: "Install CLI" }).click();
    await dialog.waitFor();
    assert.match(await dialog.innerText(), /install.sh/);
    await dialog.getByRole("button", { name: "Close" }).click();
    await page.getByRole("button", { name: "Previous iteration" }).click();
    await page.getByText("57 ms", { exact: true }).waitFor();
    await page.getByRole("button", { name: "Next iteration" }).click();
    await page.getByText("46 ms", { exact: true }).waitFor();
    assert.equal(
      await page.getByRole("link", { name: /GitHub/ }).getAttribute("target"),
      "_blank",
    );
    await page.getByText("OpenCode", { exact: true }).waitFor();
    await page.getByRole("link", { name: "Docs", exact: true }).click();
    await page.getByRole("heading", { name: "Your first run" }).waitFor();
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
    await page
      .getByRole("heading", { name: "Optimize code with AI agents" })
      .waitFor();
  }
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
