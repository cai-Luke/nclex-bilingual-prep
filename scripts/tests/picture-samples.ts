import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { importQuestionsFromText, toExportEnvelope } from "../../src/bankImport";
import { schemaVersionAtLeast, validateBankObject, supportedSchemaVersions } from "../../src/schema";
import type { Question, QuestionVisual } from "../../src/types";
import { getVisual, listVisualKinds, type VisualKindModule } from "../../src/visuals/registry";
import { rhythmClasses, rhythmStripModule, type RhythmStripVisual } from "../../src/visuals/kinds/rhythmStrip";
import { chestDrain, describeDrain, drains, renderStoryboard } from "../../src/visuals/kinds/chest_drain";
import { describeSetup, equipmentSetup, equipmentPairs, setups } from "../../src/visuals/kinds/equipment_setup";
import { fundalPosition, positions } from "../../src/visuals/kinds/fundal_position";
import { burnSamples } from "../../src/visuals/kinds/burn_map";
import { monitorSamples } from "../../src/visuals/kinds/fetal_monitoring";
import { glucoseSamples } from "../../src/visuals/kinds/lab_trend";
import { airSamples, clinicalScene, rulerSamples } from "../../src/visuals/kinds/clinical_scene";
import { typedBaselineCase } from "./typed-baseline-fixture";

const checkRegistered = <T extends { kind: string }>(module: VisualKindModule<T>) => {
  assert.equal(getVisual(module.kind), module);
  assert(listVisualKinds().includes(module.kind));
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
checkRegistered(chestDrain);
checkRegistered(equipmentSetup);
checkRegistered(fundalPosition);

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
  if (s.equipment !== "iv_piggyback") continue;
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

const comparisonStrip: RhythmStripVisual = { kind: "rhythm_strip", rhythm: "sinus", rateBpm: 75, durationSec: 3 };
const stripOptions = [{ lead: "II", stOffsetMv: 0.2 }, { lead: "II", stOffsetMv: 0 }] as const;
const drawStrip = (strip: RhythmStripVisual, fields: Partial<RhythmStripVisual> = {}) =>
  rhythmStripModule.renderSvg({ ...strip, ...fields });

// The calibration path is 1 mV. Measure from the isoelectric Q onset to
// the first flat segment after S on every drawn beat, without data-* hints.
const points = (svg: string) => /<polyline points="([^"]+)"/.exec(svg)![1].split(" ").map(p => p.split(",").map(Number));
const [raised, normal] = stripOptions.map(options => drawStrip(comparisonStrip, options));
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
  assert(rhythmStripModule.validate({ ...comparisonStrip, rhythm, stOffsetMv: 0 }).some(e => e.code === "unsupported_beat"));
}
for (const stOffsetMv of [NaN, Infinity, -Infinity, 0.201, -0.201, "0.2" as unknown as number]) {
  assert.throws(() => drawStrip(comparisonStrip, { stOffsetMv }), RangeError);
}
assert.throws(() => drawStrip(comparisonStrip, { lead: "<script>" as "II" }), RangeError);
for (const patch of [
  { pacer: rhythmStripModule.fixtures.valid.find(s => s.pacer)!.pacer }, { qrsSec: 0.12 },
  { qtSec: 0.19 }, { prSec: 0.06 }, { rateBpm: 140 }, { qtSec: 0.7, rateBpm: 100 },
]) {
  assert.throws(() => drawStrip({ ...comparisonStrip, ...patch }, stripOptions[0]), RangeError);
}
for (const rateBpm of [20, 67, 100]) {
  for (const stOffsetMv of [-0.2, 0, 0.2]) {
    const trace = points(drawStrip({ ...comparisonStrip, qrsSec: 0.1, rateBpm }, { stOffsetMv }));
    assert(trace.every(([x, y], i) => y > 0 && y < 186 && x >= 72 && x <= 522 && (!i || x > trace[i - 1][0])));
    assert.equal(trace.at(-1)![1], baseline);
  }
}
// Independent oracle from all nine original fixtures at 37f0308a.
assert.equal(createHash("sha256").update(rhythmStripModule.fixtures.valid.slice(0, 9)
  .map(spec => rhythmStripModule.renderSvg(spec)).join("\n")).digest("hex"),
  "dd4e90cd1b07d807dd3f5f7de5a55b6152d0bdfad726c2e9de4219ff74c88378");
