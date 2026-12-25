// Unit labels beside numeric blanks: every declared unit is classified, and the
// label is display only (grading never reads it).
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import {
  HELD_UNITS, SYMBOL_UNITS, ZH_UNIT_LABELS, ZH_UNIT_LABELS_BY_SLOT, numericUnitLabel,
} from "../../src/numericUnitLabels";

const banksDir = join(import.meta.dirname, "..", "..", "banks");
const slots = new Map<string, string>();
const walk = (node: unknown) => {
  if (Array.isArray(node)) return node.forEach(walk);
  if (!node || typeof node !== "object") return;
  const q = node as Record<string, any>;
  if (q.itemType === "fill_in_blank" && Array.isArray(q.blanks)) {
    for (const b of q.blanks) if (b.numeric?.unit !== undefined) slots.set(`${q.id}:${b.id}`, b.numeric.unit);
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
for (const [slot, zh] of Object.entries(ZH_UNIT_LABELS_BY_SLOT)) {
  assert.ok(slots.has(slot), `slot ${slot} is not a numeric blank`);
  assert.equal(slots.get(slot), "years", `slot ${slot} is a years blank`);
  assert.equal(zh, "岁");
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
