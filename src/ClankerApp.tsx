import { useEffect, useRef, useState } from "react";
import { QuestionCard } from "./App";
import { ExamCalculator } from "./ExamCalculatorPanel";
import { loadBundledRecords } from "./banks";
import { readCurrentBuildInfo } from "./appUpdate";
import { getInitialAnswer } from "./grading";
import type { LanguageMode } from "./types";
import {
  canonical,
  exportText,
  gradeSubmission,
  languages,
  leafIds,
  matches,
  norm,
  parseLaunch,
  presented,
  queueAlgoVersion,
  queueHash,
  quoteValid,
  regions,
  resume,
  rules,
  schema,
  shardQueue,
  terminal,
  type Entry,
  type Finding,
  type Flag,
  type Unit,
} from "./clankerMode";
import { openClankerStore, type ClankerStore, type StoredRun } from "./clankerStorage";

const runtime = () => ({
  viewport: { width: innerWidth, height: innerHeight, devicePixelRatio },
  userAgent: navigator.userAgent,
});
const now = () => new Date().toISOString();
const noop = () => {};
type Session = { store: ClankerStore; run: StoredRun; queue: Entry[]; units: Unit[]; active?: Entry };

async function presentNext(s: Session): Promise<Session> {
  const active = resume(s.queue, s.units, s.run.continueFrom?.skippedQuestionIds ?? []);
  if (!active || s.units.some((u) => u.seq === active.seq)) return { ...s, active };
  const unit = presented(s.run.runId, active, now());
  await s.store.write(unit);
  return { ...s, active, units: [...s.units, unit] };
}

async function launch(): Promise<Session> {
  document.documentElement.dataset.theme = "light";
  document.documentElement.dataset.textSize = "default";
  if (location.protocol === "file:") throw new Error("Open the hosted app to start Clanker Mode.");
  const config = parseLaunch(location.search);
  const { errors, records } = loadBundledRecords();
  if (errors.length)
    throw new Error(
      `Bundled bank validation failed (${errors.length} errors). Check the normal app or build validation logs for details.`,
    );
  const store = await openClankerStore(config.allowMemoryOnly);
  const queue = shardQueue(records, config.filter);
  const digest = queueHash(queue);
  const info = readCurrentBuildInfo(document);
  let run = await store.getRun(config.runId);
  if (run) {
    if (
      run.closed ||
      run.build.buildId !== (info?.buildId ?? null) ||
      run.queueAlgoVersion !== queueAlgoVersion ||
      canonical(run.filter) !== canonical(config.filter) ||
      run.queueHash !== digest
    ) {
      if (!run.closed) run = await store.updateRun(run.runId, { closed: true });
      return { store, run, queue: [], units: await store.units(run.runId) };
    }
    if (
      canonical(run.provenance) !== canonical(config.provenance) ||
      run.campaignId !== config.campaignId ||
      run.languageMode !== config.languageMode ||
      (run.continueFrom?.runId ?? null) !== config.continueFrom
    )
      throw new Error("Launch parameters conflict with the stored run.");
  } else {
    const chain = await store.continuation(config, queue);
    run = {
      recordType: "run_manifest",
      schema,
      queueAlgoVersion,
      runId: config.runId,
      campaignId: config.campaignId,
      provenance: config.provenance,
      filter: config.filter,
      languageMode: config.languageMode,
      continueFrom: chain,
      build: info
        ? { ...info, status: "stamped" }
        : { buildId: null, builtAt: null, status: "unverified_dev" },
      queueHash: digest,
      expectedUnits: queue.length,
      expectedScoredLeaves: queue.reduce((n, e) => n + leafIds(e.question).length, 0),
      runtimeAtStart: runtime(),
      startedAt: now(),
    };
    await store.create(run);
  }
  return presentNext({ store, run, queue, units: await store.units(run.runId) });
}