const legacy = rhythmStripModule.renderSvg(comparisonStrip);
for (const lead of ["I", "II", "III"] as const) {
  const labelled = drawStrip(comparisonStrip, { lead });
  assert(labelled.includes(`>${lead}</text>`));
  assert.deepEqual(points(labelled), points(legacy));
}

// Sample the drawn polyline in calibrated coordinates on every beat.
// A flat T, U and following P must have distinct peaks separated by TP.
// A peaked T has a symmetric 120 ms base and a single 9 mm summit.
for (const tWave of ["flat_with_u", "peaked"] as const) {
  for (const bpm of [60, 67, 75, 81, 82, 90]) {
    const strip = { ...comparisonStrip, tWave, rateBpm: bpm, durationSec: 6 };
    if (tWave === "flat_with_u" && bpm > 81) {
      assert(rhythmStripModule.validate(strip).some(e => e.code === "insufficient_space"));
      continue;
    }
    const trace = points(drawStrip(strip));
    const rises: number[][] = trace.map(([x, y]) => [x, (baseline - y) / (pulse / 10)]);
    const spikes = rises.flatMap(([, h], i) => h === 10 ? [i] : []);
    assert(spikes.length >= 5);
    for (const [n, r] of spikes.entries()) {
      const end = spikes[n + 1] ?? trace.length;
      const between = rises.slice(r + 2, end - (spikes[n + 1] ? 1 : 0));
      assert.equal(between[0][1], 0);
      const peaks = between.flatMap(([, height], i) =>
        height > 0 && height > (between[i - 1]?.[1] ?? Infinity) && height >= (between[i + 1]?.[1] ?? Infinity) ? [i] : []);
      const last = n === spikes.length - 1;
      const heights = tWave === "flat_with_u" ? [0.55, 2.2] : [9];
      if (!last) heights.push(1.4);
      assert.deepEqual(peaks.map(i => +between[i][1].toFixed(2)), heights);
      for (const [k, peak] of peaks.entries()) {
        if (!k) continue;
        const gap = between.slice(peaks[k - 1], peak).filter(([, h]) => h === 0);
        assert(gap.length >= 2 && gap.at(-1)![0] - gap[0][0] >= 5.99);
      }
      if (tWave === "peaked") {
        const top = peaks[0];
        const left = between.slice(0, top).filter(([, h]) => !h).at(-1)!;
        const right = between.slice(top).find(([, h]) => !h)!;
        assert(Math.abs(right[0] - left[0] - 18) < 0.01);
        for (let i = 1; i <= 15; i++) assert.equal(between[top - i][1], between[top + i][1]);
      }
    }
  }
  for (const rhythm of rhythmClasses.filter(r => r !== "sinus")) {
    assert(rhythmStripModule.validate({ ...comparisonStrip, rhythm, tWave }).length);
  }
  for (const patch of [{ stOffsetMv: 0 }, { prSec: 0.08 }, { qrsSec: 0.12 }, { qtSec: 0.24 }, { rateBpm: 59 },
    { pacer: rhythmStripModule.fixtures.valid.find(s => s.pacer)!.pacer }]) {
    assert.throws(() => drawStrip({ ...comparisonStrip, ...patch, tWave }), RangeError);
  }
}
const down = points(drawStrip(comparisonStrip, { lead: "II", stOffsetMv: -0.2 }));
for (const r of peaks) assert.equal(down[r + 2][1] - baseline, 12);

