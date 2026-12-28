// Test-only pictures and independently specified answers. No alternate
// question, rationale or scoring path is shipped in the bank.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { getAnswerCompleteness, getCorrectAnswer, gradeQuestion, type AnswerState } from "../../src/grading";
import { validateBankObject } from "../../src/schema";
import type { BankEnvelope, Question, QuestionVisual } from "../../src/types";
import { burnSamples } from "../../src/visuals/kinds/burn_map";
import { airSamples, cribSamples, mealSamples, rulerSamples, stepSamples, windowSamples } from "../../src/visuals/kinds/clinical_scene";
import { monitorSamples } from "../../src/visuals/kinds/fetal_monitoring";
import { glucoseSamples } from "../../src/visuals/kinds/lab_trend";
import { getVisual } from "../../src/visuals/registry";
import { substitute } from "./picture-question-swaps";

const options = (...optionIds: string[]): AnswerState => ({ optionIds });
const rows = (...ids: number[]): AnswerState => ({
  matrix: Object.fromEntries(ids.map((id, i) => [`r${i + 1}`, [`c${id}`]])),
});
const cloze = (a: string, b: string): AnswerState => ({ dropdowns: { "1": a, "2": b } });

// The answers use the option IDs in the raw file. The displayed letters
// depend on promotion. A control must change only its named field.
type Change = [visual: QuestionVisual, answer: AnswerState, tag: string, controlField?: string];
const scenes: [original: QuestionVisual, key: AnswerState, ...changes: Change[]][] = [
  [mealSamples[0], options("B"), [mealSamples[1], options("A"), "swap"], [mealSamples[2], options("B"), "plate", "plate"]],
  [airSamples[0], rows(1, 2), [airSamples[3], rows(2, 1), "swap"],
    [airSamples[1], rows(2, 2), "swap-a"], [airSamples[2], rows(1, 1), "swap-b"]],
  [rulerSamples[0], options("C"), [rulerSamples[1], options("A"), "swap"], [rulerSamples[2], options("C"), "redness", "rednessMm"]],
  [burnSamples[0], rows(1, 2, 1), [burnSamples[1], rows(2, 1, 1), "swap"]],
  [monitorSamples[0], rows(1, 2), [monitorSamples[1], rows(2, 1), "swap"]],
  [stepSamples[0], options("D"), [stepSamples[1], options("A"), "swap"], [stepSamples[2], options("B"), "swap-order"]],
  [windowSamples[0], options("A"), [windowSamples[1], options("B"), "swap"], [windowSamples[2], options("A"), "sky", "sky"]],
  [glucoseSamples[0], cloze("C", "B"), [glucoseSamples[1], cloze("B", "A"), "swap"]],
  [cribSamples[0], options("B", "D"), [cribSamples[1], options("B"), "swap"]],
];

export function checkSecondPictureSwaps(path = "banks/gpt-canonical.json") {
  const bank: BankEnvelope = JSON.parse(readFileSync(path, "utf8"));
  const batch = bank.questions.filter(q => q.id.startsWith("gpt_picture_2_"));
  assert.equal(batch.length, 9);
  return scenes.map(([original, key, ...changes], index) => {
    const id = `gpt_picture_2_${String(index + 1).padStart(2, "0")}`;
    const q = batch.find(item => item.id === id) as Question & { meta: Record<string, unknown> };
    assert(q, id);
    assert.deepEqual(q.visual, original, id);
    assert.deepEqual(getCorrectAnswer(q), key, id);
    const mod = getVisual(original.kind)!;
    const variants = changes.map(([visual, answer, tag, controlField]) => {
      assert.equal(original.kind, visual.kind);
      assert.notEqual(mod.renderSvg(original), mod.renderSvg(visual), id);
      assert(mod.selfCheck!(visual, q).some(error => error.code === "picture_mismatch"), id);
      const meta = { ...q.meta };
      if (visual.kind === "fetal_monitoring") {
        meta.expected_pattern = { decelerations: ["late", "early"], variability: "minimal", accelerations_present: false };
      }
      if (controlField) {
        const value = Object.entries(visual).find(([name]) => name === controlField)![1];
        assert.deepEqual(visual, { ...original, [controlField]: value }, id);
        assert.deepEqual(answer, key, id);
      } else {
        assert.notDeepEqual(answer, key, id);
      }
      return { item: substitute(q, visual, answer, meta), answer, tag, control: !!controlField };
    });
    // Cross every distinct response against every state, including both
    // single-room reversals, the correct cane sequence and all controls.
    const states = [{ item: q, answer: key, control: false }, ...variants];
    const keepsOriginalKey = (s: typeof states[number]) => s.item === q || s.control;
    for (const state of states) {
      const { item, answer } = state;
      const result = validateBankObject({ meta: { ...bank.meta, count: 1 }, questions: [item] }, { rejectUnknownKeys: true });
      assert(result.ok, id + " " + JSON.stringify(result));
      assert.deepEqual(getCorrectAnswer(item), answer, id);
      for (const other of states) {
        const sameKey = state === other || (keepsOriginalKey(state) && keepsOriginalKey(other));
        assert(getAnswerCompleteness(item, other.answer), id);
        assert.equal(gradeQuestion(item, other.answer), sameKey, id);
      }
    }
    return { q, key, visual: changes[0][0], alternate: changes[0][1], variants };
  });
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const pairs = checkSecondPictureSwaps(process.argv[2]);
  const variants = pairs.flatMap(pair => pair.variants);
  assert.equal(variants.filter(v => v.control).length, 3);
  assert.equal(variants.filter(v => !v.control).length, 12);
  console.log("One More Look passed all pairwise response checks for nine pictures, twelve swaps and three controls.");
}
