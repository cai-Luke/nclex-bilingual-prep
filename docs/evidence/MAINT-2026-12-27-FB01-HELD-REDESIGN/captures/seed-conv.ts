// Run in a 604054b worktree: an in-flight set with the two pre-conversion fill-in records answered, built by the 604054b app code.
import { readFileSync, readdirSync, writeFileSync } from "fs";
import { captureAttempt, questionFingerprint } from "./src/completedMemory";
import { scoreQuestion, gradeQuestion } from "./src/grading";
const bank = new Map<string, any>(readdirSync("banks").filter((f) => f.endsWith("-canonical.json")).flatMap((f) => JSON.parse(readFileSync(`banks/${f}`, "utf8")).questions).map((q: any) => [q.id, q]));
const ids = ["gap_50_bcc_12", "gap_50_mc_13", "gen_psi_batch2_05"];
const s: any = { id: "conv-old-active", mode: "study", questionIds: ids, poolIds: ids, index: 0, answers: {}, results: {}, scores: {}, attempts: {},
  fingerprints: Object.fromEntries(ids.map((i) => [i, questionFingerprint(bank.get(i))])), languageMode: "always", title: "Converted items old in flight",
  startedAt: "2026-12-26T12:00:00.000Z", updatedAt: "2026-12-26T12:05:00.000Z", launchIntent: "ordinary" };
const a = { blanks: { b1: "300" } };
const q = bank.get("gap_50_bcc_12"); s.answers[q.id] = a; s.results[q.id] = gradeQuestion(q, a); s.scores[q.id] = scoreQuestion(q, a); s.attempts[q.id] = captureAttempt(s, q, a);
writeFileSync(process.argv[2], JSON.stringify({ base: "604054b", active: s }, null, 1));
console.log(JSON.stringify(s.scores), JSON.stringify(s.fingerprints));
