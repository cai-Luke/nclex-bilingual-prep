// Unit labels beside numeric blanks: every declared unit is classified, and the
// label is display only (grading never reads it).
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import {
  HELD_UNITS, SYMBOL_UNITS, ZH_UNIT_LABELS, ZH_UNIT_LABELS_BY_SLOT, blankAccessibleName, numericUnitLabel, promptRepeatsUnit,
} from "../../src/numericUnitLabels";

const banksDir = join(import.meta.dirname, "..", "..", "banks");
const slots = new Map<string, string>();
const repeated: string[] = [];
const walk = (node: unknown) => {
  if (Array.isArray(node)) return node.forEach(walk);
  if (!node || typeof node !== "object") return;
  const q = node as Record<string, any>;
  if (q.itemType === "fill_in_blank" && Array.isArray(q.blanks)) {
    for (const b of q.blanks) if (b.numeric?.unit !== undefined) {
      slots.set(`${q.id}:${b.id}`, b.numeric.unit);
      if (promptRepeatsUnit(b.prompt.en, b.numeric.unit)) repeated.push(`${q.id}:${b.id}`);
    }
  }
  for (const v of Object.values(q)) if (v && typeof v === "object") walk(v);
};
for (const f of readdirSync(banksDir).filter((f) => f.endsWith(".json"))) {
  walk(JSON.parse(readFileSync(join(banksDir, f), "utf8")).questions);
}
const units = new Set(slots.values());
const CJK = /[\u3400-\u9fff]/u;
for (const unit of units) {
  const classes = [unit in ZH_UNIT_LABELS, SYMBOL_UNITS.has(unit), HELD_UNITS.has(unit)].filter(Boolean).length;
  assert.equal(classes, 1, `declared unit ${JSON.stringify(unit)} must be in exactly one of ZH / symbol / held`);
}
for (const key of [...Object.keys(ZH_UNIT_LABELS), ...SYMBOL_UNITS, ...HELD_UNITS]) {
  assert.ok(units.has(key), `label entry ${JSON.stringify(key)} is not a declared unit`);
}
// Reviewed exact-blank labels: the slot, its declared unit and its wording, all fixed.
const reviewedSlots: Record<string, [string, string]> = {
  "gpt_gap_2026_06_10_b_fib_mammography_screening_06:b1": ["years", "岁"],
  "gpt_gap_2026_06_10_b_fib_lung_screening_07:b1": ["years", "岁"],
  "gpt_gap_jun11_fib_colorectal_screening_01:b1": ["years", "岁"],
  "gpt_gap_jun11_fib_cervical_screening_02:b1": ["years", "岁"],
  "gpt_gap_jun11_fib_lung_cancer_screening_03:b2": ["years", "岁"],
  "dev_pca_lockout_max_demands_01:b1": ["doses", "次"],
  "burn_fib_tbsa_anterior_mix_01:b1": ["%TBSA", "%体表面积"],
};
assert.deepEqual(ZH_UNIT_LABELS_BY_SLOT, Object.fromEntries(Object.entries(reviewedSlots).map(([k, [, zh]]) => [k, zh])));
for (const [slot, [unit, zh]] of Object.entries(reviewedSlots)) {
  assert.equal(slots.get(slot), unit, `slot ${slot} is a ${unit} blank`);
  assert.equal(numericUnitLabel(unit, slot).zh, zh, `slot ${slot} label`);
}
// Held units get no Chinese anywhere else.
for (const [slot, unit] of slots) {
  if (HELD_UNITS.has(unit) && !(slot in reviewedSlots)) assert.equal(numericUnitLabel(unit, slot).zh, undefined, `${slot}: held`);
}
for (const [slot, unit] of slots) {
  const label = numericUnitLabel(unit, slot);
  assert.equal(label.en, unit, `${slot}: English label is the stored unit, unchanged`);
  assert.doesNotMatch(label.en, CJK, `${slot}: English label has no Chinese`);
  if (label.zh !== undefined) assert.match(label.zh, CJK, `${slot}: Chinese label is Chinese`);
}
// Age vs duration on the same items.
assert.equal(numericUnitLabel("years", "gpt_gap_2026_06_10_b_fib_mammography_screening_06:b1").zh, "岁");
assert.equal(numericUnitLabel("years", "gpt_gap_2026_06_10_b_fib_mammography_screening_06:b2").zh, "年");
const shown = [...slots].filter(([s, u]) => numericUnitLabel(u, s).zh !== undefined).length;
console.log(`numeric unit labels: ${units.size} declared units classified, ${slots.size} blanks, ${shown} with a Chinese label`);

