import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { getOrderedResponseInitialOrder } from "../../src/grading";
import { collectReadableEnglish, optionMarker } from "../../src/readAloud";
import type { Question } from "../../src/types";

// "Read stem and options" must follow the presented order and markers, not
// stored order (PR 112 review: on items stored in keyed order, the All button
// read the options in the answer order).
const bankDir = join(import.meta.dirname, "..", "..", "banks");
let ordered = 0;
let keyedStorage = 0;
const visit = (question: Question) => {
  if (question.itemType === "case_study") {
    question.caseStudy.questions.forEach((part) => visit(part as Question));
    return;
  }
  if (question.itemType !== "ordered_response") return;
  ordered += 1;
  const presented = getOrderedResponseInitialOrder(question);
  const byId = new Map(question.options.map((option) => [option.id, option] as const));
  const expected = [question.stem.en, ...presented.map((id, index) => `${optionMarker(index)}. ${byId.get(id)!.en}`)];
  assert.deepEqual(collectReadableEnglish(question), expected, `${question.id}: read-aloud must use presented order and markers`);
  if (question.options.map((option) => option.id).join("\u001f") === question.correct.join("\u001f")) {
    keyedStorage += 1;
    const spokenOrder = collectReadableEnglish(question)
      .slice(1)
      .map((line) => question.options.find((option) => line.endsWith(option.en))!.id);
    assert.notDeepEqual(spokenOrder, question.correct, `${question.id}: spoken order must not equal the key`);
  }
};
for (const file of readdirSync(bankDir).filter((name) => name.endsWith("-canonical.json"))) {
  const bank = JSON.parse(readFileSync(join(bankDir, file), "utf8"));
  (Array.isArray(bank) ? bank : bank.questions).forEach(visit);
}
assert.ok(ordered > 0, "expected ordered_response items");
assert.ok(keyedStorage > 0, "expected at least one item stored in keyed order (regression subject)");
console.log(`read-aloud tests passed (${ordered} ordered_response items, ${keyedStorage} stored in keyed order)`);
