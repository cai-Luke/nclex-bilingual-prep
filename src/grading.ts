import { deterministicShuffle } from "../lib/shuffle";
import { allowedUnitSuffixes, normalizeUnit } from "./numericUnits";
import type {
  CaseStudyQuestion,
  FillInBlankQuestion,
  ItemScore,
  MatrixQuestion,
  Question,
  StandaloneQuestion,
} from "./types";

export type AnswerState = {
  optionIds?: string[];
  blanks?: Record<string, string>;
  matrix?: Record<string, string[]>;
  dropdowns?: Record<string, string>;
  segments?: string[];
  bowtie?: {
    condition?: string[];
    actions?: string[];
    parameters?: string[];
  };
  caseStudy?: Record<string, AnswerState>;
};

const sameOrdered = (left: string[], right: string[]) =>
  left.length === right.length && left.every((value, index) => value === right[index]);

const sameSet = (left: string[], right: string[]) => {
  if (left.length !== right.length) return false;
  if (new Set(left).size !== left.length) return false;
  const rightSet = new Set(right);
  return left.every((value) => rightSet.has(value));
};

const normalizedText = (value: string) => value.trim().toLowerCase();

export const plusMinus = (selected: string[], correct: string[]): number => {
  const correctSet = new Set(correct);
  const picked = new Set(selected);
  let earned = 0;
  for (const id of picked) earned += correctSet.has(id) ? 1 : -1;
  return Math.max(0, earned);
};

const scorePlusMinus = (selected: string[], correct: string[]): ItemScore => {
  const possible = correct.length;
  const earned = plusMinus(selected, correct);
  const hasDuplicateSelection = new Set(selected).size !== selected.length;
  return {
    earned: hasDuplicateSelection ? Math.min(earned, Math.max(0, possible - 1)) : earned,
    possible,
  };
};

// A whole numeric answer: optional sign, ASCII digits with commas only in
// complete 3-digit groups, optional decimal part, then an optional unit.
// Nothing else may precede or follow, so "300xyz", "300-400", "3,,00",
// "300,5", "1e3", "0x12C" and "" are not numbers.
const NUMERIC_ANSWER = /^([+-]?(?:\d{1,3}(?:,\d{3})+|\d+)(?:\.\d+)?|[+-]?\.\d+)\s*(.*)$/;

type NumericBlank = FillInBlankQuestion["blanks"][number];

/** The number a strict numeric answer states, or undefined if the answer is not one. */
export const parseNumericAnswer = (
  blank: NumericBlank,
  submitted: string,
  questionId?: string,
): number | undefined => {
  const match = NUMERIC_ANSWER.exec(submitted.trim());
  if (!match) return undefined;
  const suffix = normalizeUnit(match[2]);
  if (suffix && !allowedUnitSuffixes(
      blank.numeric?.unit,
      blank.acceptable,
      NUMERIC_ANSWER,
      questionId === undefined ? undefined : `${questionId}:${blank.id}`,
    ).has(suffix)) {
    return undefined;
  }
  const value = Number(match[1].replace(/,/g, ""));
  return Number.isFinite(value) ? value : undefined;
};

const blankIsCorrect = (questionId: string, blank: NumericBlank, submitted: string) => {
  // Author-listed answers are matched first, exactly as before.
  const textMatch =
    blank.acceptable?.some((acceptable) => normalizedText(acceptable) === normalizedText(submitted)) ?? false;
  // Text-only blanks may store `numeric: null` (three bank items do); treat that like an absent numeric config.
  if (textMatch || blank.numeric == null) return textMatch;
  const numericValue = parseNumericAnswer(blank, submitted, questionId);
  return (
    numericValue !== undefined &&
    numericValue >= blank.numeric.value - blank.numeric.tolerance &&
    numericValue <= blank.numeric.value + blank.numeric.tolerance
  );
};

const scoreFillInBlank = (question: FillInBlankQuestion, answer: AnswerState): ItemScore => {
  const blanks = answer.blanks ?? {};
  const earned = question.blanks.filter((blank) => blankIsCorrect(question.id, blank, blanks[blank.id] ?? "")).length;
  return { earned, possible: question.blanks.length };
};

