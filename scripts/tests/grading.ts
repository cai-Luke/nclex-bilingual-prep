import assert from "node:assert/strict";
import {
  getAnswerCompleteness,
  getCorrectAnswer,
  getInitialAnswer,
  getOrderedResponseInitialOrder,
  gradeQuestion,
  isFullyCorrect,
  plusMinus,
  scoreQuestion,
  type AnswerState,
} from "../../src/grading";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import type { Question } from "../../src/types";

const common = {
  category: "Management of Care" as const,
  topic: "grading fixture",
  difficulty: "medium" as const,
  stem: { en: "Fixture", zh: "测试题" },
  rationale: { correct: { en: "Fixture rationale", zh: "测试解析" } },
  testTakingStrategy: { en: "Fixture strategy", zh: "测试策略" },
  glossary: [],
};

const questions: Record<string, Question> = {
  multipleChoice: {
    ...common,
    id: "grading_mc",
    itemType: "multiple_choice",
    options: [
      { id: "a", en: "A", zh: "甲" },
      { id: "b", en: "B", zh: "乙" },
    ],
    correct: ["b"],
  },
  selectAll: {
    ...common,
    id: "grading_sata",
    itemType: "select_all",
    options: ["a", "b", "c", "d", "e"].map((id) => ({ id, en: id, zh: id })),
    correct: ["a", "b", "c"],
  },
  orderedResponse: {
    ...common,
    id: "grading_ordered",
    itemType: "ordered_response",
    options: ["a", "b", "c"].map((id) => ({ id, en: id, zh: id })),
    correct: ["c", "a", "b"],
  },
  fillInBlank: {
    ...common,
    id: "grading_blank",
    itemType: "fill_in_blank",
    blanks: [
      { id: "text", prompt: { en: "Text", zh: "文字" }, acceptable: ["Ready"] },
      { id: "numeric", prompt: { en: "Number", zh: "数字" }, numeric: { value: 12, tolerance: 0.5 } },
    ],
  },
  matrixSingle: {
    ...common,
    id: "grading_matrix_single",
    itemType: "matrix",
    matrix: {
      rows: [
        { id: "r1", en: "Row 1", zh: "第一行" },
        { id: "r2", en: "Row 2", zh: "第二行" },
      ],
      columns: [
        { id: "c1", en: "Column 1", zh: "第一列" },
        { id: "c2", en: "Column 2", zh: "第二列" },
      ],
      selectionMode: "single_per_row",
    },
    correct: [
      { rowId: "r1", columnIds: ["c1"] },
      { rowId: "r2", columnIds: ["c2"] },
    ],
  },
  matrixMultiple: {
    ...common,
    id: "grading_matrix_multiple",
    itemType: "matrix",
    matrix: {
      rows: [
        { id: "r1", en: "Row 1", zh: "第一行" },
        { id: "r2", en: "Row 2", zh: "第二行" },
      ],
      columns: ["c1", "c2", "c3"].map((id) => ({ id, en: id, zh: id })),
      selectionMode: "multiple_per_row",
    },
    correct: [
      { rowId: "r1", columnIds: ["c1", "c2"] },
      { rowId: "r2", columnIds: ["c3"] },
    ],
  },
  dropdown: {
    ...common,
    id: "grading_dropdown",
    itemType: "dropdown_cloze",
    clozeStem: { en: "{{d1}} then {{d2}}", zh: "{{d1}} 然后 {{d2}}" },
    dropdowns: [
      {
        id: "d1",
        options: [
          { id: "a", en: "A", zh: "甲" },
          { id: "b", en: "B", zh: "乙" },
        ],
        correct: "a",
      },
      {
        id: "d2",
        options: [
          { id: "a", en: "A", zh: "甲" },
          { id: "b", en: "B", zh: "乙" },
        ],
        correct: "b",
      },
    ],
  },
  highlight: {
    ...common,
    id: "grading_highlight",
    itemType: "highlight",
    highlight: {
      segments: [
        { id: "s1", en: "Static", zh: "静态" },
        { id: "s2", en: "Correct one", zh: "正确一", selectable: true },
        { id: "s3", en: "Correct two", zh: "正确二", selectable: true },
        { id: "s4", en: "Distractor", zh: "干扰项", selectable: true },
      ],
      correct: ["s2", "s3"],
    },
  },
  caseStudy: {
    ...common,
    id: "grading_case",
    itemType: "case_study",
    caseStudy: {
      title: { en: "Case", zh: "病例" },
      exhibits: [],
      questions: [],
    },
  },
};

