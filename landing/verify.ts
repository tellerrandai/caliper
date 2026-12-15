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
  }
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
