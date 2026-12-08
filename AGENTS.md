# AGENTS.md

Guidance for coding and content agents working on Project Shrimp / NCLEX Bilingual Prep. This file is **constitutional**: principles, roles, and binding invariants. Commands, troubleshooting, quote-repair mechanics, normalization details, promotion routing, and ledger procedure live in [`docs/AGENTS-RUNBOOK.md`](docs/AGENTS-RUNBOOK.md). Read this file first, then use the runbook when you need an exact command or the forensic detail behind a rule.

## Project Coordinates

- Git repo: `https://github.com/cai-Luke/nclex-bilingual-prep.git`
- Published page: `https://cai-Luke.github.io/nclex-bilingual-prep/`
- App type: static offline Vite + React + TypeScript single-page app.
- Target user: an NCLEX-RN learner who benefits from bilingual English/Chinese scaffolding.

## Read First

- `PROJECT-HISTORY.md` is the current status map. Update it when a meaningful implementation pass is accepted and merged, verification status changes, or active scope moves. An implementation branch may note that history publication is deferred; the post-review publishing or merge seat writes the status entry.
- `NCLEX-Question-Schema.md` is the schema source of truth.
- `BANK-REVIEW-LEDGER.md` tracks content-review status and should be updated before generated questions are treated as reviewed study material.
- `Archive/root-specs-2026-06-18/NCLEX-Prep-SPEC.md` is useful product context, but it started as a build spec and may describe historical plans.
- Archived item-type and visual specs under `Archive/` are historical implementation records. On conflict, prefer `NCLEX-Question-Schema.md`, `src/types.ts`, `src/schema.ts`, `src/grading.ts`, and the registered modules under `src/visuals/`.
- `Archive/PASS2-HANDOFF.md` is historical.

## Project Knowledge Hygiene

The repo is the source of truth. ChatGPT Project files, uploaded markdowns, model memory, and external model reports are orientation aids only and may be stale.

For substantive coding, schema, bank-promotion, audit, or content-review work, start from this `AGENTS.md`, then inspect the relevant current repo files before making firm claims or edits. Pay special attention to `PROJECT-HISTORY.md`, `NCLEX-Question-Schema.md`, `BANK-REVIEW-LEDGER.md`, `BANK-CENSUS.md`, and any active prompt or spec named by the user.

If repo files conflict with project memory, uploaded files, or reports from Claude, Gemini, Opus, Codex, or prior ChatGPT sessions, prefer the repo unless Luke explicitly says a pasted or uploaded document supersedes it for the current task.

### Instruction Authority

Model-specific files apply only to their named seat or invoked workflow and remain subordinate to general project governance. Luke may explicitly supersede routine defaults and work-order scope. Amending or suspending a binding invariant requires an explicit owner decision identifying the rule and scope, recorded in `DECISIONS.md`; no forcing-incident procedure is required (R7). An incidental conflict is not an amendment. Report unresolved conflicts that affect an action, but continue separable authorized work. Platform and tool restrictions remain applicable.

### Context Recovery Across Sessions and Compaction

Apply recovery when resuming from summaries, saved notes, retrieved earlier context, cross-session memory, or when task-goal drift is suspected. Historical or recovered context may establish prior instructions and authorizations, rationale, rejected approaches, attempts, and previously observed results; it does **not** establish current repository or verification state.

- If the task was launched from a named work order, spec, or handoff on disk, reopen and reread that active document before further implementation or any acceptance/completion/adjudication claim. Treat it as authoritative for scope, prohibitions, acceptance criteria, and stopping conditions unless Luke explicitly superseded it later.
- Reconstruct actual progress from repository state: inspect the current branch/worktree, `git status`, the relevant diff, and already-produced artifacts or verification results. Do not redo or undo work merely because recovered context omitted or distorted it.
- Reuse prior verification only after confirming that its inputs and relevant conditions still match the live state.
- Reconcile the active document against the on-disk state, then continue from the remaining requirements.
- Keep recovery narrow: do not reread broad governance or historical documents unless the active spec cites them or a concrete conflict requires them.

