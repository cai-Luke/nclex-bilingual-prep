import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import { glossaryExpression, isAbbreviationTerm } from "../../src/glossaryMatch";

const term = (termEn: string) => ({ termEn, termZh: "术语", defZh: "定义" });
const hits = (text: string, ...terms: string[]) => {
  const expression = glossaryExpression(terms.map(term));
  assert.ok(expression);
  return text.split(expression).filter((_, index) => index % 2 === 1);
};

// FB01 s08 #7: "ECT" must not light up inside ordinary words.
assert.deepEqual(hits("A client is scheduled for electroconvulsive therapy; expected care before ECT.", "ECT"), ["ECT"]);
assert.deepEqual(hits("Expected preprocedure care. Ectopic beats. The ECT team.", "ECT"), ["ECT"]);
assert.deepEqual(hits("Using the IV line; IVs were removed.", "IV"), ["IV", "IV"]);
assert.deepEqual(hits("Standard Precautions apply; CAUTI risk.", "CAUTI"), ["CAUTI"]);
assert.deepEqual(hits("NSTEMI and STEMI differ.", "STEMI"), ["STEMI"]);
assert.deepEqual(hits("Dehydration differs from hydration.", "hydration"), ["hydration"]);
assert.deepEqual(hits("Phosphate and a pH of 7.30.", "pH"), ["pH"]);
// A term ending in a short word must end there too (opus_icit_case_01).
assert.deepEqual(hits("Elevated troponin in a patient; troponin I is 0.9 ng/mL.", "troponin I"), ["troponin I"]);
assert.deepEqual(hits("The troponin is rising; troponin I 0.9 ng/mL.", "troponin I"), ["troponin I"]);
assert.deepEqual(hits("Remove the IVs.", "IV"), ["IV"]);

// Suffixes still match: plural abbreviations and inflected ordinary words.
assert.deepEqual(hits("Avoid NSAIDs and MAOIs.", "NSAID", "MAOI"), ["NSAID", "MAOI"]);
assert.deepEqual(hits("Recurrent late decelerations; physical restraints.", "late deceleration", "physical restraint"), ["late deceleration", "physical restraint"]);
assert.deepEqual(hits("ACE inhibitors cause angioedema.", "ACE inhibitor"), ["ACE inhibitor"]);
// Case-insensitive, as before; the longest term wins.
assert.deepEqual(hits("Restraints and restraint orders.", "Restraint"), ["Restraint", "restraint"]);
assert.deepEqual(hits("A pressure injury.", "pressure injury", "injury"), ["pressure injury"]);

assert.equal(isAbbreviationTerm("ECT"), true);
assert.equal(isAbbreviationTerm("pH"), true);
assert.equal(isAbbreviationTerm("void"), false);
assert.equal(isAbbreviationTerm("ACE inhibitor"), false);
assert.equal(isAbbreviationTerm("Jackson-Pratt drain"), false);
assert.deepEqual(hits("Narrow QRS complexes; Jackson-Pratt drainage; hot flashes.", "narrow QRS complex", "Jackson-Pratt drain", "Hot Flash"), ["Narrow QRS complex", "Jackson-Pratt drain", "hot flash"]);
assert.equal(glossaryExpression([term("  ")]), null);

// Bank survey: no glossary match in any canonical bank starts inside a word.
const dir = new URL("../../banks/", import.meta.url);
let checked = 0;
const strings = (value: unknown, out: string[] = []): string[] => {
  if (typeof value === "string") out.push(value);
  else if (Array.isArray(value)) value.forEach((entry) => strings(entry, out));
  else if (value && typeof value === "object") {
    for (const [key, entry] of Object.entries(value)) if (!["zh", "glossary", "id", "refId"].includes(key)) strings(entry, out);
  }
  return out;
};
for (const file of (await readdir(dir)).filter((name) => name.endsWith("-canonical.json"))) {
  const bank = JSON.parse(await readFile(new URL(file, dir), "utf8"));
  for (const question of bank.questions ?? []) {
    const expression = glossaryExpression(question.glossary ?? []);
    if (!expression) continue;
    for (const text of strings(question)) {
      for (const match of text.matchAll(expression)) {
        checked += 1;
        assert.ok(match.index === 0 || !/[A-Za-z0-9]/.test(text[match.index - 1]), `${question.id}: mid-word match ${match[0]}`);
      }
    }
  }
}
assert.ok(checked > 1000, `expected a real bank survey, saw ${checked} matches`);
console.log(`glossary-match tests passed (${checked} bank matches, none mid-word)`);
