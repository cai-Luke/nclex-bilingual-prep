// MAINT-2026-12-23-FB01-W17-S20-Q52 evidence: saved ordered_response attempts on moc_05 keep their
// stored scores, are classed "changed" (completed sets) and send Resume to recovery (in-progress sets);
// old order answers are never rescored as select_all. Also pins the new plus-minus /4 scoring.
// Run: npx tsx docs/evidence/MAINT-2026-12-23-FB01-W17-S20-Q52/history-check.ts
import { execSync } from "child_process";
import { readFileSync } from "fs";
import { captureAttempt, makeCompletedSet, entryCompatibility, answerFitsQuestion, questionFingerprint } from "../../../src/completedMemory";
import { scoreQuestion } from "../../../src/grading";

const BASE = "b1e318863be1d5cd5751876ea9b19b09a7be5c98";
const ID = "gpt_deepen_2026_06_22_moc_05";
const CONTROL = "gpt_deepen_2026_06_22_moc_04";
const bank = (src: string) => new Map<string, any>(JSON.parse(src).questions.map((q: any) => [q.id, q]));
const oldB = bank(execSync(`git show ${BASE}:banks/gpt-canonical.json`, { maxBuffer: 1 << 28 }).toString());
const newB = bank(readFileSync("banks/gpt-canonical.json", "utf8"));
const o = oldB.get(ID), n = newB.get(ID);
let fail = 0;
const check = (ok: boolean, msg: string) => { console.log(`${ok ? "PASS" : "FAIL"} ${msg}`); if (!ok) fail++; };

check(o.itemType === "ordered_response" && n.itemType === "select_all", `item type ${o.itemType} -> ${n.itemType}`);
check(JSON.stringify(n.correct) === JSON.stringify(["A", "D", "E", "F"]), `new key ${n.correct.join(",")}`);
check(questionFingerprint(o) !== questionFingerprint(n), `fingerprint ${questionFingerprint(o)} -> ${questionFingerprint(n)}`);
const ctrl = newB.get(CONTROL);
check(!!ctrl && questionFingerprint(oldB.get(CONTROL)) === questionFingerprint(ctrl), `control ${CONTROL} fingerprint unchanged (mixed-set neighbour)`);

const cases: [string, string[], number][] = [
  ["finder order A,B,C,D,F,E", ["A", "B", "C", "D", "F", "E"], 0],
  ["exact old key A,B,C,D,E,F", ["A", "B", "C", "D", "E", "F"], 1],
];
for (const [label, ids, expected] of cases) {
  const ans: any = { optionIds: ids };
  const session: any = { id: "s-hist", startedAt: "2026-12-01T00:00:00Z", title: "t", languageMode: "always",
    questionIds: [ID, CONTROL], answers: { [ID]: ans }, results: {}, fingerprints: { [ID]: questionFingerprint(o), [CONTROL]: questionFingerprint(oldB.get(CONTROL)) } };
  const attempt = captureAttempt(session, o, ans);
  session.attempts = { [ID]: attempt };
  check(attempt.score.earned === expected && attempt.score.possible === 1, `${label}: scored ${attempt.score.earned}/${attempt.score.possible} on old ordered record`);
  const set = makeCompletedSet(session, "completed" as any);
  const entry = set.entries.find((e: any) => e.questionId === ID) ?? set.entries[0];
  check(entryCompatibility(entry, n) === "changed", `${label}: completed-set entry vs new record = ${entryCompatibility(entry, n)}`);
  check(entry.attempt!.score.earned === expected && entry.attempt!.score.possible === 1, `${label}: stored score preserved ${entry.attempt!.score.earned}/${entry.attempt!.score.possible}, not regraded to /4`);
  const ctrlEntry = set.entries.find((e: any) => e.questionId === CONTROL);
  if (ctrlEntry) check(entryCompatibility(ctrlEntry, ctrl) === "match", `${label}: control entry in same set = ${entryCompatibility(ctrlEntry, ctrl)}`);
  // In-progress snapshot: hydrateSession (src/App.tsx) flags recovery on fingerprint mismatch, then on answer-ID mismatch.
  const fpMismatch = session.fingerprints[ID] !== questionFingerprint(n);
  const fits = answerFitsQuestion(n, ans);
  check(fpMismatch, `${label}: in-progress resume -> recovery "This question has changed since this set."`);
  check(!fits, `${label}: old answer does not fit new option set (B/C gone), so it cannot be silently reread as a selection`);
  const wouldBe = scoreQuestion(n, ans);
  console.log(`     (for reference only, never applied: rescoring that answer as select_all would give ${wouldBe.earned}/${wouldBe.possible})`);
}
const sata: [string[], number][] = [
  [["A", "D", "E", "F"], 4], [["A", "D", "E"], 3], [["A", "D", "E", "F", "G", "H"], 2],
  [["G"], 0], [["H"], 0], [["G", "H"], 0], [[], 0], [["A", "G"], 0], [["A", "D", "G"], 1],
];
for (const [sel, exp] of sata) {
  const s = scoreQuestion(n, { optionIds: sel } as any);
  check(s.earned === exp && s.possible === 4, `new select_all ${sel.join(",") || "(none)"} -> ${s.earned}/${s.possible}`);
}
console.log(fail ? `${fail} FAILED` : "ALL PASS");
process.exit(fail ? 1 : 0);
