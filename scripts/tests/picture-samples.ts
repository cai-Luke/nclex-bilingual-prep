import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { importQuestionsFromText } from "../../src/bankImport";
import { validateBankObject } from "../../src/schema";
import type { QuestionVisual } from "../../src/types";
import { getVisual, listVisualKinds, type VisualKindModule } from "../../src/visuals/registry";
import { rhythmClasses, rhythmStripModule } from "../../src/visuals/kinds/rhythmStrip";
import { chestDrain, describeDrain, drains, renderStoryboard } from "../../src/visuals/prototypes/chestDrain";
import { describeSetup, equipmentSetup, setups } from "../../src/visuals/prototypes/equipmentSetup";
import { comparisonStrip, renderStripPreview, stripOptions, validateStripPreview } from "../../src/visuals/prototypes/rhythmStripPreview";
import { typedBaselineCase } from "./typed-baseline-fixture";

const checkPrototype = <T extends { kind: string }>(module: VisualKindModule<T>) => {
  assert.equal(getVisual(module.kind), undefined);
  assert(!listVisualKinds().includes(module.kind));
  for (const spec of module.fixtures.valid) {
    assert.deepEqual(module.validate(spec), []);
    const svg = module.renderSvg(spec);
    assert.match(svg, /^<svg .*<\/svg>$/s);
    assert.doesNotMatch(svg, /NaN|undefined|Infinity|<script|<image/);
    assert.equal(module.renderSvg(spec), svg);
  }
  for (const { spec, expectCode } of module.fixtures.invalid) {
    assert(module.validate(spec as T).some(e => e.code === expectCode), expectCode);
  }
};
checkPrototype(chestDrain);
checkPrototype(equipmentSetup);

// Compare the well interiors, including the drawn levels and graduations.
const wells = (s: typeof drains[number]) =>
  [...chestDrain.renderSvg(s).matchAll(/<svg x="2" y="44"[^>]*>(.*?)<\/svg>/gs)].map(m => m[1]);
const [control, seal, collection] = wells(drains[0]);
assert.match(control, /M0 54h132/); // 146 - 20 * 4.6
assert.match(seal, /translate\(0 88\)/); // 146 - 2 * 29
assert.match(collection, /M0 104h132/); // 154 - 200 * .25
const changed = wells({ ...drains[0], suctionControlCm: 10, waterSealCm: 1, drainageMl: 400 });
assert.match(changed[0], /M0 100h132/);
assert.match(changed[1], /translate\(0 117\)/);
assert.match(changed[2], /M0 54h132/);
assert(!control.includes("<animate"));
assert(wells({ ...drains[0], suctionOn: true })[0].includes("<animate"));
assert.equal(wells({ ...drains[0], suctionOn: true })[1], seal);

for (const [i, s] of drains.entries()) {
  assert.equal(s.suctionOn, false);
  const [left, middle, right] = wells(s);
  assert.equal(left, control);
  assert.equal(right, collection);
  assert.equal(middle.includes("<animateTransform"), i === 1 || i === 2);
  assert.equal(middle.includes("<circle"), i >= 2);
  const { en, zh } = describeDrain(s);
  assert.match(zh, /水封室/);
  assert.doesNotMatch(en + zh, /tidaling|bubbling|air leak|occlu|漏气|堵塞/i);
  const board = renderStoryboard(s);
  assert.equal(renderStoryboard(s), board);
  assert(!board.includes("<animate"));
  assert.deepEqual([...board.matchAll(/<text [^>]*>(.*?)<\/text>/g)].map(m => m[1]), ["0 s", "1 s", "2 s", "3 s", "4 s"]);
  const frames = [...board.matchAll(/<svg x="2"[^>]*>(.*?)<\/svg>/gs)].map(m => m[1]);
  assert.equal(frames.length, 5);
  for (const [stillAtSec, frame] of frames.entries()) {
    const still = chestDrain.renderSvg(s, { stillAtSec });
    assert(!still.includes("<animate"));
    assert(still.includes(frame));
  }
  assert.deepEqual(frames.map(f => f.includes("<circle")), i === 2
    ? [false, true, true, false, false] : Array(5).fill(i === 3));
  if (i === 0) assert.equal(new Set(frames).size, 1);
  if (i === 2) {
    // At first release the tube is clear to its end, refilling only in the gap.
    const levels = [0, 0.4, 1, 1.6, 2.2, 2.8, 3.5].map(stillAtSec =>
      Number([...chestDrain.renderSvg(s, { stillAtSec }).matchAll(/translate\(0 ([\d.]+)\)/g)][1][1]));
    assert.deepEqual(levels, [88, 146, 146, 146, 117, 88, 88]);
  }
  if (i === 3) assert(!middle.includes('x="15" width="22"'));
  if (i === 1) {
    assert.deepEqual(frames.map(f => Number([...f.matchAll(/translate\(0 ([\d.]+)\)/g)][1][1])), [88, 73.5, 59, 73.5, 88]);
  }
}