const caseStudy = questions.caseStudy;
if (caseStudy.itemType !== "case_study") throw new Error("case fixture type mismatch");
const selectAll = questions.selectAll;
const dropdown = questions.dropdown;
if (selectAll.itemType === "case_study" || dropdown.itemType === "case_study") {
  throw new Error("standalone fixture type mismatch");
}
caseStudy.caseStudy.questions = [selectAll, dropdown];

const partials: Array<[Question, AnswerState, { earned: number; possible: number }]> = [
  [questions.multipleChoice, { optionIds: ["a"] }, { earned: 0, possible: 1 }],
  [questions.selectAll, { optionIds: ["a", "b"] }, { earned: 2, possible: 3 }],
  [questions.orderedResponse, { optionIds: ["a", "b", "c"] }, { earned: 0, possible: 1 }],
  [questions.fillInBlank, { blanks: { text: " ready ", numeric: "20" } }, { earned: 1, possible: 2 }],
  [questions.matrixSingle, { matrix: { r1: ["c1"], r2: ["c1"] } }, { earned: 1, possible: 2 }],
  [
    questions.matrixMultiple,
    { matrix: { r1: ["c1", "c3"], r2: ["c3"] } },
    { earned: 1, possible: 3 },
  ],
  [questions.dropdown, { dropdowns: { d1: "a", d2: "a" } }, { earned: 1, possible: 2 }],
  [questions.highlight, { segments: ["s2"] }, { earned: 1, possible: 2 }],
  [
    questions.caseStudy,
    {
      caseStudy: {
        grading_sata: { optionIds: ["a", "b"] },
        grading_dropdown: { dropdowns: { d1: "a", d2: "a" } },
      },
    },
    { earned: 3, possible: 5 },
  ],
];

for (const [question, answer, expected] of partials) {
  const score = scoreQuestion(question, answer);
  assert.deepEqual(score, expected, `${question.itemType} must award the expected partial score`);
  assert.equal(gradeQuestion(question, answer), false, `${question.itemType} partial credit must not count as mastered`);
  assert.equal(isFullyCorrect(score), false);
}

for (const question of Object.values(questions)) {
  const score = scoreQuestion(question, getCorrectAnswer(question));
  assert.equal(score.earned, score.possible, `${question.itemType} correct answer must earn full points`);
  assert.equal(gradeQuestion(question, getCorrectAnswer(question)), true, `${question.itemType} full score must remain correct`);
}

assert.equal(plusMinus(["a", "d", "e"], ["a", "b", "c"]), 0, "over-selection must floor at zero");
assert.equal(plusMinus(["a", "b"], ["a", "b", "c"]), 2, "unselected distractors must not add points");
assert.equal(
  gradeQuestion(questions.selectAll, { optionIds: ["a", "b", "c", "c"] }),
  false,
  "duplicate persisted selections must preserve the old non-mastered verdict",
);
assert.equal(
  gradeQuestion(questions.matrixMultiple, { matrix: { r1: ["c1", "c2", "c2"], r2: ["c3"] } }),
  false,
  "duplicate persisted matrix cells must preserve the old non-mastered verdict",
);
assert.deepEqual(
  scoreQuestion(questions.highlight, { segments: ["s2", "s4"] }),
  { earned: 0, possible: 2 },
  "highlight over-selection must use the shared plus/minus floor",
);