for (const [low, high] of equipmentPairs) {
  assert.notEqual(equipmentSetup.renderSvg(low), equipmentSetup.renderSvg(high));
  for (const spec of [low, high]) {
    const svg = equipmentSetup.renderSvg(spec);
    assert.doesNotMatch(svg, /correct|unsafe|wrong|aspiration|remove|raise|collapse|deflat|inflated/i);
    switch (spec.equipment) {
      case "non_rebreather":
        assert.equal(Number(/cx="356" cy="(\d+)" r="11"/.exec(svg)![1]), 282 - 13 * spec.flowLpm);
        assert.equal(svg.includes("M144 218L126"), spec.reservoir === "nearly_collapsed");
        break;
      case "urinary_drainage": {
        const hook = Number(/translate\(417 (\d+)\)/.exec(svg)![1]);
        const rail = spec.bagPosition === "rail_above_bladder";
        assert.equal(hook, rail ? 65 : 263);
        assert(rail ? hook + 118 < 205 : hook > 205 && hook + 118 < 397);
        break;
      }
      case "tube_feeding":
        assert(svg.includes(`rotate(${spec.headAngleDeg})`) && svg.includes(`>${spec.headAngleDeg}°<`) && svg.includes(">RUN<"));
        break;
      case "speaking_valve":
        assert.equal(svg.includes("M241 230C221"), spec.cuff === "inflated");
        assert.equal(svg.includes("M51 293Q58"), spec.cuff === "inflated");
        break;
    }
  }
}
for (const position of ["left", "right", "midline"] as const) {
  for (let heightCm = -4; heightCm <= 4; heightCm++) {
    const svg = fundalPosition.renderSvg({ kind: "fundal_position", position, heightCm });
    const contour = /M\d+ \d+Q\d+ \d+ (\d+) (\d+)T\d+ \d+L\d+ \d+Q/.exec(svg)!;
    assert.equal(Math.sign(Number(contour[1]) - 236), { left: 1, midline: 0, right: -1 }[position]);
    assert.equal((211 - Number(contour[2])) / 25, heightCm);
    assert.match(svg, /cx="236" cy="211"/);
  }
}
const on = { ...drains[3], suctionOn: true };
const dual = renderStoryboard(on, true);
assert.equal((dual.match(/<svg x=/g) ?? []).length, 10);
assert(!dual.includes("<animate"));
assert(dual.includes("负压调节室") && dual.includes("水封室"));
assert(wells(on).slice(0, 2).every(well => well.includes("<animate")));

// Compare the pen strokes to the actual 1 mm divisions, independently of
// the text description. A wider red area cannot move either endpoint.
for (const [i, s] of rulerSamples.entries()) {
  const svg = clinicalScene.renderSvg(s);
  const ticks = [...svg.matchAll(/<g transform="translate\((\d+) 194\)">/g)].map(m => Number(m[1]));
  assert.equal(ticks.length, 31);
  assert(ticks.every((x, n) => x === ticks[0] + (ticks[1] - ticks[0]) * n));
  const marks = [...svg.matchAll(/<path d="M(\d+) 138V194"/g)].map(m => ticks.indexOf(Number(m[1])));
  assert.deepEqual(marks, [9, i === 1 ? 17 : 21]);
  assert.equal(marks[1] - marks[0], i === 1 ? 8 : 12);
}

// Match both positions in each still with the same particles in the
// storyboard. The four combinations must change each room independently.
for (const [i, s] of airSamples.entries()) {
  const positions = (svg: string) => [...svg.matchAll(/<g transform="translate\((\d+) 0\)">\s*(?:<g transform="scale\(1.75 1\)">)?<circle cx="-25"/g)].map(m => Number(m[1]));
  const start = [i % 2 ? 325 : 95, i >= 2 ? 95 : 325];
  const track = [...start, 210, 210, ...start.map(x => 420 - x)];
  const stills = [0, 1, 2].map(stillAtSec => clinicalScene.renderSvg(s, { stillAtSec }));
  assert.deepEqual(stills.flatMap(positions), track);
  assert.doesNotMatch(stills.join(""), /<animate/);
  for (const bilingual of [false, true]) {
    assert.deepEqual(positions(clinicalScene.picture(s).storyboard!(bilingual)), track);
  }
  assert.equal(clinicalScene.renderSvg(s).match(/<animateTransform/g)?.length, 2);
}

