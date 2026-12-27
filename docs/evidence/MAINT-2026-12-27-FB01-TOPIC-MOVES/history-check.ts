// FB01 r2 history evidence (2026-12-27): case-aware and conversion-aware.
// - Canonical answers come from production getCorrectAnswer (src/grading.ts), which recurses into case_study parts.
// - case_study records: partial = first part's partial answer; exhaustive = every response set for each part
//   with the other parts at their keys; key/order checks recurse into every part.
// - Targets suffixed "=conv" are owner-approved conversions (item type, key or option set intentionally change).
//   Their old-vs-new equality assertions are reported as INTENDED CHANGE (never FAIL), and the check instead
//   asserts what history must guarantee: the saved attempt keeps its stored score, the completed entry is
//   classed "changed", an in-progress resume sees the fingerprint mismatch (recovery), and the new key scores full.
// - answerFitsQuestion only checks ID membership; it is reported as INFO for conversions because an old
//   answer whose IDs happen to exist in the new record is not proof it fits (recovery is keyed on fingerprint).
// Run: npx tsx <this file> <baseRef> <bank:id[=conv]> [...]
import { execSync } from "child_process";
import { readFileSync } from "fs";
import { captureAttempt, makeCompletedSet, entryCompatibility, answerFitsQuestion, questionFingerprint } from "../../../src/completedMemory";
import { scoreQuestion, getCorrectAnswer, type AnswerState } from "../../../src/grading";

const [base, ...targets] = process.argv.slice(2);
if (!base || targets.length === 0) throw new Error("usage: history-check.ts <baseRef> <bank:id[=conv]> [...]");
const load = (src: string) => new Map<string, any>(JSON.parse(src).questions.map((q: any) => [q.id, q]));
let fail = 0;
let intended = 0;
const check = (ok: boolean, msg: string) => { console.log(`${ok ? "PASS" : "FAIL"} ${msg}`); if (!ok) fail++; };
const expectSame = (conv: boolean, ok: boolean, msg: string) => {
  if (conv && !ok) { console.log(`INTENDED CHANGE ${msg}`); intended++; } else check(ok, msg);
};

const canonical = (q: any): AnswerState => getCorrectAnswer(q);
// Production scoring, with a thrown exception captured instead of aborting the run.
const inherited: string[] = [];
const safe = (q: any, a: AnswerState): { earned: number; possible: number; err?: string } => {
  try { return scoreQuestion(q, a); } catch (e: any) { return { earned: NaN, possible: NaN, err: String(e?.message ?? e).split("\n")[0] }; }
};
const sameScore = (x: any, y: any) => (x.err && y.err) ? x.err === y.err : (!x.err && !y.err && x.earned === y.earned && x.possible === y.possible);
const partial = (q: any): AnswerState => {
  if (q.itemType === "case_study") {
    const first = q.caseStudy.questions[0];
    const a: any = canonical(q);
    a.caseStudy[first.id] = partial(first);
    return a;
  }
  const a: any = JSON.parse(JSON.stringify(canonical(q)));
  if (q.itemType === "multiple_choice") a.optionIds = [q.options.find((o: any) => !q.correct.includes(o.id)).id];
  else if (q.itemType === "select_all") a.optionIds = a.optionIds.slice(1);
  else if (q.itemType === "ordered_response") a.optionIds = [a.optionIds[1], a.optionIds[0], ...a.optionIds.slice(2)];
  else if (q.itemType === "bowtie") a.bowtie.actions = a.bowtie.actions.slice(0, 1);
  else if (q.itemType === "dropdown_cloze") { const d = q.dropdowns[0]; a.dropdowns[d.id] = d.options.find((o: any) => o.id !== d.correct).id; }
  else if (q.itemType === "matrix") { const r = q.correct[0]; a.matrix[r.rowId] = [q.matrix.columns.find((c: any) => !r.columnIds.includes(c.id)).id]; }
  else if (q.itemType === "highlight") a.segments = a.segments.slice(1);
  else if (q.itemType === "fill_in_blank") { const b = q.blanks[0]; a.blanks[b.id] = b.numeric ? String(+(b.numeric.value - (b.numeric.tolerance ?? 0) - 0.01).toFixed(4)) : "__wrong__"; }
  return a;
};

