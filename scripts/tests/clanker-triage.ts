import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { triage, evidenceStatus } from "../clanker-triage";
import {
  exportText,
  gradeSubmission,
  leafIds,
  presented,
  queueAlgoVersion,
  queueHash,
  schema,
  shardQueue,
  type Finding,
  type Manifest,
  type Unit,
} from "../../src/clankerMode";
import { validateBankObject } from "../../src/schema";
import { getCorrectAnswer } from "../../src/grading";
import { baselinePart, typedBaselineCase } from "./typed-baseline-fixture";

const cwd = process.cwd(),
  repo = mkdtempSync(join(tmpdir(), "shrimp-clanker-triage-"));
try {
  process.chdir(repo);
  const git = (...args: string[]) =>
    execFileSync("git", args, { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }).trim();
  git("init");
  git("config", "user.name", "Fixture");
  git("config", "user.email", "fixture@example.invalid");
  mkdirSync("banks");
  const q = typedBaselineCase();
  const standalone = (id: string) => {
    const { answerableAfterStageId: _, ...part } = baselinePart(id);
    return part;
  };
  const bank = {
    meta: { schemaVersion: "2.1", count: 3 },
    questions: [q, standalone("stale"), standalone("retired")],
  };
  function commit() {
    writeFileSync("banks/fixture.json", JSON.stringify(bank));
    git("add", "banks");
    git("-c", "commit.gpgsign=false", "commit", "-m", "fixture");
    return git("rev-parse", "HEAD");
  }
  const first = commit();
  const result = validateBankObject(bank, { requireMeta: true });
  assert(result.ok);
  const filter = { scope: "all", shard: 1, of: 1 } as const;
  const queue = shardQueue(
    result.value.questions.map((question) => ({ question, sourceLabel: "fixture", sourceKind: "bundled" })),
    filter,
  );
  bank.questions[1].rationale.correct.en += " changed";
  bank.questions[2] = standalone("new");
  const second = commit();
  const t = (n: number) => new Date(Date.UTC(2026, 0, 1, 0, n)).toISOString();
  const rt = { userAgent: "test", viewport: { width: 800, height: 600, devicePixelRatio: 1 } };
  const m: Manifest = {
    recordType: "run_manifest",
    schema,
    queueAlgoVersion,
    runId: "one",
    campaignId: "fixture",
    filter,
    provenance: { agent: "finder", family: "unknown", model: "unknown", env: "test" },
    build: { buildId: first, builtAt: t(0), status: "stamped" },
    expectedUnits: queue.length,
    expectedScoredLeaves: queue.reduce((n, e) => n + leafIds(e.question).length, 0),
    queueHash: queueHash(queue),
    languageMode: "always",
    runtimeAtStart: rt,
    continueFrom: null,
    startedAt: t(0),
  };
  const finding = (
    flag: Finding["flag"],
    evidence: Finding["evidence"],
    phase: Finding["phase"] = "post",
  ): Finding => ({
    flag,
    phase,
    evidence,
    statement: "Synthetic observation.",
    partOrdinal: null,
  });
  const observations: Unit[] = queue.map((e) => {
    const graded = gradeSubmission(e.question, getCorrectAnswer(e.question));
    return {
      ...presented(m.runId, e, t(1)),
      ...graded,
      ...rt,
      parts: graded.parts.map((p) => ({ ...p, inspected: true })),
      status: "reviewed",
      submittedAt: t(2),
      reviewedAt: t(3),
      confidence: 4,
      languageModeAtSubmit: "always",
      domText: { pre: "Alpha anchor", post: "Revealed passage" },
      note: "",
      findings: [],
    };
  });
  const u = observations.find((o) => o.questionId === q.id)!;
  u.findings = [
    finding("answer_cued", { quotes: ["Revealed passage"] }, "pre"),
    finding("clinical_error", { quotes: ["Fixture rationale"] }),
    finding("ui_bug", { region: "options", observed: "overlap" }),
    finding("missing_info", { quotes: ["Alpha anchor"], missing: "context" }, "pre"),
    finding("zh_defect", {}),
    finding("grader_too_rigid", { expected: "higher score" }),
    finding("grader_too_permissive", { expected: "lower score" }),
  ];
  const cases: [Finding, string][] = [
    ...u.findings.map(
      (f, i) =>
        [
          f,
          ["failed", "verified", "structural_only", "verified", "missing", "failed", "structural_only"][i],
        ] as [Finding, string],
    ),
    [finding("answer_cued", { quotes: ["Alpha anchor"] }, "pre"), "verified"],
    [finding("answer_cued", { quotes: ["Revealed passage"] }), "verified"],
    [finding("topic_mismatch", { quotes: ["Alpha"] }), "failed"],
    [finding("missing_info", { quotes: ["Alpha"] }), "missing"],
    [finding("missing_info", { missing: "context", quotes: ["absent"] }), "failed"],
    [finding("visual_defect", {}), "missing"],
    [finding("visual_defect", { region: "invalid" as never, observed: "test" }), "failed"],
    [finding("grader_too_rigid", {}), "missing"],
  ];
  for (const [f, status] of cases) assert.equal(evidenceStatus(f, u, q).status, status);
  assert.deepEqual(evidenceStatus(u.findings[1], u, q).sources, ["bank"]);
  assert.equal(
    evidenceStatus(
      { ...u.findings[5], partOrdinal: 1 },
      { ...u, parts: u.parts!.map((p) => ({ ...p, wasCorrect: false })) },
      q,
    ).status,
    "structural_only",
  );
  const base = "scratch/clanker/fixture",
    input = join(base, "in"),
    out = join(base, "out");
  const ledger = "scratch/benchmark-exposure-ledger/CLANKER-fixture-EXPOSURE.json";
  mkdirSync(input, { recursive: true });
  const args = ["--campaign", "fixture", "--in", input, "--out", out, "--coverage-at", second];
  const file = join(input, "one.jsonl");
  const emit = (manifest = m, units = observations) => writeFileSync(file, exportText(manifest, units, t(5)));
  for (const [mutate, err] of [
    [
      (m: Manifest) => {
        m.queueHash = "clanker-content-v1:0000000000000000";
      },
      /queueHash/,
    ],
    [
      (_: Manifest, units: Unit[]) => {
        units[units.length - 1].contentHash = "clanker-content-v1:0000000000000000";
      },
      /contentHash/,
    ],
    [
      (_: Manifest, units: Unit[]) => {
        units[units.length - 1].seq += 1;
      },
      /seq/,
    ],
  ] as const) {
    const copy = structuredClone(m),
      units = structuredClone(observations);
    mutate(copy, units);
    emit(copy, units);
    assert.throws(() => triage(args), err);
    assert(!existsSync(ledger));
    assert(!existsSync(join(out, "TRIAGE.json")));
  }
  for (const build of [
    { buildId: null, builtAt: null, status: "unverified_dev" },
    { buildId: "local-" + t(0), builtAt: t(0), status: "stamped" },
    { buildId: first + "-" + t(0), builtAt: t(0), status: "stamped" },
  ] as const) {
    emit({ ...m, build });
    assert.throws(() => triage(args), /allow-unverified-build/);
    triage([...args.slice(0, -1), first, "--allow-unverified-build"]);
    assert(
      readFileSync(join(out, "INTAKE.md"), "utf8").includes(
        build.buildId?.startsWith(first) ? "local_build" : "unverified_dev",
      ),
    );
    rmSync(ledger);
  }
  emit();
  const prior = presented(m.runId, queue[0], t(1));
  writeFileSync(join(input, "earlier.jsonl"), exportText(m, [prior], t(1)));
  const other = { ...m, runId: "two", provenance: { ...m.provenance, agent: "second" } };
  const units = structuredClone(observations).map((u) => ({ ...u, runId: "two" }));
  const caseUnit = units.find((u) => u.questionId === q.id)!;
  Object.assign(caseUnit, gradeSubmission(q, {}));
  caseUnit.parts = caseUnit.parts!.map((p) => ({ ...p, inspected: false }));
  writeFileSync(join(input, "two.jsonl"), exportText(other, units, t(6)));
  triage(args);
  const data = JSON.parse(readFileSync(join(out, "TRIAGE.json"), "utf8"));
  const key = data.keys.find((k: Unit) => k.questionId === q.id);
  assert(key.disagreement);
  assert.equal(key.queues.length, 3);
  assert(key.findings.every((f: { corroboration: number }) => f.corroboration === 2));
  assert(data.queues.priority_construction.findings.some((f: { status: string }) => f.status === "failed"));
  assert.equal(data.queues.priority_construction.findings[0].status, "verified");
  for (const [id, status] of [
    [q.id, "covered"],
    ["stale", "stale"],
    ["retired", "retired"],
    ["new", "uncovered"],
  ]) {
    assert(
      data.coverage.some(
        (r: { id: string; status: string; kind: string }) =>
          r.id === id && r.status === status && r.kind === "unit",
      ),
    );
  }
  assert.equal(
    data.coverage.filter((r: { kind: string; status: string }) => r.kind === "leaf" && r.status === "covered")
      .length,
    q.caseStudy.questions.length,
  );
  const exposures = JSON.parse(readFileSync(ledger, "utf8"));
  assert.equal(exposures.length, observations.length * 2);
  assert.deepEqual(exposures.find((e: Unit) => e.questionId === q.id).partIds, leafIds(q));
  const snapshot = () =>
    [
      ...readdirSync(out)
        .sort()
        .map((f) => resolve(out, f)),
      ledger,
    ].map((f) => readFileSync(f, "utf8"));
  const before = snapshot();
  triage(args);
  assert.deepEqual(snapshot(), before);
  writeFileSync(
    join(input, "fork.jsonl"),
    exportText(
      m,
      observations.map((o) => ({ ...o, note: "rewritten" })),
      t(7),
    ),
  );
  assert.throws(() => triage(args), /Conflicting exports/);
  console.log(
    "Synthetic two-commit intake, evidence classes, prefix conflicts, ranking, coverage, exposure and byte determinism passed.",
  );
} finally {
  process.chdir(cwd);
  rmSync(repo, { recursive: true, force: true });
}
