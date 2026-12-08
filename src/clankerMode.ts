import { questionFingerprint } from "./completedMemory";
import {
  getCorrectAnswer,
  getInitialAnswer,
  gradeQuestion,
  scoreQuestion,
  type AnswerState,
} from "./grading";
import type { ItemScore, LanguageMode, Question, QuestionRecord } from "./types";

export const schema = "shrimp-clanker-r4";
export const queueAlgoVersion = "clanker-queue-r4";
export const families = ["anthropic", "openai", "google", "meta", "xai", "other", "unknown"] as const;
export const scopes = ["all", "standalone", "case_study"] as const;
export const languages = ["always", "on-tap", "off"] as const;
export const regions = [
  "stem",
  "options",
  "exhibit",
  "case_tabs",
  "calculator",
  "rationale",
  "answer_banner",
  "other",
] as const;
export type Filter = { scope: (typeof scopes)[number]; shard: number; of: number };
export type Provenance = { agent: string; family: (typeof families)[number]; model: string; env: string };
export type Runtime = {
  viewport: { width: number; height: number; devicePixelRatio: number };
  userAgent: string;
};
export type Launch = {
  runId: string;
  campaignId: string;
  provenance: Provenance;
  filter: Filter;
  languageMode: LanguageMode;
  continueFrom: string | null;
  allowMemoryOnly: boolean;
};
export type Manifest = Pick<Launch, "runId" | "campaignId" | "provenance" | "filter" | "languageMode"> & {
  recordType: "run_manifest";
  schema: typeof schema;
  queueAlgoVersion: typeof queueAlgoVersion;
  build: { buildId: string | null; builtAt: string | null; status: "stamped" | "unverified_dev" };
  expectedUnits: number;
  expectedScoredLeaves: number;
  queueHash: string;
  continueFrom: { runId: string; skippedCount: number; skippedQuestionIds: string[] } | null;
  runtimeAtStart: Runtime;
  startedAt: string;
};
export const runPattern = /^[A-Za-z0-9._-]{1,80}$/;
export const labelPattern = /^[A-Za-z0-9._:-]{0,80}$/;
export const agentPattern = /^[A-Za-z0-9._-]{1,40}$/;
export const parseLaunch = (search: string): Launch => {
  const p = new URLSearchParams(search);
  const allowed = [
    "dev",
    "clanker",
    "run",
    "agent",
    "family",
    "model",
    "env",
    "scope",
    "shard",
    "of",
    "lang",
    "campaign",
    "continueFrom",
    "allowMemoryOnly",
  ];
  for (const key of p.keys()) {
    if (!allowed.includes(key)) throw new Error("Unknown launch parameter.");
    if (p.getAll(key).length !== 1) throw new Error("Duplicate launch parameter.");
  }
  function value(name: string, pattern: RegExp, fallback?: string) {
    const v = p.get(name) ?? fallback;
    if (v === undefined || !pattern.test(v)) throw new Error(`Invalid or missing ${name}.`);
    return v;
  }
  function choice<T extends string>(name: string, choices: readonly T[], fallback?: T): T {
    const v = p.get(name) ?? fallback;
    if (!choices.includes(v as T)) throw new Error(`Invalid or missing ${name}.`);
    return v as T;
  }
  value("dev", /^1$/);
  value("clanker", /^1$/);
  const shard = Number(value("shard", /^[1-9]\d*$/, "1"));
  const of = Number(value("of", /^[1-9]\d*$/, "1"));
  if (of > 64 || shard > of) throw new Error("Require 1 ≤ shard ≤ of ≤ 64.");
  const runId = value("run", runPattern);
  const continueFrom = p.has("continueFrom") ? value("continueFrom", runPattern) : null;
  if (continueFrom === runId) throw new Error("A run cannot continue itself.");
  return {
    runId,
    campaignId: value("campaign", labelPattern, "") || "unknown",
    continueFrom,
    provenance: {
      agent: value("agent", agentPattern),
      family: choice("family", families),
      model: value("model", labelPattern, "") || "unknown",
      env: value("env", labelPattern, "") || "unknown",
    },
    filter: { scope: choice("scope", scopes, "all"), shard, of },
    languageMode: choice("lang", languages, "always"),
    allowMemoryOnly: p.has("allowMemoryOnly") && value("allowMemoryOnly", /^1$/) === "1",
  };
};

