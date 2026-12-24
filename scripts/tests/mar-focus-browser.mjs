// Browser check for MAR focus-mode magnification (FB01 s21 C7).
// Serve a build first (e.g. `npx vite preview --host 127.0.0.1 --port 4173`), then:
//   MAR_FOCUS_BASE=http://127.0.0.1:4173 node scripts/tests/mar-focus-browser.mjs
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
const playwright = await import(process.env.PLAYWRIGHT_MODULE || "playwright");
const { chromium, devices } = playwright.devices ? playwright : playwright.default;

const base = process.env.MAR_FOCUS_BASE || "http://127.0.0.1:4173";
const marIds = readdirSync("banks")
  .filter((f) => f.endsWith(".json"))
  .flatMap((f) => JSON.parse(readFileSync(`banks/${f}`, "utf8")).questions)
  .filter((q) => q.visual?.kind === "mar")
  .map((q) => q.id);
assert.ok(marIds.length >= 8, `expected MAR items, found ${marIds.length}`);

const viewports = {
  phone: { ...devices["iPhone 13"], deviceScaleFactor: 1 },
  tablet: { viewport: { width: 820, height: 1180 } },
  desktop: { viewport: { width: 1440, height: 900 } },
};

const measure = (page, scope) =>
  page.evaluate((scope) => {
    const svg = document.querySelector(`${scope} .vis-mar svg`);
    const frame = svg.closest(".rhythm-strip-svg");
    const rect = svg.getBoundingClientRect();
    const intrinsic = Number(svg.getAttribute("width"));
    return {
      intrinsic,
      width: rect.width,
      frameClient: frame.clientWidth,
      frameScroll: frame.scrollWidth,
    };
  }, scope);

const openPreview = async (page) => {
  await page.goto(`${base}/?dev=1`);
  await page.getByRole("button", { name: "Settings" }).click();
  await page.getByRole("button", { name: "Open Preview Lab" }).click();
  await page.getByRole("button", { name: "Newest" }).click();
};

const browser = await chromium.launch();
let checks = 0;
try {
  for (const [name, options] of Object.entries(viewports)) {
    const page = await (await browser.newContext(options)).newPage();
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await openPreview(page);
    for (const id of marIds) {
      await page.locator('.preview-controls label:has-text("Question") select').selectOption(id);
      await page.waitForTimeout(100);
      const card = await measure(page, ".preview-canvas");
      const enlarge = page.locator(".preview-canvas").getByRole("button", { name: /Enlarge visual/ }).first();
      await enlarge.focus();
      await page.keyboard.press("Enter");
      await page.waitForSelector(".visual-focus-dialog[open]");
      assert.ok(
        await page.evaluate(() => document.activeElement?.classList.contains("visual-focus-close")),
        `${name} ${id}: focus moves to Close`,
      );
      const focus = await measure(page, ".visual-focus-body");
      const ctx = `${name} ${id} card=${card.width} focus=${focus.width} frame=${focus.frameClient}`;
      // Never compressed below the emitted canvas width.
      assert.ok(focus.width >= focus.intrinsic - 0.5, `${ctx}: focus MAR below intrinsic width`);
      if (focus.frameClient > focus.intrinsic + 40) {
        // Room to magnify: focus must be larger than the card and fill the frame up to the 75rem cap.
        assert.ok(focus.width > card.width + 1, `${ctx}: focus did not enlarge`);
        assert.ok(focus.width >= Math.min(focus.frameClient - 2, 1200) - 1, `${ctx}: focus does not fill`);
        assert.ok(focus.frameScroll <= focus.frameClient + 1, `${ctx}: unexpected horizontal overflow`);
      } else {
        // Narrow screens keep the readable canvas width and scroll horizontally.
        assert.ok(focus.frameScroll > focus.frameClient, `${ctx}: narrow focus should scroll`);
        const scrolled = await page.evaluate(() => {
          const frame = document.querySelector(".visual-focus-body .vis-mar");
          frame.scrollLeft = frame.scrollWidth;
          return frame.scrollLeft > 0;
        });
        assert.ok(scrolled, `${ctx}: horizontal scroll did not move`);
      }
      await page.keyboard.press("Escape");
      await page.waitForTimeout(100);
      assert.equal(await page.locator(".visual-focus-dialog").count(), 0, `${ctx}: Escape closes`);
      assert.ok(
        await page.evaluate(() => document.activeElement?.classList.contains("visual-enlarge-button")),
        `${ctx}: focus returns to Enlarge`,
      );
      const after = await measure(page, ".preview-canvas");
      assert.equal(after.width, card.width, `${ctx}: card size changed after focus`);
      checks += 1;
    }

    if (name === "tablet") {
      // A denser future grid (wider than 600) must scroll, not compress, in focus mode.
      await page.locator('.preview-canvas').getByRole("button", { name: /Enlarge visual/ }).first().click();
      await page.waitForSelector(".visual-focus-dialog[open]");
      const wide = await page.evaluate(() => {
        const frame = document.querySelector(".visual-focus-body .vis-mar");
        const svg = frame.querySelector("svg");
        const height = Number(svg.getAttribute("height"));
        svg.setAttribute("width", "1400");
        svg.setAttribute("viewBox", `0 0 1400 ${height}`);
        frame.style.setProperty("--mar-intrinsic-width", "1400px");
        return { width: svg.getBoundingClientRect().width, client: frame.clientWidth, scroll: frame.scrollWidth };
      });
      assert.ok(wide.width >= 1399.5, `wide grid compressed to ${wide.width}`);
      assert.ok(wide.scroll > wide.client, "wide grid should scroll horizontally");
      await page.keyboard.press("Escape");
      checks += 1;
    }
    assert.deepEqual(errors, [], `${name}: page errors`);
  }
} finally {
  await browser.close();
}
console.log(`PASS mar focus browser: ${checks} checks over ${marIds.length} MAR items at phone/tablet/desktop`);
