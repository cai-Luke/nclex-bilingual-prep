// Browser check for the unit label beside numeric fill-in blanks (display only).
// - Off: the stored English unit only, no Chinese anywhere in the label.
// - On tap: English, plus the usual 需要中文 reveal where a Chinese label exists;
//   the reveal neither fills, focuses nor changes the answer.
// - Always: English with the Chinese label.
// - Typing the keyed number still scores full marks (grading unchanged).
// - A saved completed set (fixture from c9c00cb code) shows the same labels and
//   its recorded answers and score.
// Serve a build first (e.g. `npx vite preview --host 127.0.0.1 --port 4173`), then:
//   NUMERIC_LABELS_BASE=http://127.0.0.1:4173 node scripts/tests/numeric-unit-labels-browser.mjs
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { numericUnitLabel } from "../../src/numericUnitLabels.ts";
const playwright = await import(process.env.PLAYWRIGHT_MODULE || "playwright");
const { chromium, devices } = playwright.devices ? playwright : playwright.default;

const base = process.env.NUMERIC_LABELS_BASE || "http://127.0.0.1:4173";
const questions = readdirSync("banks")
  .filter((f) => f.endsWith(".json"))
  .flatMap((f) => JSON.parse(readFileSync(`banks/${f}`, "utf8")).questions);
const standalone = questions.filter((q) => q.itemType === "fill_in_blank" && q.blanks.some((b) => b.numeric?.unit !== undefined));
const CJK = /[\u3400-\u9fff]/u;
const seed = JSON.parse(readFileSync(new URL("./fixtures/numeric-legacy-c9c00cb.json", import.meta.url), "utf8"));
// FB01 U7 r2: the blanks that show their unit once come from an independent fixture,
// not from the production predicate.
const onceIds = new Set(JSON.parse(readFileSync(new URL("./fixtures/u7-unit-once-ids.json", import.meta.url), "utf8")));
const unitShown = (qid, b) => b.numeric?.unit !== undefined && !onceIds.has(`${qid}:${b.id}`);
// Expected accessible name of a blank's input, written out here (not imported):
// EN prompt, " / ZH" in Always mode only, then "(unit)" when the unit is shown beside the input.
const expectedName = (qid, b, lang) => {
  const zh = (text) => (lang === "always" && text && text.trim() ? ` / ${text.trim()}` : "");
  const prompt = `${b.prompt.en.trim()}${zh(b.prompt.zh)}`;
  if (!unitShown(qid, b)) return prompt;
  const unit = numericUnitLabel(b.numeric.unit, `${qid}:${b.id}`);
  return `${prompt} (${unit.en}${zh(unit.zh)})`;
};
// Every input in scope has exactly its expected name, and no name contains the reveal caption.
const checkNames = async (scope, qid, blanks, lang, ctx) => {
  for (const b of blanks) {
    const named = scope.getByRole("textbox", { name: expectedName(qid, b, lang), exact: true });
    assert.ok((await named.count()) >= 1, `${ctx} ${b.id}: textbox named ${JSON.stringify(expectedName(qid, b, lang))}`);
  }
  const tree = await scope.ariaSnapshot();
  assert.doesNotMatch(tree, /textbox "[^"]*需要中文/u, `${ctx}: reveal caption inside a textbox name`);
};
const noOverflow = async (scope, ctx) => {
  const bad = await scope.locator(".blank-row").evaluateAll((els) =>
    els.filter((el) => el.scrollWidth > el.clientWidth + 1).map((el) => `${el.scrollWidth}>${el.clientWidth}`),
  );
  assert.deepEqual(bad, [], `${ctx}: blank row overflows horizontally`);
};
const cases = questions.filter(
  (q) => q.itemType === "case_study" && q.caseStudy.questions.some((p) => p.itemType === "fill_in_blank" && p.blanks.some((b) => b.numeric?.unit !== undefined)),
);

const setMode = async (page, lang) => {
  await page.getByRole("button", { name: "Settings" }).click();
  await page.locator('label:has-text("Chinese display") select').selectOption(lang);
};
const labels = (scope) =>
  scope.locator(".blank-unit").filter({ visible: true }).evaluateAll((els) =>
    els.map((el) => ({
      en: el.querySelector(".english-line")?.textContent ?? "",
      zh: el.querySelector(".chinese-line")?.textContent ?? null,
      reveal: el.querySelector(".inline-reveal") !== null,
      text: el.innerText,
    })),
  );

