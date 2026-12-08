// Offline only. Resolve and validate an entire export before including any observation.
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import {
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  realpathSync,
  renameSync,
  writeFileSync,
} from "node:fs";
import { basename, dirname, join, relative, resolve, sep } from "node:path";
import { parseArgs } from "node:util";
import { pathToFileURL } from "node:url";
import { z } from "zod";
import { validateBankObject } from "../src/schema";
import type { Question, QuestionRecord } from "../src/types";
import { questionFingerprint } from "../src/completedMemory";
import {
  agentPattern,
  canonical,
  compare,
  exportMeta,
  families,
  labelPattern,
  languages,
  leafIds,
  matches,
  questionContentHash,
  queueAlgoVersion,
  queueHash,
  quoteValid,
  regions,
  rules,
  runPattern,
  schema,
  scopes,
  shardQueue,
  terminal,
  type Finding,
  type Flag,
  type Manifest,
  type Unit,
} from "../src/clankerMode";

const stamp = z.iso.datetime();
const count = z.number().int().nonnegative();
const hash = z.string().regex(/^clanker-content-v1:[a-f0-9]{16}$/);
const filter = z
  .strictObject({ scope: z.enum(scopes), shard: count.min(1), of: count.min(1).max(64) })
  .refine((f) => f.shard <= f.of);
const runtime = {
  viewport: z.strictObject({ width: count, height: count, devicePixelRatio: z.number().positive() }),
  userAgent: z.string(),
};
const meta = z.strictObject({
  exportedAt: stamp,
  counts: z.strictObject({ presented: count, submitted: count, reviewed: count, skipped: count }),
  expectedUnits: count,
  expectedScoredLeaves: count,
  inspectedScoredLeaves: count,
});
const manifestSchema = z.strictObject({
  recordType: z.literal("run_manifest"),
  schema: z.literal(schema),
  queueAlgoVersion: z.literal(queueAlgoVersion),
  runId: z.string().regex(runPattern),
  campaignId: z.string().min(1).regex(labelPattern),
  filter,
  build: z.union([
    z.strictObject({ status: z.literal("stamped"), buildId: z.string().min(1), builtAt: stamp }),
    z.strictObject({ status: z.literal("unverified_dev"), buildId: z.null(), builtAt: z.null() }),
  ]),
  provenance: z.strictObject({
    agent: z.string().regex(agentPattern),
    family: z.enum(families),
    model: z.string().min(1).regex(labelPattern),
    env: z.string().min(1).regex(labelPattern),
  }),
  expectedUnits: count,
  expectedScoredLeaves: count,
  queueHash: hash,
  runtimeAtStart: z.strictObject(runtime),
  continueFrom: z
    .strictObject({
      runId: z.string().regex(runPattern),
      skippedCount: count,
      skippedQuestionIds: z.array(z.string()),
    })
    .nullable(),
  startedAt: stamp,
  languageMode: z.enum(languages),
  exportMeta: meta,
});
const findingSchema = z.strictObject({
  phase: z.enum(["pre", "post"]),
  flag: z.enum(Object.keys(rules) as Flag[]),
  partOrdinal: count.min(1).nullable(),
  statement: z.string().refine((s) => !!s.trim() && [...s].length <= 600),
  evidence: z
    .strictObject({
      quotes: z.array(z.string()).optional(),
      missing: z.string().optional(),
      expected: z.string().optional(),
      region: z.string().optional(),
      observed: z.string().optional(),
      artifactRef: z.string().optional(),
    })
    .default({}),
});
const item = z.enum([
  "multiple_choice",
  "select_all",
  "ordered_response",
  "fill_in_blank",
  "matrix",
  "dropdown_cloze",
  "highlight",
  "bowtie",
  "case_study",
]);
const strings = z.array(z.string());
const mapping = z.record(z.string(), z.string());
const answerFields = {
  optionIds: strings.optional(),
  blanks: mapping.optional(),
  matrix: z.record(z.string(), strings).optional(),
  dropdowns: mapping.optional(),
  segments: strings.optional(),
  bowtie: z
    .strictObject({
      condition: strings.optional(),
      actions: strings.optional(),
      parameters: strings.optional(),
    })
    .optional(),
};
const answer = z.strictObject({
  ...answerFields,
  caseStudy: z.record(z.string(), z.strictObject(answerFields)).optional(),
});
const outcome = {
  submittedAnswer: answer,
  keyedAnswer: answer,
  wasCorrect: z.boolean(),
  score: z.strictObject({ earned: count, possible: count }).refine((s) => s.earned <= s.possible),
};
const base = {
  recordType: z.literal("unit"),
  runId: z.string(),
  questionId: z.string(),
  contentHash: hash,
  seq: count.min(1),
  sourceLabel: z.string(),
  questionFingerprint: z.string(),
  itemType: item,
  firstPresentedAt: stamp,
  findings: z.array(findingSchema),
};
const submission = {
  ...base,
  ...runtime,
  ...outcome,
  submittedAt: stamp,
  confidence: count.min(1).max(5),
  languageModeAtSubmit: z.enum(languages),
};
const part = { ...outcome, partOrdinal: count.min(1), partId: z.string(), itemType: item };
const pre = z.strictObject({ pre: z.string() });
const unitSchema = z.discriminatedUnion("status", [
  z.strictObject({ ...base, status: z.literal("presented"), findings: z.array(findingSchema).length(0) }),
  z.strictObject({ ...base, status: z.literal("skipped"), skippedAt: stamp, note: z.string(), domText: pre }),
  z.strictObject({
    ...submission,
    status: z.literal("submitted"),
    domText: pre,
    parts: z.array(z.strictObject(part)),
  }),
  z.strictObject({
    ...submission,
    status: z.literal("reviewed"),
    reviewedAt: stamp,
    note: z.string(),
    domText: pre.extend({ post: z.string() }),
    parts: z.array(z.strictObject({ ...part, inspected: z.boolean() })),
  }),
]);
function requireThat(value: unknown, message: string): asserts value {
  if (!value) throw new Error(message);
}
const same = (a: unknown, b: unknown) => canonical(a) === canonical(b);
const git = (...args: string[]) =>
  execFileSync("git", args, {
    encoding: "utf8",
    maxBuffer: 128 * 1024 * 1024,
    stdio: ["ignore", "pipe", "pipe"],
  });