// Two projections, the same total, different fill owners.
for (const [i, s] of burnSamples.entries()) {
  const svg = getVisual(s.kind)!.renderSvg(s);
  const shaded = [...svg.matchAll(/data-region="([^"]+)" d="[^"]+" fill="#dc2626"/g)].map(m => m[1]);
  assert.deepEqual(shaded, ["arm_l_anterior", i ? "arm_r_anterior" : "arm_l_posterior"]);
  assert.doesNotMatch(svg, /circumferential|TBSA|\d%/i);
}

// Read the plotted extrema off the actual polylines on a shared axis.
// The smooth envelope of each dip and each contraction spans 60 seconds.
for (const [i, s] of monitorSamples.entries()) {
  const svg = getVisual(s.kind)!.renderSvg(s);
  const lines = [...svg.matchAll(/data-channel="(?:fhr|ua)" points="([^"]+)"/g)]
    .map(m => m[1].split(" ").map(pair => pair.split(",").map(Number)));
  assert.equal(lines.length, 2);
  const [fhr, ua] = lines;
  assert.deepEqual(fhr.map(p => p[0]), ua.map(p => p[0]));
  for (const [j, peak] of [45, 165].entries()) {
    const nadir = peak + (i === j ? 0 : 30);
    const xAtExtreme = (line: number[][], sign: number) =>
      line.slice(j * 240, (j + 1) * 240).reduce((a, b) => a[1] * sign > b[1] * sign ? a : b)[0];
    assert.equal(xAtExtreme(ua, -1), 82 + peak * 1.2);
    assert.equal(xAtExtreme(fhr, 1), 82 + nadir * 1.2);
    assert.equal(s.decelerations![j].durationSec, 60);
    assert.equal(s.decelerations![j].depthBpm, 35);
    assert.equal(s.contractions![j].durationSec, 60);
  }
}

// Read the chart against the labeled tick positions, including the
// all-low alternative. Neither a reference band nor a value list is drawn.
for (const [i, s] of glucoseSamples.entries()) {
  const svg = getVisual(s.kind)!.renderSvg(s);
  const line = Number(svg.match(/<line [^>]*y1="([\d.]+)"[^>]*stroke-dasharray="9 5"/)?.[1]);
  const ticks = [...svg.matchAll(/<text x="52" y="([\d.]+)" [^>]*>(\d+)<\/text>/g)];
  assert.deepEqual(ticks.map(t => Number(t[2])), [50, 60, 70, 80, 90, 100]);
  assert.equal(line, Number(ticks[2][1]) - 4);
  const points = [...svg.matchAll(/<circle cx="([\d.]+)" cy="([\d.]+)"/g)];
  assert.deepEqual(points.map(p => Number(p[2]) < line), i ? Array(9).fill(false) :
    [false, false, false, true, true, true, true, false, false]);
  assert.deepEqual(points.map(p => Math.round((Number(p[1]) - 60) * 60 / 330)), s.time.values);
  assert.doesNotMatch(svg, /opacity="0.6"/);
}

