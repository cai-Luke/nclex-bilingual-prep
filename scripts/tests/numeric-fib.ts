// Strict numeric fill-in parsing (owner policy 2026-12-24: "Strict + reviewed EN/ZH units").
//
// 1. Fixed cases: the junk the old parseFloat path credited is rejected; legitimate
//    numbers, grouping, signs, declared units and reviewed EN/ZH aliases pass.
// 2. Bank sweep over every numeric blank: author-listed answers and every in-tolerance
//    number written bare, with the declared unit, with each reviewed alias and with
//    each author-listed unit must still score; a broad junk set must not.
//    Every flip against the old grader is classified, and only junk may flip.
// Set NUMERIC_SWEEP_OUT=<dir> to write the sweep TSV and summary as evidence.
import assert from "node:assert/strict";
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { getCorrectAnswer, parseNumericAnswer, scoreQuestion } from "../../src/grading";
import { NUMERIC_SLOT_ALIASES, NUMERIC_UNIT_ALIASES, normalizeUnit } from "../../src/numericUnits";
import type { FillInBlankQuestion, Question } from "../../src/types";

type Blank = FillInBlankQuestion["blanks"][number];
type NumericBlank = Blank & { numeric: NonNullable<Blank["numeric"]> };

// The pre-policy grader, kept here only to measure flips.
const oldBlankIsCorrect = (blank: Blank, submitted: string) => {
  const norm = (v: string) => v.trim().toLowerCase();
  const textMatch = blank.acceptable?.some((a) => norm(a) === norm(submitted)) ?? false;
  const value = Number.parseFloat(submitted.replace(/,/g, ""));
  const numericMatch =
    blank.numeric !== undefined &&
    Number.isFinite(value) &&
    value >= blank.numeric.value - blank.numeric.tolerance &&
    value <= blank.numeric.value + blank.numeric.tolerance;
  return textMatch || numericMatch;
};

const banksDir = join(import.meta.dirname, "..", "..", "banks");
const blanks: { qid: string; question: FillInBlankQuestion; blank: NumericBlank }[] = [];
const collect = (node: unknown) => {
  if (Array.isArray(node)) return node.forEach(collect);
  if (!node || typeof node !== "object") return;
  const q = node as Record<string, unknown>;
  if (q.itemType === "fill_in_blank" && Array.isArray(q.blanks)) {
    for (const blank of q.blanks as Blank[]) {
      if (blank.numeric) blanks.push({ qid: String(q.id), question: q as unknown as FillInBlankQuestion, blank: blank as NumericBlank });
    }
  }
  for (const value of Object.values(q)) if (value && typeof value === "object") collect(value);
};
for (const file of readdirSync(banksDir).filter((f) => f.endsWith(".json"))) {
  collect(JSON.parse(readFileSync(join(banksDir, file), "utf8")).questions);
}
// FB01 held redesigns (2026-12-27): gap_50_bcc_12 and gap_50_mc_13 became MC, 210 → 208.
assert.equal(blanks.length, 208, "numeric blank count changed; review the sweep");

const score = (question: FillInBlankQuestion, blank: Blank, value: string) =>
  scoreQuestion({ ...question, blanks: [blank] } as Question, { blanks: { [blank.id]: value } }).earned === 1;

