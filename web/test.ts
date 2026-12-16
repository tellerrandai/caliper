import assert from "node:assert/strict";
import { execFileSync, spawn } from "node:child_process";
import { once } from "node:events";
import {
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

import { chromium } from "playwright";

const root = mkdtempSync(join(tmpdir(), "looper-"));
const cwd = join(root, "example");
mkdirSync(cwd);
writeFileSync(
  join(root, "config.toml"),
  'model = "model-2" # primary\n[profiles.secondary]\nmodel = "other"\n',
);
mkdirSync(join(root, "userdata"));
writeFileSync(
  join(root, "userdata", "settings.json"),
  JSON.stringify({
    defaultModelSelection: {
      instanceId: "claudeAgent",
      model: "claude-opus-5-5",
    },
    favorites: [
      { provider: "antigravity", model: "gemini-4-neon" },
      { provider: "claudeAgent", model: "claude-opus-5-5" },
      { provider: "claudeAgent", model: "old-model" },
      { provider: "codex", model: "hidden" },
    ],
    providerModelPreferences: { codex: { hiddenModels: ["hidden"] } },
  }),
);
execFileSync("sqlite3", [
  join(root, "userdata", "statev2.sqlite"),
  `
CREATE TABLE orchestration_v2_projection_provider_threads(provider_thread_id,driver);
CREATE TABLE orchestration_v2_projection_provider_turns(provider_thread_id,started_at,payload_json);
INSERT INTO orchestration_v2_projection_provider_threads VALUES(1,'codex'),(2,'claudeAgent');
INSERT INTO orchestration_v2_projection_provider_turns VALUES
 (1,1,'{"model":"newest"}'),(1,2,'{"model":"older"}'),
 (1,3,'{"model":"newest"}'),(2,4,'{"model":"claude-opus-5-5"}');
`,
]);
writeFileSync(
  join(root, "userdata", "model-manifest.json"),
  JSON.stringify({
    manifest: {
      providers: {
        codex: {
          models: [
            { slug: "unused", status: "current" },
            { slug: "older", status: "current" },
          ],
        },
        claudeAgent: {
          models: [
            {
              slug: "claude-opus-5-5",
              name: "Claude Opus 5.5",
              status: "current",
            },
            { slug: "old-model", name: "Retired model", status: "legacy" },
          ],
        },
      },
    },
  }),
);
writeFileSync(
  join(root, "models_cache.json"),
  JSON.stringify({
    models: [
      { slug: "test-codex", visibility: "list" },
      ...Array.from({ length: 30 }, (_, index) => ({
        slug: "model-" + index,
        visibility: "list",
      })),
      { slug: "hidden-codex", visibility: "hide" },
    ],
  }),
);
writeFileSync(
  join(root, "claude"),
  `#!/bin/sh
read -r request
echo '{"type":"control_response","response":{"request_id":"looper","response":{"models":[{"value":"default","displayName":"Default","resolvedModel":"claude-opus-5-5"},{"value":"opus","displayName":"Opus 5.5","resolvedModel":"claude-opus-5-5"},{"value":"claude-fable-5-1","displayName":"Fable 5.1"}]}}}'
`,
  { mode: 0o755 },
);
writeFileSync(
  join(root, "agy"),
  `#!/bin/sh
test "$1" = models || exit 1
echo agy >> "$CODEX_HOME/discovery"
echo 'Fetching available models...'
printf 'gemini-4-neon-high\\tGemini 4 Neon (High)\\nclaude-opus-5-5-low\\tClaude Opus 5.5 (Low)\\n'
`,
  { mode: 0o755 },
);
writeFileSync(
  join(root, "opencode"),
  `#!/bin/sh
test "$1" = models || exit 1
echo openai/gpt-5.3
echo openrouter/openai/gpt-5.3
`,
  { mode: 0o755 },
);
writeFileSync(join(cwd, "score"), "100\nunchanged\n");
writeFileSync(
  join(root, "grok"),
  `#!/bin/sh
if [ "$1" = models ]; then echo "  * grok-test (default)"; echo "  - claude-sonnet-5-5"; exit 0; fi
case "$*" in
*"--model grok-test"*) ;;
*) exit 42;;
esac
case "$*" in
*verification.*) echo '{"metric":"head -n 1 score","unit":"ms","target":50,"samples":1,"warmups":0}';;
*orchestrator.*) echo '{"hypothesis":"Simplify the implementation"}';;
*) (echo 40; echo unchanged) > score; echo done;;
esac
`,
  { mode: 0o755 },
);

for (const args of [
  ["init", "-q"],
  ["add", "score"],
  [
    "-c",
    "user.name=test",
    "-c",
    "user.email=test@example.com",
    "-c",
    "commit.gpgsign=false",
    "commit",
    "-qm",
    "start",
  ],
]) {
  execFileSync("git", args, { cwd });
}

const browser = await chromium.launch({ executablePath: process.env.CHROMIUM });
const server = spawn(
  resolve(process.env.LOOPER_TEST_BIN ?? "../target/release/looper"),
  ["web", "--port", "0"],
  {
    cwd,
    env: {
      ...process.env,
      LOOPER_HOME: join(root, "home"),
      CODEX_HOME: root,
      T3CODE_HOME: root,
      PATH: root + ":/bin:/usr/bin:/opt/homebrew/bin",
    },
    stdio: ["ignore", "pipe", "inherit"],
  },
);
const page = await browser.newPage();
page.setDefaultTimeout(6000);
const errors: Error[] = [];
page.on("pageerror", (error) => errors.push(error));
page.on("console", (message) => console.log(message.text().slice(0, 200)));

try {
  const [line] = await once(server.stdout, "data");
  const url = line.toString().trim().split(/\s+/).at(-1);
  const endpoint = url + "/api/command";

  for (const origin of ["https://example.org", "null"]) {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { origin, "Content-Type": "application/json" },
      body: '["archive"]',
    });
    assert.equal(response.status, 403);
  }

  const startup = [
    "codex",
    "grok",
    "claude",
    "antigravity",
    "t3",
    "opencode",
  ].map((provider) => page.waitForResponse(url + "/api/models/" + provider));
  await page.goto(url);
  await page.getByRole("heading", { name: "What are we looping?" }).waitFor();

  for (const response of await Promise.all(startup)) {
    assert((await response.json()).length > 0);
  }

  await fetch(url + "/api/models/antigravity");
  assert.equal(readFileSync(join(root, "discovery"), "utf8"), "agy\n");
  assert(
    await page
      .getByRole("button", { name: "Draft plan", exact: true })
      .isDisabled(),
  );
  await page.getByRole("button", { name: "Latency", exact: true }).click();
  assert.match(await page.getByLabel("Objective").inputValue(), /p95/);
  await page.getByLabel("Objective").fill("Reduce workload");
  assert.equal(
    await page
      .locator(".mast b svg")
      .evaluate((element) => getComputedStyle(element).color),
    "rgb(255, 255, 255)",
  );
  const loopLogo = page.locator(".art");
  const sample = (seconds: number) =>
    loopLogo.evaluate((svg, time) => {
      if (!(svg instanceof SVGSVGElement)) {
        throw new Error("Missing loopLogo SVG");
      }

      svg.setCurrentTime(time);

      return svg.querySelector("path")!.getBBox().width;
    }, seconds);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await loopLogo.locator("animate").first().waitFor({ state: "attached" });
  assert(Math.abs((await sample(0)) - (await sample(3.5))) > 1);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await loopLogo.locator("animate").first().waitFor({ state: "detached" });
  assert.equal(await sample(0), await sample(3.5));
  const models = page.locator("#model-trigger");
  assert.equal(await models.innerText(), "Model 2");
  await models.hover();
  assert(
    await models.evaluate((trigger) =>
      [trigger, trigger.parentElement!].every((element) => {
        const style = getComputedStyle(element);

        return (
          style.backgroundColor === "rgba(0, 0, 0, 0)" &&
          style.borderWidth === "0px"
        );
      }),
    ),
  );
  assert(
    await models.evaluate(
      (trigger) =>
        trigger.querySelector("svg")!.getBoundingClientRect().left -
          trigger.querySelector("span")!.getBoundingClientRect().right <=
        8,
    ),
  );
  assert.equal(await page.locator("[name=model]").inputValue(), "");
  const search = page.getByRole("combobox", { name: "Search models" });
  const geometry = () =>
    page.evaluate(() => [
      window.scrollY,
      document.documentElement.scrollHeight,
      document.documentElement.clientWidth,
      ...Array.from(
        document.querySelectorAll(".composer,.trigger,.primary"),
        (element) => element.getBoundingClientRect().toJSON(),
      ),
    ]);
  await page.evaluate(() => document.fonts.ready);

  for (const [width, height] of [
    [1280, 720],
    [760, 530],
    [375, 667],
    [320, 460],
  ]) {
    await page.setViewportSize({ width, height });
    const trigger = models;
    await trigger.scrollIntoViewIfNeeded();
    const before = await geometry();
    assert(
      await page
        .locator(".tools")
        .evaluate(
          (tools) =>
            tools.scrollWidth <= tools.clientWidth && tools.clientHeight <= 42,
        ),
    );
    await trigger.click();
    await search.press("End");
    const menu = page.getByRole("listbox");
    await page.waitForFunction(() => {
      const list = document.querySelector("[role=listbox]:not([hidden])");

      return (
        list && list.scrollTop + list.clientHeight >= list.scrollHeight - 6
      );
    });
    const bounds = await page.locator("#model-menu").boundingBox();
    assert(bounds);
    assert(
      await menu.evaluate((element) => {
        const styles = getComputedStyle(element);

        return (
          ((styles.scrollbarWidth === "thin" ||
            (styles.scrollbarWidth === "none" &&
              getComputedStyle(document.documentElement).scrollbarWidth ===
                "none")) &&
            styles.scrollbarColor.endsWith("rgba(0, 0, 0, 0)")) ||
          (getComputedStyle(element, "::-webkit-scrollbar").width === "6px" &&
            getComputedStyle(element, "::-webkit-scrollbar-track")
              .backgroundColor === "rgba(0, 0, 0, 0)")
        );
      }),
    );
    assert(
      bounds.y >= 0 &&
        bounds.y + bounds.height <= height &&
        bounds.x >= 0 &&
        bounds.x + bounds.width <= width,
    );
    assert.deepEqual(await geometry(), before);
    await search.press("Tab");
    assert(
      await page
        .locator(".sources button")
        .first()
        .evaluate((element) => element === document.activeElement),
    );
    await page.keyboard.press("Escape");
    assert.deepEqual(await geometry(), before);
    assert(
      await models.evaluate((element) => element === document.activeElement),
    );
    assert.equal(
      await models.evaluate(
        (element) => getComputedStyle(element).outlineStyle,
      ),
      "solid",
    );
  }

  await page.setViewportSize({ width: 1280, height: 720 });
  await models.click();
  await search.fill("test-codex");
  await page.getByRole("option", { name: "Test Codex", exact: true }).click();
  assert.equal(await models.innerText(), "Test Codex");
  await models.click();
  await page.getByRole("button", { name: "Claude", exact: true }).click();
  await page.getByRole("option", { name: "Claude Fable 5.1" }).waitFor();
  await search.fill("opus");
  await search.press("Enter");
  assert.equal(await models.innerText(), "Claude Opus 5.5");
  assert.equal(await page.locator("[name=model]").inputValue(), "opus");
  await models.click();
  await search.fill("my-custom-id");
  await search.press("Enter");
  assert.equal(await page.locator("[name=model]").inputValue(), "my-custom-id");
  await models.click();
  await page.getByRole("button", { name: "Antigravity", exact: true }).click();
  await page.getByRole("option", { name: "Claude Opus 5.5 (Low)" }).waitFor();
  await page.getByRole("option", { name: "Gemini 4 Neon (High)" }).click();
  assert.equal(
    await page.locator("[name=provider]").inputValue(),
    "antigravity",
  );
  assert.equal(
    await page.locator("[name=model]").inputValue(),
    "gemini-4-neon-high",
  );
  await models.click();
  await page.getByRole("button", { name: "T3 Code" }).click();
  assert.deepEqual(
    await page.locator("#model-list [role=option] span").allTextContents(),
    [
      "Default",
      "Gemini 4 Neon",
      "Claude Opus 5.5",
      "Newest",
      "Older",
      "Unused",
    ],
  );
  assert.equal(
    await page.getByRole("option", { name: "Retired model" }).count(),
    0,
  );
  await page.getByRole("option", { name: "Default", exact: true }).click();
  assert.equal(await models.innerText(), "Claude Opus 5.5");
  assert.equal(
    await page.locator("[name=model]").inputValue(),
    "claudeAgent/claude-opus-5-5",
  );
  await models.click();
  await page
    .getByRole("option", { name: "Claude Opus 5.5", exact: true })
    .click();
  assert.equal(await page.locator("[name=provider]").inputValue(), "t3");
  assert.equal(
    await page.locator("[name=model]").inputValue(),
    "claudeAgent/claude-opus-5-5",
  );
  await models.click();
  await page.getByRole("button", { name: "OpenCode", exact: true }).click();
  assert.deepEqual(
    await page.locator("#model-list [role=option] span").allTextContents(),
    ["Default", "GPT-5.3 · openai", "GPT-5.3 · openrouter/openai"],
  );
  await search.fill("missing-model");
  assert.equal(await page.getByRole("option").count(), 0);
  await search.fill("openrouter");
  await search.press("Enter");
  assert.equal(await page.locator("[name=provider]").inputValue(), "opencode");
  assert.equal(
    await page.locator("[name=model]").inputValue(),
    "openrouter/openai/gpt-5.3",
  );
  assert.equal(await models.innerText(), "GPT-5.3 · openrouter/openai");
  await models.click();
  await search.fill("local/custom_model:latest");
  await search.press("Enter");
  assert.equal(
    await page.locator("[name=model]").inputValue(),
    "local/custom_model:latest",
  );
  await models.click();
  const grokBuild = page.getByRole("button", {
    name: "Grok Build",
    exact: true,
  });
  await grokBuild.click();
  const providerIcon = await grokBuild.locator("img").getAttribute("src");
  assert.notEqual(
    providerIcon,
    await page
      .getByRole("option", { name: "Grok Test" })
      .locator("img")
      .getAttribute("src"),
  );
  await page.getByRole("option", { name: "Claude Sonnet 5.5" }).waitFor();
  await page.getByRole("option", { name: "Grok Test" }).click();
  assert.equal(await models.innerText(), "Grok Test");
  assert.equal(await models.locator("img").getAttribute("src"), providerIcon);
  await page.locator(".provider img").evaluateAll((images) =>
    Promise.all(
      images.map((image) => {
        if (!(image instanceof HTMLImageElement)) {
          throw new Error("Expected image");
        }

        return image.decode();
      }),
    ),
  );
  const click = async (name: string) =>
    page.getByRole("button", { name, exact: true }).click();
  assert.equal(
    await page
      .locator(
        '.composer [name="experiments"], .composer [aria-label*="iteration" i]',
      )
      .count(),
    0,
  );
  await click("Settings");
  assert.equal(await page.getByLabel("Default iterations").inputValue(), "20");
  await page.getByLabel("Default iterations").fill("7");
  await click("Back to Looper");
  await click("Draft plan");
  await page
    .getByRole("dialog")
    .getByText("head -n 1 score", { exact: true })
    .waitFor();
  await page.getByText("Full plan").click();
  assert.match(
    await page.locator("dialog pre").innerText(),
    /"experiments": 7/,
  );
  await page.getByText("Full plan").click();
  await click("Approve plan");
  await click("Start run");
  await page
    .getByText("Simplify the implementation", { exact: true })
    .waitFor();
  await page.locator("button.row").waitFor();
  assert.equal(await page.locator(".plot circle").count(), 2);
  assert.equal(await page.locator(".stats strong").first().innerText(), "40");
  await page.locator(".curve").hover();
  await page.locator(".crosshair").waitFor();
  await page.mouse.move(0, 0);
  await page.locator("button.row").focus();
  await page
    .locator(".crosshair")
    .getByText(/improved/)
    .waitFor();
  await page.keyboard.press("Enter");
  await page
    .getByRole("dialog")
    .getByText(/Simplify the implementation/)
    .waitFor();
  await click("Close");
  await page.locator("button.row:focus").waitFor();
  await click("Review changes");
  await page.locator(".evidence").getByText(/40 ms/).waitFor();
  assert.equal(await page.locator(".change-body aside").count(), 0);
  await page.locator(".patch-code").getByText("unchanged").waitFor();
  assert.equal(
    await page
      .locator(".patch-code code")
      .evaluateAll(
        (lines) =>
          new Set(lines.map((line) => line.getBoundingClientRect().left)).size,
      ),
    1,
  );
  assert.equal(await page.getByLabel("Viewed").count(), 0);
  await click("Raw");
  assert.match(
    await page.locator(".patch-scroll pre").innerText(),
    /diff --git/,
  );
  await page.locator(".patch-head button").click();
  await click("Apply changes");
  await click("Cancel");
  assert.equal(readFileSync(join(cwd, "score"), "utf8"), "100\nunchanged\n");
  await click("Apply changes");
  await click("Confirm apply");
  await page.getByText("Applied to working tree").waitFor();
  assert.equal(readFileSync(join(cwd, "score"), "utf8"), "40\nunchanged\n");
  await click("Close");
  await click("Journal");
  await click("Close");
  await page.setViewportSize({ width: 375, height: 740 });
  assert(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  );
  page.once("dialog", (dialog) => dialog.accept());
  await click("Archive");
  await page.getByLabel("Objective").waitFor();
  await page.getByLabel("Objective").fill("Keep my draft");
  await click("Settings");
  await page.getByLabel("Default iterations").fill("12");
  assert.equal(await page.locator(".settings select").count(), 0);
  const defaultProvider = page.getByRole("combobox", {
    name: "Default provider",
  });
  await defaultProvider.click();
  await page.getByRole("option", { name: "Claude", exact: true }).click();
  assert.equal(await defaultProvider.innerText(), "Claude");
  await click("Providers");
  assert.deepEqual(
    await page
      .locator(".provider-setting .setting-dropdown span")
      .allTextContents(),
    [
      "Model 2",
      "Claude Opus 5.5",
      "Grok Test",
      "Default",
      "Claude Opus 5.5",
      "Default",
    ],
  );
  const openCodeModel = page.getByRole("combobox", { name: "OpenCode model" });
  await openCodeModel.click();
  await page
    .getByRole("option", { name: "GPT-5.3 · openai", exact: true })
    .click();
  assert.equal(await openCodeModel.innerText(), "GPT-5.3 · openai");
  const claudeModel = page.getByRole("combobox", { name: "Claude model" });
  await claudeModel.click();
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("Enter");
  assert.equal(await claudeModel.innerText(), "Claude Opus 5.5");
  await claudeModel.click();
  assert.equal(
    await page.getByRole("option", { selected: true }).innerText(),
    "Claude Opus 5.5",
  );
  await page.keyboard.press("Escape");
  assert.equal(await page.locator(".setting-options").count(), 0);
  const codexModel = page.getByRole("combobox", { name: "Codex model" });
  const beforeMenu = await codexModel.boundingBox();
  await codexModel.click();
  await page.keyboard.press("End");
  assert.deepEqual(await codexModel.boundingBox(), beforeMenu);
  assert(
    await page.locator(".setting-options").evaluate((list) => {
      const bounds = list.getBoundingClientRect();

      return (
        list.scrollTop > 0 &&
        bounds.top >= 0 &&
        bounds.bottom <= innerHeight &&
        bounds.right <= innerWidth
      );
    }),
  );
  await page.getByRole("heading", { name: "Providers" }).click();
  assert.equal(await page.locator(".setting-options").count(), 0);
  await page.getByLabel("Enable Codex").uncheck();
  assert(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  );
  await click("Appearance");
  await page.getByLabel("Animate logo").uncheck();
  await click("Back to Looper");
  assert.equal(
    await page.getByLabel("Objective").inputValue(),
    "Keep my draft",
  );
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.reload();
  await page.getByLabel("Objective").waitFor();
  assert.equal(await loopLogo.locator("animate").count(), 0);
  await page
    .getByRole("button", { name: /Model, Claude, Claude Opus/ })
    .click();
  assert.equal(
    await page.getByRole("button", { name: "Codex", exact: true }).count(),
    0,
  );
  await page.keyboard.press("Escape");
  await page.keyboard.press("Control+,");
  assert.equal(await page.getByLabel("Default iterations").inputValue(), "12");
  await click("Providers");
  assert.equal(await claudeModel.innerText(), "Claude Opus 5.5");
  assert.equal(await openCodeModel.innerText(), "GPT-5.3 · openai");

  for (const name of ["Grok Build", "Antigravity", "T3 Code", "OpenCode"]) {
    await page.getByLabel("Enable " + name).uncheck();
  }

  assert(await page.getByLabel("Enable Claude").isDisabled());
  await page.keyboard.press("Escape");
  await page.getByLabel("Objective").waitFor();
  await page.evaluate(() => localStorage.removeItem("looper.preferences.v1"));
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "platform", { value: "MacIntel" });
    const project = { selected: false, name: "native-test" };
    Object.assign(window, {
      __TAURI__: {
        core: {
          invoke: async (
            name: string,
            args: { inset?: number; path?: string; provider?: string },
          ) => {
            if (name === "set_header_inset") {
              if (document.body.dataset.inset === String(args.inset)) {
                document.documentElement.dataset.duplicateInset = "true";
              }

              document.body.dataset.inset = String(args.inset);

              return;
            }

            if (name === "models") {
              const { dataset } = document.documentElement;

              if (!dataset.dashboardLoaded) {
                dataset.earlyModels = "true";
              }

              if (args.provider === "codex" || args.provider === "t3") {
                return ["local-model"];
              }

              if (dataset.discovering) {
                dataset.overlap = "true";
              }

              dataset.discovering = args.provider;
              await new Promise((resolve) => requestAnimationFrame(resolve));
              delete dataset.discovering;
              dataset.loads = String(Number(dataset.loads ?? 0) + 1);

              return args.provider === "grok" ? [] : ["cached-model"];
            }

            if (name === "repositories") {
              return ["native-test", "other"].map((name) => ({
                path: "/" + name,
                selected: name === project.name,
                objective: "Reduce latency",
                status: "running",
                elapsed: "12m",
                gain: "14%",
              }));
            }

            if (name === "select_repository") {
              project.name = args.path!.slice(1);

              return;
            }

            if (name === "choose_repository") {
              project.selected = true;

              return true;
            }

            if (name === "dashboard") {
              document.documentElement.dataset.dashboardLoaded = "true";

              return project.selected
                ? { project: project.name, records: [] }
                : null;
            }

            throw new Error(name);
          },
        },
      },
    });
  });
  await page.setViewportSize({ width: 760, height: 560 });
  await page.reload();
  await page.getByText("Choose a repository").waitFor();
  await page.waitForFunction(
    () => document.documentElement.dataset.loads === "4",
  );
  assert.equal(await page.locator("html").getAttribute("data-overlap"), null);
  assert.equal(
    await page.locator("html").getAttribute("data-early-models"),
    null,
  );
  assert.equal(
    await page.locator("html").getAttribute("data-duplicate-inset"),
    null,
  );
  await page.reload();
  await page.getByText("Choose a repository").waitFor();
  assert.equal(
    await page.locator(".mast").getAttribute("data-tauri-drag-region"),
    "false",
  );
  await page.waitForFunction(() => Number(document.body.dataset.inset) > 0);
  await click("Settings");
  await click("Back to Looper");
  await page.keyboard.press("Control+o");
  await page.locator(".project").getByText("native-test").waitFor();
  await page.getByLabel("Objective").fill("Native draft");
  await page
    .locator(".repositories")
    .getByText("other", { exact: true })
    .click();
  await page.locator(".project").getByText("other").waitFor();
  assert.equal(await page.getByLabel("Objective").inputValue(), "");
  await page
    .locator(".repositories")
    .getByText("native-test", { exact: true })
    .click();
  await page.locator(".project").getByText("native-test").waitFor();
  assert.equal(await page.getByLabel("Objective").inputValue(), "Native draft");
  const sidebar = page.locator(".repositories");
  assert.equal(
    await sidebar.evaluate((element) =>
      getComputedStyle(element).transitionDuration.split(",").at(0),
    ),
    "0.16s",
  );
  await click("Toggle repositories");
  assert(await sidebar.evaluate((element) => element.hasAttribute("inert")));
  assert.equal(
    await page.evaluate(
      () => getComputedStyle(document.documentElement).overscrollBehavior,
    ),
    "none",
  );
  assert.equal(
    await page.evaluate(() => document.documentElement.scrollHeight),
    560,
  );
  await page.locator(".repositories").waitFor({ state: "hidden" });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await click("Toggle repositories");
  assert(await sidebar.isVisible());
  assert.equal(
    await sidebar.evaluate(
      (element) => getComputedStyle(element).transitionDuration,
    ),
    "0s",
  );
  await click("Toggle repositories");
  assert(await sidebar.isHidden());
  await page.setViewportSize({ width: 640, height: 480 });
  const switcher = page.getByRole("combobox", { name: "Switch repository" });
  await switcher.press("Enter");
  await switcher.press("ArrowDown");
  await switcher.press("Enter");
  await page.locator(".project").getByText("other").waitFor();
  await page.waitForFunction(
    () =>
      Number(document.body.dataset.inset) ===
      Math.ceil(
        innerWidth -
          document.querySelector(".mast-actions")!.getBoundingClientRect().left,
      ),
  );
  await page.getByLabel("Objective").waitFor();
  assert.equal(await page.locator("html").getAttribute("data-loads"), null);
  assert.equal(
    await page.locator("html").getAttribute("data-early-models"),
    null,
  );
  assert.equal(
    await page.locator("html").getAttribute("data-duplicate-inset"),
    null,
  );
  assert.equal(await page.locator("#model-list li[role=option]").count(), 0);
  await page.locator("#model-trigger").click();
  await page.getByRole("button", { name: "Grok Build", exact: true }).click();
  await page.waitForFunction(
    () => document.documentElement.dataset.loads === "1",
  );
  await page.keyboard.press("Escape");
  assert.deepEqual(errors, []);
  console.log("Dashboard passed");
} catch (error) {
  console.error(errors, await page.locator("body").innerText());
  throw error;
} finally {
  server.kill();
  await browser.close();
  rmSync(root, { recursive: true, force: true });
}
