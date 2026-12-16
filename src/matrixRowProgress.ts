import type { AnswerState } from "./grading";
import type { Question } from "./types";

type MatrixQuestion = Extract<Question, { itemType: "matrix" }>;

/**
 * Pre-submit row progress for a matrix part. A row counts as answered by the
 * same rule `getAnswerCompleteness` uses for matrix items (at least one
 * selected cell in that row), so `answered === total` exactly when the part is
 * complete. This reports selection state only and never correctness.
 */
export const isMatrixRowAnswered = (answer: AnswerState, rowId: string): boolean =>
  (answer.matrix?.[rowId]?.length ?? 0) > 0;

export const getMatrixRowProgress = (
  question: MatrixQuestion,
  answer: AnswerState,
): { answered: number; total: number; unansweredRowIds: string[] } => {
  const unansweredRowIds = question.matrix.rows
    .filter((row) => !isMatrixRowAnswered(answer, row.id))
    .map((row) => row.id);
  const total = question.matrix.rows.length;
  return { answered: total - unansweredRowIds.length, total, unansweredRowIds };
};