function commitAt(ref: string) {
  try {
    return git("rev-parse", "--verify", "--end-of-options", ref + "^{commit}").trim();
  } catch {
    throw new Error(`Commit unavailable: ${ref}. Fetch the commit and rerun.`);
  }
}
function resolveBuild(build: Manifest["build"], allow: boolean, fallback: string) {
  const id = build.buildId ?? "";
  if (/^[0-9a-f]{40}$/i.test(id)) return { commit: commitAt(id), resolution: "stamped" };
  const local = /^([0-9a-f]{40})-(.+)$/i.exec(id);
  const localBuild = local && stamp.safeParse(local[2]).success;
  requireThat(localBuild || !id || id.startsWith("local-"), "Malformed buildId");
  const resolution = localBuild ? "local_build" : "unverified_dev";
  requireThat(allow, `${resolution} requires --allow-unverified-build`);
  return { commit: localBuild ? commitAt(local[1]) : fallback, resolution };
}
function banksAt(commit: string) {
  const records: QuestionRecord[] = [];
  const seen = new Set<string>();
  for (const path of git("ls-tree", "-z", "--name-only", commit + ":banks")
    .split("\0")
    .filter((p) => /^[^/]+\.json$/.test(p))
    .sort(compare)) {
    const checked = validateBankObject(JSON.parse(git("show", commit + ":banks/" + path)), {
      requireMeta: true,
    });
    if (!checked.ok) throw new Error(`${commit}:banks/${path}: ${checked.reasons.join("; ")}`);
    for (const question of checked.value.questions) {
      requireThat(!seen.has(question.id), "Duplicate bundled questionId");
      seen.add(question.id);
      records.push({ question, sourceLabel: basename(path, ".json"), sourceKind: "bundled" });
    }
  }
  requireThat(records.length, "No bundled records at commit");
  return records;
}

