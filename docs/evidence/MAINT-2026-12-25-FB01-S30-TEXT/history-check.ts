// FB01 s30 copy (unchanged logic from MAINT-2026-12-25-FB01-S27-SAFETY).
// FB01 s26 copy: s28 logic plus a fill_in_blank probe pass (accepted forms, numeric variants, tolerance edges, wrong units/junk).
// FB01 s28 routine copy (unchanged logic).
// FB01 s24 Q21/Q25 copy: adds bowtie zone keys, ordered token IDs and an exhaustive bowtie pass (Pro's #211 request).
// FB01 s22 Q65/Q62 (reused for ECG) evidence (copied from the s21 check; matrix answers fixed to the bank's correct[]{rowId,columnIds} shape,
// plus an exhaustive pass: every possible response set scores identically on the old and new record).
// FB01 s21 repair evidence: saved attempts on every changed record keep their stored score and are
// never regraded. Completed-set entries on a record whose fingerprint changed are classed "changed";
// an in-progress resume hits the fingerprint mismatch that sends hydrateSession (src/App.tsx) to recovery.
// Keys and option/token IDs are unchanged, so the canonical answer scores full credit on old and new records.
// Run: npx tsx docs/evidence/MAINT-2026-12-24-FB01-S24-Q21Q25/history-check.ts <baseRef> <bank:id> [...]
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
    case "multiple_choice": case "select_all": case "ordered_response": return { optionIds: [...q.correct] };
    case "bowtie": return { bowtie: { condition: [q.bowtie.condition.correct], actions: [...q.bowtie.actions.correct], parameters: [...q.bowtie.parameters.correct] } };
    case "dropdown_cloze": return { dropdowns: Object.fromEntries(q.dropdowns.map((d: any) => [d.id, d.correct])) };
    case "matrix": return { matrix: Object.fromEntries(q.correct.map((c: any) => [c.rowId, [...c.columnIds]])) };
    case "highlight": return { segments: [...q.highlight.correct] };
    case "fill_in_blank": return { blanks: Object.fromEntries(q.blanks.map((b: any) => [b.id, String(b.numeric?.value ?? b.acceptable?.[0])])) };
    default: throw new Error(`no canonical answer for ${q.itemType}`);
  }
};
// A deliberately imperfect answer: drop one keyed ID (or pick a wrong option for single-answer types).
const partial = (q: any): AnswerState => {
  const a: any = JSON.parse(JSON.stringify(canonical(q)));
  if (q.itemType === "multiple_choice") a.optionIds = [q.options.find((o: any) => !q.correct.includes(o.id)).id];
  else if (q.itemType === "select_all") a.optionIds = a.optionIds.slice(1);
  else if (q.itemType === "ordered_response") a.optionIds = [a.optionIds[1], a.optionIds[0], ...a.optionIds.slice(2)];
  else if (q.itemType === "bowtie") a.bowtie.actions = a.bowtie.actions.slice(0, 1);
  else if (q.itemType === "dropdown_cloze") { const d = q.dropdowns[0]; a.dropdowns[d.id] = d.options.find((o: any) => o.id !== d.correct).id; }
  else if (q.itemType === "matrix") { const r = q.correct[0]; a.matrix[r.rowId] = [q.matrix.columns.find((c: any) => !r.columnIds.includes(c.id)).id]; }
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
  // Exhaustive: every complete response set (select_all: every nonempty subset; single_per_row matrix: every row×column choice).
  const all: AnswerState[] = [];
  if (n.itemType === "dropdown_cloze") {
    const ds = n.dropdowns; const rec = (i: number, acc: Record<string, string>) => { if (i === ds.length) { all.push({ dropdowns: { ...acc } }); return; } for (const o of ds[i].options) rec(i + 1, { ...acc, [ds[i].id]: o.id }); };
    rec(0, {});
  }
  if (n.itemType === "ordered_response") { const perm = (xs: string[]): string[][] => xs.length <= 1 ? [xs] : xs.flatMap((x, i) => perm([...xs.slice(0, i), ...xs.slice(i + 1)]).map((p) => [x, ...p])); for (const p of perm(n.options.map((x: any) => x.id))) all.push({ optionIds: p }); }
  if (n.itemType === "highlight") { const ids = n.highlight.segments.filter((x: any) => x.selectable).map((x: any) => x.id); for (let m = 1; m < 1 << ids.length; m++) all.push({ segments: ids.filter((_: any, i: number) => m & (1 << i)) }); }
  if (n.itemType === "multiple_choice") for (const x of n.options) all.push({ optionIds: [x.id] });
  if (n.itemType === "select_all") { const ids = n.options.map((x: any) => x.id); for (let m = 1; m < 1 << ids.length; m++) all.push({ optionIds: ids.filter((_: any, i: number) => m & (1 << i)) }); }
  if (n.itemType === "matrix" && n.matrix.selectionMode === "single_per_row") {
    const rows = n.matrix.rows.map((r: any) => r.id), cols = n.matrix.columns.map((c: any) => c.id);
    const rec = (i: number, acc: Record<string, string[]>) => { if (i === rows.length) { all.push({ matrix: { ...acc } }); return; } for (const c of cols) rec(i + 1, { ...acc, [rows[i]]: [c] }); };
    rec(0, {});
  }
  if (n.itemType === "bowtie") {
    const subsets = (ids: string[], max: number) => { const out: string[][] = []; for (let m = 1; m < 1 << ids.length; m++) { const s = ids.filter((_: any, i: number) => m & (1 << i)); if (s.length <= max) out.push(s); } return out; };
    const z = n.bowtie;
    for (const c of z.condition.tokens.map((t: any) => t.id)) for (const a of subsets(z.actions.tokens.map((t: any) => t.id), 2)) for (const p of subsets(z.parameters.tokens.map((t: any) => t.id), 2)) all.push({ bowtie: { condition: [c], actions: a, parameters: p } });
  }
  if (n.itemType === "fill_in_blank") {
    for (const b of n.blanks) {
      const v = b.numeric?.value, t = b.numeric?.tolerance ?? 0;
      const probes = new Set<string>([...(b.acceptable ?? []), "", "abc", "0"]);
      if (typeof v === "number") for (const p of [String(v), v.toFixed(1), v.toFixed(2), String(+(v + t).toFixed(4)), String(+(v - t).toFixed(4)), String(+(v + t + 0.01).toFixed(4)), String(+(v - t - 0.01).toFixed(4)), `${v} hours`, `${v}x`, `${v} ${b.numeric.unit}`, String(v + 1), String(v - 1)]) probes.add(p);
      for (const p of probes) all.push({ blanks: { ...Object.fromEntries(n.blanks.map((x: any) => [x.id, String(x.numeric?.value ?? x.acceptable?.[0])])), [b.id]: p } });
    }
    const res = all.map((a) => `${JSON.stringify(a.blanks)}=${scoreQuestion(n, a).earned}`); console.log("     probes(new): " + res.join(" | "));
  }
  if (all.length) {
    const same = all.filter((a) => { const x = scoreQuestion(o, a), y = scoreQuestion(n, a); return x.earned === y.earned && x.possible === y.possible; }).length;
    const fullSets = all.filter((a) => { const y = scoreQuestion(n, a); return y.earned === y.possible; }).length;
    check(same === all.length, `exhaustive: ${same}/${all.length} response sets score identically on old and new record (${fullSets} full-credit set)`);
  }
  const key = (q: any) => JSON.stringify(q.correct ?? q.highlight?.correct ?? q.dropdowns?.map((d: any) => [d.id, d.correct]) ?? (q.bowtie && [q.bowtie.condition.correct, q.bowtie.actions.correct, q.bowtie.parameters.correct]));
  check(key(o) === key(n), `stored key unchanged ${key(n)}`);
  const order = (q: any) => JSON.stringify(q.options?.map((x: any) => x.id) ?? q.highlight?.segments.map((x: any) => x.id) ?? q.dropdowns?.map((d: any) => d.options.map((x: any) => x.id)) ?? (q.bowtie && ["condition", "actions", "parameters"].map((zone) => q.bowtie[zone].tokens.map((t: any) => t.id))) ?? [q.matrix?.rows.map((r: any) => r.id), q.matrix?.columns.map((c: any) => c.id)]);
  check(order(o) === order(n), `stored option/row/column ID order unchanged ${order(n)}`);
  const full = scoreQuestion(n, canonical(n));
  check(full.earned === full.possible, `new record canonical answer = ${full.earned}/${full.possible}`);
}
console.log(fail ? `${fail} FAILED` : "ALL PASS");
process.exit(fail ? 1 : 0);
