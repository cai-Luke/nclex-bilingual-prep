// U9 r2 browser check: on every two-series lab trend, at a narrow phone width, keyboard-focus each legend
// button and verify (1) its accessible name starts with the visible "(% change)" legend and keeps the unit,
// (2) the focus ring is the inset 2px legend style, and (3) the focused button (and so its inset ring) ends
// above the note's text. Screenshots: dka focused legend 1 and 2.
// Run from the repo root against `vite preview`: node <this file> [baseUrl] [outDir]
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
const playwright = await import(process.env.PLAYWRIGHT_MODULE || "playwright");
const { chromium } = playwright.chromium ? playwright : playwright.default;
const base = process.argv[2] || "http://127.0.0.1:4191";
const out = process.argv[3] || "docs/evidence/FB01-U9-LAB-TREND-LEGEND/r2";
const qs = readdirSync("banks").filter((f) => f.endsWith("-canonical.json")).flatMap((f) => JSON.parse(readFileSync(`banks/${f}`, "utf8")).questions)
  .filter((q) => q.visual?.kind === "lab_trend" && q.visual.series?.length === 2);
const browser = await chromium.launch();
const lines = [];
let checks = 0;
try {
  for (const [label, width] of [["narrow", 320], ["desktop", 1280]]) {
    const page = await (await browser.newContext({ viewport: { width, height: 900 }, deviceScaleFactor: 2 })).newPage();
    const errors = []; page.on("pageerror", (e) => errors.push(e.message));
    await page.goto(`${base}/?dev=1`);
    await page.getByRole("button", { name: "Settings" }).click();
    await page.getByRole("button", { name: "Open Preview Lab" }).click();
    await page.locator('.preview-controls label:has-text("Preview bucket") select').selectOption({ label: "lab_trend" });
    const select = page.locator('.preview-controls label:has-text("Question") select');
    for (const q of qs) {
      await select.selectOption(q.id);
      const canvas = page.locator(".preview-canvas");
      const buttons = canvas.locator(".lab-trend-epic-legend-button");
      await buttons.first().waitFor();
      assert.equal(await buttons.count(), 2, `${q.id}: two legend buttons`);
      const svgW = await canvas.locator(".vis-lab_trend-epic svg").first().evaluate((s) => s.getBoundingClientRect().width);
      for (let i = 0; i < 2; i++) {
        const b = buttons.nth(i);
        // Focus the control before it, then Tab, so the focus is keyboard focus (:focus-visible).
        if (i === 0) { await b.focus(); await page.keyboard.press("Shift+Tab"); await page.keyboard.press("Tab"); } else await page.keyboard.press("Tab");
        const info = await b.evaluate((el) => {
          const cs = getComputedStyle(el);
          const svg = el.closest(".lab-trend-interactive, .vis-lab_trend-wrap, figure, div")?.parentElement?.querySelector(".vis-lab_trend-epic svg") ?? document.querySelector(".preview-canvas .vis-lab_trend-epic svg");
          const note = [...svg.querySelectorAll("text")].find((t) => t.textContent.startsWith("Lines show % change"));
          const legendTexts = [...svg.querySelectorAll("text")].filter((t) => t.textContent.endsWith("(% change)")).map((t) => t.textContent);
          return { focused: document.activeElement === el, fv: el.matches(":focus-visible"), name: el.getAttribute("aria-label"),
            outline: `${cs.outlineWidth} ${cs.outlineStyle} offset ${cs.outlineOffset}`, btnBottom: el.getBoundingClientRect().bottom,
            noteTop: note.getBoundingClientRect().top, legendTexts };
        });
        const visible = info.legendTexts[i];
        const ok = info.focused && info.fv && info.name.startsWith(visible) && /\(.+\)$/.test(info.name) && info.outline === "2px solid offset -2px" && info.btnBottom <= info.noteTop;
        lines.push(`${ok ? "PASS" : "FAIL"} ${label} svg ${svgW.toFixed(0)}px ${q.id} legend ${i + 1}: name "${info.name}"; ring ${info.outline}; button bottom ${info.btnBottom.toFixed(1)} <= note top ${info.noteTop.toFixed(1)}`);
        assert(ok, lines.at(-1)); checks++;
        if (label === "narrow" && q.id.includes("dka_potassium")) await canvas.locator(".vis-lab_trend-epic").first().locator("..").screenshot({ path: `${out}/dka-narrow-focus-legend-${i + 1}.png` });
      }
    }
    assert.deepEqual(errors, [], `${label}: no page errors`);
  }
  lines.push(`${checks}/${checks} PASS`);
} finally { console.log(lines.join("\n")); await browser.close(); }