for (const [module, s] of [[chestDrain, drains[0]], [equipmentSetup, setups[0]]] as const) {
  assert.doesNotMatch(module.renderSvg(s as never), /\p{Script=Han}/u);
  const svg = module.renderSvg(s as never, { bilingual: true });
  assert.match(svg, /lang="zh-Hans"/);
  assert.doesNotMatch(svg, /aria-label="[^"]*\p{Script=Han}/u);
}

// Measure hang points and actual liquid surfaces. The primary clamp is
// downstream of the single pump. The secondary joins below the valve.
for (const s of equipmentSetup.fixtures.valid) {
  const svg = equipmentSetup.renderSvg(s);
  const surfaces = [...svg.matchAll(/translate\((114|300) (\d+)\)">\s*<path d="M0 [^]*?<path d="M-\d+ (\d+)H\d+V/g)]
    .map(m => Number(m[2]) + Number(m[3]));
  assert.equal(surfaces.length, 2);
  assert.equal(Math.sign(surfaces[1] - surfaces[0]), { higher: -1, lower: 1, level: 0 }[s.secondaryHeight]);
  assert.equal((svg.match(/width="24" height="42"/g) ?? []).length, 2);
  assert.match(svg, /M114 \d+V653/);
  assert.match(svg, /M300 \d+V406C300 450 189 408 132 449/);
  assert.match(svg, /M107 401L100 408/); // valve
  assert.match(svg, /M107 442H121V448L138 435/); // Y-site
  assert.match(svg, /M114 486V562/); // pump channel
  const description = describeSetup(s);
  assert.match(description.zh, /滚轮夹/);
  assert.doesNotMatch(svg, /wrong|error|correct|must|错误|正确|应该/i);
}
for (const primaryClamp of ["open", "closed"] as const) {
  for (const secondaryClamp of ["open", "closed"] as const) {
    const spec = { ...setups[0], primaryClamp, secondaryClamp };
    assert.deepEqual(equipmentSetup.validate(spec), []);
    const svg = equipmentSetup.renderSvg(spec);
    const wheels = [...svg.matchAll(/translate\((18 -16|9 16)\)/g)].map(m => m[1]);
    assert.deepEqual(wheels, [secondaryClamp, primaryClamp].map(s => s === "open" ? "18 -16" : "9 16"));
  }
}
assert.deepEqual(setups[1], { ...setups[0], secondaryHeight: "higher" });
assert.equal(setups[0].secondaryHeight, "lower");
assert.equal(setups[0].primaryClamp, "open");
assert.equal(setups[0].secondaryClamp, "open");

// The calibration path is 1 mV. Measure from the isoelectric Q onset to
// the first flat segment after S on every drawn beat, without data-* hints.
const points = (svg: string) => /<polyline points="([^"]+)"/.exec(svg)![1].split(" ").map(p => p.split(",").map(Number));
const [raised, normal] = stripOptions.map(options => renderStripPreview(comparisonStrip, options));
const pulse = Number(/<path d="M [\d.]+ [\d.]+ h [\d.]+ v -([\d.]+)/.exec(raised)![1]);
assert.equal(pulse, 60);
assert.match(raised, />II<\/text>/);
assert.doesNotMatch(raised + normal, /elevation|STEMI|infarct|抬高|梗死/i);
const a = points(raised);
const b = points(normal);
assert.deepEqual(a.map(([x]) => x), b.map(([x]) => x));
const baseline = a[0][1];
const peaks = a.flatMap(([, y], i) => y === baseline - pulse ? [i] : []);
assert.equal(peaks.length, 4);
for (const [n, r] of peaks.entries()) {
  const q = r - 2;
  const j = r + 2;
  const nextQ: number = n === peaks.length - 1 ? a.length - 1 : peaks[n + 1] - 2;
  assert.equal(a[q][1], baseline);
  assert.equal(a[j][0] - a[q][0], 12); // 80 ms at 25 mm/s, 6 units/mm
  assert.equal(a[q][1] - a[j][1], 2 * (pulse / 10));
  assert.equal(a[j + 1][1], a[j][1]);
  assert.equal(b[j][1], baseline);
  assert.equal(b[j + 1][1], baseline);
  const t: number = a.slice(j + 2, nextQ).reduce((peak, [, y], i) => y < a[peak][1] ? j + 2 + i : peak, j + 2);
  assert(a[t][1] < a[j][1] - 6);
  assert.deepEqual(a.slice(t, nextQ), b.slice(t, nextQ));
  assert.deepEqual(a.slice(q, j), b.slice(q, j));
  assert(a.slice(t, nextQ).some(([, y]) => y === baseline));
  if (n) assert(Math.abs(a[r][0] - a[peaks[n - 1]][0] - 120) < 1e-9); // 75 bpm
}
for (const rhythm of rhythmClasses.filter(r => r !== "sinus")) {
  assert(validateStripPreview({ ...comparisonStrip, rhythm }, { stOffsetMv: 0 }).some(e => e.code === "unsupported_beat"));
}
for (const stOffsetMv of [NaN, Infinity, -Infinity, 0.201, -0.201, "0.2" as unknown as number]) {
  assert.throws(() => renderStripPreview(comparisonStrip, { stOffsetMv }), RangeError);
}
assert.throws(() => renderStripPreview(comparisonStrip, { lead: "<script>" as "II" }), RangeError);
for (const patch of [
  { pacer: rhythmStripModule.fixtures.valid.find(s => s.pacer)!.pacer }, { qrsSec: 0.12 },
  { qtSec: 0.19 }, { prSec: 0.06 }, { rateBpm: 140 }, { qtSec: 0.7, rateBpm: 100 },
]) {
  assert.throws(() => renderStripPreview({ ...comparisonStrip, ...patch }, stripOptions[0]), RangeError);
}
for (const rateBpm of [20, 67, 100]) {
  for (const stOffsetMv of [-0.2, 0, 0.2]) {
    const trace = points(renderStripPreview({ ...comparisonStrip, qrsSec: 0.1, rateBpm }, { stOffsetMv }));
    assert(trace.every(([x, y], i) => y > 0 && y < 186 && x >= 72 && x <= 522 && (!i || x > trace[i - 1][0])));
    assert.equal(trace.at(-1)![1], baseline);
  }
}
for (const spec of rhythmStripModule.fixtures.valid) {
  assert.equal(renderStripPreview(spec), rhythmStripModule.renderSvg(spec));
}
const legacy = rhythmStripModule.renderSvg(comparisonStrip);
for (const lead of ["I", "II", "III"] as const) {
  const labelled = renderStripPreview(comparisonStrip, { lead });
  assert(labelled.includes(`>${lead}</text>`));
  assert.deepEqual(points(labelled), points(legacy));
}

// Exercise the actual learner importer on every carrier, using in-memory
// copies only. No prototype is a QuestionVisual, even in a rationale.
const original = JSON.parse(readFileSync("banks/visual-canonical.json", "utf8")).questions[0];
const upload = (q: unknown) => importQuestionsFromText(JSON.stringify([q]), new Set(), "picture test");
for (const visual of [drains[0], setups[0]]) {
  const contexts = (v: unknown) => {
    const q = structuredClone(original);
    const container = typedBaselineCase();
    const { caseStudy } = container;
    const part = { ...q, id: "embedded" };
    const rationale = { ...q.rationale, visuals: [v] };
    return [
      { ...q, visual: v }, { ...q, rationale },
      { ...container, caseStudy: { ...caseStudy, questions: [{ ...part, visual: v }, caseStudy.questions[1]] } },
      { ...container, caseStudy: { ...caseStudy, questions: [{ ...part, rationale }, caseStudy.questions[1]] } },
      { ...container, caseStudy: { ...caseStudy, exhibits: [{ ...caseStudy.exhibits[0], visual: v }] } },
      { ...container, caseStudy: { ...caseStudy, stages: [{ ...caseStudy.stages![0], exhibits: [{ ...caseStudy.stages![0].exhibits[0], visual: v }] }] } },
    ];
  };
  for (const control of contexts(comparisonStrip)) { const { summary } = upload(control); assert.equal(summary.imported, 1, JSON.stringify(summary.skipped)); }
  for (const q of contexts(visual)) {
    const { records, summary } = upload(q);
    assert.equal(records.length, 0);
    assert(summary.skipped[0].reasons.some(r => r.includes(".kind is invalid")));
    assert.equal(validateBankObject([q]).ok, false);
  }
}

const extraFields = { ...original, visual: { ...comparisonStrip, ...stripOptions[0] } };
const strict = validateBankObject([extraFields], { rejectUnknownKeys: true });
assert(!strict.ok && strict.reasons.some(r => r.includes("stOffsetMv")) && strict.reasons.some(r => r.includes("lead")));
// The permissive importer ignores unknown options, and the registered
// renderer only takes its normal bank input.
const imported: QuestionVisual = upload(extraFields).records[0].question.visual!;
assert(imported.kind === "rhythm_strip");
assert.equal(rhythmStripModule.renderSvg(imported), rhythmStripModule.renderSvg(comparisonStrip));
console.log("Picture samples: prototype geometry, animation frames, ECG calibration and import boundaries passed.");