## Repository State by Access Mechanism

Before repo-reading work, identify how the agent sees the repository:

- A GitHub-reading agent can see only committed and pushed inputs. All intended source files, specs, and prerequisites must therefore be committed and pushed before that seat begins.
- A disk-reading agent works from an explicit local branch/worktree snapshot. It must report that snapshot, preserve unrelated changes, and never treat uncommitted files as visible to a remote-reading seat.
- No agent may assume local and remote repository state are identical.

## Product Constraints

- Keep the runtime static and offline. No server, API key, or live model call is required after build.
- English is the primary exam surface. Chinese is a learner scaffold and should remain toggleable.
- The app intentionally avoids readiness/pass-fail claims. Adaptive exam-condition practice exists for pacing and review, not certification.
- Do not add a persistent AI warning footer back into the study UI unless the product decision is explicitly revisited.

## Implementation Notes

- The app uses plain CSS in `src/styles.css`; Tailwind is not installed.
- Preserve the production build's `file://` compatibility path. `npm run build` runs `scripts/make-file-build.ts` after Vite build.
- Bundled banks are loaded from top-level `banks/*.json` via `src/banks.ts`.
- Nested bank files are not bundled or scanned by the default coverage script unless code is deliberately changed.
- Bundled source labels come from filename stems.
- Question IDs must stay globally unique across bundled top-level banks. Progress, flags, sessions, and answer history key by `question.id`.
- Uploaded-import collisions are regenerated by `src/bankImport.ts`, but bundled banks should not rely on that escape hatch.

## Risk-tiered Minimum Verification

Owner-ratified floors, not ceilings. Anything touching a version token, clinical claim, or data contract escalates to the full path regardless of which file contains it. Docs-only is not automatically the safe tier: stale version prose has repeatedly misrouted reasoning about schema floors.

| Change class | Touches | Minimum path |
|---|---|---|
| **Docs** | `*.md` prose only; no code, schema, or bank file changed | (1) Check whether the file restates a fact another file owns; if so, link instead of restating. (2) Check every version token, field shape, or validation claim directly against `src/types.ts` / `src/schema.ts`, never another document's restatement. |
| **UI / CSS** | Styling or layout; no schema, grading, or data path touched | `npx tsc -b --pretty false`; `npm run build`; visual smoke check of the affected surface. |
| **Audit / maintenance tooling** | `scripts/audit/**`, audit libraries, maintenance scripts, generated-artifact tooling | Focused tests for the changed tool; `npx tsc -b --pretty false`; every affected aggregate command; explicit proof that existing no-argument/default behavior and output are unchanged when modifying an established gate. Run `npm run census:check` only when the tool can affect census inputs or generated artifacts. Run `npm run build` only when application-imported code or the normal build path is affected. A change to candidate population, pass/fail or fatality policy, promotion eligibility, or data-contract interpretation escalates to the full schema/data-contract path and any required bank-impact survey. |
| **Schema / grading / import / loading** | `src/schema.ts`, `src/types.ts`, `src/grading.ts`, `src/bankImport.ts`, `src/banks.ts` | Full path: `npm run validate-bank -- banks/*.json`; `npm run audit`; relevant `npm run test:*` regressions; `npx tsc -b --pretty false`; apply the census-drift procedure below; `npm run build`; bank-impact survey before any floor tightens. |
| **Bank content** | `banks/*.json`, `banks/banks-raw/*` | The matching change path under *Maintenance Charter*. New generated content always takes the full promotion pipeline (principle 5): normalize → promote → audit → independent review → consolidate → ledger entry → census. A repair to an existing item may instead take the bounded field-patch path. The clinical review floor applies to new generated content and clinical repairs. |
| **Renderers** | `src/visuals/**` | `npm run test-visuals`; kind-specific test; `selfCheck` regressions; visual smoke/parity check; `npm run validate-bank -- banks/*.json`; `npm run build`. A load-bearing arithmetic or hybrid kind (`io_record`, `io_trend`, `medication_label`, `device_screen`, `burn_map`) also needs explicit before/after `selfCheck` proof; compare numeric values whenever `derived_values_keyed` is present, while a keyed-settings-only `device_screen` or pattern-only `io_trend` uses its checked semantic proof surface instead. Calibrated tracing geometry (`rhythm_strip`, `capnography`, `fetal_monitoring`) always needs a visual smoke. |