const scoreMatrix = (question: MatrixQuestion, answer: AnswerState): ItemScore => {
  const matrix = answer.matrix ?? {};
  const correctByRow = new Map(question.correct.map((entry) => [entry.rowId, entry.columnIds]));
  if (question.matrix.selectionMode === "single_per_row") {
    const earned = question.matrix.rows.filter((row) =>
      sameSet(matrix[row.id] ?? [], correctByRow.get(row.id) ?? []),
    ).length;
    return { earned, possible: question.matrix.rows.length };
  }
  return question.matrix.rows.reduce<ItemScore>(
    (score, row) => {
      const correct = correctByRow.get(row.id) ?? [];
      const rowScore = scorePlusMinus(matrix[row.id] ?? [], correct);
      return {
        earned: score.earned + rowScore.earned,
        possible: score.possible + rowScore.possible,
      };
    },
    { earned: 0, possible: 0 },
  );
};

export const scoreStandaloneQuestion = (question: StandaloneQuestion, answer: AnswerState): ItemScore => {
  if (question.itemType === "multiple_choice") {
    return { earned: sameSet(answer.optionIds ?? [], question.correct) ? 1 : 0, possible: 1 };
  }
  if (question.itemType === "select_all") {
    return scorePlusMinus(answer.optionIds ?? [], question.correct);
  }
  if (question.itemType === "ordered_response") {
    return { earned: sameOrdered(answer.optionIds ?? [], question.correct) ? 1 : 0, possible: 1 };
  }
  if (question.itemType === "fill_in_blank") return scoreFillInBlank(question, answer);
  if (question.itemType === "matrix") return scoreMatrix(question, answer);
  if (question.itemType === "highlight") {
    return scorePlusMinus(answer.segments ?? [], question.highlight.correct);
  }
  if (question.itemType === "bowtie") {
    const placed = answer.bowtie ?? {};
    const hit = (ids: string[] | undefined, key: string[]) => {
      const placedSet = new Set(ids ?? []);
      return key.filter((id) => placedSet.has(id)).length;
    };
    return {
      earned:
        hit(placed.condition, [question.bowtie.condition.correct]) +
        hit(placed.actions, question.bowtie.actions.correct) +
        hit(placed.parameters, question.bowtie.parameters.correct),
      possible: 5,
    };
  }
  return {
    earned: question.dropdowns.filter((dropdown) => answer.dropdowns?.[dropdown.id] === dropdown.correct).length,
    possible: question.dropdowns.length,
  };
};

const scoreCaseStudy = (question: CaseStudyQuestion, answer: AnswerState): ItemScore =>
  question.caseStudy.questions.reduce<ItemScore>(
    (score, caseQuestion) => {
      const partScore = scoreStandaloneQuestion(
        caseQuestion,
        answer.caseStudy?.[caseQuestion.id] ?? getInitialAnswer(caseQuestion),
      );
      return {
        earned: score.earned + partScore.earned,
        possible: score.possible + partScore.possible,
      };
    },
    { earned: 0, possible: 0 },
  );

export const scoreQuestion = (question: Question, answer: AnswerState): ItemScore => {
  if (question.itemType === "case_study") return scoreCaseStudy(question, answer);
  return scoreStandaloneQuestion(question, answer);
};

export const isFullyCorrect = (score: ItemScore): boolean =>
  score.possible > 0 && score.earned === score.possible;

export const gradeStandaloneQuestion = (question: StandaloneQuestion, answer: AnswerState): boolean =>
  isFullyCorrect(scoreStandaloneQuestion(question, answer));

export const gradeQuestion = (question: Question, answer: AnswerState): boolean =>
  isFullyCorrect(scoreQuestion(question, answer));

export const getAnswerCompleteness = (question: Question, answer: AnswerState): boolean => {
  if (question.itemType === "multiple_choice" || question.itemType === "select_all") {
    return (answer.optionIds?.length ?? 0) > 0;
  }
  if (question.itemType === "ordered_response") {
    return sameSet(answer.optionIds ?? [], question.options.map((option) => option.id));
  }
  if (question.itemType === "fill_in_blank") {
    return question.blanks.every((blank) => (answer.blanks?.[blank.id] ?? "").trim().length > 0);
  }
  if (question.itemType === "matrix") {
    return question.matrix.rows.every((row) => (answer.matrix?.[row.id]?.length ?? 0) > 0);
  }
  if (question.itemType === "highlight") {
    return (answer.segments?.length ?? 0) > 0;
  }
  if (question.itemType === "bowtie") {
    const isZoneComplete = (
      placed: string[] | undefined,
      tokenIds: Set<string>,
      targetCount: number,
    ) => new Set((placed ?? []).filter((id) => tokenIds.has(id))).size === targetCount;
    return (
      isZoneComplete(
        answer.bowtie?.condition,
        new Set(question.bowtie.condition.tokens.map((token) => token.id)),
        1,
      ) &&
      isZoneComplete(
        answer.bowtie?.actions,
        new Set(question.bowtie.actions.tokens.map((token) => token.id)),
        2,
      ) &&
      isZoneComplete(
        answer.bowtie?.parameters,
        new Set(question.bowtie.parameters.tokens.map((token) => token.id)),
        2,
      )
    );
  }
  if (question.itemType === "case_study") {
    return question.caseStudy.questions.every((caseQuestion) =>
      getAnswerCompleteness(caseQuestion, answer.caseStudy?.[caseQuestion.id] ?? getInitialAnswer(caseQuestion)),
    );
  }
  return question.dropdowns.every((dropdown) => Boolean(answer.dropdowns?.[dropdown.id]));
};

