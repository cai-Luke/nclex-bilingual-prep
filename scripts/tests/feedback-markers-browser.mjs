// Browser check for FB01 U2: post-submit H/R marker chips on highlight segments and
// matrix rows, plus the bilingual matrix row header.
// Build first (npm run build), then either serve dist (npx vite preview --port 4173) or use file://:
//   FEEDBACK_MARKERS_BASE="file://$PWD/dist/index.html" node scripts/tests/feedback-markers-browser.mjs
// FEEDBACK_MARKERS_SAMPLE=n limits each kind to every n-th item (default 1 = all items).
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
const playwright = await import(process.env.PLAYWRIGHT_MODULE || "playwright");
const { chromium, devices } = playwright.devices ? playwright : playwright.default;

const base = process.env.FEEDBACK_MARKERS_BASE || "http://127.0.0.1:4173/";
const url = (base.includes("?") ? base + "&" : base + (base.endsWith(".html") ? "?" : "?")) + "dev=1";
const every = Number(process.env.FEEDBACK_MARKERS_SAMPLE || 1);
const CJK = /[\u3400-\u9fff]/u;
const questions = readdirSync("banks")
  .filter((f) => f.endsWith("-canonical.json"))
  .flatMap((f) => JSON.parse(readFileSync(`banks/${f}`, "utf8")).questions);
const units = [];
for (const q of questions) {
  if (q.itemType === "highlight" || q.itemType === "matrix") units.push({ id: q.id, q });
}
const pick = (list) => list.filter((_, i) => i % every === 0);
const highlight = pick(units.filter((u) => u.q.itemType === "highlight"));
const matrix = pick(units.filter((u) => u.q.itemType === "matrix"));
const markersOf = (q) =>
  q.itemType === "highlight"
    ? q.highlight.segments.filter((s) => s.selectable).map((s, i) => [s.id, `H${i + 1}`])
    : q.matrix.rows.map((r, i) => [r.id, `R${i + 1}`]);

const runs = [
  { name: "phone", context: { ...devices["iPhone 13"], deviceScaleFactor: 1 }, langs: ["off", "always", "on-tap"], textSize: "Default" },
  { name: "desktop-large", context: { viewport: { width: 1280, height: 900 } }, langs: ["always"], textSize: "Large" },
];

