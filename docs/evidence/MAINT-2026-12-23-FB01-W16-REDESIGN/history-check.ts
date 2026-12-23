// MAINT-2026-12-23-FB01-W16-REDESIGN evidence: saved attempts on the pre-redesign
// records keep their stored scores and are classed "changed", not regraded.
// Run: npx tsx docs/evidence/MAINT-2026-12-23-FB01-W16-REDESIGN/history-check.ts
import { execSync } from "child_process";
import { readFileSync } from "fs";
import { captureAttempt, makeCompletedSet, entryCompatibility, answerFitsQuestion, questionFingerprint } from "../../../src/completedMemory";
import { gradeQuestion, scoreQuestion } from "../../../src/grading";

const BASE = "718b0671f27fa355ede68a683c0e21afa65a2bad";
const bank = (src: string) => new Map<string, any>(JSON.parse(src).questions.map((q: any) => [q.id, q]));
const oldB = bank(execSync(`git show ${BASE}:banks/gemini-canonical.json`, { maxBuffer: 1 << 28 }).toString());
const newB = bank(readFileSync("banks/gemini-canonical.json", "utf8"));
const cases: [string, any, string][] = [
  ["gemini_jun05_a_or_epiglottitis_33", { optionIds: ["B", "A", "C", "D"] }, "B"],
  ["gemini_d4_04", { optionIds: ["A", "D", "B", "C"] }, "A"],
  ["gemini_c8_07", { blanks: { b1: "100" } }, "B"],
  ["gemini_p3_09", { matrix: { r1: ["c1"], r2: ["c1"], r3: ["c2"], r4: ["c2"] } }, ""],
];
let fail = 0;
const check = (ok: boolean, msg: string) => { console.log(`${ok ? "PASS" : "FAIL"} ${msg}`); if (!ok) fail++; };
for (const [id, oldAnswer, newKey] of cases) {
  const o = oldB.get(id), n = newB.get(id);
  const session: any = { id: "s-hist", startedAt: "2026-12-01T00:00:00Z", title: "t", languageMode: "always",
    questionIds: [id], answers: { [id]: oldAnswer }, results: {}, fingerprints: { [id]: questionFingerprint(o) } };
  const attempt = captureAttempt(session, o, oldAnswer);
  session.attempts = { [id]: attempt };
  const set = makeCompletedSet(session, "completed" as any);
  const entry = set.entries[0];
  check(attempt.result === true && attempt.score.earned === attempt.score.possible, `${id}: old keyed answer scored full on old record (${attempt.score.earned}/${attempt.score.possible})`);
  check(entryCompatibility(entry, n) === "changed", `${id}: completed-set entry vs new record = ${entryCompatibility(entry, n)}`);
  check(entry.attempt!.score.earned === attempt.score.earned, `${id}: stored score preserved (${entry.attempt!.score.earned}/${entry.attempt!.score.possible}), not regraded`);
  check(session.fingerprints[id] !== questionFingerprint(n), `${id}: session fingerprint differs, so resume shows "This question has changed since this set."`);
  console.log(`     old answer fits new answer surface: ${answerFitsQuestion(n, oldAnswer)} (item type ${o.itemType} -> ${n.itemType})`);
  if (newKey) {
    for (const opt of n.options) {
      const s = scoreQuestion(n, { optionIds: [opt.id] } as any);
      check((opt.id === newKey) === (gradeQuestion(n, { optionIds: [opt.id] } as any) === true) && s.possible === 1, `${id}: new MC option ${opt.id} -> ${s.earned}/${s.possible}`);
    }
  } else {
    const s = scoreQuestion(n, oldAnswer);
    check(s.earned === 4 && s.possible === 4, `${id}: unchanged row-to-column key still scores 4/4 on new record`);
  }
}
console.log(fail ? `${fail} FAILED` : "ALL PASS");
process.exit(fail ? 1 : 0);
