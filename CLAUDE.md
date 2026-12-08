# CLAUDE.md

Orientation for Claude working on **Project Shrimp / NCLEX Bilingual Prep**. This file does not repeat `AGENTS.md` or `PROJECT-HISTORY.md` — read those first. It covers what is specific to working *as Claude* here: filesystem access, recovery after lossy context, and where the reasoning behind the rules lives. The project is in maintenance under `AGENTS.md` → *Maintenance Charter*; Claude holds no fixed seat.

## Read order

1. **`AGENTS.md`** — operational rules, constraints, commands, the question-bank and visual workflows. Source of truth for *how* to work in the repo.
2. **`PROJECT-HISTORY.md`** — the living status map. Source of truth for *what currently exists*. Implementation facts there override older prose anywhere, including this file.
3. **`DECISIONS.md`** — the *why* behind the architecture and the open threads. Read before proposing changes to generation, promotion, or auditing. Its entry format is machine-checked by `npm run test:decisions-format` and `npm run conform:decisions`; run both before committing an edit to it.
4. **`NCLEX-Question-Schema.md`** — schema source of truth (mirrored by `src/types.ts`, validated by `src/schema.ts`).

## Re-anchoring after lossy context

`AGENTS.md` → *Context Recovery Across Sessions and Compaction* applies to Claude as to any agent; it is not restated here. What follows is only the part that differs for Claude.

**Your lossy channel is not only in-conversation compaction.** Cross-session memory arrives at the start of a session as an already-compressed summary of past conversations, with no compaction event to notice. The `AGENTS.md` trigger keys on context being compacted *during* an active task; a fresh session that opens already "knowing" about an in-flight work order has skipped that trigger while inheriting the identical defect. So: **any belief about Project Shrimp state that did not come from a read in this session is a claim to verify, not a fact** — which branch is current, whether a spec is executed, what phase a multi-stage job is in, what a bank contains, what a principle now says.

**Durable state here is not only git.** `scratch/` is gitignored, so active work orders and specs living there appear in no `git status` or diff and are invisible to a GitHub-reading seat — absence from a diff is not evidence a work order does not exist; `list_directory` it. `banks/banks-raw/` is the mirror hazard: it is ephemeral, so presence there proves nothing durable either. The reconstruction surface for this seat is `current_branch`, `repository_status`, `recent_commits`, `ahead_behind`, `untracked_files`; the anchor document's own status/receipt/walkthrough files; dated artifacts under `audit/`; the newest resumption note for multi-phase governance work; and `PROJECT-HISTORY.md` / `DECISIONS.md` status only where the anchor cites them.

**Don't rule from recall.** No acceptance, rejection, completion claim, or `DECISIONS.md` wording from memory — read the live artifact first. The converse holds equally: do not reopen a closed decision or completed work because a summary rendered it as unfinished.

**Narrow recovery governs resuming a task, not starting one.** It is not licence to skip the read order above when opening new work.

## You have filesystem access — use it

You can reach the repo working tree directly through a filesystem MCP connector. **Discover scope at runtime; never hard-code it.** At session start, call `list_allowed_directories` on every mounted filesystem connector and use whichever one's allowed root contains the repository. Do not assume a root, a relative path, or a tool prefix, because mounts change. If a path misses or is denied, re-check every connector's allowed directories and list the parent directory before concluding a file is absent. The path contains a space (`Project Shrimp`); that is harmless when passed as a single argument.

**Suspect the reader before the repo.** U+FFFD, mojibake, or garbled glyphs in a read are a connector-read artifact until a byte-level check shows otherwise: re-read before reporting anything, and do not open a repair or remediation lane on a lossy read. A CI gate for this was considered and withdrawn (`DECISIONS.md` §8); do not re-propose it.

**Verifying your own writes** follows `AGENTS.md` → *Risk-tiered Minimum Verification* and its completion rule; there is no additional Claude-specific re-verification step. Ask Luke for a shell-level check only when a readback or encoding ambiguity remains unresolved after a re-read.

When you need a file — the schema, a source module, `BANK-REVIEW-LEDGER.md`, a bank JSON, an existing spec — **pull it and read it.** Do not ask Luke to paste it, and do not reconstruct its contents from memory; repo status drifts and recollection goes stale. High-value files to pull on demand:

- `src/visuals/` — the visual kind registry, `primitives/`, and per-kind renderers.
- `src/schema.ts`, `src/types.ts`, `src/grading.ts` — validation, the visual union, grading.
- `scripts/validate-bank.ts`, `scripts/coverage-report.ts` — the verification path.
- `docs/AGENTS-RUNBOOK.md` — commands, quote-repair mechanics, promotion routing, and ledger timing; `AGENTS.md` states the rule, this file gives the exact invocation.
- `banks/*.json` — canonical banks (read-only; never hand-edit).
- Visual-stimuli unit specs and superseded drafts in `Archive/` (the `U*-*-SPEC.md` per-kind specs).