// Every complete response set for one (non-case) item.
const allSets = (n: any): AnswerState[] => {
  const all: AnswerState[] = [];
  const subsets = (ids: string[], max = ids.length) => { const out: string[][] = []; for (let m = 1; m < 1 << ids.length; m++) { const s = ids.filter((_, i) => m & (1 << i)); if (s.length <= max) out.push(s); } return out; };
  if (n.itemType === "dropdown_cloze") {
    const ds = n.dropdowns; const rec = (i: number, acc: Record<string, string>) => { if (i === ds.length) { all.push({ dropdowns: { ...acc } }); return; } for (const o of ds[i].options) rec(i + 1, { ...acc, [ds[i].id]: o.id }); };
    rec(0, {});
  }
  if (n.itemType === "ordered_response") { const perm = (xs: string[]): string[][] => xs.length <= 1 ? [xs] : xs.flatMap((x, i) => perm([...xs.slice(0, i), ...xs.slice(i + 1)]).map((p) => [x, ...p])); for (const p of perm(n.options.map((x: any) => x.id))) all.push({ optionIds: p }); }
  if (n.itemType === "highlight") for (const s of subsets(n.highlight.segments.filter((x: any) => x.selectable).map((x: any) => x.id))) all.push({ segments: s });
  if (n.itemType === "multiple_choice") for (const x of n.options) all.push({ optionIds: [x.id] });
  if (n.itemType === "select_all") for (const s of subsets(n.options.map((x: any) => x.id))) all.push({ optionIds: s });
  if (n.itemType === "matrix") {
    const rows = n.matrix.rows.map((r: any) => r.id), cols = n.matrix.columns.map((c: any) => c.id);
    const choices = n.matrix.selectionMode === "single_per_row" ? cols.map((c: string) => [c]) : subsets(cols);
    if (Math.pow(choices.length, rows.length) <= 50000) {
      const rec = (i: number, acc: Record<string, string[]>) => { if (i === rows.length) { all.push({ matrix: { ...acc } }); return; } for (const c of choices) rec(i + 1, { ...acc, [rows[i]]: c }); };
      rec(0, {});
    }
  }
  if (n.itemType === "bowtie") {
    const z = n.bowtie;
    // Complete responses only: exactly as many actions/parameters as the key holds.
    const na = z.actions.correct.length, np = z.parameters.correct.length;
    for (const c of z.condition.tokens.map((t: any) => t.id)) for (const a of subsets(z.actions.tokens.map((t: any) => t.id), na).filter((x) => x.length === na)) for (const p of subsets(z.parameters.tokens.map((t: any) => t.id), np).filter((x) => x.length === np)) all.push({ bowtie: { condition: [c], actions: a, parameters: p } });
  }
  if (n.itemType === "fill_in_blank") {
    for (const b of n.blanks) {
      const v = b.numeric?.value, t = b.numeric?.tolerance ?? 0;
      const probes = new Set<string>([...(b.acceptable ?? []), "", "abc", "0", "123"]);
      if (typeof v === "number") for (const p of [String(v), v.toFixed(1), v.toFixed(2), String(+(v + t).toFixed(4)), String(+(v - t).toFixed(4)), String(+(v + t + 0.01).toFixed(4)), String(+(v - t - 0.01).toFixed(4)), `${v} hours`, `${v}x`, `${v} ${b.numeric.unit}`, String(v + 1), String(v - 1)]) probes.add(p);
      for (const p of probes) all.push({ blanks: { ...Object.fromEntries(n.blanks.map((x: any) => [x.id, String(x.numeric?.value ?? x.acceptable?.[0])])), [b.id]: p } });
    }
  }
  return all;
};
const allCaseSets = (n: any): AnswerState[] => {
  if (n.itemType !== "case_study") return allSets(n);
  const out: AnswerState[] = [];
  const key: any = canonical(n);
  for (const part of n.caseStudy.questions) for (const a of allSets(part)) out.push({ caseStudy: { ...key.caseStudy, [part.id]: a } } as AnswerState);
  return out;
};

const keyOf = (q: any): string => q.itemType === "case_study"
  ? JSON.stringify(q.caseStudy.questions.map((p: any) => [p.id, JSON.parse(keyOf(p))]))
  : JSON.stringify(q.correct ?? q.highlight?.correct ?? q.dropdowns?.map((d: any) => [d.id, d.correct]) ?? (q.bowtie && [q.bowtie.condition.correct, q.bowtie.actions.correct, q.bowtie.parameters.correct]) ?? q.blanks?.map((b: any) => [b.id, b.acceptable, b.numeric]));
const orderOf = (q: any): string => q.itemType === "case_study"
  ? JSON.stringify(q.caseStudy.questions.map((p: any) => [p.id, JSON.parse(orderOf(p))]))
  : JSON.stringify(q.options?.map((x: any) => x.id) ?? q.highlight?.segments.map((x: any) => x.id) ?? q.dropdowns?.map((d: any) => d.options.map((x: any) => x.id)) ?? (q.bowtie && ["condition", "actions", "parameters"].map((zone) => q.bowtie[zone].tokens.map((t: any) => t.id))) ?? q.blanks?.map((b: any) => b.id) ?? [q.matrix?.rows.map((r: any) => r.id), q.matrix?.columns.map((c: any) => c.id)]);

