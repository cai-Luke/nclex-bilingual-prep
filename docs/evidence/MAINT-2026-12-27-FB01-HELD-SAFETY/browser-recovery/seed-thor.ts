// Run in a 604054b worktree: builds the old-app saved state with the 604054b app code.
import { readFileSync, readdirSync, writeFileSync } from "fs";
import { captureAttempt, makeCompletedSet, questionFingerprint } from "./src/completedMemory";
import { scoreQuestion, gradeQuestion } from "./src/grading";
const bank = new Map<string, any>(readdirSync("banks").filter((f) => f.endsWith("-canonical.json")).flatMap((f) => JSON.parse(readFileSync(`banks/${f}`, "utf8")).questions).map((q: any) => [q.id, q]));
const T = "gpt_gap_jun12_fib_thoracentesis_assessment_01", C = "gen_psi_batch2_05";
const t = bank.get(T), c = bank.get(C);
const full = { blanks: { b1: "pneumothorax", b2: "within 1-4 hours when ordered" } };
const half = { blanks: { b1: "pneumothorax", b2: "immediately" } };
const ctrl = { blanks: { b1: String(c.blanks[0].numeric?.value ?? c.blanks[0].acceptable[0]) } };
const mk = (id: string, title: string, answers: Record<string, any>) => {
  const s: any = { id, mode: "study", questionIds: [T, C], poolIds: [T, C], index: 0, answers, results: {}, scores: {}, attempts: {},
    fingerprints: { [T]: questionFingerprint(t), [C]: questionFingerprint(c) }, languageMode: "always", title,
    startedAt: "2026-12-26T12:00:00.000Z", updatedAt: "2026-12-26T12:05:00.000Z", launchIntent: "ordinary" };
  for (const [qid, a] of Object.entries(answers)) { const q = bank.get(qid); s.results[qid] = gradeQuestion(q, a); s.scores[qid] = scoreQuestion(q, a); s.attempts[qid] = captureAttempt(s, q, a); }
  return s;
};
const done = mk("thor-old-completed", "Thoracentesis old completed", { [T]: half, [C]: ctrl });
const record = makeCompletedSet(done, "finished");
const active = mk("thor-old-active", "Thoracentesis old in flight", { [T]: full });
writeFileSync(process.argv[2], JSON.stringify({ base: "604054b", record, active, expect: { completedThor: done.scores[T], activeThor: active.scores[T] } }, null, 1));
console.log(JSON.stringify({ completed: done.scores, active: active.scores, fp: questionFingerprint(t) }));