const byId = new Map(blanks.map((b) => [`${b.qid}:${b.blank.id}`, b]));
// gap_50_bcc_12 was redesigned as MC in the FB01 held-item batch (2026-12-27). Its
// pre-redesign blank (key 300, tolerance 0, author-listed units only) stays here as a
// frozen grader fixture so the strict-parser cases below keep their coverage.
const FROZEN_BCC_12 = {"id": "gap_50_bcc_12", "itemType": "fill_in_blank", "stem": {"en": "A nurse performs a bladder scan on a post-operative client who has been unable to void for 6 hours. According to institutional protocol, urinary catheterization is indicated if the bladder scan reveals a residual urine volume of ____ mL or greater.", "zh": "护士对一名术后 6 小时内无法排尿的患者进行膀胱扫描。根据机构规程，如果膀胱扫描显示残余尿量达到 ____ 毫升或以上，则需要进行导尿。"}, "blanks": [{"id": "b1", "prompt": {"en": "mL", "zh": "毫升"}, "acceptable": ["300", "300 mL", "300毫升", "300ml"], "numeric": {"value": 300, "tolerance": 0}}]} as unknown as FillInBlankQuestion;
// Kept out of byId so the bank-wide loops below still cover only live bank blanks.
const frozenById = new Map<string, (typeof blanks)[number]>();
if (!byId.has("gap_50_bcc_12:b1")) {
  frozenById.set("gap_50_bcc_12:b1", { qid: "gap_50_bcc_12", question: FROZEN_BCC_12, blank: FROZEN_BCC_12.blanks[0] as NumericBlank });
}
const fixed = (key: string, cases: [string, boolean][]) => {
  const entry = byId.get(key) ?? frozenById.get(key);
  assert.ok(entry, `fixture ${key} missing`);
  for (const [input, expected] of cases) {
    assert.equal(score(entry.question, entry.blank, input), expected, `${key} ${JSON.stringify(input)}`);
  }
};

// gap_50_bcc_12: key 300 mL, tolerance 0 (spec §1 table).
fixed("gap_50_bcc_12:b1", [
  ["300", true], ["300.0", true], [" 300 ", true], ["+300", true],
  ["300 mL", true], ["300ml", true], ["300毫升", true], ["300 ML", true], ["300 m L", true],
  // No declared unit here: only the units the author wrote beside 300 apply, so the
  // reviewed mL aliases do not (item-specific policy).
  ["300 milliliters", false],
  ["300xyz", false], ["300!!!", false], ["300abc mL", false],
  ["300–400", false], ["300-400", false], ["300 300", false], ["300/2", false], ["300:15", false],
  ["3,00", false], ["30,0", false], ["3,,00", false], ["300,5", false], [",300", false], ["300,", false],
  ["300 kg", false], ["300 mL/hr", false], ["300 L", false],
  ["3e2", false], [".3e3", false], ["0x12C", false], ["Infinity", false], ["300.", false],
  ["", false], ["   ", false], ["mL", false], ["−300", false],
  ["299.9", false], ["3000", false], ["３００", false],
]);
// gemini_jun05_a_fib_peds_calc_58: key 4.7 mL, tolerance 0.05.
fixed("gemini_jun05_a_fib_peds_calc_58:b1", [
  ["4.7", true], ["4.69", true], ["4.6875", true], ["4.65", true], ["4.75", true], [".47e1", false],
  ["4.7 mL", true], ["4.7mL", true], ["4.7 ml", true], ["4.7 毫升", true], ["4.69 mL", true],
  ["4.7xyz", false], ["4.7.1", false], ["4.7-5", false], ["4,7", false], ["4.751", false], ["4.7 mg", false],
]);
// gen_psi_batch2_05: lithium trough, 12 h, tolerance 0 (existing FB01 D cases stay as they were).
fixed("gen_psi_batch2_05:b1", [
  ["12", true], ["12.0", true], [" 12.00 ", true], ["12 h", true], ["12h", true], ["12 hours", true],
  ["12 hr", true], ["12 小时", true], ["12个小时", true],
  ["11", false], ["13", false], ["11.99", false], ["12.01", false], ["0.6", false], ["1.2", false],
  ["", false], ["   ", false], ["12xyz", false], ["12-24", false], ["12 minutes", false], ["12 days", false],
  ["12 mEq/L", false], ["12:00", false],
]);
{
  const lithium = byId.get("gen_psi_batch2_05:b1")!;
  assert.deepEqual(getCorrectAnswer(lithium.question as Question), { blanks: { b1: "12" } });
}