type Run = {
  m: Manifest;
  at: string;
  units: Unit[];
  commit: string;
  resolution: string;
  questions: Map<string, Question>;
};
function validate(
  text: string,
  campaign: string,
  allow: boolean,
  fallback: string,
  recordsAt: (commit: string) => QuestionRecord[],
): Run {
  const lines = text
    .trimEnd()
    .split(/\r?\n/)
    .map((s) => JSON.parse(s));
  const { exportMeta: header, ...m } = manifestSchema.parse(lines[0]);
  requireThat(m.campaignId === campaign, "campaign mismatch");
  const { commit, resolution } = resolveBuild(m.build, allow, fallback);
  const queue = shardQueue(recordsAt(commit), m.filter);
  requireThat(m.queueHash === queueHash(queue), "queueHash mismatch");
  requireThat(
    m.expectedUnits === queue.length &&
      m.expectedScoredLeaves === queue.reduce((n, e) => n + leafIds(e.question).length, 0),
    "shard totals mismatch",
  );
  const chain = m.continueFrom;
  const excluded = new Set(chain?.skippedQuestionIds);
  if (chain)
    requireThat(
      chain.runId !== m.runId &&
        excluded.size === chain.skippedCount &&
        same(
          queue.filter((e) => excluded.has(e.question.id)).map((e) => e.question.id),
          chain.skippedQuestionIds,
        ),
      "invalid continuation",
    );
  const playable = queue.filter((e) => !excluded.has(e.question.id));
  const questions = new Map<string, Question>();
  const units = lines.slice(1).map((raw, i) => {
    // Bad/missing evidence is a finding outcome, not a reason to discard an otherwise valid export.
    const u = unitSchema.parse(raw) as Unit;
    const e = playable[i];
    requireThat(e && e.seq === u.seq && e.question.id === u.questionId, "seq or questionId mismatch");
    requireThat(e.contentHash === u.contentHash, "contentHash mismatch");
    requireThat(
      e.sourceLabel === u.sourceLabel &&
        u.runId === m.runId &&
        e.question.itemType === u.itemType &&
        questionFingerprint(e.question) === u.questionFingerprint,
      "unit identity mismatch",
    );
    requireThat(i === lines.length - 2 || terminal(u), "nonlinear lifecycle");
    const times = [
      m.startedAt,
      u.firstPresentedAt,
      u.submittedAt,
      u.reviewedAt ?? u.skippedAt,
      header.exportedAt,
    ]
      .filter((s): s is string => !!s)
      .map(Date.parse);
    requireThat(
      times.every((t, i) => !i || t >= times[i - 1]),
      "invalid lifecycle timestamps",
    );
    const parts = e.question.itemType === "case_study" ? e.question.caseStudy.questions : [];
    if (u.parts)
      requireThat(
        u.parts.length === parts.length &&
          u.parts.every(
            (p, i) => p.partOrdinal === i + 1 && p.partId === parts[i].id && p.itemType === parts[i].itemType,
          ),
        "part identity mismatch",
      );
    if (u.status === "skipped") requireThat(u.note?.trim() || u.findings.length, "skip requires a reason");
    for (const f of u.findings)
      requireThat(
        (f.phase === "post" ? u.status === "reviewed" : !rules[f.flag].postOnly) &&
          (f.partOrdinal === null || f.partOrdinal <= parts.length),
        "invalid finding phase or part",
      );
    questions.set(u.questionId, e.question);
    return u;
  });
  requireThat(same(header, exportMeta(m, units, header.exportedAt)), "exportMeta mismatch");
  return { m, at: header.exportedAt, units, commit, resolution, questions };
}