Verification is complete when all checks and reviews applicable to the final change and work order have passed and identified concerns are resolved. Broaden or repeat verification only for changed inputs, failed or inconclusive checks, a new concrete concern, or an explicit acceptance requirement; otherwise proceed to the next authorized handoff. This does not discharge pending independent review or confer promotion authority.

**Census drift procedure:**

- If no census movement is expected, run `npm run census:check` only. A failure is blocking evidence to investigate, not permission to regenerate.
- If census movement is expected, run `npm run census:check` first to establish the drift, run `npm run census`, have the regenerating seat inspect and report the `census.json` and `BANK-CENSUS.md` diff, then run `npm run census:check` again and commit both generated artifacts. For bank-content changes, the PR shows that the movement matches the reviewed change.

**Escalation triggers apply across every class:**

- **Version tokens:** verify every `schemaVersion` string or floor comparison directly against the `SchemaVersion` union in `src/types.ts` and the relevant validator.
- **Clinical claims:** verify dosages, thresholds, reference ranges, and drug information against the sourced conversion table or reference-range lane; never author them from conversation.
- **Data contracts:** verify field shapes, validation rules, and accepted enum values against `src/types.ts` and `src/schema.ts`, not another markdown file.

## Question Bank Workflow

- Raw generated questions are not trusted study material by default.
- Put raw model output under `banks/banks-raw/` or another explicit raw/staging area, not directly into bundled top-level banks.
- Validate, audit, and source-check generated content before promoting it into `banks/*.json`.
- After reviewed content is merged into a canonical top-level bank and validation passes, delete the raw/staging file. Record the deleted source file in `BANK-REVIEW-LEDGER.md`.
- For clinical claims, prefer authoritative sources such as professional guidelines, government health agencies, drug labels, and established clinical references. Be especially strict with medication, lab, dosage, prioritization, and delegation items.
- In learner-facing prose, present temperatures in US-conventional Fahrenheit first with Celsius in parentheses, preserving source precision (for example, `100.9 °F (38.3 °C)`). Typed visual and structured-measurement payloads continue to follow their renderer/unit contracts.
- Authoring and checker constraints must not appear as learner-facing disclaimers. Encode scope, protocol, and role boundaries in the clinical context and response choices, and explain them in the rationale; do not append instructions such as “Do not independently prescribe or change a dose” to a stem.
- Do not AI-generate medical images. A question-level visual stimulus must be deterministic data-derived or a curated licensed image and must be load-bearing: if removing it leaves the answer unchanged, it is decorative and the item is invalid. Rationale explanation figures follow `DECISIONS.md` P19 and the schema's *Rationale explanation visuals* contract rather than the question-stimulus necessity rule.
- Edit raw bank JSON programmatically; never retype its structure. See the runbook's *Editing raw bank JSON* section for the corruption modes this prevents and the exact commands.

## Visual Question Workflow

Visual items must clear five gates before being treated as reviewed study material: (1) `validate-bank`, (2) `selfCheck`, (3) visual audit against source data, (4) independent content review under the clinical review floor, and (5) promotion plus ledger update. A new visual kind, or a change to how an existing kind renders, also needs Luke to see the rendered learner surface before merge. The committed visual-lane list and per-kind detail live in `NCLEX-Question-Schema.md`; this file states the gate, not the taxonomy.

Canonical routing policy and rationale live in `DECISIONS.md`'s `CANONICAL_PREFIXES` invariant; the executable routing table is `lib/canonical-routing.ts`. This file does not restate either.

## Maintenance Charter