export const compare = (a: string, b: string) => (a < b ? -1 : a > b ? 1 : 0);
export function canonical(value: unknown): string {
  return JSON.stringify(value, (_, v) =>
    v && typeof v === "object" && !Array.isArray(v)
      ? Object.fromEntries(
          Object.keys(v)
            .sort(compare)
            .map((k) => [k, v[k]]),
        )
      : v,
  );
}
const encoder = new TextEncoder();
function fnv(s: string) {
  let h = 0xcbf29ce484222325n;
  for (const b of encoder.encode(s)) h = BigInt.asUintN(64, (h ^ BigInt(b)) * 0x100000001b3n);
  return h;
}
const hash = (v: unknown) => "clanker-content-v1:" + fnv(canonical(v)).toString(16).padStart(16, "0");
export const questionContentHash = (q: Question) => hash(q);
export const leafIds = (q: Question) =>
  q.itemType === "case_study" ? q.caseStudy.questions.map((p) => p.id) : [q.id];
export type Entry = QuestionRecord & { seq: number; contentHash: string };
export function shardQueue(records: QuestionRecord[], { scope, shard, of }: Filter): Entry[] {
  return records
    .filter(
      ({ question: q }) =>
        (scope === "all" || (scope === "case_study") === (q.itemType === "case_study")) &&
        fnv("clanker-shard-r4:" + q.id) % BigInt(of) === BigInt(shard - 1),
    )
    .map((r) => ({ ...r, order: fnv("clanker-order-r4:" + r.question.id) }))
    .sort((a, b) =>
      a.order === b.order ? compare(a.question.id, b.question.id) : a.order < b.order ? -1 : 1,
    )
    .map(({ question, sourceKind, sourceLabel }, i) => ({
      question,
      sourceKind,
      sourceLabel,
      seq: i + 1,
      contentHash: questionContentHash(question),
    }));
}
export const queueHash = (queue: Entry[]) => hash(queue.map((e) => [e.question.id, e.contentHash]));
export const norm = (s: string) =>
  s
    .normalize("NFKC")
    .replace(/[\t\n\r\p{Zs}]+/gu, " ")
    .trim();
export const matchKey = (s: string) => norm(s).replace(/ /g, "");
export const quoteValid = (s: string) =>
  [...s].length <= 300 && [...s.replace(/[\p{P}\p{Z}]/gu, "")].length >= 3;
export const matches = (quote: string, corpus: string) =>
  quoteValid(quote) && !!matchKey(quote) && matchKey(corpus).includes(matchKey(quote));