const ORDERED_RESPONSE_MAX_SEED_ATTEMPTS = 64;

/**
 * Starting (display) order for an ordered_response item.
 *
 * The bank's stored option order is not a safe starting order: some items
 * store their options already in keyed order, which would present them
 * pre-solved. This returns a deterministic permutation seeded by the item id
 * in which no option starts in its keyed position (a derangement), so the
 * same item always opens the same way and never opens solved. If no seeded
 * attempt yields a derangement, the keyed order rotated by one is used, which
 * is always a derangement for two or more options.
 */
export const getOrderedResponseInitialOrder = (question: {
  id: string;
  options: readonly { id: string }[];
  correct: readonly string[];
}): string[] => {
  const ids = question.options.map((option) => option.id);
  if (ids.length < 2) return ids;
  const keyedPosition = new Map(question.correct.map((id, index) => [id, index] as const));
  const isDerangement = (order: readonly string[]) =>
    order.every((id, index) => keyedPosition.get(id) !== index);
  for (let attempt = 0; attempt < ORDERED_RESPONSE_MAX_SEED_ATTEMPTS; attempt += 1) {
    const order = deterministicShuffle(ids, attempt === 0 ? question.id : `${question.id}\u001f${attempt}`);
    if (isDerangement(order)) return order;
  }
  const keyed = question.correct.filter((id) => ids.includes(id));
  const rest = ids.filter((id) => !keyedPosition.has(id));
  const base = [...keyed, ...rest];
  return [...base.slice(1), base[0]];
};

export const getInitialAnswer = (question: Question): AnswerState => {
  // ordered_response starts with no recorded answer. The control displays
  // getOrderedResponseInitialOrder() until the learner moves a tile or keeps
  // the order, so an untouched part is not counted as complete.
  if (question.itemType === "ordered_response") {
    return {};
  }
  if (question.itemType === "bowtie") {
    return { bowtie: { condition: [], actions: [], parameters: [] } };
  }
  if (question.itemType === "case_study") {
    return {
      caseStudy: Object.fromEntries(
        question.caseStudy.questions.map((caseQuestion) => [caseQuestion.id, getInitialAnswer(caseQuestion)]),
      ),
    };
  }
  return {};
};

export const getCorrectAnswer = (question: Question): AnswerState => {
  if (
    question.itemType === "multiple_choice" ||
    question.itemType === "select_all" ||
    question.itemType === "ordered_response"
  ) {
    return { optionIds: [...question.correct] };
  }
  if (question.itemType === "fill_in_blank") {
    return {
      blanks: Object.fromEntries(
        question.blanks.map((blank) => [
          blank.id,
          blank.numeric ? String(blank.numeric.value) : (blank.acceptable?.[0] ?? ""),
        ]),
      ),
    };
  }
  if (question.itemType === "matrix") {
    return {
      matrix: Object.fromEntries(question.correct.map((entry) => [entry.rowId, [...entry.columnIds]])),
    };
  }
  if (question.itemType === "highlight") {
    return { segments: [...question.highlight.correct] };
  }
  if (question.itemType === "bowtie") {
    return {
      bowtie: {
        condition: [question.bowtie.condition.correct],
        actions: [...question.bowtie.actions.correct],
        parameters: [...question.bowtie.parameters.correct],
      },
    };
  }
  if (question.itemType === "case_study") {
    return {
      caseStudy: Object.fromEntries(
        question.caseStudy.questions.map((caseQuestion) => [caseQuestion.id, getCorrectAnswer(caseQuestion)]),
      ),
    };
  }
  return {
    dropdowns: Object.fromEntries(question.dropdowns.map((dropdown) => [dropdown.id, dropdown.correct])),
  };
};