function isPrefix(early: Run, late: Run) {
  if (!same(early.m, late.m) || early.at >= late.at || early.units.length > late.units.length) return false;
  if (late.units.slice(early.units.length).some((u) => u.firstPresentedAt < early.at)) return false;
  return early.units.every((a, i) => {
    const b = late.units[i];
    if (a.status === b.status || terminal(a)) return same(a, b);
    if (a.status === "submitted" && (b.status !== "reviewed" || b.reviewedAt! < early.at)) return false;
    if (a.status === "presented" && (b.submittedAt ?? b.skippedAt ?? "") < early.at) return false;
    return Object.entries(a).every(([k, v]) => {
      if (k === "status") return true;
      if (k === "findings")
        return (
          a.status === "presented" ||
          same(
            v,
            b.findings.filter((f) => f.phase === "pre"),
          )
        );
      if (k === "parts")
        return same(
          v,
          b.parts?.map(({ inspected: _inspected, ...p }) => p),
        );
      if (k === "domText") return same(v, { pre: b.domText?.pre });
      return same(v, b[k as keyof Unit]);
    });
  });
}

function stringLeaves(v: unknown): string[] {
  if (typeof v === "string") return [v];
  return v && typeof v === "object" ? Object.values(v).flatMap(stringLeaves) : [];
}
export function evidenceStatus(f: Finding, u: Unit, q: Question) {
  const rule = rules[f.flag];
  const e = f.evidence;
  const result = (
    status: "verified" | "structural_only" | "failed" | "missing",
    reason: string,
    sources: string[] = [],
  ) => ({ status, reason, sources });
  if (rule.kind === "VISUAL") {
    if (!e.region || !e.observed?.trim()) return result("missing", "Region or observation missing");
    return regions.includes(e.region)
      ? result("structural_only", "Region and observation recorded")
      : result("failed", "Unknown region");
  }
  if (rule.kind === "GRADER") {
    if (!e.expected?.trim()) return result("missing", "Expected outcome missing");
    const target = f.partOrdinal === null ? u : u.parts?.[f.partOrdinal - 1];
    const consistent =
      f.flag === "grader_too_rigid" ? target?.wasCorrect === false : (target?.score?.earned ?? 0) > 0;
    return consistent
      ? result("structural_only", "Consistent with sealed outcome")
      : result("failed", "Inconsistent with sealed outcome");
  }
  if (!e.quotes?.length || (rule.kind === "OMISSION" && !e.missing?.trim()))
    return result("missing", "Quote or omission description missing");
  if (e.quotes.length < rule.count || !e.quotes.every(quoteValid))
    return result("failed", "Quote count or length invalid");
  const corpora: [string, string[]][] = [["domText.pre", [u.domText?.pre ?? ""]]];
  if (f.phase === "post") corpora.push(["domText.post", [u.domText?.post ?? ""]], ["bank", stringLeaves(q)]);
  const sources = e.quotes.map(
    (quote) => corpora.find(([, spans]) => spans.some((span) => matches(quote, span)))?.[0] ?? "unmatched",
  );
  return sources.includes("unmatched")
    ? result("failed", "Quote absent from allowed corpus", sources)
    : result("verified", "Every quote matched", sources);
}
const clinical: Flag[] = [
  "key_dispute",
  "two_defensible",
  "clinical_error",
  "rationale_error",
  "internal_conflict",
  "grader_too_rigid",
  "grader_too_permissive",
];
const construction: Flag[] = ["answer_cued", "stage_leak", "missing_info", "visual_not_necessary"];
const queueFor = (f: Flag) =>
  clinical.includes(f)
    ? "priority_clinical"
    : construction.includes(f)
      ? "priority_construction"
      : "mechanical";
