// Counterfactuals are test fixtures only. The second key is an authoring
// judgment for independent clinical review. No renderer infers a diagnosis.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { getAnswerCompleteness, getCorrectAnswer, gradeQuestion, type AnswerState } from "../../src/grading";
import { validateBankObject } from "../../src/schema";
import type { BankEnvelope, Question, QuestionVisual } from "../../src/types";
import { drains } from "../../src/visuals/kinds/chest_drain";
import { equipmentPairs, setups } from "../../src/visuals/kinds/equipment_setup";
import { positions } from "../../src/visuals/kinds/fundal_position";
import type { RhythmStripVisual } from "../../src/visuals/kinds/rhythmStrip";
import { getVisual } from "../../src/visuals/registry";

const options = (...optionIds: string[]): AnswerState => ({ optionIds });
const rows = (...ids: number[]): AnswerState => ({
  matrix: Object.fromEntries(ids.map((id, i) => [`r${i + 1}`, [`c${id}`]])),
});
const cloze = (first: string): AnswerState => ({ dropdowns: { "1": first, "2": "A", "3": "B" } });
const strip = (cue: Pick<RhythmStripVisual, "stOffsetMv" | "tWave">): RhythmStripVisual => ({
  kind: "rhythm_strip", rhythm: "sinus", lead: "II", rateBpm: 75, durationSec: 3.2, ...cue,
});
const [still, tidal, bursts, continuous] = drains;
const suction = (seal: typeof still) => ({ ...seal, drainageMl: 250, suctionOn: true });
const [lower, higher, closed] = setups;
const [mask, urinary, feeding, valve] = equipmentPairs;
const [right, center, below] = positions;
const raised = strip({ stOffsetMv: 0.2 });
const flatU = strip({ tWave: "flat_with_u" });
const peak = strip({ tWave: "peaked" });

// Bank IDs stay attached to the wording when promotion shuffles display order.
const fixtures: [QuestionVisual, QuestionVisual, AnswerState, AnswerState][] = [
  [continuous, tidal, options("A"), options("B")],
  [suction(continuous), suction(still), rows(1, 2, 1), rows(1, 1, 1)],
  [tidal, continuous, options("C"), options("A")],
  [still, continuous, options("B"), options("A")],
  [bursts, tidal, options("A", "C"), options("B", "C")],
  [lower, closed, options("C"), options("B")],
  [lower, higher, options("B"), options("C")],
  [closed, lower, rows(1, 2, 2, 1), rows(2, 1, 2, 1)],
  [mask[0], mask[1], options("B", "C"), options("A", "C")],
  [urinary[0], urinary[1], options("D"), options("A")],
  [feeding[0], feeding[1], options("A"), options("B")],
  [valve[0], valve[1], options("C"), options("A")],
  [raised, strip({ stOffsetMv: 0 }), cloze("C"), cloze("B")],
  [strip({ stOffsetMv: -0.2 }), raised, options("D"), options("A")],
  [flatU, peak, options("B"), options("A")],
  [peak, flatU, options("A", "C", "D"), options("B", "C")],
  [right, center, options("D"), options("A")],
  [center, below, rows(1, 1, 1, 2), rows(2, 1, 2, 2)],
];

export function substitute(q: Question, visual: QuestionVisual, key: AnswerState, meta: Record<string, unknown> = {}) {
  const { kind, caption, ...fields } = visual;
  const expected: Record<string, unknown> = { ...fields };
  if (kind === "rhythm_strip") delete expected.durationSec;
  const copy = { ...structuredClone(q), visual, meta: { visual_justification: "Test swap", ...meta, expected } };
  switch (copy.itemType) {
    case "multiple_choice":
    case "select_all":
      copy.correct = key.optionIds!;
      break;
    case "matrix":
      copy.correct = Object.entries(key.matrix!).map(([rowId, columnIds]) => ({ rowId, columnIds }));
      break;
    case "dropdown_cloze":
      for (const dropdown of copy.dropdowns) dropdown.correct = key.dropdowns![dropdown.id];
      break;
    default:
      throw new Error(`Unexpected picture item ${copy.id}`);
  }
  return copy;
}

export function checkPictureSwaps(path = "banks/gpt-canonical.json") {
  const bank: BankEnvelope = JSON.parse(readFileSync(path, "utf8"));
  const batch = bank.questions.filter(q => q.id.startsWith("gpt_picture_1_"));
  assert.equal(batch.length, 18);
  return fixtures.map(([original, visual, key, alternate], index) => {
    const id = `gpt_picture_1_${String(index + 1).padStart(2, "0")}`;
    const q = batch.find(item => item.id === id);
    assert(q, id);
    assert.deepEqual(q.visual, original, id);
    assert.deepEqual(getCorrectAnswer(q), key, id);
    assert.equal(original.kind, visual.kind);
    const mod = getVisual(original.kind)!;
    assert.notEqual(mod.renderSvg(original), mod.renderSvg(visual), id);
    assert(mod.selfCheck!(visual, q).some(error => error.code === "picture_mismatch"), id);
    const other = substitute(q, visual, alternate);
    for (const [item, correct, crossed] of [[q, key, alternate], [other, alternate, key]] as const) {
      const result = validateBankObject({ meta: { ...bank.meta, count: 1 }, questions: [item] }, { rejectUnknownKeys: true });
      assert(result.ok, id + " " + JSON.stringify(result));
      assert(getAnswerCompleteness(item, crossed), id);
      assert(gradeQuestion(item, correct), id);
      assert(!gradeQuestion(item, crossed), id);
    }
    return { q, visual, key, alternate };
  });
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const pairs = checkPictureSwaps(process.argv[2]);
  console.log(`${pairs.length} picture swaps passed. Both proposed keys grade fully only with their own picture fixture.`);
}