export default function ClankerApp() {
  const start = useRef<Promise<Session> | null>(null);
  const [session, setSession] = useState<Session>();
  const [error, setError] = useState("");
  useEffect(() => {
    let live = true;
    start.current ??= launch();
    start.current.then(
      (s) => {
        if (live) setSession(s);
      },
      (e) => {
        if (live) setError(e instanceof Error ? e.message : "Unable to open run.");
      },
    );
    return () => {
      live = false;
    };
  }, []);
  return (
    <div className="app-shell session-active wide-main">
      <main>
        {session ? (
          <Workspace session={session} onChange={setSession} />
        ) : (
          <>
            <h1>Clanker Mode</h1>
            {error ? (
              <>
                <p role="alert">{error}</p>
                <details open>
                  <summary>Launch URL</summary>
                  <p>Require dev=1, clanker=1, run, agent and family. Use one tab per run.</p>
                  <code>?dev=1&amp;clanker=1&amp;run=sample&amp;agent=finder&amp;family=unknown</code>
                  <p>
                    Family: anthropic, openai, google, meta, xai, other or unknown. Optional: scope (all,
                    standalone, case_study), shard and of (1–64), lang (always, on-tap, off), campaign, model,
                    env, continueFrom and allowMemoryOnly=1.
                  </p>
                </details>
              </>
            ) : (
              <p role="status">Opening run…</p>
            )}
          </>
        )}
      </main>
    </div>
  );
}

