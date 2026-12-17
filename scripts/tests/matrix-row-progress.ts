import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { getAnswerCompleteness, type AnswerState } from "../../src/grading";
import { getMatrixRowProgress } from "../../src/matrixRowProgress";
import type { Question } from "../../src/types";

type MatrixQuestion = Extract<Question, { itemType: "matrix" }>;

const banksDir = join(process.cwd(), "banks");
const matrices: MatrixQuestion[] = [];
for (const file of readdirSync(banksDir).filter((name) => name.endsWith(".json"))) {
  const parsed = JSON.parse(readFileSync(join(banksDir, file), "utf8"));
  const questions: Question[] = Array.isArray(parsed) ? parsed : parsed.questions ?? [];
  for (const question of questions) {
    if (question.itemType === "matrix") matrices.push(question);
    if (question.itemType === "case_study") {
      for (const part of question.caseStudy.questions) if (part.itemType === "matrix") matrices.push(part);
    }
  }
}
assert.ok(matrices.length > 0, "expected bundled matrix items");

// Deterministic subsets of rows answered: none, every prefix, every suffix, alternating, all.
let checked = 0;
for (const question of matrices) {
  const rows = question.matrix.rows;
  const column = question.matrix.columns[0].id;
  const subsets: string[][] = [[], rows.map((row) => row.id), rows.filter((_, i) => i % 2 === 0).map((row) => row.id)];
  for (let k = 1; k < rows.length; k += 1) {
    subsets.push(rows.slice(0, k).map((row) => row.id), rows.slice(k).map((row) => row.id));
  }
  for (const subset of subsets) {
    const matrix: Record<string, string[]> = Object.fromEntries(subset.map((rowId) => [rowId, [column]]));
    // An explicitly emptied row (multi-select toggled off) must count as unanswered.
    const empty = rows.find((row) => !subset.includes(row.id));
    if (empty) matrix[empty.id] = [];
    const answer: AnswerState = { matrix };
    const progress = getMatrixRowProgress(question, answer);
    assert.equal(progress.total, rows.length);
    assert.equal(progress.answered, subset.length, `${question.id} answered count`);
    assert.deepEqual(
      progress.unansweredRowIds,
      rows.filter((row) => !subset.includes(row.id)).map((row) => row.id),
      `${question.id} unanswered rows in bank order`,
    );
    assert.equal(progress.answered === progress.total, getAnswerCompleteness(question, answer), `${question.id} agrees with completeness`);
    checked += 1;
  }
}

// The reported case: neutropenic fever Part 5 with r4-r7 answered.
const p5 = matrices.find((question) => question.id === "gpt_case_neutropenic_fever_nadir_01_q5");
assert.ok(p5, "neutropenic fever Part 5 is bundled");
const partial: AnswerState = { matrix: Object.fromEntries(["r4", "r5", "r6", "r7"].map((id) => [id, [p5.matrix.columns[0].id]])) };
assert.deepEqual(getMatrixRowProgress(p5, partial), { answered: 4, total: 7, unansweredRowIds: ["r1", "r2", "r3"] });
assert.equal(getAnswerCompleteness(p5, partial), false);

console.log(`matrix-row-progress: ${matrices.length} matrix items, ${checked} answer states agree with getAnswerCompleteness`);