const browser = await chromium.launch();
let checks = 0;
let caseChecks = 0;
try {
  const runs = [
    ["phone", { ...devices["iPhone 13"], deviceScaleFactor: 1 }, ["off", "on-tap", "always"]],
    ["desktop", { viewport: { width: 1440, height: 1000 } }, ["always"]],
  ];
  for (const [size, options, langs] of runs) {
    for (const lang of langs) {
      const page = await (await browser.newContext(options)).newPage();
      const errors = [];
      page.on("pageerror", (error) => errors.push(error.message));
      await page.goto(`${base}/?dev=1`);
      await setMode(page, lang);
      await page.getByRole("button", { name: "Open Preview Lab" }).click();
      await page.getByRole("button", { name: "Newest" }).click();
      const select = page.locator('.preview-controls label:has-text("Question") select');
      const listed = new Set(await select.locator("option").evaluateAll((os) => os.map((o) => o.value)));
      const items = standalone.filter((q) => listed.has(q.id));
      assert.equal(items.length, standalone.length, `${size}/${lang}: every standalone numeric item is in the Preview Lab`);
      for (const q of items) {
        const ctx = `${size}/${lang} ${q.id}`;
        await select.selectOption(q.id);
        const canvas = page.locator(".preview-canvas");
        await canvas.locator(".blank-row").first().waitFor();
        // FB01 U7: a prompt that only repeats its unit shows the unit once, so no label beside the input.
        const withUnit = q.blanks.filter((b) => unitShown(q.id, b));
        await checkNames(canvas, q.id, q.blanks, lang, ctx);
        await noOverflow(canvas, ctx);
        const got = await labels(canvas);
        assert.equal(got.length, withUnit.length, `${ctx}: one label per unit blank`);
        withUnit.forEach((b, i) => {
          const want = numericUnitLabel(b.numeric.unit, `${q.id}:${b.id}`);
          assert.equal(got[i].en, want.en, `${ctx}: English label`);
          if (lang === "off") {
            assert.doesNotMatch(got[i].text, CJK, `${ctx}: Chinese in Off`);
            assert.equal(got[i].reveal, false, `${ctx}: reveal in Off`);
          } else if (lang === "on-tap") {
            assert.equal(got[i].zh, null, `${ctx}: Chinese shown before a tap`);
            assert.equal(got[i].reveal, want.zh !== undefined, `${ctx}: reveal present iff a Chinese label exists`);
          } else {
            assert.equal(got[i].zh, want.zh ?? null, `${ctx}: Chinese label`);
          }
        });
        // On tap: revealing the unit's Chinese does not touch the answer.
        if (lang === "on-tap") {
          const firstInput = canvas.locator(".blank-row input").first();
          await firstInput.fill("");
          const reveals = canvas.locator(".blank-unit .inline-reveal");
          while (await reveals.count()) await reveals.first().tap();
          const revealed = await labels(canvas);
          withUnit.forEach((b, i) => {
            assert.equal(revealed[i].zh, numericUnitLabel(b.numeric.unit, `${q.id}:${b.id}`).zh ?? null, `${ctx}: revealed Chinese`);
          });
          assert.equal(await firstInput.inputValue(), "", `${ctx}: reveal changed the answer`);
          // Revealing the prompt's Chinese (the 需要中文 button beside the prompt) keeps the
          // typed value, does not move focus into the input, and leaves the name unchanged.
          await firstInput.fill("7");
          const promptReveals = canvas.locator(".blank-row > .bilingual-text > .inline-reveal");
          while (await promptReveals.count()) {
            await promptReveals.first().tap();
            assert.equal(await firstInput.evaluate((el) => document.activeElement === el), false, `${ctx}: reveal focused the input`);
          }
          assert.equal(await firstInput.inputValue(), "7", `${ctx}: prompt reveal changed the answer`);
          await checkNames(canvas, q.id, q.blanks, lang, `${ctx} after reveal`);
        }
        // The keyed numbers still score full marks.
        const inputs = canvas.locator(".blank-row input");
        for (let i = 0; i < q.blanks.length; i++) {
          const b = q.blanks[i];
          await inputs.nth(i).fill(b.numeric ? String(b.numeric.value) : b.acceptable[0]);
        }
        await canvas.getByRole("button", { name: /Submit/ }).click();
        await canvas.getByText(/Full marks this attempt|Not fully correct/).first().waitFor({ timeout: 5000 });
        assert.match(await canvas.innerText(), /Full marks this attempt/, `${ctx}: keyed answer not full marks`);
        await checkNames(canvas, q.id, q.blanks, lang, `${ctx} after submit`);
        checks += 1;
      }
      // Case parts with unit blanks (including the 13 that show their unit once), by their real parent IDs.
      const bucket = page.locator('.preview-controls label:has-text("Preview bucket") select');
      for (const c of cases) {
        if (!(await select.locator(`option[value="${c.id}"]`).count())) {
          const buckets = await bucket.locator("option").evaluateAll((os) => os.map((o) => o.value));
          for (const value of buckets) {
            await bucket.selectOption(value);
            if (await select.locator(`option[value="${c.id}"]`).count()) break;
          }
        }
        await select.selectOption(c.id);
        const partSelect = page.locator('.preview-case-controls label:has-text("Current part") select');
        for (const part of c.caseStudy.questions.filter((p) => p.itemType === "fill_in_blank" && p.blanks.some((b) => b.numeric?.unit !== undefined))) {
          const ctx = `${size}/${lang} ${c.id} ${part.id}`;
          // Preview Lab can show the first selected part stale: select it twice.
          await partSelect.selectOption(part.id);
          await partSelect.selectOption(part.id);
          const canvas = page.locator(".preview-canvas");
          // Other parts of the case stay in the DOM but hidden; only the current part counts.
          const rows = canvas.locator(".blank-row:visible");
          await rows.first().waitFor();
          const got = (await labels(canvas.locator(".blank-row:visible"))).filter((l) => l.en !== "");
          const withUnit = part.blanks.filter((b) => unitShown(part.id, b));
          assert.ok(got.length >= withUnit.length, `${ctx}: unit labels present (${got.length} < ${withUnit.length})`);
          for (const b of part.blanks.filter((b) => b.numeric?.unit !== undefined && !unitShown(part.id, b))) {
            const row = rows.filter({ has: page.getByRole("textbox", { name: expectedName(part.id, b, lang), exact: true }) });
            assert.equal(await row.locator(".blank-unit").count(), 0, `${ctx} ${b.id}: unit shown twice`);
          }
          await checkNames(canvas, part.id, part.blanks, lang, ctx);
          await noOverflow(canvas, ctx);
          caseChecks += 1;
        }
      }
      assert.deepEqual(errors, [], `${size}/${lang}: page errors`);
      await page.context().close();
    }
  }

  // Saved completed set: labels follow the current mode; answers and score are as recorded.
  for (const lang of ["off", "on-tap", "always"]) {
    const page = await (await browser.newContext({ ...devices["iPhone 13"], deviceScaleFactor: 1 })).newPage();
    await page.goto(`${base}/`);
    await page.getByRole("button", { name: /Start practice/ }).first().waitFor();
    await page.evaluate(async ({ record }) => {
      const db = await new Promise((resolve) => {
        const request = indexedDB.open("nclex-bilingual-prep");
        request.onsuccess = () => resolve(request.result);
      });
      const tx = db.transaction(["completedSets", "activeSession"], "readwrite");
      tx.objectStore("activeSession").clear();
      tx.objectStore("completedSets").put(record);
      await new Promise((resolve) => (tx.oncomplete = resolve));
      db.close();
    }, seed);
    await setMode(page, lang);
    await page.goto(`${base}/`);
    await page.getByRole("button", { name: "Settings" }).click();
    assert.equal(await page.locator('label:has-text("Chinese display") select').inputValue(), lang, `saved/${lang}: mode kept`);
    await page.goto(`${base}/`);
    await page.locator(".last-set-entry").click();
    await page.getByText("Numeric legacy completed").waitFor();
    for (const toggle of await page.locator(".summary-review-toggle").all()) await toggle.click();
    const body = page.locator(".summary-review-body");
    const values = await body.locator(".question-card input").evaluateAll((els) => els.map((el) => el.value));
    assert.deepEqual(values.sort(), ["12xyz", "3,00"].sort(), `saved/${lang}: answers as submitted`);
    assert.match(await page.locator("main").innerText(), /2 of 2 points/, `saved/${lang}: recorded score`);
    const got = await labels(body);
    const lithium = got.find((l) => l.en === "h");
    assert.ok(lithium, `saved/${lang}: unit label h shown`);
    if (lang === "off") assert.doesNotMatch(lithium.text, CJK, "saved/off: Chinese shown");
    if (lang === "on-tap") assert.ok(lithium.reveal && lithium.zh === null, "saved/on-tap: reveal, not shown");
    if (lang === "always") assert.equal(lithium.zh, "小时", "saved/always: Chinese label");
    // Saved attempt: every input is named, and no name contains the reveal caption.
    const tree = await page.locator("main").ariaSnapshot();
    assert.equal((tree.match(/textbox "[^"]+"/gu) ?? []).length, values.length, `saved/${lang}: every input named`);
    assert.doesNotMatch(tree, /textbox "[^"]*需要中文/u, `saved/${lang}: reveal caption in a textbox name`);
    checks += 1;
    await page.context().close();
  }
} finally {
  await browser.close();
}
console.log(`PASS numeric unit labels browser: ${checks} views (${standalone.length} standalone numeric items × 4 runs + 3 saved-set views), ${caseChecks} case-part views (${cases.length} cases × 4 runs)`);