// parseNumericAnswer: grouping and sign grammar, independent of any unit.
{
  const bare = { id: "b", prompt: { en: "", zh: "" }, numeric: { value: 0, tolerance: 0 } } as Blank;
  const parse = (v: string) => parseNumericAnswer(bare, v);
  for (const [input, expected] of [
    ["1,000", 1000], ["12,345.5", 12345.5], ["-1,180", -1180], ["+580", 580], [".5", 0.5], ["-.5", -0.5],
    ["0", 0], ["007", 7],
  ] as [string, number][]) assert.equal(parse(input), expected, `parse ${input}`);
  for (const input of [
    "1,00", "1,0000", "10,00,000", "1,,000", ",100", "100,", "1.000,5", "1 000", "1_000", "1e3", "0x10", "0b1",
    "Infinity", "NaN", "", " ", "+", "-", ".", "1.", "1..2", "--1", "+-1", "１２", "1 mL",
  ]) assert.equal(parse(input), undefined, `parse ${JSON.stringify(input)}`);
}

// Alias table: every alias belongs to the unit it is filed under (no conversion).
for (const [unit, aliases] of NUMERIC_UNIT_ALIASES) {
  assert.ok(aliases.has(unit), `alias set for ${unit} includes itself`);
  for (const alias of aliases) assert.equal(alias, normalizeUnit(alias), `alias ${alias} is normalized`);
}
const declared = new Set(blanks.map((b) => b.blank.numeric.unit).filter((u): u is string => !!u).map(normalizeUnit));
const uncovered = [...declared].filter((u) => !NUMERIC_UNIT_ALIASES.has(u) && !["unitless", "time"].includes(u));
assert.deepEqual(uncovered, [], "declared units without a reviewed alias entry");

// ---- Independent regression cases (hand-written, not derived from the alias table) ----
// Review of 35d6ba51 (WORKASAURUS-PR216-REVIEW-2026-12-24): dietary Calories and age 岁.
const scoreSlot = (key: string, input: string) => {
  const entry = byId.get(key);
  assert.ok(entry, `fixture ${key} missing`);
  return scoreQuestion(entry.question as Question, { blanks: { [entry.blank.id]: input } }).earned >= 1;
};
const slotCases = (key: string, cases: [string, boolean][]) => {
  for (const [input, expected] of cases) assert.equal(scoreSlot(key, input), expected, `${key} ${JSON.stringify(input)}`);
};
// Dietary Calories (nutrition-label Calorie = kcal): same number, either spelling.
const dietary = (key: string, n: string, wrong: string) =>
  slotCases(key, [
    [n, true], [`${n} kcal`, true], [`${n}kcal`, true], [`${n} Kcal`, true], [`${n} kilocalories`, true],
    [`${n} calories`, true], [`${n} Calories`, true], [`${n} cal`, true], [`${n} calorie`, true],
    [`${n} 千卡`, true], [`${n}千卡`, true], [`${n} 大卡`, true], [`${n}大卡`, true], [`${n} 卡路里`, true],
    // No conversion: a kJ figure, a small-calorie magnitude or another energy unit is wrong.
    [`${n} kJ`, false], [`${n} 千焦`, false], [`${wrong} cal`, false], [`${n}000 cal`, false], [`${n} J`, false],
    [`${n} g`, false], [`${n} 卡`, false], [`${n} kcalxyz`, false],
  ]);