const browser = await chromium.launch({ args: ["--allow-file-access-from-files"] });
let views = 0;
try {
  for (const run of runs) {
    for (const lang of run.langs) {
      const page = await (await browser.newContext({ ...run.context, hasTouch: true })).newPage();
      const errors = [];
      page.on("pageerror", (e) => errors.push(e.message));
      await page.goto(url);
      await page.getByRole("button", { name: "Settings" }).click();
      await page.locator('label:has-text("Chinese display") select').selectOption(lang);
      await page.getByRole("group", { name: "Text size" }).getByRole("button", { name: run.textSize, exact: true }).click();
      await page.getByRole("button", { name: "Open Preview Lab" }).click();
      await page.getByRole("button", { name: "Newest" }).click();
      const select = page.locator('.preview-controls label:has-text("Question") select');
      const available = new Set(await select.locator("option").evaluateAll((os) => os.map((o) => o.value)));
      for (const { id, q } of [...highlight, ...matrix]) {
        if (!available.has(id)) continue;
        const ctx = `${run.name}/${lang} ${id}`;
        await select.selectOption(id);
        await page.waitForTimeout(60);
        const card = page.locator(".preview-canvas .question-card");
        // Before Submit: no chips anywhere; matrix header is the neutral bilingual one.
        assert.equal(await card.locator(".feedback-marker").count(), 0, `${ctx}: chips before submit`);
        if (q.itemType === "matrix") {
          const head = (await card.locator(".matrix-table thead th").first().innerText()).replace(/\s+/g, " ").trim();
          assert.ok(!/Finding/.test(head), `${ctx}: old header`);
          assert.ok(head.startsWith("Item"), `${ctx}: header ${head}`);
          if (lang === "always") assert.ok(head.includes("项目"), `${ctx}: header ZH`);
          if (lang === "off") assert.ok(!CJK.test(head), `${ctx}: header CJK in Off`);
        }
        if (lang === "on-tap") {
          const reveal = card.locator(".highlight-panel > .inline-reveal");
          if (await reveal.count()) await reveal.click();
        }
        // Answer with the key.
        if (q.itemType === "highlight") {
          const buttons = card.locator(".highlight-line:not(.chinese-line) button.highlight-segment");
          const selectable = q.highlight.segments.filter((s) => s.selectable);
          for (const segId of q.highlight.correct) await buttons.nth(selectable.findIndex((s) => s.id === segId)).click();
        } else {
          for (const entry of q.correct) {
            const r = q.matrix.rows.findIndex((x) => x.id === entry.rowId);
            for (const colId of entry.columnIds) {
              const c = q.matrix.columns.findIndex((x) => x.id === colId);
              await card.locator(".matrix-table tbody tr").nth(r).locator("td button").nth(c).click();
            }
          }
        }
        await card.getByRole("button", { name: /Submit/ }).click();
        await page.waitForTimeout(80);
        const expected = markersOf(q);
        if (q.itemType === "highlight") {
          const en = await card.locator(".highlight-line:not(.chinese-line) .feedback-marker").allInnerTexts();
          assert.deepEqual(en, expected.map(([, m]) => m), `${ctx}: EN chips`);
          const zhLine = card.locator(".highlight-line.chinese-line");
          if (await zhLine.count()) {
            const zh = await zhLine.locator(".feedback-marker").evaluateAll((els) => els.map((e) => [e.textContent, e.getAttribute("aria-hidden"), e.id]));
            assert.deepEqual(zh.map((z) => z[0]), expected.map(([, m]) => m), `${ctx}: ZH chips`);
            assert.ok(zh.every((z) => z[1] === "true" && !z[2]), `${ctx}: ZH copies hidden, no id`);
          }
          // Each segment button keeps its text as its name and is described by its own EN chip.
          const info = await card.locator("button.highlight-segment").evaluateAll((els) =>
            els.map((b) => ({ name: b.textContent, desc: document.getElementById(b.getAttribute("aria-describedby") || "")?.textContent ?? null })),
          );
          for (const i of info) assert.ok(i.desc && /^H\d+$/.test(i.desc) && !/^H\d+/.test(i.name), `${ctx}: describedby`);
        } else {
          const chips = await card.locator(".matrix-table tbody th .feedback-marker").evaluateAll((els) => els.map((e) => [e.textContent, e.getAttribute("aria-hidden")]));
          assert.deepEqual(chips.map((c) => c[0]), expected.map(([, m]) => m), `${ctx}: R chips`);
          assert.ok(chips.every((c) => c[1] === "true"), `${ctx}: row chips hidden from the header name`);
          const rows = card.locator(".matrix-table tbody tr");
          for (let r = 0; r < expected.length; r++) {
            const descs = await rows.nth(r).locator("td button").evaluateAll((els) => els.map((b) => document.getElementById(b.getAttribute("aria-describedby") || "")?.textContent ?? null));
            assert.ok(descs.every((d) => d === expected[r][1]), `${ctx}: row ${r + 1} buttons described`);
          }
        }
        // Every labelled feedback row resolves to a visible chip.
        const labels = await page.locator(".preview-canvas .choice-rationale-row strong").allInnerTexts();
        const chipTexts = new Set(await card.locator(".feedback-marker").allInnerTexts());
        for (const label of labels) if (/^[HR]\d+$/.test(label)) assert.ok(chipTexts.has(label), `${ctx}: feedback ${label} has no chip`);
        // Unique ids; chips do not overlap neighbouring segment text or cell edges.
        const ids = await page.locator("[id]").evaluateAll((els) => els.map((e) => e.id));
        assert.equal(new Set(ids).size, ids.length, `${ctx}: duplicate ids`);
        const bad = await card.evaluate((root) => {
          const hit = (a, b) => a.left < b.right - 0.5 && b.left < a.right - 0.5 && a.top < b.bottom - 0.5 && b.top < a.bottom - 0.5;
          const out = [];
          for (const chip of root.querySelectorAll(".feedback-marker")) {
            const c = chip.getBoundingClientRect();
            const cell = chip.closest("th");
            if (cell) {
              const b = cell.getBoundingClientRect();
              if (c.left < b.left - 0.5 || c.right > b.right + 0.5 || c.top < b.top - 0.5 || c.bottom > b.bottom + 0.5) out.push(`${chip.textContent} outside its cell`);
              continue;
            }
            const line = chip.closest(".highlight-line");
            for (const t of line.querySelectorAll(".highlight-segment, .highlight-static")) for (const r of t.getClientRects()) if (hit(c, r)) out.push(`${chip.textContent} covers text`);
          }
          return out;
        });
        assert.deepEqual(bad, [], `${ctx}: overlap`);
        if (lang === "off") assert.ok(!CJK.test(await card.locator(".highlight-panel, .matrix-wrap").first().innerText()), `${ctx}: CJK in Off`);
        views += 2;
      }
      assert.deepEqual(errors, [], `${run.name}/${lang}: page errors`);
      await page.context().close();
    }
  }
} finally {
  await browser.close();
}
console.log(`PASS feedback marker chips browser: ${views} views over ${highlight.length} highlight and ${matrix.length} matrix items`);
