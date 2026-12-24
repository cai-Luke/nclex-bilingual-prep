// FB01 s21 repair evidence: saved attempts on every changed record keep their stored score and are
// never regraded. Completed-set entries on a record whose fingerprint changed are classed "changed";
// an in-progress resume hits the fingerprint mismatch that sends hydrateSession (src/App.tsx) to recovery.
// Keys and option/token IDs are unchanged, so the canonical answer scores full credit on old and new records.
// Run: npx tsx docs/evidence/MAINT-2026-12-24-FB01-W18-S21-SCOPE/history-check.ts <baseRef> <bank:id> [...]
import { execSync } from "child_process";
import { readFileSync } from "fs";
import { captureAttempt, makeCompletedSet, entryCompatibility, answerFitsQuestion, questionFingerprint } from "../../../src/completedMemory";
import { scoreQuestion, type AnswerState } from "../../../src/grading";

const [base, ...targets] = process.argv.slice(2);
if (!base || targets.length === 0) throw new Error("usage: history-check.ts <baseRef> <bank:id> [...]");
const load = (src: string) => new Map<string, any>(JSON.parse(src).questions.map((q: any) => [q.id, q]));
let fail = 0;
const check = (ok: boolean, msg: string) => { console.log(`${ok ? "PASS" : "FAIL"} ${msg}`); if (!ok) fail++; };

const canonical = (q: any): AnswerState => {
  switch (q.itemType) {
    case "multiple_choice": case "select_all": return { optionIds: [...q.correct] };
    case "bowtie": return { bowtie: { condition: [q.bowtie.condition.correct], actions: [...q.bowtie.actions.correct], parameters: [...q.bowtie.parameters.correct] } };
    case "dropdown_cloze": return { dropdowns: Object.fromEntries(q.dropdowns.map((d: any) => [d.id, d.correct])) };
    case "matrix": return { matrix: Object.fromEntries(q.rows.map((r: any) => [r.id, [...r.correct]])) };
    case "highlight": return { segments: q.segments.filter((s: any) => s.correct).map((s: any) => s.id) };
    case "fill_in_blank": return { blanks: Object.fromEntries(q.blanks.map((b: any) => [b.id, String(b.numeric?.value ?? b.acceptable?.[0])])) };
    default: throw new Error(`no canonical answer for ${q.itemType}`);
  }
};
// A deliberately imperfect answer: drop one keyed ID (or pick a wrong option for single-answer types).
const partial = (q: any): AnswerState => {
  const a: any = JSON.parse(JSON.stringify(canonical(q)));
  if (q.itemType === "multiple_choice") a.optionIds = [q.options.find((o: any) => !q.correct.includes(o.id)).id];
  else if (q.itemType === "select_all") a.optionIds = a.optionIds.slice(1);
  else if (q.itemType === "bowtie") a.bowtie.actions = a.bowtie.actions.slice(0, 1);
  else if (q.itemType === "dropdown_cloze") { const d = q.dropdowns[0]; a.dropdowns[d.id] = d.options.find((o: any) => o.id !== d.correct).id; }
  else if (q.itemType === "matrix") { const r = q.rows[0]; a.matrix[r.id] = [q.columns.find((c: any) => !r.correct.includes(c.id)).id]; }
  else if (q.itemType === "highlight") a.segments = a.segments.slice(1);
  // r2: a real fill-in miss (numeric value - 0.1, e.g. 4.7 -> 4.6) instead of repeating the key.
  else if (q.itemType === "fill_in_blank") { const b = q.blanks[0]; a.blanks[b.id] = b.numeric ? String(+(b.numeric.value - 0.1).toFixed(4)) : "__wrong__"; }
  return a;
};

const banks = new Map<string, [Map<string, any>, Map<string, any>]>();
for (const t of targets) {
  const [b, id] = t.split(":");
  if (!banks.has(b)) banks.set(b, [load(execSync(`git show ${base}:banks/${b}-canonical.json`, { maxBuffer: 1 << 28 }).toString()), load(readFileSync(`banks/${b}-canonical.json`, "utf8"))]);
  const [oldB, newB] = banks.get(b)!;
  const o = oldB.get(id), n = newB.get(id);
  console.log(`--- ${b}:${id} (${o.itemType})`);
  check(o.itemType === n.itemType, `item type unchanged (${n.itemType})`);
  const fpChanged = questionFingerprint(o) !== questionFingerprint(n);
  console.log(`     fingerprint ${questionFingerprint(o)} -> ${questionFingerprint(n)} (${fpChanged ? "changed" : "same"})`);
  for (const [label, ans] of [["canonical", canonical(o)], ["partial", partial(o)]] as const) {
    const oldScore = scoreQuestion(o, ans), newScore = scoreQuestion(n, ans);
    check(oldScore.earned === newScore.earned && oldScore.possible === newScore.possible, `${label}: same score on old and new record (${oldScore.earned}/${oldScore.possible})`);
    check(answerFitsQuestion(n, ans), `${label}: saved answer IDs still fit the new record`);
    const session: any = { id: "s-hist", startedAt: "2026-12-20T00:00:00Z", title: "t", languageMode: "always",
      questionIds: [id], answers: { [id]: ans }, results: {}, fingerprints: { [id]: questionFingerprint(o) } };
    session.attempts = { [id]: captureAttempt(session, o, ans) };
    const entry: any = makeCompletedSet(session, "completed" as any).entries[0];
    const compat = entryCompatibility(entry, n);
    check(compat === (fpChanged ? "changed" : "match"), `${label}: completed-set entry vs new record = ${compat}`);
    check(entry.attempt.score.earned === oldScore.earned, `${label}: stored score kept ${entry.attempt.score.earned}/${entry.attempt.score.possible}`);
    if (fpChanged) check(session.fingerprints[id] !== questionFingerprint(n), `${label}: in-progress resume sees fingerprint mismatch -> recovery`);
  }
  const full = scoreQuestion(n, canonical(n));
  check(full.earned === full.possible, `new record canonical answer = ${full.earned}/${full.possible}`);
}
console.log(fail ? `${fail} FAILED` : "ALL PASS");
process.exit(fail ? 1 : 0);