dietary("gemini_b5_01:b1", "80", "334.7");
dietary("gemini_b5_04:b1", "90", "376.6");
dietary("gemini_c4_02:b1", "190", "795");
dietary("gpt_canonical_fib_calorie_intake_122:b1", "450", "1883");
// A calories/kcal blank outside the four reviewed items keeps its strict table.
assert.ok(!NUMERIC_UNIT_ALIASES.get("calories")!.has("kcal"), "global calories must not alias kcal");
assert.ok(!NUMERIC_UNIT_ALIASES.get("kcal")!.has("calories"), "global kcal must not alias calories");
// Ages take 岁 on the five reviewed age blanks; durations and intervals do not.
const age = (key: string, n: string) =>
  slotCases(key, [[n, true], [`${n} years`, true], [`${n} 岁`, true], [`${n}岁`, true], [`${n} 周岁`, true], [`${n} 年`, true], [`${n} 月`, false]]);
age("gpt_gap_2026_06_10_b_fib_mammography_screening_06:b1", "40");
age("gpt_gap_2026_06_10_b_fib_lung_screening_07:b1", "50");
age("gpt_gap_jun11_fib_colorectal_screening_01:b1", "45");
age("gpt_gap_jun11_fib_cervical_screening_02:b1", "21");
age("gpt_gap_jun11_fib_lung_cancer_screening_03:b2", "80");
const duration = (key: string, n: string) =>
  slotCases(key, [[n, true], [`${n} years`, true], [`${n} yr`, true], [`${n} 年`, true], [`${n}年`, true], [`${n} 岁`, false], [`${n}岁`, false], [`${n} 周岁`, false]]);
duration("gpt_gap_2026_06_10_b_fib_mammography_screening_06:b2", "2");
duration("gpt_gap_2026_06_10_b_fib_lung_screening_07:b3", "15");
duration("gpt_gap_jun11_fib_colorectal_screening_01:b2", "10");
duration("gpt_gap_jun11_fib_cervical_screening_02:b2", "3");
// Author words still score through the exact-text path.
// Combined #216/#217 review (WORKASAURUS-PR216-217-COMBINED-SUFFIX-REVIEW-2026-12-25): the PCA
// demand blank shows 次 in Chinese, so 次 grades there and only there.
slotCases("dev_pca_lockout_max_demands_01:b1", [
  ["7", true], ["7次", true], ["7 次", true], ["7 doses", true], ["7剂", true],
  ["8次", false], ["8 次", false], ["7 次数", false], ["7 times", false], ["7 hours", false],
]);
{
  // 次 stays rejected on every other numeric blank, whatever its declared unit.
  let otherDoses = 0;
  for (const [slot, entry] of byId) {
    if (slot === "dev_pca_lockout_max_demands_01:b1") continue;
    const n = String(entry.blank.numeric.value);
    assert.equal(score(entry.question, entry.blank, `${n} 次`), false, `${slot}: 次 must not grade outside the PCA slot`);
    otherDoses++;
  }
  assert.equal(otherDoses, blanks.length - 1);
  console.log(`次 rejected on all ${otherDoses} other numeric blanks`);
}
slotCases("gpt_gap_2026_06_10_b_fib_mammography_screening_06:b2", [["every 2 years", true], ["biennial", true], ["two", true]]);
slotCases("gpt_gap_2026_06_10_b_fib_mammography_screening_06:b1", [["age 40", true], ["40 years", true]]);
// Points: 分 is points, never minutes.
{
  const pts = blanks.find((b) => b.blank.numeric.unit && normalizeUnit(b.blank.numeric.unit) === "points");
  assert.ok(pts, "a points blank exists");
  const n = String(pts.blank.numeric.value);
  slotCases(`${pts.qid}:${pts.blank.id}`, [[`${n} 分`, true], [`${n} points`, true], [`${n} 分钟`, false], [`${n} min`, false]]);
}
// A "time" blank takes no declared-unit alias, but the author's own "1125 hours" still applies.
{
  const clock = blanks.find((b) => b.blank.numeric.unit === "time" && b.blank.numeric.value === 1125);
  assert.ok(clock, "the 1125 clock-time blank exists");
  slotCases(`${clock.qid}:${clock.blank.id}`, [
    ["1125", true], ["11:25", true], ["11:25 AM", true], ["1125 hours", true], ["1125.0 hours", true], ["1125 Hours", true],
    ["1125 hr", false], ["1125 h", false], ["1125 小时", false], ["1125 time", false], ["1125xyz", false], ["1126", false],
  ]);
}
// Every reviewed slot names a real numeric blank with the expected declared unit.
for (const slot of NUMERIC_SLOT_ALIASES.keys()) {
  const entry = byId.get(slot);
  assert.ok(entry, `slot ${slot} is not a numeric blank`);
  assert.ok(["calories", "kcal", "years", "doses"].includes(normalizeUnit(entry.blank.numeric.unit ?? "")), `slot ${slot} unit`);
}
assert.equal(NUMERIC_SLOT_ALIASES.size, 10, "reviewed slot count changed; review it");