const rank = { verified: 0, structural_only: 1, failed: 2, missing: 2 };
const keyOf = (u: Unit) => canonical([u.questionId, u.contentHash]);
function reports(runs: Run[], current: QuestionRecord[], target: string) {
  const observations = runs.flatMap((run) =>
    run.units.map((u) => ({ run, u, q: run.questions.get(u.questionId)! })),
  );
  const groups = new Map<string, typeof observations>();
  const ledger = [];
  for (const observation of observations) {
    const { u, q, run } = observation;
    const key = keyOf(u);
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key)!.push(observation);
    ledger.push({
      questionId: u.questionId,
      ...(q.itemType === "case_study" ? { parentQuestionId: q.id, partIds: leafIds(q) } : {}),
      contentHash: u.contentHash,
      buildId: run.m.build.buildId,
      ...run.m.provenance,
      runId: u.runId,
      firstPresentedAt: u.firstPresentedAt,
      status: u.status,
      source: "clanker",
    });
  }
  const keys = [...groups.keys()].sort(compare).map((key) => {
    const obs = groups.get(key)!;
    const first = obs[0].u;
    const findings = obs
      .flatMap(({ u, q }) =>
        u.findings.map((f) => ({
          ...f,
          runId: u.runId,
          queue: queueFor(f.flag),
          ...evidenceStatus(f, u, q),
          corroboration: new Set(
            obs
              .filter((o) =>
                o.u.findings.some((other) => other.flag === f.flag && other.partOrdinal === f.partOrdinal),
              )
              .map((o) => o.u.runId),
          ).size,
        })),
      )
      .sort(
        (a, b) =>
          rank[a.status] - rank[b.status] ||
          b.corroboration - a.corroboration ||
          compare(b.phase, a.phase) ||
          compare(canonical(a), canonical(b)),
      );
    const outcomes = obs.map(({ u, run }) => {
      const complete = u.status === "reviewed" && (u.parts ?? []).every((p) => p.inspected);
      const quiet = !u.findings.length && !u.note?.trim();
      const miss = u.wasCorrect === false || u.parts?.some((p) => !p.wasCorrect);
      return {
        runId: u.runId,
        status: u.status,
        wasCorrect: u.wasCorrect,
        score: u.score,
        parts: u.parts,
        submittedAnswer: u.submittedAnswer,
        confidence: u.confidence,
        languageModeAtSubmit: u.languageModeAtSubmit,
        viewport: u.viewport,
        userAgent: u.userAgent,
        finder: run.m.provenance,
        keyedAnswer: u.keyedAnswer,
        note: u.note,
        completeness: complete ? "complete" : "incomplete",
        provenance: `${run.commit}:banks/${u.sourceLabel}.json#${u.questionId}`,
        queue:
          quiet && miss ? "unexplained_miss" : quiet && complete && u.wasCorrect ? "no_issue_observed" : null,
      };
    });
    return {
      questionId: first.questionId,
      contentHash: first.contentHash,
      sourceLabel: first.sourceLabel,
      outcomes,
      findings,
      disagreement:
        new Set(outcomes.flatMap((o) => (o.wasCorrect === undefined ? [] : [o.wasCorrect]))).size > 1,
      queues: [
        ...new Set([...findings.map((f) => f.queue), ...outcomes.flatMap((o) => (o.queue ? [o.queue] : []))]),
      ].sort(compare),
    };
  });
  const queueNames = [
    "priority_clinical",
    "priority_construction",
    "mechanical",
    "unexplained_miss",
    "no_issue_observed",
  ];
  const queues = Object.fromEntries(
    queueNames.map((name) => {
      const rows = keys
        .flatMap((k) =>
          k.findings
            .filter((f) => f.queue === name)
            .map((f) => ({ questionId: k.questionId, contentHash: k.contentHash, ...f })),
        )
        .sort(
          (a, b) =>
            rank[a.status] - rank[b.status] ||
            b.corroboration - a.corroboration ||
            compare(b.phase, a.phase) ||
            compare(canonical(a), canonical(b)),
        );
      return [
        name,
        {
          keys: keys.filter((k) => k.queues.includes(name)).map((k) => [k.questionId, k.contentHash]),
          findings: rows,
          unverified: rows.filter((f) => f.status !== "verified").length,
        },
      ];
    }),
  );
  const reviewed = observations.filter((o) => o.u.status === "reviewed");
  const coverage = current
    .flatMap(({ question: q }) => {
      const hash = questionContentHash(q);
      const seen = reviewed.filter((o) => o.q.id === q.id);
      function status(leaf?: string) {
        const found = leaf
          ? seen.filter((o) =>
              o.q.itemType === "case_study"
                ? o.u.parts?.some((p) => p.partId === leaf && p.inspected)
                : leaf === o.q.id,
            )
          : seen;
        return found.some((o) => o.u.contentHash === hash) ? "covered" : found.length ? "stale" : "uncovered";
      }
      return [
        { kind: "unit", id: q.id, status: status() },
        ...leafIds(q).map((id) => ({ kind: "leaf", id, status: status(id) })),
      ];
    })
    .sort((a, b) => compare(a.kind, b.kind) || compare(a.id, b.id));
  const currentUnits = new Set(current.map((r) => r.question.id));
  const currentLeaves = new Set(current.flatMap((r) => leafIds(r.question)));
  const retired = observations.flatMap(({ q }) => [
    ...(!currentUnits.has(q.id) ? [{ kind: "unit", id: q.id, status: "retired" }] : []),
    ...leafIds(q)
      .filter((id) => !currentLeaves.has(id))
      .map((id) => ({ kind: "leaf", id, status: "retired" })),
  ]);
  for (const row of new Map(retired.map((r) => [canonical(r), r])).values()) coverage.push(row);
  const summary = queueNames
    .map((n) => `- ${n}: ${queues[n].keys.length} keys, ${queues[n].unverified} unverified findings`)
    .join("\n");
  const sections = queueNames.map((name) => {
    const queue = queues[name];
    const rows = queue.findings.map(
      (f) =>
        `- ${f.questionId} · ${f.flag} · ${f.phase} · ${f.status} · ${f.corroboration} run(s) · ${f.statement}`,
    );
    if (!rows.length) rows.push(...queue.keys.map(([id]) => "- " + id));
    return ["## " + name, rows.join("\n") || "No entries."].join("\n\n");
  });
  const provenance = keys.map((k) => {
    const pointers = [...new Set(k.outcomes.map((o) => o.provenance))].join(", ");
    const disagreement = k.disagreement ? " · mixed correct/incorrect outcomes" : "";
    return `- ${k.questionId} · ${k.contentHash} · ${k.sourceLabel} · ${pointers}${disagreement}`;
  });
  const triage = ["# Advisory findings", summary, ...sections, "## Sources", provenance.join("\n")].join(
    "\n\n",
  );
  const counts = ["unit", "leaf"].map((kind) => {
    const rows = coverage.filter((c) => c.kind === kind);
    return (
      `${kind}: ${rows.filter((c) => c.status !== "retired").length} current; ` +
      ["covered", "stale", "uncovered", "retired"]
        .map((s) => s + " " + rows.filter((c) => c.status === s).length)
        .join(", ")
    );
  });
  const cov =
    "# Coverage at " +
    target +
    "\n\n" +
    counts.join("\n\n") +
    "\n\n" +
    coverage.map((c) => `- ${c.kind} · ${c.id} · ${c.status}`).join("\n");
  function metrics(label: string, group: Run[]) {
    const ids = new Set(group.map((r) => r.m.runId));
    const units = group.flatMap((r) => r.units);
    const findings = keys.flatMap((k) => k.findings).filter((f) => ids.has(f.runId));
    const misses = keys
      .flatMap((k) => k.outcomes)
      .filter((o) => ids.has(o.runId) && o.queue === "unexplained_miss").length;
    const ratio = (a: number, b: number) =>
      b ? `${a}/${b} (${((a / b) * 100).toFixed(1)}%)` : "n/a (0 denominator)";
    const reviewed = units.filter((u) => u.status === "reviewed").length;
    return (
      `## ${label}\n\nReviewed / expected: ${reviewed}/${group.reduce((n, r) => n + r.m.expectedUnits - (r.m.continueFrom?.skippedCount ?? 0), 0)}. Findings per presented unit: ${units.length ? (findings.length / units.length).toFixed(2) : "n/a"}.\n\n` +
      ["TEXT", "OMISSION", "VISUAL", "GRADER"]
        .map((kind) => {
          const fs = findings.filter((f) => rules[f.flag].kind === kind);
          return `- ${kind} verified: ${ratio(fs.filter((f) => f.status === "verified").length, fs.length)}`;
        })
        .join("\n") +
      `\n- Corroborated: ${ratio(findings.filter((f) => f.corroboration > 1).length, findings.length)}\n- Unexplained misses per graded unit: ${ratio(misses, units.filter((u) => u.wasCorrect !== undefined).length)}\n- Precision (overall, verified, corroborated), confirmed-new yield and adjudication load: awaiting adjudication.`
    );
  }
  const metricsMd =
    "# Finder metrics\n\n" +
    summary +
    "\n\n" +
    [
      metrics("Pooled", runs),
      ...[...new Set(runs.map((r) => r.m.provenance.agent))].sort(compare).map((a) =>
        metrics(
          a,
          runs.filter((r) => r.m.provenance.agent === a),
        ),
      ),
    ].join("\n\n");
  return { keys, queues, coverage, ledger, triage, cov, metricsMd, summary };
}