const text = (count: number, postOnly = false) => ({ kind: "TEXT" as const, count, postOnly });
export const rules = {
  answer_cued: text(1),
  stage_leak: text(1),
  english_only_choice: text(1),
  duplicate_phrase: text(1),
  english_friction: text(1),
  topic_mismatch: text(2),
  zh_defect: text(2),
  internal_conflict: text(2),
  visual_not_necessary: text(1),
  missing_info: { kind: "OMISSION", count: 1, postOnly: false },
  visual_defect: { kind: "VISUAL", count: 0, postOnly: false },
  ui_bug: { kind: "VISUAL", count: 0, postOnly: false },
  key_dispute: text(2, true),
  two_defensible: text(2, true),
  rationale_error: text(2, true),
  clinical_error: text(1, true),
  positional_ref: text(1, true),
  grader_too_rigid: { kind: "GRADER", count: 0, postOnly: true },
  grader_too_permissive: { kind: "GRADER", count: 0, postOnly: true },
} as const;
export type Flag = keyof typeof rules;
export type Finding = {
  phase: "pre" | "post";
  flag: Flag;
  partOrdinal: number | null;
  statement: string;
  evidence: {
    quotes?: string[];
    missing?: string;
    region?: (typeof regions)[number];
    observed?: string;
    artifactRef?: string;
    expected?: string;
  };
};
export type Outcome = {
  submittedAnswer: AnswerState;
  keyedAnswer: AnswerState;
  wasCorrect: boolean;
  score: ItemScore;
};
export type Part = Outcome & {
  partOrdinal: number;
  partId: string;
  itemType: Question["itemType"];
  inspected?: boolean;
};
export type Unit = Partial<Outcome & Runtime> & {
  runId: string;
  recordType: "unit";
  seq: number;
  questionId: string;
  contentHash: string;
  questionFingerprint: string;
  sourceLabel: string;
  itemType: Question["itemType"];
  status: "presented" | "submitted" | "reviewed" | "skipped";
  firstPresentedAt: string;
  submittedAt?: string;
  reviewedAt?: string;
  skippedAt?: string;
  confidence?: number;
  languageModeAtSubmit?: LanguageMode;
  findings: Finding[];
  parts?: Part[];
  domText?: { pre: string; post?: string };
  note?: string;
};
export const presented = (runId: string, e: Entry, firstPresentedAt: string): Unit => ({
  runId,
  recordType: "unit",
  seq: e.seq,
  questionId: e.question.id,
  contentHash: e.contentHash,
  questionFingerprint: questionFingerprint(e.question),
  sourceLabel: e.sourceLabel,
  itemType: e.question.itemType,
  status: "presented",
  firstPresentedAt,
  findings: [],
});
export function gradeSubmission(q: Question, answer: AnswerState) {
  const outcome = (question: Question, submittedAnswer: AnswerState): Outcome => ({
    submittedAnswer,
    keyedAnswer: getCorrectAnswer(question),
    wasCorrect: gradeQuestion(question, submittedAnswer),
    score: scoreQuestion(question, submittedAnswer),
  });
  return {
    ...outcome(q, answer),
    parts:
      q.itemType === "case_study"
        ? q.caseStudy.questions.map((p, i) => ({
            partOrdinal: i + 1,
            partId: p.id,
            itemType: p.itemType,
            ...outcome(p, answer.caseStudy?.[p.id] ?? getInitialAnswer(p)),
          }))
        : [],
  };
}
export const terminal = (u: Unit) => u.status === "reviewed" || u.status === "skipped";
export function continuation(queue: Entry[], ancestors: Unit[]) {
  const done = new Set(ancestors.filter(terminal).map((u) => canonical([u.questionId, u.contentHash])));
  return queue.filter((e) => done.has(canonical([e.question.id, e.contentHash]))).map((e) => e.question.id);
}
export function resume(queue: Entry[], units: Unit[], excluded: string[]) {
  const submitted = units.find((u) => u.status === "submitted");
  if (submitted) return queue.find((e) => e.question.id === submitted.questionId);
  const done = new Set([...excluded, ...units.filter(terminal).map((u) => u.questionId)]);
  return queue.find((e) => !done.has(e.question.id));
}
export function exportMeta(m: Manifest, units: Unit[], exportedAt: string) {
  const counts = { presented: 0, submitted: 0, reviewed: 0, skipped: 0 };
  let inspectedScoredLeaves = 0;
  for (const u of units) {
    counts[u.status]++;
    if (u.status === "reviewed")
      inspectedScoredLeaves +=
        u.itemType === "case_study" ? (u.parts ?? []).filter((p) => p.inspected).length : 1;
  }
  return {
    exportedAt,
    counts,
    expectedUnits: m.expectedUnits,
    expectedScoredLeaves: m.expectedScoredLeaves,
    inspectedScoredLeaves,
  };
}
export function exportText(m: Manifest, units: Unit[], at: string) {
  return (
    [{ ...m, exportMeta: exportMeta(m, units, at) }, ...[...units].sort((a, b) => a.seq - b.seq)]
      .map((v) => JSON.stringify(v))
      .join("\n") + "\n"
  );
}
