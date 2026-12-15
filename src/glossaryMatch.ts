import type { GlossaryTerm } from "./types";

const ESCAPE = /[.*+?^${}()|[\]\\]/g;
const escapeRegex = (value: string) => value.replace(ESCAPE, "\\$&");

/**
 * A term ends in an abbreviation when its last word (split on spaces and
 * hyphens) is three characters or fewer or has a capital after its first
 * letter: ECT, NSAID, pH, PaCO₂, but not "ACE inhibitor" or "Jackson-Pratt
 * drain". Such a term must end at a word boundary, allowing only a digit
 * (PaCO₂35) or, when its last word has two or more characters, a plural "s"
 * (NSAIDs, UAPs, IVs). So "ECT" never matches inside "ectopic", and
 * "troponin I" never matches inside "troponin is".
 */
export function isAbbreviationTerm(termEn: string): boolean {
  const last = termEn.trim().split(/[\s-]+/).pop() ?? "";
  return last.length <= 3 || /[A-Z]/.test(last.slice(1));
}

/**
 * Builds the split expression GlossaryText uses. Every term must start at a
 * word boundary, so "ect" does not match inside "electroconvulsive" or
 * "expected". Ordinary words may still take a suffix ("restraints",
 * "late decelerations"). Case-insensitive, as before.
 */
export function glossaryExpression(terms: readonly GlossaryTerm[]): RegExp | null {
  const usable = terms
    .filter((term) => term.termEn.trim().length > 0)
    .sort((left, right) => right.termEn.length - left.termEn.length);
  if (usable.length === 0) return null;
  const alternatives = usable.map((term) => {
    if (!isAbbreviationTerm(term.termEn)) return escapeRegex(term.termEn);
    const last = term.termEn.trim().split(/[\s-]+/).pop() ?? "";
    return escapeRegex(term.termEn) + (last.length >= 2 ? "(?=s?(?![A-Za-z]))" : "(?![A-Za-z])");
  });
  return new RegExp(`(?<![A-Za-z0-9])(${alternatives.join("|")})`, "gi");
}
