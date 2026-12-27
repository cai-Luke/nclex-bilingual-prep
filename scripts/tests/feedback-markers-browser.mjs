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

// aria-describedby is a whitespace-separated list of id references; the description is
// their text joined by spaces (accname). evaluateAll serializes this function.
const describedBy = (el) =>
  (el.getAttribute("aria-describedby") || "").split(/\s+/).filter(Boolean).map((id) => document.getElementById(id)?.textContent ?? "").join(" ").trim() || null;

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
      const missing = [...highlight, ...matrix].filter(({ id }) => !available.has(id)).map(({ id }) => id);
      assert.deepEqual(missing, [], `${run.name}/${lang}: items missing from the Preview Lab`);
      for (const { id, q } of [...highlight, ...matrix]) {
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
          // Resolve aria-describedby as the token list it is (FB01 U2 r2), per line, in order.
          for (const line of await card.locator(".highlight-line").all()) {
            const descs = await line.locator("button.highlight-segment").evaluateAll((els, src) => els.map(new Function(`return ${src}`)()), describedBy.toString());
            assert.deepEqual(descs, expected.map(([, m]) => m), `${ctx}: exact H description per segment button`);
          }
        } else {
          const chips = await card.locator(".matrix-table tbody th .feedback-marker").evaluateAll((els) => els.map((e) => [e.textContent, e.getAttribute("aria-hidden")]));
          assert.deepEqual(chips.map((c) => c[0]), expected.map(([, m]) => m), `${ctx}: R chips`);
          assert.ok(chips.every((c) => c[1] === "true"), `${ctx}: row chips hidden from the header name`);
          const rows = card.locator(".matrix-table tbody tr");
          for (let r = 0; r < expected.length; r++) {
            const descs = await rows.nth(r).locator("td button").evaluateAll((els, src) => els.map(new Function(`return ${src}`)()), describedBy.toString());
            assert.ok(descs.length > 0 && descs.every((d) => d === expected[r][1]), `${ctx}: row ${r + 1} buttons described exactly ${expected[r][1]}: ${descs}`);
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
  // FB01 U2 r2: imported records whose local ids share a prefix and contain a space
  // ("s1" and "s1 extra"; "r1" and "r1 extra") still get exact descriptions, checked
  // both by token-list resolution and in Chromium's accessibility tree.
  const renameLocal = (node, from, to) =>
    Array.isArray(node) ? node.map((x) => renameLocal(x, from, to))
      : node && typeof node === "object" ? Object.fromEntries(Object.entries(node).map(([k, v]) => [k, renameLocal(v, from, to)]))
      : node === from ? to : node;
  const byId = (id) => questions.find((q) => q.id === id);
  const imported = [
    { ...renameLocal(byId("claude_moc_supervision_hl_b04"), "s2", "s1 extra"), id: "u2r2_import_highlight_space_ids" },
    { ...renameLocal(byId("claude_moc_notify_matrix_09"), "r2", "r1 extra"), id: "u2r2_import_matrix_space_ids" },
  ];
  for (const lang of ["always", "on-tap"]) {
    // One fresh profile per fixture, so no active session is left from the previous one.
    for (const q of imported) {
    const page = await (await browser.newContext({ viewport: { width: 1280, height: 900 } })).newPage();
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    // Import through the learner Library, then practise the fixture as a learner.
    await page.goto(base);
    await page.getByRole("button", { name: "Settings" }).click();
    await page.locator('label:has-text("Chinese display") select').selectOption(lang);
    await page.getByRole("button", { name: "Library" }).first().click();
    await page.getByRole("button", { name: "Import a bank" }).click();
    await page.locator('label:has-text("Source label") input').fill("U2R2 fixture");
    await page.locator('label:has-text("Paste JSON") textarea').fill(JSON.stringify({ questions: imported }));
    await page.getByRole("button", { name: "Import bank" }).click();
    await page.locator(".result-panel").waitFor();
    const cdp = await page.context().newCDPSession(page);
    {
      const ctx = `import/${lang} ${q.id}`;
      await page.goto(base);
      await page.getByRole("button", { name: "Library" }).first().click();
      await page.locator('label:has-text("Source") select').selectOption("U2R2 fixture");
      const row = page.locator("article.question-row").filter({ hasText: q.stem.en.slice(0, 40) });
      assert.equal(await row.count(), 1, `${ctx}: imported record listed in the Library`);
      await row.getByRole("button", { name: "Practice" }).click();
      const card = page.locator("main article").first();
      await card.getByRole("button", { name: /Submit/ }).waitFor();
      if (lang === "on-tap") {
        const reveal = card.locator(".highlight-panel > .inline-reveal");
        if (await reveal.count()) await reveal.click();
      }
      if (q.itemType === "highlight") {
        const buttons = card.locator(".highlight-line:not(.chinese-line) button.highlight-segment");
        const selectable = q.highlight.segments.filter((x) => x.selectable);
        for (const segId of q.highlight.correct) await buttons.nth(selectable.findIndex((x) => x.id === segId)).click();
      } else {
        for (const entry of q.correct) {
          const r = q.matrix.rows.findIndex((x) => x.id === entry.rowId);
          for (const colId of entry.columnIds) await card.locator(".matrix-table tbody tr").nth(r).locator("td button").nth(q.matrix.columns.findIndex((x) => x.id === colId)).click();
        }
      }
      await card.getByRole("button", { name: /Submit/ }).click();
      await page.waitForTimeout(80);
      const expected = markersOf(q).map(([, m]) => m);
      const targets = q.itemType === "highlight" ? card.locator("button.highlight-segment") : card.locator(".matrix-table tbody td button");
      const perButton = q.itemType === "highlight"
        ? (await card.locator(".highlight-line").count()) > 1 ? [...expected, ...expected] : expected
        : expected.flatMap((m) => q.matrix.columns.map(() => m));
      const resolved = await targets.evaluateAll((els, src) => els.map(new Function(`return ${src}`)()), describedBy.toString());
      assert.deepEqual(resolved, perButton, `${ctx}: exact resolved descriptions`);
      // Chromium accessibility tree: the computed description of each button.
      const { nodes } = await cdp.send("Accessibility.getFullAXTree");
      const axDescs = [];
      const buttonsAx = nodes.filter((n) => n.role?.value === "button" && n.description?.value && /^[HR]\d+$/.test(n.description.value) && !n.ignored);
      axDescs.push(...buttonsAx.map((n) => n.description.value));
      assert.deepEqual(axDescs, perButton, `${ctx}: accessibility-tree descriptions`);
      const ids = await page.locator("[id]").evaluateAll((els) => els.map((e) => e.id));
      assert.ok(ids.every((id) => !/\s/.test(id)), `${ctx}: an element id contains whitespace`);
      assert.equal(new Set(ids).size, ids.length, `${ctx}: duplicate ids`);
      views += 1;
    }
    assert.deepEqual(errors, [], `import/${lang} ${q.id}: page errors`);
    await page.context().close();
    }
  }
} finally {
  await browser.close();
}
console.log(`PASS feedback marker chips browser: ${views} views over ${highlight.length} highlight and ${matrix.length} matrix items, plus 2 imported space-id fixtures x 2 modes`);
