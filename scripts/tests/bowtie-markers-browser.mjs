// Browser check for bowtie feedback marker chips (FB01 engineering list P6).
// Per-choice feedback labels bowtie tokens S1.., A1.., P1.. by stored token
// order. Every token must carry the same label, visibly and accessibly, and
// after Submit every labelled feedback row must point at a visible, labelled token.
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
const CJK = /[\u3400-\u9fff]/u;

const sizes = {
  small: { ...devices["iPhone 13"], deviceScaleFactor: 1 },
  large: { viewport: { width: 1440, height: 1000 } },
};
// Keyboard runs cover the default and the largest text size; touch runs the default.
const variants = [
  { input: "keyboard", textSize: "Default" },
  { input: "keyboard", textSize: "Large" },
  { input: "touch", textSize: "Default" },
];

// The chip's accessible description, resolved through aria-describedby.
const described = (locator) =>
  locator.evaluate((el) => {
    const ids = (el.getAttribute("aria-describedby") ?? "").split(/\s+/).filter(Boolean);
    return ids.map((id) => document.getElementById(id)?.textContent ?? "<missing>").join(" ");
  });

// Chip boxes must not overlap the token text or any other cell.
const overlaps = (panel) =>
  panel.evaluate((root) => {
    const hit = (a, b) => a.left < b.right - 0.5 && b.left < a.right - 0.5 && a.top < b.bottom - 0.5 && b.top < a.bottom - 0.5;
    const cells = [...root.querySelectorAll(".bowtie-cell")];
    const out = [];
    for (const cell of cells) {
      const chip = cell.querySelector(":scope > .bowtie-token-marker");
      if (!chip) continue;
      const c = chip.getBoundingClientRect();
      for (const text of cell.querySelectorAll(":scope > :not(.bowtie-cell-action):not(.bowtie-token-marker):not(.bowtie-slot-number)")) {
        for (const r of text.getClientRects()) if (hit(c, r)) out.push(`${chip.textContent} covers its text`);
      }
      for (const other of cells) if (other !== cell && hit(c, other.getBoundingClientRect())) out.push(`${chip.textContent} covers another cell`);
    }
    return out;
  });

