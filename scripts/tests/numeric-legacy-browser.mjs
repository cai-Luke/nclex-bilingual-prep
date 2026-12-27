// Saved numeric answers keep their recorded outcome after the strict parser lands.
//
// Fixture `fixtures/numeric-legacy-c9c00cb.json` was produced by the c9c00cb app code
// (old parseFloat grader): "12xyz" on gen_psi_batch2_05 and "5,00" on gap_50_sic_11 were
// both recorded as full marks. Regenerate with `docs/evidence/MAINT-2026-12-27-FB01-HELD-REDESIGN/numeric-legacy-fixture-gen.ts`, run
// from a c9c00cb worktree. (FB01 #242 r2: the second item was gap_50_bcc_12 with "3,00"
// until that record became multiple choice; gap_50_sic_11 is an unchanged numeric item whose
// old grader also credited the comma form, so the test keeps the same coverage.) This test loads them into a served build of the new code
// and checks what a learner sees:
//   1. Completed-set review shows the recorded full marks, with the saved answers.
//   2. An in-flight set resumes with the submitted item still showing its recorded result.
//   3. A new submission of the same junk in that resumed set is graded by the strict parser.
// Serve a build first (e.g. `npx vite preview --host 127.0.0.1 --port 4173`), then:
//   NUMERIC_LEGACY_BASE=http://127.0.0.1:4173 node scripts/tests/numeric-legacy-browser.mjs
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { questionFingerprint } from "../../src/completedMemory.ts";
const playwright = await import(process.env.PLAYWRIGHT_MODULE || "playwright");
const { chromium } = playwright.chromium ? playwright : playwright.default;

const base = process.env.NUMERIC_LEGACY_BASE || "http://127.0.0.1:4173";
const seed = JSON.parse(readFileSync(new URL("./fixtures/numeric-legacy-c9c00cb.json", import.meta.url), "utf8"));
const bank = new Map(
  readdirSync("banks")
    .filter((f) => f.endsWith(".json"))
    .flatMap((f) => JSON.parse(readFileSync(`banks/${f}`, "utf8")).questions)
    .map((q) => [q.id, q]),
);
// The fixture is only meaningful while these two items are unchanged.
for (const [id, fingerprint] of Object.entries(seed.active.fingerprints)) {
  assert.equal(questionFingerprint(bank.get(id)), fingerprint, `${id} changed since the c9c00cb fixture; regenerate it`);
}
assert.deepEqual(seed.results, { gen_psi_batch2_05: true, gap_50_sic_11: true }, "fixture must hold old full-credit records");

const browser = await chromium.launch();
let checks = 0;
try {
  const page = await (await browser.newContext({ viewport: { width: 1280, height: 1000 } })).newPage();
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto(`${base}/`);
  await page.getByRole("button", { name: /Start practice/ }).first().waitFor();
  await page.evaluate(async ({ record, active }) => {
    const db = await new Promise((resolve) => {
      const request = indexedDB.open("nclex-bilingual-prep");
      request.onsuccess = () => resolve(request.result);
    });
    const tx = db.transaction(["completedSets", "activeSession"], "readwrite");
    tx.objectStore("activeSession").clear();
    tx.objectStore("activeSession").put(active);
    tx.objectStore("completedSets").put(record);
    await new Promise((resolve) => (tx.oncomplete = resolve));
    db.close();
  }, seed);
  await page.reload();

  // 1. Completed review: recorded outcomes, not a live regrade.
  await page.locator(".last-set-entry").click();
  await page.getByText("Numeric legacy completed").waitFor();
  for (const toggle of await page.locator(".summary-review-toggle").all()) await toggle.click();
  const review = await page.locator("main").innerText();
  assert.match(review, /Full marks 2 · Not fully correct 0/, "completed totals keep both recorded full marks");
  assert.match(review, /2 of 2 points/, "completed points keep the recorded score");
  assert.equal(await page.locator(".summary-review-body .question-card").count(), 2, "both saved items open");
  const values = await page.locator(".summary-review-body .question-card input").evaluateAll((els) => els.map((el) => el.value));
  assert.deepEqual(values.sort(), ["12xyz", "5,00"].sort(), "saved answers are shown as submitted");
  assert.equal(
    await page.locator(".summary-review-body").getByText(/Not fully correct|0 of 1/).count(),
    0,
    "no saved item is shown as wrong",
  );
  checks += 4;

  // 2. In-flight set: the submitted item keeps its recorded full marks on resume.
  await page.goto(`${base}/`);
  await page.getByRole("button", { name: /Continue set/ }).first().click();
  const card = page.locator(".question-card").first();
  await card.waitFor();
  assert.equal(await card.locator("input").first().inputValue(), "12xyz", "resumed item shows the saved answer");
  const resumed = await page.locator("main").innerText();
  assert.match(resumed, /Full marks/, "resumed submitted item shows its recorded result");
  assert.doesNotMatch(resumed, /This set needs recovery/, "unchanged items do not trigger recovery");
  checks += 3;

  // 3. A new submission in the same resumed set uses the strict parser.
  await page.getByRole("button", { name: /^Next$/ }).first().click();
  const next = page.locator(".question-card").first();
  await next.locator("input").first().fill("5,00");
  await page.getByRole("button", { name: /Submit/ }).first().click();
  await page.waitForTimeout(300);
  const fresh = await page.locator("main").innerText();
  assert.match(fresh, /Not fully correct/, "a new '5,00' submission is not credited");
  checks += 1;

  assert.deepEqual(errors, [], "page errors");
} finally {
  await browser.close();
}
console.log(`PASS numeric legacy browser: ${checks} checks (completed review, in-flight resume, new strict submission)`);
