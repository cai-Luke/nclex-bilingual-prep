import { getOrderedResponseInitialOrder } from "./grading";
import type { Question } from "./types";

export function optionMarker(index: number): string {
  return index < 26 ? String.fromCharCode(65 + index) : String(index + 1);
}

/**
 * Option ids in the order the learner first sees them. For ordered_response
 * this is the deterministic starting order, not stored order: some bank items
 * store options in keyed order, so stored order would disclose the answer.
 */
export function presentedOptionIds(question: Question): string[] | null {
  if (question.itemType === "ordered_response") return getOrderedResponseInitialOrder(question);
  if (question.itemType === "multiple_choice" || question.itemType === "select_all") {
    return question.options.map((option) => option.id);
  }
  return null;
}

// Collects the English text to read aloud for a "read all" pass: the stem,
// followed by each answer option (when the item type has them), in presented
// order and labelled with the same letter markers the screen uses.
export function collectReadableEnglish(question: Question): string[] {
  const parts: string[] = [question.stem.en];
  if (question.itemType === "highlight") {
    parts.push(question.highlight.segments.map((segment) => segment.en).join(" "));
    return parts;
  }
  if (question.itemType === "bowtie") {
    for (const zone of [question.bowtie.condition, question.bowtie.actions, question.bowtie.parameters]) {
      if (zone.prompt) parts.push(zone.prompt.en);
      parts.push(...zone.tokens.map((token) => token.en));
    }
    return parts;
  }
  const order = presentedOptionIds(question);
  if (order && "options" in question) {
    const byId = new Map(question.options.map((option) => [option.id, option] as const));
    order.forEach((optionId, index) => {
      const option = byId.get(optionId);
      if (option) parts.push(`${optionMarker(index)}. ${option.en}`);
    });
  }
  return parts;
}