const browser = await chromium.launch();
let checks = 0;
try {
  for (const [size, options] of Object.entries(sizes)) {
    for (const lang of ["off", "on-tap", "always"]) {
      for (const theme of ["light", "dark"]) {
        for (const { input, textSize } of variants) {
          for (const outcome of ["correct", "partial"]) {
            // A fresh context per outcome: the Preview Lab keeps each item's submission.
            const page = await (await browser.newContext({ ...options, hasTouch: true })).newPage();
            const errors = [];
            page.on("pageerror", (error) => errors.push(error.message));
            await page.goto(`${base}/?dev=1`);
            await page.getByRole("button", { name: "Settings" }).click();
            await page.locator('label:has-text("Chinese display") select').selectOption(lang);
            await page.locator('label:has-text("Theme") select').selectOption(theme);
            await page.getByRole("group", { name: "Text size" }).getByRole("button", { name: textSize, exact: true }).click();
            await page.getByRole("button", { name: "Open Preview Lab" }).click();
            await page.getByRole("button", { name: "Newest" }).click();
            for (const id of ids) {
              const q = questions.get(id);
              assert.ok(q, `${id} missing`);
              const ctx = `${size}/${lang}/${theme}/${input}/${textSize}/${outcome} ${id}`;
              await page.locator('.preview-controls label:has-text("Question") select').selectOption(id);
              await page.waitForTimeout(120);
              const panel = page.locator(".preview-canvas .bowtie-panel");

              // Pre-submit: every pool token carries its marker, in display order,
              // and its place button keeps the token name and is described by the marker.
              for (const [zone, prefix] of zones) {
                const expected = q.bowtie[zone].tokens.map((_, i) => `${prefix}${i + 1}`);
                const chips = await panel.locator(`.bowtie-${zone} .bowtie-token-pool .bowtie-token-marker`).allInnerTexts();
                assert.deepEqual(chips, expected, `${ctx}: ${zone} pool chips`);
                const buttons = panel.locator(`.bowtie-${zone} .bowtie-token-pool button.bowtie-cell-action`);
                for (let i = 0; i < q.bowtie[zone].tokens.length; i++) {
                  const button = buttons.nth(i);
                  assert.equal(await button.getAttribute("aria-label"), q.bowtie[zone].tokens[i].en, `${ctx}: name kept`);
                  assert.equal(await described(button), expected[i], `${ctx}: ${expected[i]} described`);
                }
              }
              const allIds = await page.locator("[id]").evaluateAll((els) => els.map((el) => el.id));
              assert.equal(new Set(allIds).size, allIds.length, `${ctx}: duplicate ids`);
              assert.deepEqual(await overlaps(panel), [], `${ctx}: chip overlap before submit`);

              // On-tap Chinese: the reveal inside a token does not place it.
              if (lang === "on-tap") {
                const reveal = panel.locator(".bowtie-token-pool .inline-reveal").first();
                if (await reveal.count()) {
                  const filledBefore = await panel.locator(".bowtie-slot .bowtie-token-marker").count();
                  if (input === "touch") await reveal.tap();
                  else await reveal.click();
                  assert.equal(await panel.locator(".bowtie-slot .bowtie-token-marker").count(), filledBefore, `${ctx}: reveal placed a token`);
                }
              }

              const picks = zones.flatMap(([zone]) => {
                const correct = [].concat(q.bowtie[zone].correct);
                if (outcome === "partial" && zone === "actions") {
                  return [correct[0], q.bowtie[zone].tokens.find((t) => !correct.includes(t.id)).id];
                }
                return correct;
              });
              const place = async (pick) => {
                const label = tokenOf(q, pick).en.replace(/"/g, '\\"');
                const action = panel.locator(`.bowtie-token button.bowtie-cell-action[aria-label="${label}"]`).first();
                if (input === "touch") await action.tap();
                else {
                  await action.focus();
                  await page.keyboard.press("Enter");
                }
              };
              for (const pick of picks) await place(pick);

              // Filled slots show the placed token's marker; clear buttons are described by it;
              // placed pool tokens (inert groups) are described too.
              for (const [zone] of zones) {
                const placed = picks.filter((p) => q.bowtie[zone].tokens.some((t) => t.id === p));
                const slotChips = await panel.locator(`.bowtie-${zone} .bowtie-slot .bowtie-token-marker`).allInnerTexts();
                assert.deepEqual(slotChips, placed.map((p) => markerOf(q, p)), `${ctx}: ${zone} slot chips`);
                const clears = panel.locator(`.bowtie-${zone} .bowtie-slot button.bowtie-cell-action`);
                for (let i = 0; i < placed.length; i++) {
                  assert.equal(await described(clears.nth(i)), markerOf(q, placed[i]), `${ctx}: clear button described`);
                }
                const groups = panel.locator(`.bowtie-${zone} .bowtie-token-pool .bowtie-token[role="group"]`);
                for (let i = 0; i < (await groups.count()); i++) {
                  assert.match(await described(groups.nth(i)), /^[SAP]\d+$/, `${ctx}: inert token described`);
                }
              }
              assert.deepEqual(await overlaps(panel), [], `${ctx}: chip overlap with filled slots`);

              // Keyboard clear then re-place keeps the answer the same.
              if (input === "keyboard") {
                const first = panel.locator(".bowtie-actions .bowtie-slot button.bowtie-cell-action").first();
                await first.focus();
                await page.keyboard.press("Enter");
                assert.equal(await panel.locator(".bowtie-actions .bowtie-slot .bowtie-token-marker").count(), 1, `${ctx}: keyboard clear`);
                await place(picks.filter((p) => q.bowtie.actions.tokens.some((t) => t.id === p))[0]);
              }

              await page.locator(".preview-canvas").getByRole("button", { name: /Submit/ }).click();
              await page.waitForTimeout(200);
              const score = (await page.locator(".preview-canvas").innerText()).match(/(\d+) of (\d+) points/);
              assert.ok(score, `${ctx}: score shown`);
              assert.equal(score[1], outcome === "correct" ? score[2] : String(Number(score[2]) - 1), `${ctx}: score`);

              // Post-submit: English UI labels only; in Off mode no Chinese at all.
              const headings = await panel.locator(".bowtie-key > strong").allInnerTexts();
              assert.deepEqual([...new Set(headings)], ["Correct:", "Other tokens:"], `${ctx}: key headings`);
              if (lang === "off") assert.doesNotMatch(await panel.innerText(), CJK, `${ctx}: Chinese shown with display Off`);

              // Each labelled feedback row maps to a visible list item that reads marker + token.
              const rows = await panel.locator('.bowtie-key [role="listitem"]').evaluateAll((els) =>
                els.map((el) => ({
                  marker: el.querySelector(".bowtie-token-marker")?.textContent ?? "",
                  text: el.innerText.replace(/\s+/g, " ").trim(),
                  visible: el.getClientRects().length > 0,
                })),
              );
              const feedbackLabels = await page.locator(".preview-canvas .choice-rationale-row strong").allInnerTexts();
              for (const choice of q.rationale.byChoice) {
                const marker = markerOf(q, choice.refId);
                const row = rows.find((r) => r.marker === marker);
                assert.ok(row?.visible, `${ctx}: ${marker} has no visible token after submit`);
                assert.ok(row.text.startsWith(`${marker} ${tokenOf(q, choice.refId).en.replace(/\s+/g, " ")}`.slice(0, marker.length + 1)), `${ctx}: ${marker} row order`);
                assert.ok(row.text.includes(tokenOf(q, choice.refId).en.replace(/\s+/g, " ")), `${ctx}: ${marker} shows the wrong token`);
                assert.ok(feedbackLabels.includes(marker), `${ctx}: feedback label ${marker} missing`);
              }
              checks += 1;
            }
            assert.deepEqual(errors, [], `${size}/${lang}/${theme}/${input}/${textSize}/${outcome}: page errors`);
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
