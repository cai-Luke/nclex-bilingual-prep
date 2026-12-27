// Generator for numeric-legacy-c9c00cb.json. Run inside a git worktree checked out at c9c00cb:
//   npx tsx gen-legacy.ts scripts/tests/fixtures/numeric-legacy-c9c00cb.json
// Run in a c9c00cb worktree (old parseFloat grader): records "12xyz" on gen_psi_batch2_05 and "5,00" on gap_50_sic_11
// with the c9c00cb app code, in the same shape as fixtures/numeric-legacy-c9c00cb.json.
import { readFileSync, readdirSync, writeFileSync } from "fs";
import { captureAttempt, makeCompletedSet, questionFingerprint } from "./src/completedMemory";
import { scoreQuestion, gradeQuestion } from "./src/grading";
const bank = new Map<string, any>(readdirSync("banks").filter((f) => f.endsWith("-canonical.json")).flatMap((f) => JSON.parse(readFileSync(`banks/${f}`, "utf8")).questions).map((q: any) => [q.id, q]));
const A = "gen_psi_batch2_05", B = "gap_50_sic_11";
const ans: Record<string, any> = { [A]: { blanks: { b1: "12xyz" } }, [B]: { blanks: { b1: "5,00" } } };
const t0 = "2026-12-25T00:13:46.354Z";
const mk = (id: string, title: string, ids: string[]) => {
  const s: any = { id, mode: "study", questionIds: [A, B], poolIds: [A, B], index: 0, answers: {}, results: {}, scores: {}, attempts: {},
    fingerprints: { [A]: questionFingerprint(bank.get(A)), [B]: questionFingerprint(bank.get(B)) }, languageMode: "always", title, startedAt: t0, updatedAt: t0, launchIntent: "ordinary" };
  for (const qid of ids) { const q = bank.get(qid); s.answers[qid] = ans[qid]; s.results[qid] = gradeQuestion(q, ans[qid]); s.scores[qid] = scoreQuestion(q, ans[qid]); s.attempts[qid] = { ...captureAttempt(s, q, ans[qid]), submittedAt: t0 }; }
  return s;
};
const done = mk("numeric-legacy-completed", "Numeric legacy completed", [A, B]);
const record = { ...makeCompletedSet(done, "finished"), completedAt: t0 };
const active = mk("numeric-legacy-active", "Numeric legacy in flight", [A]);
active.title = "Numeric legacy in flight";
writeFileSync(process.argv[2], JSON.stringify({ record, active, scores: done.scores, results: done.results }));
console.log(JSON.stringify(done.scores), JSON.stringify(done.results));