function physical(path: string): string {
  return existsSync(path) ? realpathSync(path) : join(physical(dirname(path)), basename(path));
}
function within(path: string, root: string) {
  const rel = relative(resolve(root), physical(resolve(path)));
  requireThat(
    rel !== ".." && !rel.startsWith(".." + sep) && !rel.startsWith(sep),
    "Paths must stay under the private campaign directory",
  );
}
function atomic(path: string, contents: string) {
  const tmp = path + "." + process.pid + ".tmp";
  writeFileSync(tmp, contents, { mode: 0o600, flag: "wx" });
  renameSync(tmp, path);
}
export function triage(args: string[]) {
  const { values: v } = parseArgs({
    args,
    options: {
      campaign: { type: "string" },
      in: { type: "string" },
      out: { type: "string" },
      "coverage-at": { type: "string" },
      "allow-unverified-build": { type: "boolean" },
    },
  });
  const campaign = v.campaign;
  requireThat(
    campaign && campaign !== "." && campaign !== ".." && labelPattern.test(campaign) && v.in && v.out,
    "Require --campaign <id> --in <dir> --out <dir> [--coverage-at <commit>] [--allow-unverified-build]",
  );
  const root = resolve("scratch/clanker", campaign);
  within(root, resolve("scratch/clanker"));
  within(v.in, root);
  within(v.out, root);
  const target = commitAt(v["coverage-at"] ?? "HEAD");
  const cache = new Map<string, QuestionRecord[]>();
  function recordsAt(commit: string) {
    if (!cache.has(commit)) cache.set(commit, banksAt(commit));
    return cache.get(commit)!;
  }
  const files = readdirSync(v.in)
    .filter((f) => f.endsWith(".jsonl"))
    .sort(compare);
  requireThat(files.length, "No JSONL inputs");
  const inputs = files.map((f) => {
    const path = join(v.in!, f);
    within(path, root);
    const bytes = readFileSync(path);
    return { f, sha: createHash("sha256").update(bytes).digest("hex"), text: bytes.toString("utf8") };
  });
  const accepted = new Map<string, { run: Run; sha: string }[]>();
  const intake: string[] = [];
  const errors: string[] = [];
  for (const input of inputs) {
    try {
      const run = validate(input.text, campaign, !!v["allow-unverified-build"], target, recordsAt);
      if (!accepted.has(run.m.runId)) accepted.set(run.m.runId, []);
      accepted.get(run.m.runId)!.push({ run, sha: input.sha });
      intake.push(`- ${input.f} · ${input.sha} · ${run.m.runId} · ${run.resolution} · ${run.commit}`);
    } catch (e) {
      const reason = e instanceof Error ? e.message : String(e);
      errors.push(input.f + ": " + reason);
      intake.push(`- ${input.f} · ${input.sha} · rejected: ${reason}`);
    }
  }
  const runs: Run[] = [];
  for (const id of [...accepted.keys()].sort(compare)) {
    const versions = accepted.get(id)!.sort((a, b) => compare(a.run.at, b.run.at) || compare(a.sha, b.sha));
    for (let i = 1; i < versions.length; i++) {
      const a = versions[i - 1],
        b = versions[i];
      if (a.sha !== b.sha && !isPrefix(a.run, b.run)) errors.push("Conflicting exports for " + id);
    }
    const latest = versions[versions.length - 1];
    runs.push(latest.run);
    intake.push(`- Selected ${id} · ${latest.sha}`);
  }
  mkdirSync(v.out, { recursive: true });
  const intakeDoc =
    `# Intake\n\nCoverage commit: ${target}. Unverified development builds use this commit as their comparison snapshot.\n\n` +
    intake.join("\n") +
    "\n";
  if (errors.length) {
    atomic(join(v.out, "INTAKE.md"), intakeDoc + "\nIntake refused.\n" + errors.join("\n") + "\n");
    throw new Error(errors.join("\n"));
  }
  const report = reports(runs, recordsAt(target), target);
  const ledgerDir = resolve("scratch/benchmark-exposure-ledger");
  within(ledgerDir, resolve("scratch"));
  mkdirSync(ledgerDir, { recursive: true });
  const ledgerPath = join(ledgerDir, `CLANKER-${campaign}-EXPOSURE.json`);
  within(ledgerPath, ledgerDir);
  const ledger: typeof report.ledger = existsSync(ledgerPath)
    ? JSON.parse(readFileSync(ledgerPath, "utf8"))
    : [];
  const exposureKey = (e: (typeof ledger)[number]) => canonical([e.runId, e.questionId]);
  const seen = new Map(ledger.map((e) => [exposureKey(e), e]));
  for (const entry of report.ledger) {
    const old = seen.get(exposureKey(entry));
    // Exposure is a first-observation ledger. Subsequent seals appear in TRIAGE.
    if (old) requireThat(same({ ...old, status: entry.status }, entry), "Conflicting exposure identity");
    else {
      ledger.push(entry);
      seen.set(exposureKey(entry), entry);
    }
  }
  const json = (v: unknown) => JSON.stringify(v, null, 2) + "\n";
  ledger.sort((a, b) => compare(exposureKey(a), exposureKey(b)));
  atomic(ledgerPath, json(ledger));
  atomic(
    join(v.out, "TRIAGE.json"),
    json({
      campaign,
      coverageAt: target,
      keys: report.keys,
      queues: report.queues,
      coverage: report.coverage,
    }),
  );
  atomic(join(v.out, "TRIAGE.md"), report.triage + "\n");
  atomic(join(v.out, "METRICS.md"), report.metricsMd + "\n");
  atomic(join(v.out, "COVERAGE.md"), report.cov + "\n\n" + report.summary + "\n");
  atomic(join(v.out, "INTAKE.md"), intakeDoc + "\n" + report.summary + "\n");
}
if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  try {
    triage(process.argv.slice(2));
  } catch (e) {
    console.error(e instanceof Error ? e.message : e);
    process.exitCode = 1;
  }
}