function Workspace({ session: s, onChange }: { session: Session; onChange: (s: Session) => void }) {
  const [language, setLanguage] = useState(
    s.units.find((u) => u.status === "submitted")?.languageModeAtSubmit ?? s.run.languageMode,
  );
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const working = useRef(false);
  const active = s.active;
  const unit = s.units.find((u) => u.seq === active?.seq);
  const completed = s.units.filter(terminal).length;
  const reviewed = s.units.filter((u) => u.status === "reviewed");
  const since = completed - (s.run.lastExportCount ?? 0);
  async function write(task: () => Promise<void>) {
    if (working.current) return;
    working.current = true;
    setBusy(true);
    setError("");
    try {
      await task();
    } catch {
      setError("The run could not be saved. Reload to resume from the last sealed step.");
    } finally {
      working.current = false;
      setBusy(false);
    }
  }
  const save = (next: Unit) =>
    write(async () => {
      if (!unit || (unit.status !== "presented" && unit.status !== "submitted")) return;
      await s.store.write(next, unit.status);
      const updated = { ...s, units: s.units.map((u) => (u.seq === next.seq ? next : u)) };
      onChange(await presentNext(updated));
    });
  const download = () =>
    write(async () => {
      const { closed: _closed, lastExportCount: _count, lastExportReviewed: _reviewed, ...manifest } = s.run;
      const units = await s.store.units(s.run.runId);
      const at = now();
      const blob = new Blob([exportText(manifest, units, at)], { type: "application/x-ndjson" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `clanker-${s.run.runId}-${at.replace(/[-:]/g, "").replace(/\.\d{3}/, "")}.jsonl`;
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      onChange({
        ...s,
        run: await s.store.updateRun(s.run.runId, {
          lastExportCount: units.filter(terminal).length,
          lastExportReviewed: units.filter((u) => u.status === "reviewed").length,
        }),
      });
    });
  function counter(label: string, units: Unit[]) {
    const leaves = units.reduce(
      (n, u) => n + (s.queue[u.seq - 1] ? leafIds(s.queue[u.seq - 1].question).length : u.parts?.length || 1),
      0,
    );
    return (
      <span>
        {label} {units.length} ({leaves} leaves)
      </span>
    );
  }
  return (
    <section className="session-shell" inert={busy} aria-busy={busy}>
      {!s.store.durable && (
        <p className="clanker-warning" role="status">
          Memory only. Closing or refreshing this tab loses this run.
          {reviewed.length - (s.run.lastExportReviewed ?? 0) >= 10 && " Export your run now."}
        </p>
      )}
      {error && <p role="alert">{error}</p>}
      <div className="clanker-strip">
        <strong>Clanker Mode</strong>
        {active && (
          <span>
            {active.seq} / {s.run.expectedUnits}
          </span>
        )}
        {!s.run.closed && (
          <>
            {counter("Reviewed", reviewed)}
            {counter(
              "Skipped",
              s.units.filter((u) => u.status === "skipped"),
            )}
            {counter(
              "With findings",
              s.units.filter((u) => u.findings.length > 0),
            )}
            <label>
              Language{" "}
              <select value={language} onChange={(e) => setLanguage(e.target.value as LanguageMode)}>
                {languages.map((l) => (
                  <option key={l}>{l}</option>
                ))}
              </select>
            </label>
          </>
        )}
        <button onClick={download} disabled={busy}>
          Export run
        </button>
        <span>{since} units since last export</span>
      </div>
      {s.run.closed ? (
        <p role="status">
          Run closed after a build or queue change. Export and relaunch with a new run and continueFrom=
          {s.run.runId}.
        </p>
      ) : active && unit ? (
        <>
          <Play
            key={`${active.seq}:${unit.status}`}
            entry={active}
            unit={unit}
            language={language}
            save={save}
          />
          <ExamCalculator key={`${s.run.runId}:${active.seq}`} />
        </>
      ) : (
        <h2>Run summary</h2>
      )}
    </section>
  );
}

function Play({
  entry,
  unit,
  language,
  save,
}: {
  entry: Entry;
  unit: Unit;
  language: LanguageMode;
  save: (u: Unit) => Promise<void>;
}) {
  const q = entry.question;
  const [answer, setAnswer] = useState(() => unit.submittedAnswer ?? getInitialAnswer(q));
  const [confidence, setConfidence] = useState<number | null>(unit.confidence ?? null);
  const [findings, setFindings] = useState<Finding[]>([]);
  const [editing, setEditing] = useState(false);
  const [note, setNote] = useState("");
  const [inspected, setInspected] = useState<number[]>([]);
  const [message, setMessage] = useState("");
  const submitted = unit.status === "submitted";
  const corpus = () => norm(document.querySelector("[data-clanker-question-root]")?.textContent ?? "");
  function seal(action: "submit" | "review" | "skip") {
    if (editing) {
      setMessage("Save or cancel the open finding first.");
      return;
    }
    if (action === "submit") {
      if (confidence === null) {
        setMessage("Choose your confidence before submitting.");
        return;
      }
      void save({
        ...unit,
        ...gradeSubmission(q, answer),
        ...runtime(),
        confidence,
        languageModeAtSubmit: language,
        findings,
        submittedAt: now(),
        status: "submitted",
        domText: { pre: corpus() },
      });
    } else if (action === "skip") {
      if (!note.trim() && !findings.length) {
        setMessage("Enter a skip reason or add a finding.");
        return;
      }
      void save({
        ...unit,
        findings,
        note: note.trim(),
        domText: { pre: corpus() },
        skippedAt: now(),
        status: "skipped",
      });
    } else {
      const parts = (unit.parts ?? []).map((p) => ({ ...p, inspected: inspected.includes(p.partOrdinal) }));
      if (parts.some((p) => !p.inspected) && !confirm("Complete with uninspected parts?")) return;
      void save({
        ...unit,
        parts,
        findings: [...unit.findings, ...findings],
        note: note.trim(),
        domText: { pre: unit.domText!.pre, post: corpus() },
        status: "reviewed",
        reviewedAt: now(),
      });
    }
  }
  return (
    <>
      <QuestionCard
        question={q}
        answer={answer}
        submitted={submitted}
        result={unit.wasCorrect}
        languageMode={language}
        flagged={false}
        voiceEnabled={false}
        showQuestionActions={false}
        blindMode
        hideLearnerReviewStatus
        onAnswer={setAnswer}
        onSubmit={() => seal("submit")}
        onToggleFlag={noop}
      />
      <section className="clanker-panel" aria-label="Annotations">
        {!submitted && (
          <label>
            Confidence{" "}
            <select value={confidence ?? ""} onChange={(e) => setConfidence(Number(e.target.value))}>
              <option value="" disabled>
                Choose 1–5
              </option>
              {[1, 2, 3, 4, 5].map((n) => (
                <option key={n}>{n}</option>
              ))}
            </select>
          </label>
        )}
        {submitted && <p>Sealed confidence {unit.confidence} / 5</p>}
        {[...unit.findings, ...findings].map((f, i) => (
          <p key={i}>
            {f.phase} · {f.flag}
            {f.partOrdinal && ` · Part ${f.partOrdinal}`} — {f.statement}
          </p>
        ))}
        {editing ? (
          <FindingEditor
            post={submitted}
            parts={q.itemType === "case_study" ? q.caseStudy.questions.length : 0}
            corpus={corpus}
            cancel={() => setEditing(false)}
            add={(f) => {
              setFindings([...findings, f]);
              setEditing(false);
              setMessage("");
            }}
          />
        ) : (
          <button onClick={() => setEditing(true)}>Add finding</button>
        )}
        {submitted && !!unit.parts?.length && (
          <fieldset>
            <legend>Parts inspected</legend>
            {unit.parts.map((p) => (
              <label key={p.partOrdinal}>
                <input
                  type="checkbox"
                  checked={inspected.includes(p.partOrdinal)}
                  onChange={(e) =>
                    setInspected(
                      e.target.checked
                        ? [...inspected, p.partOrdinal]
                        : inspected.filter((n) => n !== p.partOrdinal),
                    )
                  }
                />{" "}
                Part {p.partOrdinal}
              </label>
            ))}
            <button onClick={() => setInspected(unit.parts!.map((p) => p.partOrdinal))}>
              Mark all inspected
            </button>
          </fieldset>
        )}
        <label>
          {submitted ? "Review note" : "Skip reason"}
          <textarea value={note} onChange={(e) => setNote(e.target.value)} />
        </label>
        <button onClick={() => seal(submitted ? "review" : "skip")}>
          {submitted ? "Complete & Next" : "Skip"}
        </button>
        {message && <p role="alert">{message}</p>}
      </section>
    </>
  );
}

function FindingEditor({
  post,
  parts,
  corpus,
  add,
  cancel,
}: {
  post: boolean;
  parts: number;
  corpus: () => string;
  add: (f: Finding) => void;
  cancel: () => void;
}) {
  const [flag, setFlag] = useState<Flag>("answer_cued");
  const [statement, setStatement] = useState("");
  const [ordinal, setOrdinal] = useState("");
  const [evidence, setEvidence] = useState<Finding["evidence"]>({});
  const [error, setError] = useState("");
  const rule = rules[flag];
  const quotes = evidence.quotes ?? [];
  const field = (key: "missing" | "expected" | "observed" | "artifactRef", label: string) => (
    <label>
      {label}
      <input
        value={evidence[key] ?? ""}
        onChange={(e) => setEvidence({ ...evidence, [key]: e.target.value })}
      />
    </label>
  );
  function submit() {
    if (!statement.trim() || [...statement.trim()].length > 600) {
      setError("Write a statement of 1–600 characters.");
      return;
    }
    if (quotes.length < rule.count || quotes.some((q) => !quoteValid(q))) {
      setError("Each required quote needs 3 substantive characters and at most 300 characters.");
      return;
    }
    if (
      (rule.kind === "VISUAL" && (!evidence.region || !evidence.observed?.trim())) ||
      (rule.kind === "OMISSION" && !evidence.missing?.trim()) ||
      (rule.kind === "GRADER" && !evidence.expected?.trim())
    ) {
      setError("Complete the evidence fields.");
      return;
    }
    add({
      phase: post ? "post" : "pre",
      flag,
      partOrdinal: Number(ordinal) || null,
      statement: statement.trim(),
      evidence,
    });
  }
  return (
    <fieldset className="clanker-finding">
      <legend>{post ? "Post-reveal" : "Pre-reveal"} finding</legend>
      <label>
        Flag
        <select
          value={flag}
          onChange={(e) => {
            setFlag(e.target.value as Flag);
            setEvidence({});
            setError("");
          }}
        >
          {(Object.keys(rules) as Flag[])
            .filter((f) => post || !rules[f].postOnly)
            .map((f) => (
              <option key={f}>{f}</option>
            ))}
        </select>
      </label>
      {parts > 0 && (
        <label>
          Applies to
          <select value={ordinal} onChange={(e) => setOrdinal(e.target.value)}>
            <option value="">Whole case</option>
            {Array.from({ length: parts }, (_, i) => (
              <option key={i} value={i + 1}>
                Part {i + 1}
              </option>
            ))}
          </select>
        </label>
      )}
      <label>
        Statement
        <textarea value={statement} onChange={(e) => setStatement(e.target.value)} />
      </label>
      {Array.from({ length: rule.count }, (_, i) => (
        <label key={i}>
          Quote {i + 1}
          <input
            value={quotes[i] ?? ""}
            onChange={(e) => {
              const next = Array.from({ length: rule.count }, (_, n) => quotes[n] ?? "");
              next[i] = e.target.value;
              setEvidence({ ...evidence, quotes: next });
            }}
          />
          {quotes[i] && <span role="status">{matches(quotes[i], corpus()) ? "✓" : "✗"}</span>}
        </label>
      ))}
      {rule.kind === "OMISSION" && field("missing", "What is missing?")}
      {rule.kind === "GRADER" && field("expected", "Expected outcome")}
      {rule.kind === "VISUAL" && (
        <>
          <label>
            Region
            <select
              value={evidence.region ?? ""}
              onChange={(e) =>
                setEvidence({ ...evidence, region: e.target.value as (typeof regions)[number] })
              }
            >
              <option value="" disabled>
                Choose region
              </option>
              {regions.map((r) => (
                <option key={r}>{r}</option>
              ))}
            </select>
          </label>
          {field("observed", "Observed behavior")}
          {field("artifactRef", "Artifact reference (optional)")}
        </>
      )}
      <button onClick={submit}>Save finding</button>
      <button onClick={cancel}>Cancel finding</button>
      {error && <p role="alert">{error}</p>}
    </fieldset>
  );
}