// ordered_response must never open pre-solved, even when the bank stores
// options in keyed order (Clanker P1 finding, 2026-12-08).
{
  const keyedOrderFixture = {
    id: "grading_ordered_keyed_storage",
    options: ["a", "b", "c", "d", "e"].map((id) => ({ id })),
    correct: ["a", "b", "c", "d", "e"],
  };
  const first = getOrderedResponseInitialOrder(keyedOrderFixture);
  assert.deepEqual(first, getOrderedResponseInitialOrder(keyedOrderFixture), "initial order must be deterministic");
  assert.deepEqual([...first].sort(), ["a", "b", "c", "d", "e"], "initial order must be a permutation of the options");
  first.forEach((id, index) => assert.notEqual(keyedOrderFixture.correct[index], id, "no option may start in its keyed position"));

  const bankDir = join(import.meta.dirname, "..", "..", "banks");
  let checked = 0;
  const visit = (question: Question) => {
    if (question.itemType === "case_study") {
      question.caseStudy.questions.forEach((part) => visit(part as Question));
      return;
    }
    if (question.itemType !== "ordered_response") return;
    assert.equal(getInitialAnswer(question).optionIds, undefined, `${question.id}: no order is recorded before the learner acts`);
    assert.equal(getAnswerCompleteness(question, getInitialAnswer(question)), false, `${question.id}: untouched order is not complete`);
    const initial = getOrderedResponseInitialOrder(question);
    assert.deepEqual([...initial].sort(), question.options.map((o) => o.id).sort(), `${question.id}: initial order must permute options`);
    initial.forEach((id, index) =>
      assert.notEqual(question.correct[index], id, `${question.id}: option ${id} must not start in its keyed position`),
    );
    assert.equal(gradeQuestion(question, { optionIds: initial }), false, `${question.id}: untouched answer must not grade correct`);
    checked += 1;
  };
  for (const file of readdirSync(bankDir).filter((name) => name.endsWith("-canonical.json"))) {
    const bank = JSON.parse(readFileSync(join(bankDir, file), "utf8"));
    const items: Question[] = Array.isArray(bank) ? bank : bank.questions;
    items.forEach(visit);
  }
  assert.ok(checked > 0, "expected ordered_response items in the canonical banks");
  console.log(`ordered_response initial order checked on ${checked} bank items`);
}

// Intentional input (Clanker P2, 2026-12-09): an ordering part is complete only
// once the learner moves a tile or keeps the order. Move-and-back still counts,
// and saved answers that already carry optionIds stay complete.
{
  const q = questions.orderedResponse;
  if (q.itemType !== "ordered_response") throw new Error("fixture must be ordered_response");
  const start = getOrderedResponseInitialOrder(q);
  assert.equal(getAnswerCompleteness(q, getInitialAnswer(q)), false, "untouched ordering is incomplete");
  assert.equal(getAnswerCompleteness(q, { optionIds: [...start] }), true, "keep this order records the starting order");
  const moved = [...start];
  [moved[0], moved[1]] = [moved[1], moved[0]];
  const back = [...moved];
  [back[0], back[1]] = [back[1], back[0]];
  assert.deepEqual(back, start);
  assert.equal(getAnswerCompleteness(q, { optionIds: back }), true, "move-and-back still counts as answered");
  assert.equal(getAnswerCompleteness(q, { optionIds: ["a", "b", "c"] }), true, "legacy saved answers stay complete");
  const caseWithOrdering = {
    id: "grading_case_ordering",
    itemType: "case_study",
    caseStudy: { questions: [q] },
  } as unknown as Question;
  assert.equal(getAnswerCompleteness(caseWithOrdering, getInitialAnswer(caseWithOrdering)), false, "case navigator counts untouched ordering as open");
  assert.equal(
    getAnswerCompleteness(caseWithOrdering, { caseStudy: { [q.id]: { optionIds: [...start] } } }),
    true,
    "case part completes once the order is recorded",
  );
}