const banks = new Map<string, [Map<string, any>, Map<string, any>]>();
for (const raw of targets) {
  const [t, flag] = raw.split("=");
  const conv = flag === "conv";
  const [b, id] = t.split(":");
  if (!banks.has(b)) banks.set(b, [load(execSync(`git show ${base}:banks/${b}-canonical.json`, { maxBuffer: 1 << 28 }).toString()), load(readFileSync(`banks/${b}-canonical.json`, "utf8"))]);
  const [oldB, newB] = banks.get(b)!;
  const o = oldB.get(id), n = newB.get(id);
  console.log(`--- ${b}:${id} (${o.itemType}${o.itemType !== n.itemType ? ` -> ${n.itemType}` : ""})${conv ? " [owner-approved conversion]" : ""}`);
  expectSame(conv, o.itemType === n.itemType, `item type unchanged (${o.itemType} / ${n.itemType})`);
  const fpChanged = questionFingerprint(o) !== questionFingerprint(n);
  console.log(`     fingerprint ${questionFingerprint(o)} -> ${questionFingerprint(n)} (${fpChanged ? "changed" : "same"})`);
  if (conv) check(fpChanged, "conversion changes the fingerprint (completed entries classed changed; active sessions recover)");
  for (const [label, ans] of [["canonical", canonical(o)], ["partial", partial(o)]] as const) {
    const oldScore = scoreQuestion(o, ans);
    const session: any = { id: "s-hist", startedAt: "2026-12-20T00:00:00Z", title: "t", languageMode: "always",
      questionIds: [id], answers: { [id]: ans }, results: {}, fingerprints: { [id]: questionFingerprint(o) } };
    session.attempts = { [id]: captureAttempt(session, o, ans) };
    const entry: any = makeCompletedSet(session, "completed" as any).entries[0];
    const compat = entryCompatibility(entry, n);
    check(compat === (fpChanged ? "changed" : "match"), `${label} (old ${oldScore.earned}/${oldScore.possible}): completed-set entry vs new record = ${compat}`);
    check(entry.attempt.score.earned === oldScore.earned && entry.attempt.score.possible === oldScore.possible, `${label}: stored score kept ${entry.attempt.score.earned}/${entry.attempt.score.possible} (never regraded)`);
    if (fpChanged) check(session.fingerprints[id] !== questionFingerprint(n), `${label}: in-progress resume sees fingerprint mismatch -> recovery`);
    if (conv) {
      console.log(`INFO ${label}: answerFitsQuestion(new, old answer) = ${answerFitsQuestion(n, ans)} (ID membership only; not used as compatibility evidence)`);
    } else {
      const newScore = scoreQuestion(n, ans);
      check(oldScore.earned === newScore.earned && oldScore.possible === newScore.possible, `${label}: same score on old and new record (${oldScore.earned}/${oldScore.possible})`);
      check(answerFitsQuestion(n, ans), `${label}: saved answer IDs still fit the new record`);
    }
  }
  if (!conv) {
    const all = allCaseSets(n);
    if (all.length) {
      const same = all.filter((a) => sameScore(safe(o, a), safe(n, a))).length;
      const fullSets = all.filter((a) => { const y = safe(n, a); return !y.err && y.earned === y.possible; }).length;
      const thrown = all.filter((a) => safe(o, a).err && safe(n, a).err);
      for (const a of thrown) { const msg = `${id} ${JSON.stringify(a)}: base and head both throw "${safe(n, a).err}"`; inherited.push(msg); console.log(`INHERITED EXCEPTION ${msg}`); }
      check(same === all.length, `exhaustive${n.itemType === "case_study" ? " (per part, others keyed)" : ""}: ${same}/${all.length} response sets score identically on old and new record (${fullSets} full-credit set${fullSets === 1 ? "" : "s"}${thrown.length ? `; ${thrown.length} identical inherited exception${thrown.length === 1 ? "" : "s"}` : ""})`);
    }
  } else {
    const all = allCaseSets(n);
    const full = all.filter((a) => { const y = safe(n, a); return !y.err && y.earned === y.possible; });
    console.log(`INFO new record: ${all.length} response sets, ${full.length} full-credit (${full.map((a) => JSON.stringify(a)).slice(0, 3).join(" ")})`);
  }
  expectSame(conv, keyOf(o) === keyOf(n), `stored key unchanged ${keyOf(n)}`);
  if (o.itemType === "fill_in_blank" && n.itemType === "fill_in_blank") for (const [k, f] of [["blank IDs", (q: any) => q.blanks.map((b: any) => b.id)], ["acceptable strings", (q: any) => q.blanks.map((b: any) => b.acceptable ?? null)], ["numeric config", (q: any) => q.blanks.map((b: any) => b.numeric ?? null)]] as const)
    expectSame(conv, JSON.stringify(f(o)) === JSON.stringify(f(n)), `FIB ${k} unchanged ${JSON.stringify(f(n))}`);
  expectSame(conv, orderOf(o) === orderOf(n), `stored option/row/column ID order unchanged ${orderOf(n)}`);
  const full = scoreQuestion(n, canonical(n));
  check(full.earned === full.possible, `new record canonical answer = ${full.earned}/${full.possible}`);
}
console.log(`INHERITED EXCEPTIONS (identical at base and head, not caused by this change): ${inherited.length}`);
console.log(fail ? `${fail} FAILED` : `ALL PASS${intended ? ` (${intended} intended changes on owner-approved conversions)` : ""}`);
process.exit(fail ? 1 : 0);