// FB01 U7: a prompt that only repeats its unit shows the unit once (the beside-input label is dropped).
assert.equal(promptRepeatsUnit("mL/hr", "mL/hr"), true);
assert.equal(promptRepeatsUnit("tablet(s)", "tablets"), true);
assert.equal(promptRepeatsUnit("Pack-years", "pack-years"), true);
assert.equal(promptRepeatsUnit("%TBSA", "%TBSA"), true);
assert.equal(promptRepeatsUnit("Enter mL/hr.", "mL/hr"), false);
assert.equal(promptRepeatsUnit("mL per dose", "mL"), false);
assert.equal(promptRepeatsUnit("Total intake (mL)", "mL"), false);
assert.equal(promptRepeatsUnit("", "mL"), false);
// FB01 U7 r2: exact match plus reviewed spellings only; dimensions, prefixes,
// exponents and case-sensitive symbols never merge.
for (const [prompt, unit, same] of [
  ["mm Hg", "mmHg", true], ["mmHg", "mm Hg", true], ["  mL/hr ", "mL/hr", true], ["tablets", "tablet(s)", true],
  ["cm²", "cm", false], ["cm", "cm²", false], ["cm²", "cm2", false], ["µL", "L", false], ["µg/day", "g/day", false],
  ["m", "ms", false], ["ms", "m", false], ["mL", "mL/hr", false], ["mL/hr", "mL/kg/hr", false], ["mg/dL", "mg/dL/hr", false],
  ["mEq/hr", "mEq/L/hr", false], ["ML/HR", "mL/hr", false], ["mg", "mcg", false], ["tablet", "tablets", false], ["mL", "", false],
] as const) {
  assert.equal(promptRepeatsUnit(prompt, unit), same, `promptRepeatsUnit(${JSON.stringify(prompt)}, ${JSON.stringify(unit)})`);
}
// The exact affected blanks (70 standalone + 13 case parts), fixed independently of the predicate.
const expectedOnce: string[] = JSON.parse(readFileSync(join(import.meta.dirname, "fixtures", "u7-unit-once-ids.json"), "utf8"));
assert.equal(expectedOnce.length, 83);
assert.deepEqual([...repeated].sort(), expectedOnce, "blanks that show their unit once");
for (const id of [
  "opus3_iv_potassium_safety_case_01_q3:b1", "gemini_jun05_b_fib_dosage_01:b1", "gemini_jun05_b_fib_dosage_02:b1",
]) assert.ok(expectedOnce.includes(id), `${id} shows its unit once`);
// Accessible name of the input: prompt (+ unit when shown beside it); Chinese only in Always mode; never the reveal caption.
const pair = { prompt: { en: "Rate", zh: "速率" } };
assert.equal(blankAccessibleName(pair, "off"), "Rate");
assert.equal(blankAccessibleName(pair, "on-tap"), "Rate");
assert.equal(blankAccessibleName(pair, "always"), "Rate / 速率");
assert.equal(blankAccessibleName(pair, "on-tap", { en: "mL/hr" }), "Rate (mL/hr)");
assert.equal(blankAccessibleName(pair, "always", { en: "years", zh: "岁" }), "Rate / 速率 (years / 岁)");
assert.equal(blankAccessibleName({ prompt: { en: "mL/hr", zh: "mL/hr" } }, "always"), "mL/hr / mL/hr");
for (const mode of ["off", "on-tap", "always"] as const) assert.ok(!blankAccessibleName(pair, mode, { en: "mL", zh: "毫升" }).includes("需要中文"));
console.log(`prompt repeats unit: ${repeated.length} numeric blanks show the unit once`);
