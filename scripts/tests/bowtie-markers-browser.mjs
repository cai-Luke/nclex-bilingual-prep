// Browser check for bowtie feedback marker chips (FB01 engineering list P6).
// Per-choice feedback labels bowtie tokens S1.., A1.., P1.. by stored token
// order. Every token must carry the same label, and after Submit every labelled
// feedback row must point at a visible, labelled token.
// Serve a build first (e.g. `npx vite preview --host 127.0.0.1 --port 4173`), then:
//   BOWTIE_MARKERS_BASE=http://127.0.0.1:4173 node scripts/tests/bowtie-markers-browser.mjs
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
const playwright = await import(process.env.PLAYWRIGHT_MODULE || "playwright");
const { chromium, devices } = playwright.devices ? playwright : playwright.default;

const base = process.env.BOWTIE_MARKERS_BASE || "http://127.0.0.1:4173";
const questions = new Map(
  readdirSync("banks")
    .filter((f) => f.endsWith(".json"))
    .flatMap((f) => JSON.parse(readFileSync(`banks/${f}`, "utf8")).questions)
    .map((q) => [q.id, q]),
);
const ids = [
  "gpt_2026_09_12_0609_t2_04",
  "opus_case_lithium_toxicity_bowtie",
  "claude_moc_discharge_coord_bt_05",
];
const zones = [["condition", "S"], ["actions", "A"], ["parameters", "P"]];
const markerOf = (q, id) => {
  for (const [zone, prefix] of zones) {
    const index = q.bowtie[zone].tokens.findIndex((t) => t.id === id);
    if (index >= 0) return `${prefix}${index + 1}`;
  }
  return null;
};
const tokenOf = (q, id) => zones.map(([z]) => q.bowtie[z].tokens.find((t) => t.id === id)).find(Boolean);

const sizes = {
  small: { ...devices["iPhone 13"], deviceScaleFactor: 1 },
  large: { viewport: { width: 1440, height: 1000 } },
};

const browser = await chromium.launch();
let checks = 0;
try {
  for (const [size, options] of Object.entries(sizes)) {
    for (const lang of ["off", "on-tap", "always"]) {
      for (const theme of ["light", "dark"]) {
        for (const input of ["keyboard", "touch"]) {
          for (const outcome of ["correct", "partial"]) {
            // A fresh context per outcome: the Preview Lab keeps each item's submission.
            const page = await (await browser.newContext({ ...options, hasTouch: true })).newPage();
            const errors = [];
            page.on("pageerror", (error) => errors.push(error.message));
            await page.goto(`${base}/?dev=1`);
            await page.getByRole("button", { name: "Settings" }).click();
            await page.locator('label:has-text("Chinese display") select').selectOption(lang);
            await page.locator('label:has-text("Theme") select').selectOption(theme);
            await page.getByRole("button", { name: "Open Preview Lab" }).click();
            await page.getByRole("button", { name: "Newest" }).click();
            for (const id of ids) {
              const q = questions.get(id);
              assert.ok(q, `${id} missing`);
              const ctx = `${size}/${lang}/${theme}/${input}/${outcome} ${id}`;
              await page.locator('.preview-controls label:has-text("Question") select').selectOption(id);
              await page.waitForTimeout(120);
              const panel = page.locator(".preview-canvas .bowtie-panel");

              // Pre-submit: every pool token carries its marker, in display order.
              for (const [zone, prefix] of zones) {
                const chips = await panel
                  .locator(`.bowtie-${zone} .bowtie-token-pool .bowtie-token-marker`)
                  .allInnerTexts();
                assert.deepEqual(
                  chips,
                  q.bowtie[zone].tokens.map((_, i) => `${prefix}${i + 1}`),
                  `${ctx}: ${zone} pool chips`,
                );
              }

              const picks = zones.flatMap(([zone]) => {
                const correct = [].concat(q.bowtie[zone].correct);
                if (outcome === "partial" && zone === "actions") {
                  return [correct[0], q.bowtie[zone].tokens.find((t) => !correct.includes(t.id)).id];
                }
                return correct;
              });
              for (const pick of picks) {
                const label = tokenOf(q, pick).en.replace(/"/g, '\\"');
                const action = panel.locator(`.bowtie-token button.bowtie-cell-action[aria-label="${label}"]`).first();
                if (input === "touch") await action.tap();
                else {
                  await action.focus();
                  await page.keyboard.press("Enter");
                }
              }
              // Filled slots show the placed token's marker.
              for (const [zone] of zones) {
                const placed = picks.filter((p) => q.bowtie[zone].tokens.some((t) => t.id === p));
                const slotChips = await panel.locator(`.bowtie-${zone} .bowtie-slot .bowtie-token-marker`).allInnerTexts();
                assert.deepEqual(slotChips, placed.map((p) => markerOf(q, p)), `${ctx}: ${zone} slot chips`);
              }

              await page.locator(".preview-canvas").getByRole("button", { name: /Submit/ }).click();
              await page.waitForTimeout(200);
              const score = (await page.locator(".preview-canvas").innerText()).match(/(\d+) of (\d+) points/);
              assert.ok(score, `${ctx}: score shown`);
              assert.equal(score[1], outcome === "correct" ? score[2] : String(Number(score[2]) - 1), `${ctx}: score`);

              // Post-submit: each labelled feedback row maps to a visible chip + token.
              const rows = await panel.locator(".bowtie-key-row").evaluateAll((els) =>
                els.map((el) => ({
                  marker: el.querySelector(".bowtie-token-marker")?.textContent ?? "",
                  text: el.innerText,
                  visible: el.getClientRects().length > 0,
                })),
              );
              for (const choice of q.rationale.byChoice) {
                const marker = markerOf(q, choice.refId);
                const row = rows.find((r) => r.marker === marker);
                assert.ok(row?.visible, `${ctx}: ${marker} has no visible token after submit`);
                assert.ok(row.text.includes(tokenOf(q, choice.refId).en), `${ctx}: ${marker} shows the wrong token`);
                const feedbackLabels = await page
                  .locator(".preview-canvas .choice-rationale-row strong")
                  .allInnerTexts();
                assert.ok(feedbackLabels.includes(marker), `${ctx}: feedback label ${marker} missing`);
              }
              checks += 1;
            }
            assert.deepEqual(errors, [], `${size}/${lang}/${theme}/${input}/${outcome}: page errors`);
            await page.context().close();
          }
        }
      }
    }
  }
} finally {
  await browser.close();
}
console.log(`PASS bowtie marker chips browser: ${checks} views over ${ids.length} bowtie items`);