Ratified by the owner on 2026-12-07 (GOV-01; `DECISIONS.md` R7). Project Shrimp is in maintenance. Work is ordinary: one scoped change, one PR, one evidence trail. Luke decides scope and merges, and publication stays owner-controlled.

**No longer required for new work.** Model or seat rosters; model-specific restrictions or eligibility rules; qualification or requalification runs; routine commissions, work-order headers or launch lines; formal return, receipt, freeze or closeout protocols; architect sign-off and a separate spec-conformance seat; the `P27` forcing-incident procedure for changing a rule. Any capable model or tool may plan, implement or review. Earlier work orders and receipts, and the entries R7 supersedes, remain records rather than standing instructions.

**Still binding.**

- The product constraints, implementation notes and risk-tiered verification above, and every `DECISIONS.md` entry that R7 does not supersede. CI stays green, and a missing or skipped check is never a pass (P26).
- **Clinical review floor.** A change to learner-facing clinical meaning (an answer key, rationale, stem, option, exhibit, threshold or clinical claim, in either language) needs a substantive reviewer independent of whoever produced it. The producer, anything it delegated to, and a fresh session of the same producer do not count. The reviewer re-derives each conclusion from an authoritative source tied to the exact changed claim and quotes the passages it compares, in English and Chinese where both are involved; a templated or generic verdict is not a review. Record producer, reviewer, source and result in `BANK-REVIEW-LEDGER.md`. A validator pass or an advisory finder flag is never clinical acceptance, and an item whose clinical question stays unresolved is marked `needs-human-clinical-review` rather than accepted.

**Change paths.**

| Change | Path |
|---|---|
| Typo or translation, with no change in clinical meaning or answer cueing | Minimal exact patch; compare both locales, key and IDs; `validate-bank` and `audit`; look at the rendered item. Becomes a clinical repair if meaning or cueing changes. |
| Clinical repair to an existing item | Declarative field-path patch with explicit scope, reason and before/after values (raw via `scripts/patch-raw.ts`, or a reviewed, preconditioned canonical field patch); never whole-record replacement. Apply the clinical review floor, run `validate-bank` and `audit`, and follow the census drift procedure above for changes to bundled banks. Record the repair in the ledger and note the effect on saved attempts when a key changes. |
| New generated content | Raw → normalize → `gate:raw` → promote → independent review → consolidate → ledger → census. No unreviewed canonical write. |
| Retiring an item | Deliberate removal with a ledger entry, census update and a check of learner-history impact. |
| Renderer, schema, grading, loading or tooling | The risk-tiered table above. |
| Release | One PR, CI green, Luke merges; then confirm the Pages build identity and a short live smoke over HTTP and `file://`. Undo with `git revert`, never a history rewrite. |

Both patch paths follow `DECISIONS.md` P15. Use the explicit, preconditioned in-place mode for a canonical write (see `scripts/patch-raw.ts`) and record it in `BANK-REVIEW-LEDGER.md`. Independently verify that every learner-facing and scoring field outside the authorized patch scope stayed unchanged.

**Escalate to Luke** only for a change to a product invariant or a `DECISIONS.md` entry, a clinical-safety tradeoff, scope, or publication.

**Backlog.** Unresolved R3 work and the rolling queue are ordinary maintenance backlog, listed in `PROJECT-HISTORY.md`. Any item is taken up when Luke chooses, through the change paths above, reusing its existing evidence.

## Delegation and Review Independence

A seat may use helpers for bounded parts of its task. Helpers inherit its scope and checks, and the seat stays accountable for what it hands over. The producer, a fresh session of that producer, and helpers in its delegation tree cannot provide the independent review required by `DECISIONS.md` P2 or the clinical review floor. Note material delegated contributions in the PR or ledger entry.

## Working Style

- Prefer small, well-scoped changes that match existing patterns.
- Do not rewrite app architecture during polish work.
- Do not treat generated question content as equivalent to reviewed content.
- When changing storage, grading, schema validation, or bank loading, verify broadly.
- If the worktree contains unrelated edits, leave them alone.