// FB01 D: the report supplies concentrations. The learner supplies the target draw time.
{
  const file = join(import.meta.dirname, "..", "..", "banks", "gemini-canonical.json");
  const bank: { questions: Question[] } = JSON.parse(readFileSync(file, "utf8"));
  const item = bank.questions.find((q) => q.id === "gen_psi_batch2_05");
  assert.ok(item?.itemType === "fill_in_blank", "expected the lithium report item");
  assert.equal(item.visual, undefined, "check any added exhibit for the lithium answer");
  for (const pair of [item.stem, ...item.blanks.map((b) => b.prompt)]) {
    for (const text of [pair.en, pair.zh]) {
      assert.doesNotMatch(text.normalize("NFKC"), /12|twelve|十二/iu, "the question gives away the draw time");
    }
  }
  assert.deepEqual(item.blanks.map(({ id, acceptable, numeric }) => ({ id, acceptable, numeric })), [
    { id: "b1", acceptable: ["12"], numeric: { value: 12, tolerance: 0, unit: "h" } },
  ]);
  assert.deepEqual(getCorrectAnswer(item), { blanks: { b1: "12" } });
  const cases: [string, number][] = [
    ["12", 1],
    ["12.0", 1],
    [" 12.00 ", 1],
    ["11", 0],
    ["13", 0],
    ["11.99", 0],
    ["12.01", 0],
    ["0.6", 0],
    ["1.2", 0],
    ["", 0],
    ["   ", 0],
  ];
  for (const [b1, earned] of cases) {
    const answer = { blanks: { b1 } };
    const context: string = `${item.id} hours=${JSON.stringify(b1)}`;
    assert.equal(getAnswerCompleteness(item, answer), b1.trim().length > 0, context);
    assert.deepEqual(scoreQuestion(item, answer), { earned, possible: 1 }, context);
    assert.equal(gradeQuestion(item, answer), earned === 1, context);
  }
}

// Text-only blanks, including ones stored with `numeric: null`, must score numeric-looking input as a
// normal miss instead of throwing (gemini_b7_04 "0" used to throw in production grading).
{
  const walk = (node: unknown, out: Array<{ q: any; blank: any }>, owner?: any) => {
    if (Array.isArray(node)) { for (const x of node) walk(x, out, owner); return; }
    if (!node || typeof node !== "object") return;
    const rec = node as Record<string, unknown>;
    if (rec.itemType === "fill_in_blank" && Array.isArray(rec.blanks)) for (const blank of rec.blanks as any[]) if (blank.numeric == null) out.push({ q: rec, blank });
    for (const v of Object.values(rec)) walk(v, out, owner);
  };
  const textBlanks: Array<{ q: any; blank: any }> = [];
  for (const file of readdirSync("banks").filter((f) => f.endsWith("-canonical.json"))) walk(JSON.parse(readFileSync(join("banks", file), "utf8")), textBlanks);
  const nullNumeric = textBlanks.filter(({ blank }) => blank.numeric === null).map(({ q }) => q.id).sort();
  assert.deepEqual(nullNumeric, ["gemini_b7_04", "gemini_p3_05", "gemini_p3_06"], "text blanks stored with numeric: null");
  let probes = 0;
  for (const { q, blank } of textBlanks) {
    for (const input of ["0", "123", "1.5", "-2", "1,000", "5 mg", "3/4"]) {
      const others = Object.fromEntries(q.blanks.map((b: any) => [b.id, b.acceptable?.[0] ?? String(b.numeric?.value ?? "")]));
      const answer = { blanks: { ...others, [blank.id]: input } } as AnswerState;
      const listed = (blank.acceptable ?? []).some((a: string) => a.trim().toLowerCase() === input);
      const score = scoreQuestion(q as Question, answer);
      assert.equal(score.earned, q.blanks.length - (listed ? 0 : 1), `${q.id}:${blank.id} ${JSON.stringify(input)} must score as a normal miss`);
      probes++;
    }
  }
  console.log(`text-only blanks: ${textBlanks.length} blanks, ${probes} numeric-looking inputs scored without throwing`);
}

console.log("grading tests passed");