// ---- Bank sweep ----
const fmt = (n: number) => String(Number(n.toPrecision(12)));
const grouped = (n: number) => {
  const [int, frac] = fmt(Math.abs(n)).split(".");
  const g = int.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return `${n < 0 ? "-" : ""}${g}${frac ? "." + frac : ""}`;
};
const NUM_THEN_UNIT = /^([+-]?(?:\d{1,3}(?:,\d{3})+|\d+)(?:\.\d+)?|[+-]?\.\d+)\s*(.*)$/;
const authorUnits = (blank: Blank) =>
  (blank.acceptable ?? [])
    .map((a) => NUM_THEN_UNIT.exec(a.trim())?.[2] ?? "")
    .filter((s) => s && /^[\p{L}%°]/u.test(s.normalize("NFKC")) && !/\d/.test(s.normalize("NFKC")));
const CJK = /[\u3400-\u9fff]/u;

type Row = { qid: string; blank: string; unit: string; kind: string; input: string; old: boolean; next: boolean };
const rows: Row[] = [];
for (const { qid, question, blank } of blanks) {
  const { value, tolerance, unit } = blank.numeric;
  const add = (kind: string, input: string) =>
    rows.push({
      qid, blank: blank.id, unit: unit ?? "", kind, input,
      old: oldBlankIsCorrect(blank, input), next: score(question, blank, input),
    });
  for (const a of blank.acceptable ?? []) add("author", a);
  // Tolerance edges are probed separately: the float comparison (unchanged) can
  // miss an exact edge such as 4.7 - 0.1, under the old grader and the new one alike.
  const numbers = new Map([[fmt(value), ""]]);
  if (Math.abs(value) >= 1000) numbers.set(grouped(value), "");
  if (tolerance > 0) for (const n of [value - tolerance, value + tolerance]) numbers.set(fmt(n), "-edge");
  const aliases = unit ? [...(NUMERIC_UNIT_ALIASES.get(normalizeUnit(unit)) ?? [normalizeUnit(unit)])] : [];
  const unitless = unit !== undefined && ["unitless", "time"].includes(normalizeUnit(unit));
  const units = new Set([...(unit && !unitless ? [unit] : []), ...authorUnits(blank)]);
  for (const [n, edge] of numbers) {
    add("bare" + edge, n);
    if (value > 0) add("bare" + edge, `+${n}`);
    for (const u of units) {
      add("declared-or-author" + edge, `${n} ${u}`);
      add("declared-or-author" + edge, `${n}${u}`);
      add("declared-or-author" + edge, `${n} ${u.toUpperCase()}`);
    }
    for (const a of unitless ? [] : aliases) add((CJK.test(a) ? "alias-zh" : "alias-en") + edge, `${n} ${a}`);
    for (const a of NUMERIC_SLOT_ALIASES.get(`${qid}:${blank.id}`) ?? []) add("alias-slot" + edge, `${n} ${a}`);
  }
  const v = fmt(value);
  const wrongUnit = unit && /kg|^l$/i.test(unit) ? "mL" : "kg";
  for (const junk of [
    `${v}xyz`, `${v}!!!`, `${v}-${v}9`, `${v}–${v}9`, `${v} ${v}`, `${v}/2`, `${v}:15`, `${v}e2`,
    `${v} ${wrongUnit}`, `${v}abc ${unit ?? "mL"}`, `${v} per`, `${v}?`, `${v}..`, `${v}.5.5`,
  ]) add("junk", junk);
  if (Math.abs(value) >= 10) {
    const digits = fmt(Math.abs(value)).replace(".", "");
    add("junk-grouping", `${digits.slice(0, 1)},,${digits.slice(1)}`);
    add("junk-grouping", `${digits.slice(0, -1)},${digits.slice(-1)}`);
  }
  for (const junk of ["", " ", "0x1F", "Infinity", "NaN", "e", "--" + v]) add("junk-format", junk);
}