// All six carrier locations: bare learner imports, old/new envelopes,
// round trips and strict repository validation. Unknown kinds stay rejected.
const original = JSON.parse(readFileSync("banks/visual-canonical.json", "utf8")).questions[0];
const upload = (raw: unknown) => importQuestionsFromText(JSON.stringify(raw), new Set(), "picture test");
const contexts = (v: unknown, expected: unknown, extra = {}) => {
  const q = { ...structuredClone(original), meta: { visual_justification: "fixture", expected, ...extra } };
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
for (const q of contexts({ kind: "unknown_picture" }, {})) {
  const { records, summary } = upload([q]);
  assert.equal(records.length, 0);
  assert(summary.skipped[0].reasons.some(r => r.includes(".kind is invalid")));
  assert(!validateBankObject([q]).ok);
}
const specimens: QuestionVisual[] = [drains[0], on, ...setups, ...equipmentPairs.flat(), positions[0],
  { ...comparisonStrip, lead: "II" }, { ...comparisonStrip, stOffsetMv: 0 },
  { ...comparisonStrip, lead: "II", tWave: "peaked" }, { ...comparisonStrip, tWave: "flat_with_u" }];
checkRegistered(clinicalScene);
// Only the doorway has a time dimension. Language labels cannot move the
// drawn objects. Compare the artwork after excluding each label block.
for (const s of clinicalScene.fixtures.valid) {
  const art = (bilingual: boolean) => clinicalScene.renderSvg(s, { bilingual })
    .replace(/<text\b[^>]*>[^<]*<\/text>/g, "").replace(/\s+/g, " ");
  assert.equal(art(true), art(false));
  assert.equal(art(false).includes("<animate"), s.scene === "room_airflow");
  assert.equal(Boolean(clinicalScene.picture(s).storyboard), s.scene === "room_airflow");
  for (const field of ["x", "y", "svg", "coordinates", "markup"]) {
    assert(clinicalScene.validate({ ...s, [field]: "<svg/>" }).some(e => e.code === "foreign_field"));
  }
}

const newPictures = [...clinicalScene.fixtures.valid, ...burnSamples, ...monitorSamples, ...glucoseSamples];
for (const visual of [...specimens, ...newPictures]) {
  const floor = specimens.includes(visual) ? "2.2" : "2.3";
  const { kind, caption, ...fields } = visual;
  const expected: Record<string, unknown> = { ...fields };
  if (kind === "rhythm_strip") delete expected.durationSec;
  const extra =
    kind === "burn_map" ? { derived_values_keyed: { tbsa_pct: 9 } } :
    kind === "fetal_monitoring" ? { expected_pattern: { decelerations: ["early", "late"] } } :
    kind === "lab_trend" ? { expected_trend: [{ series: "glucose", direction: "up", window: [0, 15] }] } :
    {};
  const mod = getVisual(kind)!;
  for (const key of Object.keys(expected)) {
    const meta = { visual_justification: "fixture", expected: { ...expected, [key]: null } };
    const errors = mod.selfCheck!(visual, { ...original, meta } as Question);
    assert(errors.some(e => e.path === `meta.expected.${key}` && e.code === "picture_mismatch"), key);
  }
  assert(!validateBankObject([contexts(visual, undefined, extra)[0]]).ok);
  for (const q of contexts(visual, structuredClone(expected), extra)) {
    const { records, summary } = upload([q]);
    assert.equal(records.length, 1, JSON.stringify(summary.skipped));
    const bank = toExportEnvelope([records[0].question]);
    assert.equal(bank.meta?.schemaVersion, floor);
    const strict = validateBankObject(bank, { rejectUnknownKeys: true });
    assert(strict.ok, JSON.stringify(strict));
    assert.equal(upload(bank).records.length, 1);
    for (const version of supportedSchemaVersions) {
      const candidate = { meta: { ...bank.meta, schemaVersion: version }, questions: [q] };
      const result = validateBankObject(candidate, { rejectUnknownKeys: true });
      const imported = upload(candidate);
      if (schemaVersionAtLeast(version, floor)) {
        assert(result.ok, JSON.stringify(result));
        assert.deepEqual(imported.records.map(r => r.question), [q]);
        assert.deepEqual(toExportEnvelope(imported.records.map(r => r.question)), bank);
      } else {
        const message = `visual requires meta.schemaVersion ${floor}`;
        assert(!result.ok && result.reasons.some(r => r.includes(message)));
        assert.equal(imported.records.length, 0);
        assert.deepEqual(imported.summary.skipped[0].reasons, [message]);
      }
    }
  }
}
// A later figure can raise the floor. An older picture must not lower it.
const oldAndNew = contexts(drains[0], {})[1];
oldAndNew.rationale.visuals = [drains[0], burnSamples[0]];
const mixed = toExportEnvelope([oldAndNew]);
assert.equal(mixed.meta?.schemaVersion, "2.3");
assert.equal(upload(mixed).records.length, 1);
assert.equal(upload({ ...mixed, meta: { ...mixed.meta, schemaVersion: "2.2" } }).records.length, 0);

console.log("Registered pictures: geometry, timing, waveform measurements, expected cues and all six carrier floors passed.");