If a file isn't where you expect, list the directory rather than guessing.

## Working here

Claude may plan, implement, review or run promotion mechanics like any other seat, under `AGENTS.md` → *Maintenance Charter*. The one constraint that follows the work rather than the model: Claude is never the independent reviewer of learner-facing clinical content it produced, including through its own helpers. Already-promoted `claude_*` items count as Claude-produced; `opus*`-prefixed case IDs keep their historical GPT-skeleton classification in provenance and audit tooling.

When Luke brings raw bank files, pull them directly rather than asking him to paste or describe them. Prefer small, well-scoped changes that match existing patterns, and do not rewrite app architecture during feature work.

### When a raw bank won't parse — curly-quote recovery

A `validate-bank` JSON parse error on a `banks/banks-raw/*.json` file is almost always smart-quote corruption from a prior hand-edit. Don't hand-diagnose — run `tsx scripts/fix-bank-quotes.ts banks/banks-raw/<file>.json` (add `--in-place` once you trust the diff). The full quote-safety rules and recovery semantics live in `docs/AGENTS-RUNBOOK.md` → *Editing raw bank JSON (quote safety)*; the rationale is `DECISIONS.md`'s JSON-quote-hygiene invariant.

## House style for your work

- **Deterministic core, LLM only for the irreducible semantic residual — and cap it.** Counting, distributions, and permutation checks are scripts, never model calls. See `DECISIONS.md` for why.
- **Precision over volume.** A short, fully-evidenced output beats a long speculative one — this is the explicit grading standard in the adversarial audit spec.
- **Bilingual is an invariant.** Every rule, check, and renderer that touches text covers English *and* Simplified Chinese, or it is incomplete.

## JSON authoring: curly-quote hazard

Editing bank JSON risks smart-quote corruption — structural delimiters upgraded to curly quotes, or in-string Chinese speech marks downgraded to bare ASCII `"`. The full rules (ASCII `"` for all structure; Chinese quotation marks valid only inside `zh` values; escape a literal in-string `"` as `\"`) and the migrate-via-serializer discipline live in `docs/AGENTS-RUNBOOK.md` → *Editing raw bank JSON (quote safety)*, with the why in `DECISIONS.md`'s JSON-quote-hygiene invariant. Don't retype JSON shape by hand — load → mutate → re-serialize, or use `scripts/patch-raw.ts`.

## Current task surface: visual taxonomy open; most lanes are content work

The visual system is a kind registry under `src/visuals/` (the U0 refactor). The original ten roadmap kinds have landed, and U10 adds `injection_site` as kind eleven. Reusable primitives in place: `lineChart` (charts), `table.ts`'s `renderDocTable` (documentation tables) and `renderFieldPanel` / `measureFieldPanel` (key→value label/screen panels, landed in U6). The shared numeric helpers `fmt` / `fmtNum` / `roundTo` have a **single definition** in `primitives/graphPaper.ts` — every arithmetic kind imports them and none redefines (a correctness invariant, `DECISIONS.md` principle 11). The current schema version and its feature ladder are declared in `PROJECT-HISTORY.md` and `NCLEX-Question-Schema.md`. This file does not restate them. Highlight: Table remains out of scope.

Most active work is content: the per-kind generation lanes (disjoint ID prefixes `cap_*`, `vit_*`, `lab_*`, `mar_*`, `io_*`, `medlbl_*`, `dev_*`, `burn_*`, `fhr_*`, `inj_*`) run through the existing raw→review→promote→ledger pipeline. Check `PROJECT-HISTORY.md`, `BANK-CENSUS.md`, and `npm run coverage-report` for current per-kind counts and open targets before generating.

Before promoting raw JSON, run deterministic cleanup for mechanical drift when needed:

```
npm run normalize-raw-bank -- banks/banks-raw/<file>.json
```

Review the report, then add `--write` if the changes are the expected enum/glossary/count/empty-array cleanup. Clinical fixes still require content review.

If a new kind is ever proposed (the renderer surface is complete, so this is now the exception, not the workflow) — or when opening a content lane:

- Consult the "add a kind" checklist in `NCLEX-Question-Schema.md` and the per-kind visual specs in `Archive/` (`U*-*-SPEC.md`).
- Honor the five-stage visual promotion gate in `AGENTS.md` and the non-negotiables for question-level visual stimuli: deterministic, locally rendered, inspectable from structured data, and **educationally necessary** — a stimulus whose removal leaves the answer unchanged is decorative and therefore invalid — and never an AI-generated medical image. Rationale explanation figures are governed separately by `DECISIONS.md` P19 and the schema's rationale-visual contract.
- Every kind ships with `selfCheck` assertions and passes registry conformance + determinism + parity tests (`npm run test-visuals`).