const flips = rows.filter((r) => r.old !== r.next);
const baseKinds = ["author", "bare", "declared-or-author", "alias-en", "alias-zh", "alias-slot"];
const legitKinds = new Set([...baseKinds, ...baseKinds.map((k) => k + "-edge")]);
const legitDrops = flips.filter((r) => legitKinds.has(r.kind) && !r.next);
const junkGains = rows.filter((r) => r.kind.startsWith("junk") && r.next);
// Every legitimate form must score, except a tolerance edge the old grader also missed.
const legitMisses = rows.filter((r) => legitKinds.has(r.kind) && !r.next && !(r.kind.endsWith("-edge") && !r.old));
const edgeMissesBothGraders = rows.filter((r) => r.kind.endsWith("-edge") && !r.next && !r.old);
const summary = {
  numericBlanks: blanks.length,
  probes: rows.length,
  byKind: Object.fromEntries(
    [...new Set(rows.map((r) => r.kind))].map((k) => {
      const set = rows.filter((r) => r.kind === k);
      return [k, { probes: set.length, oldCredited: set.filter((r) => r.old).length, newCredited: set.filter((r) => r.next).length }];
    }),
  ),
  flips: flips.length,
  flipsToReject: flips.filter((r) => !r.next).length,
  flipsToCredit: flips.filter((r) => r.next).length,
  legitDrops: legitDrops.length,
  legitMisses: legitMisses.length,
  edgeMissesBothGraders: edgeMissesBothGraders.map((r) => `${r.qid}:${r.blank} ${r.input}`),
  junkCredited: junkGains.length,
};

if (process.env.NUMERIC_SWEEP_OUT) {
  const out = process.env.NUMERIC_SWEEP_OUT;
  mkdirSync(out, { recursive: true });
  const tsv = (list: Row[]) =>
    ["qid\tblank\tunit\tkind\tinput\told\tnew", ...list.map((r) => [r.qid, r.blank, r.unit, r.kind, JSON.stringify(r.input), r.old ? 1 : 0, r.next ? 1 : 0].join("\t"))].join("\n") + "\n";
  writeFileSync(join(out, "numeric-sweep.tsv"), tsv(rows));
  writeFileSync(join(out, "numeric-sweep-flips.tsv"), tsv(flips));
  writeFileSync(join(out, "numeric-sweep-summary.json"), JSON.stringify(summary, null, 2) + "\n");
}

assert.deepEqual(legitMisses.map((r) => `${r.qid}:${r.blank} ${JSON.stringify(r.input)}`), [], "legitimate answers rejected");
assert.deepEqual(junkGains.map((r) => `${r.qid}:${r.blank} ${JSON.stringify(r.input)}`), [], "junk credited");
assert.ok(flips.every((r) => !r.next || legitKinds.has(r.kind)), "a flip to credit must be a legitimate form");

console.log(
  `numeric fill-in tests passed: ${blanks.length} numeric blanks, ${rows.length} probes, ` +
    `${summary.flipsToReject} junk flips to 0, ${summary.flipsToCredit} legitimate flips to 1, 0 legitimate drops`,
);
