# Bank Review Ledger

This ledger tracks which generated question banks are safe to treat as reviewed testing material. Keep this separate from `PROJECT-HISTORY.md`: history is narrative; this file is the operational checklist.

## Status Values

- `unreviewed`: Generated or imported, but not checked beyond existence.
- `schema-valid`: Passes `npm run validate-bank -- <file>`, but content has not been reviewed.
- `content-reviewed`: Content review completed; may still need edits or validation.
- `fixed-and-validated`: Review issues were fixed and the bank passes validation after fixes.
- `needs-human-clinical-review`: An item or bank has unresolved clinical/protocol ambiguity that should be checked by a qualified nurse educator or clinician before testing use.
- `rejected`: Do not use as testing material.

## Workflow

1. Generate each model batch as a raw/review candidate, preferably under `banks-raw/` or another non-bundled holding location, using a source/date/batch naming convention such as `gemini-2026-06-05-b.json`.
2. Normalize deterministic raw shape drift when needed, then run schema validation before content review:
   - `npm run normalize-raw-bank -- <candidate-file>.json` (dry-run; add `--write` only after reviewing the report)
   - `npm run validate-bank -- <candidate-file>.json`
3. Content-review the bank for:
   - unsafe or outdated clinical claims
   - ambiguous stems or multiple plausible keyed answers
   - contraindicated actions placed into ordered-response sequences
   - dosage-calculation errors
   - bilingual mismatches or confusing Chinese translations
   - overly absolute wording where modern protocol is conditional
4. Treat raw model output in `banks-raw/` as temporary staging. When a raw candidate needs repair, use the controlled raw-edit procedure in `docs/AGENTS-RUNBOOK.md` and `DECISIONS.md` P15 (serializer-backed/declarative patching with validation), rather than hand-editing structure or redirecting fixes to promoted content. If a work order requires an immutable source, preserve that source and patch a designated working copy.
5. Re-run validation after edits.
6. Run `npm run promote` to write the shuffled reviewed copy into `banks/_promoted/`, then `npm run audit` before consolidation. `banks/_promoted/` is non-bundled staging; top-level `banks/*.json` files are the only bundled app sources.
7. Merge only reviewed, valid questions with `npm run consolidate` after a dry run confirms the route, ID-collision gate, and resulting `meta.count`.
8. After merge and successful validation, delete the raw/staging source file unless there is an explicit reason to retain it.
9. Update this ledger before treating the bank as reviewed, including the deleted source filename in Merged Source Batches.

`Chain:` lines must record the actual producer, independent reviewer, and
promotion-gate roles used for the batch. Do not reuse a historical chain as a
forward default; follow the lane's current prompt or spec and the standing
producer≠checker requirement.

## Generation Policy

Prefer new JSON files for every Gemini batch. Do not ask Gemini to append directly to canonical bundled banks.

Gemini should be treated as a fast raw-draft generator, not a trusted canonical editor. Recent hard-case output required cleanup for placeholder distractors, generic per-choice rationales, broad/wrong topic labels, and loose adherence to canonical shape. Use the tightened generation prompt, keep batches small, stage raw output in `banks-raw/`, require cross-model review before promotion, then delete the raw file after the accepted content is merged and validated.

Reasons:

- Easier review tracking: each batch can move from `unreviewed` to `fixed-and-validated`.
- Safer rollback: a flawed batch can be rejected without untangling mixed edits.
- Cleaner coverage planning: batch prompts can target specific gaps from `npm run coverage-report`.
- Fewer merge mistakes: reviewed banks can be bundled or merged only after validation.
- Lower model-risk: Gemini-specific filler or schema drift is caught before it reaches the learner.

Appending is acceptable only after a batch is already reviewed and validated, and only as a deliberate consolidation step.

Canonical source banks (see [BANK-CENSUS.md](BANK-CENSUS.md) for current counts; older row counts below are ledger history and may be superseded by later promotion entries):

- `banks/burn-canonical.json` (burn_map visual items)
- `banks/capnography-canonical.json` (capnography visual items)
- `banks/claude-canonical.json`
- `banks/device-canonical.json` (device_screen visual items)
- `banks/gemini-canonical.json`
- `banks/gpt-canonical.json`
- `banks/hard-cases-canonical.json`
- `banks/io-canonical.json` (io_record visual items)
- `banks/lab-canonical.json` (lab_trend visual items — created 2026-06-09)
- `banks/mar-canonical.json` (mar visual items)
- `banks/medlabel-canonical.json` (medication_label visual items)
- `banks/visual-canonical.json` (rhythm_strip visual items; formerly `banks/rhythm-canonical`)
- `banks/vitals-canonical.json` (vitals_trend visual items)

### 2026-11-16 — IV push sequence r2, reviewed local canonical correction

Status: `reviewed-canonical-correction`; independently accepted r2 applied locally, **uncommitted and unpublished**. All-bank validation, aggregate audit, six relevant regressions, TypeScript, production build and `census:check` passed on integrated inputs. Census artifacts remain unchanged; no regeneration was needed.

Target: `claude_a_or_iv_push_safety_14` in `banks/claude-canonical.json`. The same-ID repair scopes the starting state to an outstanding vial/MAR check and an away-from-bedside preparation workflow, retains safe repeat checks, and makes the residual-dose flush hazard drug-relative in English and Chinese. The r1 candidate was independently blocked for check-occurrence ambiguity and categorical rapid-flush wording; that rejection remains valid for r1 and its evidence is preserved unchanged.

Chain: producer = Claude Code / Claude Opus 5.5; independent clinical/content checker = Codex / GPT-6 Astra (high effort), outside the Claude producer delegation tree; architect/spec conformance = authoring GPT seat, including the accepted r2 stem premise; mechanical gate/integration = Codex / GPT-6 Astra after its r2 content clearance. Parent Codex coordination contributed no production or substantive review. No new delegated review was used. Authority: [ASTRA-FINALIZATION-WORK-ORDER.md](audit/iv-push-sequence-2026-11-16/r1/ASTRA-FINALIZATION-WORK-ORDER.md) plus [ASTRA-FINALIZATION-R2-ADDENDUM.md](audit/iv-push-sequence-2026-11-16/r2/ASTRA-FINALIZATION-R2-ADDENDUM.md). Source-backed verdict: [ASTRA-R2-CONTENT-VERDICT.md](audit/iv-push-sequence-2026-11-16/r2/ASTRA-R2-CONTENT-VERDICT.md).

Applied [the r2 declarative patch](scripts/patches/2026-11-16-iv-push-sequence-correction-r2.ts) with identical explicit `--in`/`--out banks/claude-canonical.json`, `--allow-canonical`, `--strict-parity`, and reason: “Apply independently accepted IV push r2 same-ID correction: outstanding initial check and drug-relative flush hazard; ASTRA-R2-CONTENT-VERDICT.md”. The installed patch differs from the reviewed producer patch only in its import path. All 20 named leaf operations applied; parity warnings were absent; post-write validation passed. The complete canonical output is byte-identical to the independently reviewed r2 candidate.

SHA-256: baseline `949f8245698958b5bcab2ea3d095f22de316503aff5263f74e2151dba72ee553`; rejected r1 `99000aa3459be4c710985386ca160f64720a3ad1da6619600af5956066ff6a56`; accepted/applied r2 `60b2812e1136c2dc3a068e56ba4ae0b59adcbe3589a77355f586a8b141d87e69`. Independent complete-file scope proof confirms 20 changed leaves against baseline, eight against r1, with all 95 other records and metadata unchanged. Item ID, key C,A,B,E,D, display order A,B,E,C,D, taxonomy, glossary and scoring are preserved; `meta.count` remains 96. No learner-history or runtime change.

This uses the P15 existing-ID correction exception, not new-item promotion or consolidation. Candidate normalization dry-run reported zero structural changes. No raw/staged file was promoted or consumed by integration, so no raw/staging deletion is recorded. Producer scratch candidates and prior review evidence remain retained. The audit:references false-negative for baseline `(E)` / full-width `（C）…（D）` remains deferred to separate tooling work. P20 stays parked/advisory/inactive; local audio contains only the queue manifest and runtime uses speech synthesis, so queue refresh remains deferred. No staging, commit, merge, branch consolidation, push or deployment occurred.

Fresh final-input checks: all 13 bank files validated; aggregate audit passed with the baseline-identical visual-canonical select-all distribution advisory (`ekg_b1_sata_03`, `ekg_b1_sata_07`, `ekg_b2_sata_06`) and expected no-raw `audit:integrity` INSUFFICIENT. `test:schema-bank`, `test:grading`, `test:shuffle`, `test:audit-references`, `test:session-sampler`, `test:topic-population`, `npx tsc -b --pretty false` and `npm run build` all exited 0; the normal build included the file-protocol build step and build-identity validation, with its large-chunk advisory. Exact commands/results and final hashes are retained in the [r2 final receipt](audit/iv-push-sequence-2026-11-16/r2/ASTRA-R2-FINAL-RECEIPT.json).

Receipt closure (2026-11-17): after Astra completed these gates and reached a usage limit, the owner authorized the parent Codex seat to finish. The parent verified live input identity, retained results, preservation and scope, then sealed the final local receipt; it supplied no learner-content production or independent clinical ruling. The integration and clinical clearance remain Astra's work.

Publication (2026-11-17): on owner authorization, Claude Code / Claude Opus 5.5 copied the governing review artifacts byte-identically from the gitignored `scratch/iv-push-sequence-2026-11-16/` to [audit/iv-push-sequence-2026-11-16/](audit/iv-push-sequence-2026-11-16/README.md), repointed this entry's evidence links to the copies, and committed and pushed the integration to `codex/publication-reconciliation-2026-10-02`. It is not merged to `main` or deployed. Bank content and the canonical hash were not changed during publication.

### 2026-08-27 — Campaign 16 Phase B quarantined FIX recovery publication

Status: `REVIEWED` and `fixed-and-validated`; mechanically published from the frozen Stage 2
roster. The sole publication authority was
`audit/campaign-16-phase-b-recovery-2026-08-27/publication-freeze.json`, whose final roster contained
13 `RETURN_CANDIDATE + AFFIRM` rows. Returned: **13**. Retired: **0**. Held: **0**. Blocked:
**0**. No surviving BLOCK, owner-left-out, retirement, or held row remained in the freeze.

Complete old → minted-ID mapping:

1. `gpt_balance2_2026_07_15_dc_client_advocacy_02` → `gpt_balance2_2026_07_15_dc_client_advocacy_02_r2`
2. `gpt_balance3_2026_07_16_dc_discharge_planning_handoff_08` → `gpt_balance3_2026_07_16_dc_discharge_planning_handoff_08_r2`
3. `gpt_balance3_2026_07_16_dc_psychotropic_medications_11` → `gpt_balance3_2026_07_16_dc_psychotropic_medications_11_r2`
4. `gpt_balance3_2026_07_16_hl_disaster_emergency_preparedness_13` → `gpt_balance3_2026_07_16_hl_disaster_emergency_preparedness_13_r2`
5. `gpt_mocsic_2026_07_15_dc_disaster_emergency_preparedness_18` → `gpt_mocsic_2026_07_15_dc_disaster_emergency_preparedness_18_r2`
6. `gpt_balance5_2026_07_16_mx_client_advocacy_02` → `gpt_balance5_2026_07_16_mx_client_advocacy_02_r2`
7. `gpt_balance5_2026_07_16_hl_disaster_emergency_preparedness_13` → `gpt_balance5_2026_07_16_hl_disaster_emergency_preparedness_13_r2`
8. `gpt_balance5_2026_07_16_mx_standard_precautions_hygiene_15` → `gpt_balance5_2026_07_16_mx_standard_precautions_hygiene_15_r2`
9. `gpt_balance6a_2026_07_16_bt_perioperative_care_13` → `gpt_balance6a_2026_07_16_bt_perioperative_care_13_r2`
10. `gpt_balance6b_2026_07_16_dc_confidentiality_hipaa_05` → `gpt_balance6b_2026_07_16_dc_confidentiality_hipaa_05_r2`
11. `gpt_balance6b_2026_07_16_dc_confidentiality_hipaa_07` → `gpt_balance6b_2026_07_16_dc_confidentiality_hipaa_07_r2`
12. `gpt_balance6b_2026_07_16_bt_procedural_complications_dialysis_14` → `gpt_balance6b_2026_07_16_bt_procedural_complications_dialysis_14_r2`
13. `gpt_balance6b_2026_07_16_hl_standard_precautions_hygiene_17` → `gpt_balance6b_2026_07_16_hl_standard_precautions_hygiene_17_r2`

The reviewed raw source was `banks/banks-raw/gpt-campaign16-phase-b-recovery-2026-08-27.json`
(`fileByteSha256` `4e515f2adb7043d4e99e8210e4958c30728ce68c419844c3b562ad3255b3e192`). The
pre-publication source canonical bank `banks/gpt-canonical.json` was
`be83c943bbe6e50297de94d25b596069767b8fee876426ec798dc66ca8d5a76d`; the resulting canonical bank
after deterministic promotion/consolidation is
`e4955f7b8c54e4880bd9ddb0f2f7c35881169f53051b5ed3ce21757f86287b3b` (760 → 773 questions).
All other 12 canonical-bank file-byte hashes remained unchanged against the Campaign 16 Phase A
baseline.

Verification: the work order, both freeze artifacts, raw draft, 13/13 frozen campaign payload hashes,
and 13/13 Phase A canonical-bank baseline hashes matched before promotion. The raw/roster sets were
13/13 equal with zero filtering removals, and the raw draft validated. The only raw JSON present was
the task-owned draft; no pre-existing staged JSON files were present. `npm run promote` passed;
pre-consolidation `npm run audit` passed with `Integrity verified for 1 draft file(s). 0 not yet
promoted.` The required consolidation dry run and real consolidation passed. Post-consolidation
validation, `npm run audit` (`GATE PASSED` with global ID uniqueness), and `audit:topic-license` all
passed. The live `derivePopulation` proof returned 31 paired (30 `EXACT`, 1 `ORDINAL_SUFFIX`) and
19 `NO_ELIGIBLE_SIBLING_CASE` exclusions; all 13 original IDs were absent and the required HIPAA
positive control was found.

The census was regenerated after the expected stale pre-check. Session units moved 1,930 → 1,943,
scored leaves 2,516 → 2,529, and the GPT canonical bank moved 760 → 773; the generated census
artifacts passed the final `census:check`. The producer-independent confirmation of this census
movement remains pending with the Stage 2 seat or owner. The task-owned raw draft was retained until
this ledger entry and the corresponding history entry were written; it is deleted immediately after
those records are verified. No content, keys, rationales, translations, metadata, citations, IDs, or
constructs were revised by Stage 3.

Chain: original GPT producer → Claude Opus 5 independent Stage 2 checker and freeze → Codex/GPT-5.6
Luna Stage 3 mechanical promotion, audit, consolidation, and ledger publication.

### 2026-08-25 — June 13 matrix answer-mapping regression repair

Status: `REVIEWED` and `fixed-and-validated`.

This was a targeted canonical repair, not a newly generated raw promotion; no raw or staging source
file exists for this historical restoration. Commit `91ab9606269d4e5a82b4bf613234c06db5830276`
falsely diagnosed and swapped `c1`/`c2` mappings for eight already-correct GPT matrix leaves. The
pre-swap restoration oracle is `b3a68e890988ca7155dcc8113881b3a36ddf6826`, and the accepted repair
commit is `e23962e7d81540421ab178e3e90d4dce77d21804`. Exactly eight scored leaves and 40 scalar
`correct[].columnIds` values changed; no other learner-facing content changed:

1. `gpt_gap_2026_06_12_nonmcq_balanced_case_post_fall_ltc_02_q2`
2. `gpt_gap_2026_06_12_nonmcq_balanced_case_pressure_injury_nutrition_03_q1`
3. `gpt_gap_2026_06_12_nonmcq_balanced_case_delirium_family_04_q1`
4. `gpt_gap_2026_06_12_nonmcq_balanced_b_case_interpreter_consent_02_q2`
5. `gpt_gap_2026_06_12_nonmcq_balanced_b_matrix_contact_diarrhea_09`
6. `gpt_gap_2026_06_12_nonmcq_balanced_b_matrix_stroke_rehab_10`
7. `gpt_2026_06_13_case_delirium_uti_01_q1`
8. `gpt_2026_06_13_case_delirium_uti_01_q4`

Independent Claude acceptance re-derived every row from the live English/Chinese rationale before
reveal and returned 8/8 `RESTORE_CORRECT`, with no `AMBIGUOUS` cases. It separately rechecked the two
same-script historical no-op targets, `fhr_gemini_smoke_2026_06_13_06` and
`io_matrix_prerenal_aki_recheck_04`, and classified both `NO_OP_TARGET_CORRECT`; neither was modified by
this repair. The full validation, regression, audit, census-freshness, TypeScript, and production-build
floor passed with only pre-existing unrelated notices. The repository evidence is the
[`repair audit`](audit/june13-matrix-swap-regression-2026-08-25/) and its published
[`independent acceptance package`](audit/june13-matrix-swap-regression-2026-08-25/independent-acceptance/).
Chain: original GPT item production/review history → erroneous same-day June 13 swap event → Codex
bounded restoration and mechanical proof → Claude independent content/bilingual acceptance → Codex
publication and fast-forward merge.

### 2026-08-24 — Nine-month standalone bow-tie dose harmonization (pre-audit freeze)

Status: `REVIEWED` and `fixed-and-validated`. The required independent non-GPT content review is complete.

After the independently reviewed companion case established 3.75 mL as Liam's current AAP
weight-band amount, the standalone `gpt_case_nine_month_well_child_safety_01_bowtie` still carried the
former stipulated 5 mL amount. A new follow-on declarative patch changed only the documented reference
dose from 5 mL to 3.75 mL in exactly eight learner-facing English/Chinese leaves: the stem, keyed
measurement action, overall rationale, and that action's by-choice rationale. The `160 mg/5 mL`
product concentration, reported 15 mL administration, every token ID, all five keyed targets, 3/4/4
cardinality, rationale references, scoring, metadata, strategy, glossary, companion case, and all
unrelated questions remain unchanged.

The correction was applied through
`scripts/patches/2026-08-24-nine-month-bowtie-dose-harmonization.ts` and
`scripts/patch-raw.ts --allow-canonical --reason` with reason “harmonize nine-month standalone bowtie
acetaminophen reference dose with independently source-corrected companion case.” The historical
`scripts/patches/2026-08-23-nine-month-well-child-bowtie-answerability.ts` remains byte-identical to
`a237d18` and continues to record its actually accepted earlier output. Exact inventory, source and
answerability questions are in
`audit/nine-month-bowtie-dose-harmonization-2026-08-24/independent-review-handoff.md`; mechanical and
SHA-256 proof is in the sibling `verification.md`. The same independent non-GPT Claude checker returned
`APPROVE_FOR_APPLY` after independently diffing against `a237d18`, re-deriving the five keyed targets
without trusting the stored key, confirming the 3/4/4 pools and five-point construct remain valid,
verifying EN/ZH parity, and confirming that the companion case plus all 759 non-target GPT payloads and
the historical answerability patch remain unchanged. Family dose consistency is now achieved: both
siblings use 3.75 mL as Liam's documented reference dose. Chain: original GPT item producer → Codex
numeric/source harmonization and mechanical verification → Claude independent non-GPT checker
`APPROVE_FOR_APPLY`.

### 2026-08-23 — Nine-month companion acetaminophen dose correction (pre-audit freeze)

Status: `REVIEWED` and `fixed-and-validated`. The required independent non-GPT clinical/bilingual review is complete.

Independent Claude review of the separate standalone bow-tie identified that its companion case,
`gpt_case_nine_month_well_child_safety_01`, documents Liam at 8.9 kg (about 19.6 lb) while teaching
5 mL of 160 mg/5 mL acetaminophen as the clinic/package weight-band dose. The American Academy of
Pediatrics' table updated 2026-01-30 maps 18–23 lb (8–10 kg) to 3.75 mL of the 160 mg/5 mL infant
liquid. The anthropometrics therefore remain unchanged, while eight exact English/Chinese leaves in
the Stage 2 exhibit, Stage 3 teach-back exhibit, embedded q5 stem, and embedded q6 answer-bearing row
now teach 3.75 mL. The product concentration and Danielle's reported 15 mL administration remain
unchanged. No item ID, case structure, answer key, scoring field, rationale, strategy, or unrelated
safety teaching changed.

The correction was applied through
`scripts/patches/2026-08-23-nine-month-companion-acetaminophen-dose.ts` and
`scripts/patch-raw.ts --allow-canonical --reason` with reason “correct nine-month companion case
acetaminophen weight-band dose teaching.” The committed standalone
`gpt_case_nine_month_well_child_safety_01_bowtie` is outside the authorized mutation surface and is
byte-equivalent to `ca7f5e0`. Source mapping, exact-path inventory, unchanged-key adjudication, and the
required checker questions are in
`audit/nine-month-companion-dose-repair-2026-08-23/independent-review-handoff.md`; mechanical results
and SHA-256 diff proof are in the sibling `verification.md`. Independent Claude review returned
`APPROVE_FOR_APPLY` after reopening the current AAP page and linked chart, independently confirming
8.9 kg/about 19.6 lb → 18–23 lb (8–10 kg) → 3.75 mL, re-deriving the complete q5 five-action key and
all seven q6 row classifications, confirming EN/ZH parity, and reproducing the frozen-bow-tie and 759-unrelated-payload hash proofs.

The q6 internal identifier `acetaminophen_5ml` is intentionally retained as a historical non-learner-facing
row/reference ID. Its learner-facing row now correctly says 3.75 mL and its three internal references remain
consistent. A future ID-cleanup commission may rename it, but this dose repair deliberately avoids unnecessary
structural churn. Chain: original GPT item producer → Codex same-ID clinical correction and mechanical/source
verification → Claude independent non-GPT clinical/bilingual checker `APPROVE_FOR_APPLY`.

### 2026-08-23 — Nine-month well-child standalone bow-tie answerability correction

Status: `REVIEWED` and `fixed-and-validated`. The required independent non-GPT content review is complete.

The first independent Claude content review returned `NEEDS_FIX` for exactly one inherited distractor
presupposition: `bowtie.actions.tokens[id=act_defer_teaching].en` and `.zh` referred to “the one-month
follow-up” / “1 个月随访,” although that follow-up was not established by the standalone stem. The
incremental declarative correction changes only those two token-text leaves to “a follow-up visit in one
month” / “1 个月后的随访就诊.” The same Claude reviewer then re-ran the complete eight-point checklist
and returned `APPROVE_FOR_APPLY`; the five keyed targets remained independently derivable without the
companion case and the prior `act_defer_teaching` finding was closed. This finding and correction do not
change the key, token ID, rationale, cardinalities, companion case, 5 mL issue, or any other question.

A learner report identified that `gpt_case_nine_month_well_child_safety_01_bowtie` imported dietary,
hemoglobin, developmental-screen, broad teaching, and relationship facts from its companion case that
were absent from the standalone stem. Codex, acting as the repair/producer seat, narrowed the item to
the presented acetaminophen dosing and storage event: the nurse now closes the immediate reach hazard;
the keyed actions separately assess total exposure with case-specific escalation and teach the
documented 5 mL dose by oral syringe with return demonstration; the keyed evaluation parameters directly
check dose measurement and safe storage. Caregiver role strain replaces the unsupported IPV distractor.
The 3/4/4 token cardinality, five scored targets, top-level question ID, item type, category, topic,
difficulty, NGN skill, companion case, bank count, and every unrelated question remain unchanged.

The correction was applied declaratively through
`scripts/patches/2026-08-23-nine-month-well-child-bowtie-answerability.ts` and
`scripts/patch-raw.ts --allow-canonical --reason` with reason “repair standalone answerability of
nine-month well-child acetaminophen bowtie.” No raw/staging file was promoted or deleted. Clinical
checks used the American Academy of Pediatrics' 2026 acetaminophen dosing table and liquid-medicine
measurement guidance, FDA acetaminophen guidance for infants and children, Poison Control's
case-specific exposure inputs and immediate-consultation guidance, and CDC's Up and Away storage
guidance; URLs and claim mapping are in
`audit/standalone-bowtie-answerability-2026-08-23/independent-review-handoff.md`.

Verification passed: canonical dry-run and strict-parity application; all 13 bundled banks validated;
aggregate audit exited 0 (the existing 451 stage-reference advisories and no-raw-draft integrity notice
remain unrelated); `test:bowtie`, grading, schema-bank, audit-validate-bank, audit-references, and
audit-IDs regressions; coverage report; TypeScript; production/file build and build-identity check;
`census:check`; and `git diff --check`. Census regeneration reproduced the same 1,930 session units,
2,516 scored leaves, and 199 visual artifacts and changed metadata only, so those generated artifacts
were restored to their pre-run bytes under the no-movement procedure. Chain: original GPT item producer
→ Codex same-ID repair and mechanical/source verification → Claude independent non-GPT content checker (`NEEDS_FIX` on one distractor presupposition → corrected → `APPROVE_FOR_APPLY`).

### 2026-07-22 — Terminal-sentence remediation implementation

Status: `REVIEWED` and `fixed-and-validated`.

Implemented the owner-authorized 35-row terminal-sentence remediation commission across
`claude-canonical.json`, `gemini-canonical.json`, `gpt-canonical.json`, and
`hard-cases-canonical.json`: 34 rows received bounded, replacement, naturalization, or full-review
repairs and queue 162 (`claude_moc_deleg_matrix_08`) was retired after the required pre-authoring
source test found no single explicit policy supporting its complete six-row delegation matrix
without inventing a uniform “common U.S.” scope. The retired payload is preserved at
`Archive/terminal-sentence-remediation-2026-07-22/queue-162-retired-item.json`; post-removal evidence
proves the exact ID removal, unchanged hashes for every retained payload, and retained order.

Chain: Codex (`gpt-5.6-sol`) produced and mechanically proved the changes; Claude Opus 4.7 served as
the independent content checker and returned `APPROVE_FOR_APPLY` for all 17 content-gated rows;
Codex applied only those signed rows and ran the promotion gates. Queue 1731 preserved all six live
case parts (the controlling documents' “five-part” wording was adjudicated as a count error),
incorporated neutropenic precautions into the Stage-2 state, and rewrote `_q5` in place with its
ordered-response options and key unchanged. Queues 2123 and 2228 passed rewrite-first review and
remained in the bank. No D5 naturalization retirement fired. Queue 2235 remained present and
untouched; `DECISIONS.md` remained untouched.

Verification passed: all-bank validation, unknown-key scan, full audit (only the existing 451
stage-reference advisories), TypeScript, grading, case-completeness, audit-stage-ref and audit-ID
tests, highlight tests, quote checks on temporary copies of every Chinese-edited bank, census
regeneration/check, production build, sweep-validator clean fixture plus its regression suite, and
bank-schema tests. Coverage changed by exactly one top-level/scored-leaf Management of Care /
Prioritization & Delegation matrix item; no category delivery shortfall was created.

### 2026-07-21 — Exercise-hypoglycemia authorial-constraint naturalization

Status: `REVIEWED` and `fixed-and-validated`. Independent non-GPT review completed 2026-07-21 and
cleared the exact four-field canonical diff, the complete live bowtie answerability/scope logic,
bilingual parity, the finite blocker and negative tests, governance/prompt hardening, and the full
verification floor. A separate checker-authored trailing-prohibition scan over every bundled stem,
strategy, cloze stem, and instruction independently corroborated the adjudicated remediation scope.
A learner reported the final bowtie-stem sentence “Do not independently prescribe an insulin dose.” A deterministic
survey traced it and its Chinese counterpart (`不要自行开立胰岛素剂量`) to the active/portable producer
scope rule in `GeminiPrompt.md` and confirmed 4 learner-facing paths in 1 item:
`gpt_format7c_exercise_hypoglycemia_bowtie` `stem.en`, `stem.zh`, `testTakingStrategy.en`, and
`testTakingStrategy.zh`. The redundant stem disclaimers were deleted, and both strategies were
naturalized to state the existing-plan/immediate-safety and diabetes-team/future-planning logic.

The keyed action set remains unambiguous: use the existing hypoglycemia plan and rapid carbohydrate,
and collaborate with the diabetes prescriber/DSMES team on an individualized future exercise-day
plan. The independent insulin increase remains an incorrect token, and the rationale and strategy
retain the scope explanation. IDs, item type, clinical facts, sources, keys, token/ref IDs, scoring,
and bank/question counts did not change; English/Chinese response demands and strategies remain
equivalent. Applied through `scripts/patches/2026-07-21-authorial-constraint-naturalization.ts` and
`scripts/patch-raw.ts`
with reason “remove learner-facing authorial constraint leakage while preserving nursing-scope logic
in choices and rationales.” Survey, adjudication, report, and tests live under
`audit/authorial-constraint-leakage-2026-07-21/` and
`scripts/tests/authorial-constraint-leakage.ts`. Chain: GPT original item producer → Codex survey,
declarative repair, and gate implementation → independent non-GPT checker exact-diff, semantic,
bilingual, regression, and full-floor review.

Scope correction after closure: this review remains valid for the exercise-hypoglycemia item and the
finite blocker, but it did not prove exhaustive recall across semantically equivalent construction
language. The post-survey PEP residual below invalidates any broader one-item/zero-residual claim.

### 2026-07-21 — Occupational HIV PEP authorial-constraint post-survey residual

Status: `fixed-and-validated`. Architect review found a genuine miss in
`gpt_format10c_occupational_sharps_hiv_pep_sequence`. “Place the supplied actions in order” was mild
producer phrasing, and the final separate-processes/do-not-delay sentence functioned as an
adjudication note explaining how parallel source-client and exposed-worker processes had been forced
into an ordered response. Option B bundled exposed-worker baseline testing with source-patient
testing, while option C initiated PEP; deletion alone could therefore expose more than one defensible
sequence. Disposition: `BLOCKED_ITEM_REWRITE`.

Verified directly against the 2025 U.S. Public Health Service occupational HIV guideline:
source-patient HIV status should be determined when possible; exposed-HCP baseline tests and indicated
PEP are both urgent; PEP starts as soon as possible and is not delayed for source-status information.
The exact 14-path bilingual canonical patch
`scripts/patches/2026-07-21-pep-authorial-constraint-residual.ts` now scopes the ordered actions to the
exposed nurse, makes B reporting/evaluation only, combines baseline collection plus PEP initiation in
C, and moves source testing to the rationale as a concurrent process. The key remains A→B→C→D→E;
IDs, item type, category, topic, difficulty, `ngnSkill`, source, scoring, option/ref IDs, arrays, and
counts are unchanged. Dry-run, strict parity, post-write validation, and idempotency passed.

Artifacts: `post-survey-residuals.jsonl`, `pep-residual-independent-review-handoff.md`, and
`pep-independent-review-final.md` under the authorial-constraint audit directory. The configured
blocker remains narrow; three exact observed PEP construction signatures are advisory only.
Independent non-GPT checker Antigravity re-derived the A→B→C→D→E sequence, confirmed option C
does not impose an internal baseline-before-PEP delay, verified source testing is outside the ordered
actions, reviewed all 14 EN/ZH changed fields, confirmed the advisory/blocker and non-exhaustive-recall
language, and personally reran `validate-bank` and the aggregate audit. Verdict:
`CLINICALLY_CLEARED`; no content or process concerns remain open for this item.

### 2026-07-21 — Hemodialysis-access highlight coherence regeneration

Status: `fixed-and-validated`. Targeted canonical regeneration of
`gpt_format10b_hemodialysis_access_prompt_followup` after a learner reported the item as awkward and
GPT architect review confirmed a `needs_fix` internal-coherence defect. The original item combined
simultaneously normal and abnormal thrill/bruit findings, a warm and a cool access-side hand, and four
different complication pathways (stenosis/dysfunction, infection, aneurysm skin risk, and hand
ischemia) in one highlight passage. It also collapsed different response horizons into the single
label “prompt follow-up.”

The replacement preserves the `highlight` / `recognize_cues` construct but limits the scenario to AV
fistula stenosis or dysfunction. It now keys four coherent findings: a new weak/discontinuous thrill
with high-pitched systolic bruit, inability to achieve the prescribed target blood flow, new
cannulation difficulty, and bleeding longer than usual after three consecutive sessions. The warm,
well-perfused hand and stable fading cannulation bruise are the two non-targets. Stem, bilingual
passage, answer references, rationales, strategy, glossary, and source metadata were regenerated as a
unit; the item ID, type, category, topic, difficulty, and NGN skill are unchanged. Infection,
aneurysm, and ischemia content was removed rather than repurposed inside this item.

Clinical verification used the National Kidney Foundation KDOQI 2019 implementation tool,
“Detection and Management of Clinically Significant AV Access Lesion (Stenosis/Thrombosis),” pp.
2–3. The tool lists the four keyed finding classes and the requirement to consider other causes before
confirmatory evaluation. Applied declaratively through
`scripts/patches/2026-07-21-gpt-hemodialysis-access-coherence.ts` in canonical mode. The strict-parity
gate reported no warning. All 13 banks validated; the highlight regression and aggregate audit passed
(2,673 globally unique IDs; only the pre-existing stage-reference advisory and expected no-raw-draft
integrity notice); coverage remained 1,942 session units / 2,528 scored leaves / 199 visual artifacts;
census regeneration and `census:check`, TypeScript, production build, build-identity validation, and
`git diff --check` passed. No raw source batch was promoted or deleted in this correction. Chain:
original GPT batch producer → learner/owner defect report + GPT architect adjudication → Codex
canonical implementation and source check.

### 2026-07-21 — Learner-facing producer-vocabulary naturalization

Status: `REVIEWED`. Independent content review (Claude, non-GPT checker seat) found the five stems,
three strategies, and ICI-colitis repair correct as delivered, but found 10 additional occurrences
of the same defect class across 9 items that the finite HIGH lexicon could not self-detect: mostly
un-mirrored Chinese counterparts (`来源支持`, `封闭式`/`封闭` variants) left in place after the paired
English field was naturalized, plus two English/Chinese pairs entirely outside the original 30/15
baseline (`closed scenario`, `closed information pathway`). Three of the nine — `gpt_format7b_...
_alcohol_withdrawal_pathway`, `gpt_format10c_parenteral_nutrition_discontinuation_plan`, and
`io_matrix_prerenal_aki_recheck_04` — are explicitly-named stem/strategy items from the original work
order whose Chinese side had not actually been naturalized. Fixed via
`scripts/patches/2026-07-21c-producer-vocabulary-parity-followup.ts` (10 ops) and
`scripts/patches/2026-07-21d-producer-vocabulary-parity-followup-2.ts` (1 op, found on the post-fix
sweep), both declarative through `scripts/patch-raw.ts --allow-canonical --reason`, dry-run verified
first. The HIGH lexicon in `lib/producer-vocabulary-leakage.ts` was extended with exact-phrase
patterns for all 10 confirmed leaks so recurrence is caught mechanically; negative test cases confirm
no false positives on legitimate clinical Chinese (closed-ended questions, closed drainage systems,
enclosed-space fires). Full verification floor (tests, audit, validate-bank, coverage-report, census,
census:check, tsc, build) rerun clean post-fix; same populations, same pre-existing unrelated
advisories as Codex's original run. See
`audit/producer-vocabulary-leakage-2026-07-21/independent-review-report.md` for the full adjudication.

A deterministic live-disk sweep reconciled exactly to
the Claude architect manifest: 1,942 canonical items, 30 HIGH-confidence items (five stem, three
strategy-only, 22 rationale-only), 42 HIGH occurrences, and 15 advisory bare-`lane` rows. The forcing
defect was author/checker vocabulary reaching learners, not the use of closed-world construction;
the stated protocols, thresholds, sequences, and tested constructs were retained.

The declarative canonical patch changed 62 exact bilingual learner-facing string paths across 32
top-level items in `banks/burn-canonical.json`, `banks/gpt-canonical.json`,
`banks/hard-cases-canonical.json`, and `banks/io-canonical.json`. It naturalized all five stems, all
three strategies, the bounded rationale set, and all 15 annex rows. The ICI-colitis item now states a
baseline of one formed stool daily and six watery stools today (five above baseline), moves the
infection caveat into the rationale, and displays `100.9 °F (38.3 °C)` in both language surfaces.
Answer keys, IDs, clinical thresholds, sources, scoring, arrays, and question counts did not change.

Patch reason: “naturalize learner-facing producer vocabulary and repair the ICI-colitis dual-unit
temperature display.” Applicator: `scripts/patches/2026-07-21-producer-vocabulary-naturalization.ts`.
Shared traversal/lexicon: `lib/producer-vocabulary-leakage.ts`; blocking Tier-1 check:
`scripts/audit/audit-producer-vocabulary.ts`. Evidence: architect
`producer-vocabulary-leakage-manifest.json` (preserved byte-for-byte), Codex baseline and post manifests,
focused regression, and remediation report under
`audit/producer-vocabulary-leakage-2026-07-21/`. Post-remediation results are zero HIGH hits, zero bare-
`lane` residuals, and an idempotent second dry run with zero writes. No raw source batch was promoted or
deleted in this canonical correction. English/Chinese parity was checked mechanically and by the Codex
implementation seat for this initial pass; the independent review above found and closed a residual
parity gap. See the `REVIEWED` status note above for the follow-up patches and final adjudication.

### 2026-07-21 — Learner-facing temperature prose unit normalization

Status: `fixed-and-validated`. Applied the canonical patch reason “normalize existing learner-facing
temperature prose to Fahrenheit first with Celsius parenthetical, without changing typed renderer
contracts or adding counterpart clinical facts” to `banks/claude-canonical.json`,
`banks/gemini-canonical.json`, `banks/gpt-canonical.json`, `banks/hard-cases-canonical.json`, and
`banks/vitals-canonical.json`. The closed applicator consumed only the architect-accepted 468-row safe
subset and the five-decision residual adjudication (15 residual occurrences), changing 483 authorized
occurrences across 439 exact learner-facing string fields. No ID, answer key, scoring field, question
order, clinical threshold other than the source-adjudicated display pairing/comparator, structured
measurement, typed visual payload, metadata, or question count changed.

Residual decisions preserved the ASCO/IDSA neutropenic-fever pairing as `101 °F (38.3 °C)`, corrected
the erroneous TPN counterpart to `102.6 °F (39.2 °C)`, normalized ordinary 38.3 °C measured vitals to
`100.9 °F (38.3 °C)`, and rewrote one bilingual transfusion rationale with multiplicative delta
conversion and the AABB `≥1.8 °F (1 °C)` threshold. The 16
`COUNTERPART_MISSING_TEMPERATURE` rows remain explicit pre-existing parity debt; the migration added
or removed no counterpart fact.

Evidence: accepted pre-migration survey, safe subset, residual adjudication, and migration receipt
under `audit/temperature-prose-unit-survey-2026-07-21/`; applicator
`scripts/patches/2026-07-21-temperature-prose-unit-migration.ts`; independent parsed-object checker
`scripts/tests/temperature-prose-unit-migration.ts`. The checker proved exactly 439 authorized
string-only diffs and 483 uniquely consumed occurrence IDs. An idempotent rerun required zero writes;
the post-scan has zero actionable safe rows and zero unadjudicated residuals. All 13 banks validated;
measurement regressions and aggregate audit passed (2,673 globally unique IDs; only the pre-existing
no-raw-draft integrity notice and 451 stage-reference advisories); coverage remained 1,942 session
units / 2,528 scored leaves / 199 visual artifacts; census regeneration/check, TypeScript, production
build, build-identity validation, and `git diff --check` passed. No raw/staged source was promoted or
deleted in this canonical normalization.

### 2026-07-20 — WBC / platelet learner-facing prose unit normalization

Status: `fixed-and-validated`. Applied the canonical patch reason “normalize learner-facing WBC and
platelet prose to the ratified conventional display policy” to `banks/claude-canonical.json`,
`banks/gemini-canonical.json`, `banks/gpt-canonical.json`, and `banks/hard-cases-canonical.json`.
The declarative patches changed 253 exact learner-facing string paths (126 EN, 127 ZH) covering 361
explicit count occurrences: 150 WBC and 211 platelet occurrences. Raw per-volume forms were divided
by 1,000 into `×10³/µL`; identity-scale `x 10^3/uL`, spaced `× 10³/µL`, and equivalent SI forms were
token-normalized without changing magnitude; complete equivalent dual displays were compacted to the
canonical primary form. Comparators, range endpoints, current/prior timepoints, and surrounding prose
were preserved. No clinical value, threshold, answer, scoring field, ID, ordering, structured
measurement, visual payload, or metadata field changed.

The corrected structural inventory used Gemini's 334 rows only as a locator seed, independently
traversed all learner-facing strings including `rationale.correct`, and rejected Gemini's `COMPLETE`
verdict. Implicit/unitless expressions were deliberately deferred. Six non-blood paths and five
non-patient-count paths were excluded. The sole paired natural-language platelet-threshold residual
(`ten thousand per microliter` / `1万/微升`) was subsequently owner-adjudicated and normalized exactly
to `10 ×10³/µL` in both locales through a second canonical `patch-raw` applicator. No blocked or
normalizable residual remains.

Evidence: corrected inventory
`audit/wbc-platelet-prose-unit-inventory-2026-07-19/codex-corrected-manifest.jsonl`; path-level
dispositions `audit/wbc-platelet-prose-unit-inventory-2026-07-19/codex-dispositions.jsonl`;
post-write inventory and dispositions in the corresponding `codex-post-*.jsonl` files; declarative
applicators `scripts/patches/2026-07-20-wbc-platelet-prose-unit-normalization.ts` and
`scripts/patches/2026-07-20-wbc-platelet-natural-language-residual.ts`; remediation report
`audit/wbc-platelet-prose-unit-inventory-2026-07-19/codex-remediation-report.md`.

Verification: focused remediation canaries passed; measurement-allowlist and structured-measurement
tests passed; all 13 bundled banks validated; the exact parsed-object diff gates proved exactly 253
changed string paths and no other value or structural changes; the post-scan found zero blocked,
authorized, or global safe explicit residuals; both patch dry runs required zero writes; `npm run audit` exited
cleanly with 2,673 globally unique IDs (its pre-existing integrity-insufficient/advisory findings
remain outside this patch); coverage remained 1,942 session units / 2,528 scored leaves / 199 visual
artifacts; census regenerated with those unchanged counts and `census:check` passed; TypeScript,
production build, and `git diff --check` passed. The original Gemini manifest/report and Sonnet check
remained byte-identical by SHA-256. No raw source batch was promoted or deleted in this correction.

### 2026-07-18 — GPT Scored-Format Batch 11 promotion (`gpt-canonical.json`, 751→769)

Status: `promoted`. Independent review (Claude, three parallel reviewers, producer≠checker) of all 18
candidates across `gpt-format11a-bowtie-highlight-2026-07-18.json` (5 `bowtie` + 1 `highlight`),
`gpt-format11b-highlight-fib-2026-07-18.json` (3 `highlight` + 3 `fill_in_blank`), and
`gpt-format11c-ordered-dropdown-2026-07-18.json` (3 `ordered_response` + 3 `dropdown_cloze`), written
against [`GPT-SCORED-FORMAT-BATCH-11-SPEC-2026-07-18.md`](Archive/root-cleanup-2026-07-19/GPT-SCORED-FORMAT-BATCH-11-SPEC-2026-07-18.md).
All 18 primaries delivered — no blocked rows, no reserve substitutions needed.

Before generation, Claude reviewed the spec itself (not raw content) and found one substantive design
risk: row 16's original `dropdown_cloze` design asked (1) primary-vs-central adrenal insufficiency and
(2) deficient-vs-preserved mineralocorticoid status from the *same* client's data — clinically
near-tautological, since primary AI implies mineralocorticoid deficiency and central AI implies
preserved mineralocorticoid function almost by definition, so dropdown 1's answer would mechanically
reveal dropdown 2's without needing dropdown 2's own data (violating the spec's own Section 9 gate).
Luke fixed the spec directly (three separately-labeled client mini-records, one per dropdown) before
generation. Independent review of the generated item (`gpt_format11c_adrenal_laboratory_localization`)
confirmed the fix is genuinely implemented: three distinct clients, dropdown 2 does not ask for AI
localization, and no dropdown's answer is derivable from another's data alone.

Independent review recomputed every fill-in-blank key from first principles (Cockcroft-Gault CrCl 48
mL/min, pediatric oxygenation index 15.0, ankle-brachial index 0.94), confirmed all three
`ordered_response` `correct` arrays are full permutations *and* the clinically correct sequence (IADT
avulsed-tooth first aid, six-step clean-catch midstream urine, three-attempt peak-flow technique
recording the highest not the average), and independently re-derived every `bowtie`/`highlight`/
`dropdown_cloze` key from the stem's clinical data rather than the file's own stated rationale —
including the ISTH ADAMTS13-before-TPE sequencing item (`gpt_format11a_immune_ttp`), flagged in advance
as the item most likely to compress a sequence-with-exception into one ambiguous action token; the
producer instead split it into two clean, independently correct action tokens
("obtain the sample before TPE/plasma" + "begin treatment now without waiting for the result"), with no
inversion. Zero clinical, mathematical, or logical defects found across all 18 items. Bilingual parity
was checked item-by-item (stem, `rationale.correct`, every `rationale.byChoice` entry,
testTakingStrategy, glossary) with zero missing/truncated/mismatched `zh` found. Every `meta.source`
matched the spec's Section 8 approved citation pin verbatim — no unapproved source substitution. 0 ID
collisions among the 18 new IDs across all 13 bundled banks.

Confirmed the `dropdown_cloze` positional-bias pattern found and fixed in the prior Batch 9/10
promotion recurred at the generation level: all 9 `dropdown_cloze` blanks in `gpt-format11c` again keyed
the correct option first (`o1`) in the raw draft, 100% concentration, unchanged from the producer's
habitual pattern. This is now non-blocking at promotion — `lib/shuffle.ts`'s `shuffleDropdownCloze`
(added in the prior entry) correctly randomized all 9 blanks at promotion time, confirmed by direct
inspection of the promoted output (correct option landed at positions 0/1/2 in a mixed pattern, no
residual concentration). The raw-generation habit itself was not corrected upstream and is worth
feeding back into future producer prompts, but the pipeline's own defense held.

Promoted all 18 items via `npm run promote` → `npm run consolidate`: all three raw files routed into
`gpt-canonical.json`, 751→769. `npm run audit` **GATE PASSED** post-consolidation with all 2,661
bundled IDs globally unique (13 bank files) and only the pre-existing advisory
`visual-canonical`/`select_all`/`correct_count_distribution` distributional warning, unrelated to this
batch; `test:grading`, `test:highlight`, `test:bowtie`, `test:schema-bank`, `test:non-mcq-bias`, and
`test:shuffle` all passed; `npx tsc -b --pretty false` passed; census regenerated at 1,940 session units
/ 2,518 scored leaves / 199 visual artifacts and `census:check` passed; production build passed.
`test-visuals` initially failed on the checked-in `rationale-visual-floor` survey snapshot
(`topLevelRecords` drift from this promotion, same class of drift as the prior entry) — regenerated via
`npm run survey:rationale-visual-floor` after raw-draft deletion, confirmed only the population count
changed, re-ran clean. The three raw drafts remain in `banks/banks-raw/` pending this ledger update, per
`audit:integrity`'s draft-retention contract.

### 2026-07-18 — GPT Scored-Format Batches 8/9/10 promotion (`gpt-canonical.json`, 681→751)

Status: `promoted`. Independent review (Claude, producer≠checker), delegated to three parallel
reviewers — one per batch — of all 53 candidates across the nine raw files: Batch 8
(`gpt-format8a-fib-2026-07-18.json` 6 `fill_in_blank`, `gpt-format8b-ordered-2026-07-18.json` 6
`ordered_response`, `gpt-format8c-bowtie-highlight-2026-07-18.json` 2 `bowtie` + 4 `highlight`),
Batch 9 (`gpt-format9a-bowtie-highlight-2026-07-18.json` 4 `bowtie` + 2 `highlight`,
`gpt-format9b-highlight-fib-sata-2026-07-18.json` 2 `highlight` + 3 `fill_in_blank` + 1
`select_all`, `gpt-format9c-ordered-dropdown-2026-07-18.json` 3 `ordered_response` + 3
`dropdown_cloze`), and Batch 10 (`gpt-format10a-bowtie-highlight-2026-07-18.json` 3 `bowtie` + 2
`highlight`, `gpt-format10b-highlight-fib-2026-07-18.json` 2 `highlight` + 4 `fill_in_blank`,
`gpt-format10c-ordered-dropdown-2026-07-18.json` 3 `ordered_response` + 3 `dropdown_cloze`; 17
items, one short of the planned 18 — batch 10's `bowtie` seat count is 3 rather than 4).

Per Luke's framing, Batches 8 and 9 each received a GPT self-review pass before handoff (Batch 9's
checker pass is separately documented in the "GPT Scored-Format Batch 9 — Checker Pass Ready for
Claude" milestone and baked into its raw files via `scripts/patches/2026-07-18-gpt-format9{a,b,c}-final-review.ts`,
already applied before this review began); Batch 10 received none. All 53 fill-in-blank numeric
keys were independently recomputed from first principles against only the stem's given data (QTcF
Fridericia 400 ms, DKA glucose decline 60 mg/dL/hr, CAR-T ICE score 8, ECT seizure duration 43 s,
sleep efficiency 81%, P/F ratio 180 mm Hg, wound-depth change 0.8 cm, Montevideo units 190 MVU, PN
glucose infusion rate 4.2 mg/kg/min, corrected count increment 10,800, free water deficit 4.6 L,
average sodium correction rate 0.5 mEq/L/hr, rapid shallow breathing index 80, among others); every
`ordered_response` `correct` array was confirmed a full permutation of its `options` ids and
independently re-derived as the clinically correct sequence (not just a valid permutation), including
cross-checking the doxorubicin-extravasation SLAP-pathway step order against the eviQ source directly;
every `bowtie`/`highlight`/`dropdown_cloze` keyed answer was independently re-derived from the stem's
clinical data rather than trusted from the file's own rationale. Zero clinical, mathematical, or
logical defects were found in any of the 53 items across all three batches — no matrix/keyed-answer
inversions, no permutation errors, no ambiguous or contradictory keys. Bilingual parity (stem,
`rationale.correct`, every `rationale.byChoice` entry, testTakingStrategy, glossary) was checked
item-by-item across all 53 items with zero missing/truncated/mismatched `zh` found. `validate-bank`
passed all nine raw files; 0 ID collisions among the 53 new IDs, raw-vs-raw or raw-vs-canonical, across
all 13 bundled banks.

One structural (not clinical) defect was found and is the one substantive finding of this review: all
9 `dropdown_cloze` blanks in `gpt-format9c` and all 9 in `gpt-format10c` (18 of 18, both batches) keyed
their clinically-correct option as the first-listed option with zero exceptions — a 100% correct-first
positional tell, against a ~25–37% baseline already observed in `gpt-canonical.json` and
`gemini-canonical.json`'s existing promoted `dropdown_cloze` population. Root cause: `lib/shuffle.ts`'s
`shuffle()` explicitly returned `dropdown_cloze` items unchanged (its own doc comment listed it among
item types "returned unchanged"), even though `scripts/audit/non-mcq-bias-lib.ts`'s
`correct_index_n{N}` check already labels exactly this defect class `fix_class: "SHUFFLE_AT_PROMOTION"`
— the repair mechanism the audit's own vocabulary declares was never implemented for this item type.
Confirmed this would very likely have hard-failed promotion outright rather than merely warned:
`scripts/promote.ts` runs `runAuditNonMcqBiasOnBanks` on the post-shuffle staged batch and aborts
staging (`process.exit(1)`) if a mechanical bias finding survives shuffling, and n=9 clears the
mechanical check's `scramble_min_n`/`sata_count_min_n`-class minimum-sample thresholds.

Fixed by extending `lib/shuffle.ts` with `shuffleDropdownCloze`, mirroring the existing `shuffleBowtie`
per-zone pattern: each dropdown's `options` array is independently Fisher-Yates shuffled, seeded by
`` `${q.id}${dropdown.id}` ``; option ids and each dropdown's `correct` id are unchanged, so
grading is unaffected. Wired into `shuffle()`'s dispatcher and its doc comment. Added
`scripts/tests/shuffle.ts` (`npm run test:shuffle`) asserting: shuffle is deterministic for a fixed
id; option id sets, option content, and `correct` ids are preserved; and — the regression this exists
to catch — the correct option is actually displaced from position 0 at least once across 30 distinct
sample ids. Not wired into `.github/workflows/promotion-gate.yml`, matching the existing convention
that `test:bowtie` (which this test file's assertion style mirrors) is not CI-wired either. Re-ran
`npm run promote`: all nine files staged cleanly with no mechanical-bias abort; spot-checked the
promoted `gpt-format9c`/`gpt-format10c` output directly and confirmed the correct option now lands at
positions 0/1/2 in a mixed, non-degenerate pattern across all 18 blanks.

Cross-batch note on the self-check question Luke raised: the two candidate defect classes this review
was positioned to detect (clinical/mathematical/logical correctness, and the dropdown positional tell)
split as follows — clinical/mathematical/logical defects were zero in all three batches regardless of
self-check status, and the positional-tell defect was present identically in Batch 9 (self-checked) and
Batch 10 (not self-checked). This sample does not show a self-check quality difference for either
defect class actually observed: the one real defect found is a cross-item statistical pattern invisible
to a per-item review pass (human or model), so a self-check step would not have been expected to catch
it either.

Promoted all 53 items via `npm run promote` → `npm run consolidate`: all nine raw files routed into
`gpt-canonical.json`, 681→751. `npm run audit` **GATE PASSED** post-consolidation with all 2,643
bundled IDs globally unique (13 bank files) and only the pre-existing advisory
`visual-canonical`/`select_all`/`correct_count_distribution` distributional warning, unrelated to this
batch; `test:grading`, `test:highlight`, `test:bowtie`, `test:schema-bank`, `test:non-mcq-bias`, and the
new `test:shuffle` all passed; `npx tsc -b --pretty false` passed; census regenerated at 1,922 session
units / 2,500 scored leaves / 199 visual artifacts and `census:check` passed; production build passed.
The nine raw drafts remain in `banks/banks-raw/` pending this ledger update, per `audit:integrity`'s
draft-retention contract.

### 2026-07-12 — Refeeding PACU bilingual unit clarification (`banks/gpt-canonical.json`)

Status: `fixed-and-validated`, independently reviewed by Claude/Sonnet — PASS. Applied the owner-adjudicated
18-unit clarification to only
`gpt_case_refeeding_syndrome_tpn_01/baseline_record.content.en` and `.zh` through
`scripts/patches/2026-07-12-refeeding-pacu-units.ts` using canonical
`patch-raw --allow-canonical` mode. Patch reason: "Owner-adjudicated bilingual PACU baseline unit
clarification for gpt_case_refeeding_syndrome_tpn_01/baseline_record; values, analyte wording,
ordering, and answer content unchanged." Exact before/after fields and both 18-entry
analyte-value-unit sequences are recorded in
`REFEEDING-PACU-UNIT-CLARIFICATION-MANIFEST-2026-07-12.json`. No question, answer, rationale,
stage, `structuredMeasurements`, unrelated exhibit prose, or bank count changed. Canonical
validation and census checks passed. Independent review deep-diffed the entire 558-question bank
leaf-by-leaf (not the manifest's self-report) and confirmed exactly these two paths changed and
nothing else; verified the manifest's before/after strings byte-for-byte against `main`'s pre-patch
content and the actual post-patch bank on disk; confirmed all 18 EN/ZH unit pairs are clinically
standard and internally consistent with units already established elsewhere in this same exhibit's
electrolyte-protocol paragraph; and confirmed no rationale/question text elsewhere in the case quotes
the pre-patch bare-number phrasing.

Future Gemini output should arrive as a separate raw/review batch file, for example `banks-raw/gemini-2026-06-05-b.json`. After review and validation, the accepted questions can be deliberately consolidated into `banks/gemini-canonical.json`.

Only top-level `banks/*.json` files are bundled by the app. `banks/Pending cases/` is a holding/rejected/archive area, not a bundled source.

## Reviewed Banks

| Bank file | Source | Questions | Schema validation | Content review | Visual audit | Status | Notes |
|---|---:|---:|---|---|---|---|---|
| `banks/burn-canonical.json` | GPT/Gemini + Claude review | 8 | 2026-06-13: valid; schema 1.2 | 2026-06-13 comprehensive content review (Priority 6) | 2026-06-13: all 8 items verified — TBSA calculations and Parkland formulas load-bearing; selfCheck passes | `fixed-and-validated` | 8 schema v1.2 burn-map visual items. Parkland formula and TBSA calculations. Corrected rounding behavior in selfCheck. |
| `banks/capnography-canonical.json` | Gemini U1 Capnography Bank | 7 | 2026-06-08: valid | 2026-06-08 generation + U1 renderer development | 2026-06-08: all 7 items verified — rendered capnograms match pattern spec; visual confirmed educationally necessary (item answer changes with pattern); selfCheck passes | `fixed-and-validated` | 7 schema v1.2 capnography visual items (cap_01–cap_10 namespace, non-contiguous). All multiple_choice. Dedicated home for the capnography visual kind. Generated alongside the U1 capnography renderer. |
| `banks/claude-canonical.json` | Claude | 97 | 2026-07-01: valid after Bucket 1B rhythm-strip conversion patch | 2026-06-05 pre-ledger audit + subsequent reviewed merges + 2026-06-13 semantic currency corrections + 2026-06-15 lithium toxicity merge + 2026-07-01 visual presentation patch | 2026-07-01: `opus26_case_refeeding_syndrome_01_q3` and `_q5` rhythm strips rendered and inspected; visuals move PVC/resolution cues out of the stems while preserving the reviewed clinical target | `fixed-and-validated` | Earlier audit removed flawed enteral nutrition ordered-response item and left a 36-question baseline. The file later contained 49 valid questions; on 2026-06-05, removed 4 Claude questions that overlapped highly with GPT canonical items: `claude_a_mc_advance_directive_31`, `claude_a_or_cord_prolapse_44`, `claude_a_sata_clabsi_prevention_22`, and `claude_a_cloze_pulmonary_embolism_07`. Metadata count corrected to 45. On 2026-06-06, merged 5 reviewed gap-fill questions from `banks/banks-raw/claude-2026-06-05-gapfill-moc-pharm.json` (45→50); see Merged Source Batches. On 2026-06-10, merged 6 BCC rehab + 1 PSI caregiver case (50→57) from opus-fixed.json and opus-psi-caregiver batches; see Merged Source Batches. Subsequently consolidated code status, vancomycin, THA discharge, and CDI (opus20) case studies (57→61) per commit `a10f9a5`. On 2026-06-13, merged warfarin/enoxaparin bridge case study (61→62); see 2026-06-13 promotion entry. On 2026-06-13, applied 2 human-approved semantic corrections for posterior hip precautions and metoprolol administration parameters. On 2026-06-13, merged 5 reviewed Opus unfolding case studies (62→67): postpartum depression with intrusive thoughts, elder neglect with medication mismanagement, tuberculosis airborne precautions/treatment monitoring, refeeding syndrome, and IPV disclosure during prenatal care; see 2026-06-13 promotion entry. On 2026-06-15, merged 2 Opus lithium toxicity items (67→69): 1 unfolding case_study (6 embedded sub-questions) + 1 bowtie; bumped `meta.schemaVersion` 1.2→1.4 to admit the first `bowtie` item; see 2026-06-15 promotion entry. On 2026-07-01, manually patched `opus26_case_refeeding_syndrome_01` leaves `_q3` and `_q5` with rhythm strips per Bucket 1B; no IDs or answer keys changed. |
| `banks/device-canonical.json` | Gemini + Claude review | 8 | 2026-06-13: valid; schema 1.2 | 2026-06-13 comprehensive content review (Priority 6) | 2026-06-13: all 8 items verified — pump/infusion math verified; selfCheck passes | `fixed-and-validated` | 8 schema v1.2 device-screen visual items. Cover PCA lockout, dosage safety, volume/rate validation. |
| `banks/gemini-canonical.json` | Gemini | 874 | 2026-06-22: valid after HPM/PPT standalone merge (824→844) and MoC/SIC NGN merge (844→874); schema 1.6 | 2026-06-05–13 reviewed consolidations + 2026-06-13 semantic currency corrections + 2026-06-22 HPM/PPT and MoC/SIC standalone reviews | N/A (no visual items) | `fixed-and-validated` | Originally promoted from `banks/gemini-jun05-a.json` (58 q). On 2026-06-05, merged 100 q from `gemini-pending.json` (5 fixes), 30 q from `gemini-jun05-b.json` (user-reviewed), 100 q from `gemini-pending-b.json` (2 fixes), 100 q from `gemini-pending-c.json` (1 fix), 100 q from `gemini-pending-d.json` (10 fixes), and 100 q from traditional batches A-D. On 2026-06-05, performed a redundancy audit and pruned 18 redundant/flawed questions in total (2 from initial audit, 16 from second audit, including a transfusion reaction sequencing correction). On 2026-06-05, merged 79 reviewed gap-fill questions (570→649) targeting the five lowest-covered categories (BCC, SIC, RRP, HPM, PSI); see Merged Source Batches. Bumped `meta.schemaVersion` 1.0→1.1 to admit two `case_study` survivors. On 2026-06-06, merged 50 reviewed easy-tier questions (649→699) to build out the under-served easy difficulty band (easy items 35→85); see Merged Source Batches. On 2026-06-06, consolidated the 50 `gap_50_*` questions from the former standalone `banks/gap-fill-50.json` (699→749) to reduce bundled banks to the LLM-named set; these were Antigravity-sourced gap-fill items now folded under the Gemini bank for organizational simplicity. On 2026-06-06, re-contextualized two redundant THA short case studies to Open Cholecystectomy and Total Knee Arthroplasty to improve scenario diversity. On 2026-06-09, merged 11 reviewed FIB/OR questions (749→760) from `banks-raw/gemini-u5-fib-or-2026-06-09.json`; see Merged Source Batches. On 2026-06-10, merged 10 reviewed gap-fill case-study questions (760→770) from `banks-raw/gemini-gapfill-case-2026-06-10.json`; see Merged Source Batches. On 2026-06-13, applied 29 human-approved semantic currency corrections. On 2026-06-22, merged 20 reviewed standalone NGN HPM/PPT items (824→844), bumped `meta.schemaVersion` 1.5→1.6, and deleted both raw sources; see Merged Source Batches and 2026-06-22 promotion entry. On 2026-06-22, merged 10 standalone NGN MoC items and 20 NGN Safety & Infection Control items (844→874); see 2026-06-22 collective promotion entry. |
| `banks/gpt-canonical.json` | GPT | 760 | 2026-08-23: valid after Campaign 15 Packets A–D merge; schema 2.0 | 2026-06-05–13 reviewed merges + 2026-06-13 semantic currency correction + 2026-06-14 highlight smoke merge + 2026-06-15 injection-site smoke merge + 2026-06-16 R1 preeclampsia case merge + 2026-06-20–23 reviewed merges + 2026-07-02 visual smoke merges + 2026-07-03 evergreen smoke merge + several further reviewed merges (540→627) tracked only in PROJECT-HISTORY.md (not individually restated here) + 2026-07-16 Coverage Balance Batches 5/6A/6B merge + 2026-07-18 Scored-Format Batches 8/9/10 merge + 2026-07-18 Scored-Format Batch 11 merge + 2026-07-21 construct-disposition audit (771→721) + 2026-08-18 Scored-Format Batch 13/14 Packet A merge + 2026-08-23 Campaign 15 Packets A–D merge | 2026-07-02: capnography/vitals visual items reviewed; 2026-07-03 evergreen batch text-only; 2026-07-16 batch text-only; 2026-07-18 batches text-only; 2026-08-23 Campaign 15 packets text-only | `fixed-and-validated` | Previously tracked as 97 reviewed canonical questions. On 2026-06-05, Q98–Q122 (25-question delta) content-reviewed: all pass — no unsafe clinical claims, no calculation errors, no ambiguous keys, no contraindicated sequence steps, Chinese translations accurate. No fixes required. On 2026-06-09, merged 20 reviewed matrix/dropdown_cloze questions (122→142) from `banks-raw/gpt-u6-matrix-cloze-2026-06-09.json` and `banks-raw/gpt-u6-matrix-cloze-2026-06-09-b.json`; see Merged Source Batches. On 2026-06-10, merged 5 reviewed unfolding case studies (142→147) from `banks-raw/gpt-case-premium-2026-06-10.json`; bumped `meta.schemaVersion` 1.0→1.2 to admit `case_study` items; see Merged Source Batches. On 2026-06-11, merged 43 questions from gpt-all-raw-merged, gpt-tls-case, and gpt-case-gap batches (147→190); see Merged Source Batches. On 2026-06-11, merged 30 reviewed Safety/Management/Psych/HPM gap-fill questions (190→220) from three `gpt-gap-jun11-safety-mgmt` raw batches; see Merged Source Batches. On 2026-06-13, applied 1 human-approved neutropenia semantic correction. On 2026-06-13, merged 2 reviewed GPT unfolding case studies (267→269): colostomy discharge teaching for a limited-English-proficient patient and suspected nonaccidental trauma in a toddler; see 2026-06-13 promotion entry. On 2026-06-14, merged the 3-item GPT highlight smoke batch (269→272): two standalone `highlight` items (AKI/hyperkalemia, opioid-induced respiratory depression) and one `case_study` (postpartum preeclampsia: highlight + multiple_choice); bumped `meta.schemaVersion` 1.2→1.3 to admit the first `highlight` items; see 2026-06-14 promotion entry. On 2026-06-15, merged the 8-item GPT injection-site smoke batch (272→279): 4 MC route-identification items (intradermal/subcutaneous/IM/IV), 1 MC target-layer item, 1 SATA IM visual-cue item, 2 matrix items (subcutaneous cue classification, intradermal technique accuracy); all use `injection_site` visual kind at schemaVersion 1.2; no schema bump required; see 2026-06-15 promotion entry. On 2026-06-16, merged the R1 consolidation rebuild of postpartum preeclampsia with severe features (279→281): 1 unfolding `case_study` (6 embedded NCJMM-step items: highlight + matrix + dropdown_cloze + MC + SATA + matrix) + 1 standalone `bowtie`; reuses the late-postpartum severe-feature scenario that replaces the retired `hl_smoke_2026_06_14_case_postpartum_preeclampsia_03` smoke stub (already purged in commit `5a1137d`); bumped `meta.schemaVersion` 1.3→1.5 to admit `bowtie` and answer-revealed `rationale.visuals`; see 2026-06-16 R1 regeneration promotion entry. On 2026-06-19, merged the unsafe-assignment float-nurse Management of Care batch (291→293): 1 unfolding `case_study` (6 NCJMM-step embedded items: SATA + MC + MC + SATA + matrix + MC) + 1 standalone `bowtie`; no schema bump (already 1.5); first promotion through the hardened gate (`consolidate` command + `audit:integrity` manifest-strip fix + `audit:ids` cross-bank gate); see 2026-06-19 unsafe-assignment promotion entry. On 2026-06-20, merged the 3-case conflict-resolution/advocacy batch (293→305): each is 1 unfolding `case_study` (6 NCJMM-step embedded items) + 1 standalone `bowtie`, 6 top-level items + 18 embedded leaves total, all Management of Care, schema 1.5 (no bump); see 2026-06-20 promotion entry. On 2026-06-20, merged the 2-item high-risk pharmacology batch (305→309); see 2026-06-20 high-risk pharm promotion entry. On 2026-06-20, merged 12 highlight gap-fill items (309→321). On 2026-06-22, merged 24 easy/medium pharmacology items (321→345) and 12 items from 6 recovered case studies (345→357); see 2026-06-22 collective promotion entry. On 2026-06-22, merged 34 fresh items (357→391) and 48 deepen items (391→439); see 2026-06-22 fresh/deepen promotion entries. On 2026-06-23, merged 29 trusted-agent items (439→468) and 30 bowtie/highlight items (468→498); see 2026-06-23 promotion entries. On 2026-07-02, merged 36 reviewed capnography/vitals-trend visual smoke items (498→534); see 2026-07-02 promotion entries. On 2026-07-03, merged 6 reviewed evergreen smoke items (534→540) after ordered-response remediation; see 2026-07-03 promotion entry. Several further reviewed merges (540→627) are tracked in PROJECT-HISTORY.md rather than restated here. On 2026-07-16, merged GPT Coverage Balance Batches 5, 6A, and 6B (627→645→663→681, 54 items total: 30 Management of Care, 4 Pharmacological and Parenteral Therapies, 11 Reduction of Risk Potential, 9 Safety and Infection Prevention and Control, from Batch 5's 8/4/3/3 split plus Batches 6A/6B's matching 11/4/3 splits); see Merged Source Batches and the 2026-07-16 promotion entry in PROJECT-HISTORY.md. On 2026-07-18, merged GPT Scored-Format Batches 8, 9, and 10 (681→751, 53 items total: 18 Batch 8 + 18 Batch 9 + 17 Batch 10); found and fixed a `dropdown_cloze` positional-bias gap in `lib/shuffle.ts` (18 blanks across Batches 9C/10C were 100% correct-first pre-fix); see Merged Source Batches and the 2026-07-18 promotion entry above. On 2026-07-18, merged GPT Scored-Format Batch 11 (751→769, 18 items); pre-generation spec review caught and Luke fixed a cross-dropdown mechanical-reveal design flaw in row 16 before the producer ran; the same raw-generation dropdown-correct-first habit recurred (9/9 in `gpt-format11c`) but was transparently repaired by the now-fixed promotion-time shuffle; see Merged Source Batches and the 2026-07-18 Batch 11 promotion entry above. On 2026-07-21, the owner-accepted GPT July 15–16 construct-disposition audit removed 37 retired and 13 quarantined-for-fix payloads from delivery (771→721); see `audit/july16-coverage-construct-audit-2026-07-21/`. On 2026-08-18, merged Scored-Format Batch 13 recovery (10 items: 3 bowtie, 3 highlight, 1 fill_in_blank, 3 dropdown_cloze — LAST, malignant hyperthermia, PD-related peritonitis, NHLBI metabolic syndrome, Kawasaki disease principal features, KDIGO AKI stage 2, UACR calculation, occupational HBV/tetanus/varicella HCP-exposure PEP pathways) and Batch 14 Packet A (5 items: 1 bowtie, 2 highlight, 1 fill_in_blank, 1 dropdown_cloze — hypercalcemia of malignancy, CDC PID minimum pelvic-examination criteria, pack-year calculation, measles HCP-exposure PEP pathways, true vs. commonly-misperceived MMR contraindications) (721→731→736). Claude promotion-gate content review: all clinical claims verified current against cited ASRA/MHAUS/ISPD/NHLBI/AHA/KDIGO/NIDDK/CDC/Endocrine Society/NCI sources, all arithmetic reverified by hand (UACR 3.6÷0.09=40, pack-years 1.5×18=27, KDIGO ratio 1.7÷0.8=2.125), all bowtie/highlight/dropdown_cloze keys independently re-derived. Found and fixed one bilingual terminology defect before promotion: `gpt_format13_mh_bowtie` parameter token `p3` ("Serum tryptase") read "血清胰蛋白酶" (trypsin — a different pancreatic enzyme) instead of "血清类胰蛋白酶" (tryptase), inconsistent with the correct term already used in the same item's `byChoice` rationale; corrected in the raw file before `promote`. No visual items (visual-necessity check not applicable). `npm run gate:raw` and `npm run audit` both GATE PASSED for both files (Tier 0/1 blocking checks clean; pre-existing Tier 2 advisory warnings — 451 `revealsAllStages` findings and 1 distributional SATA finding — are unrelated legacy findings in `claude-canonical.json`/`hard-cases-canonical.json`/`visual-canonical.json`, not attributable to this batch). 0 ID collisions among the 15 new IDs across all 13 bundled banks. See Merged Source Batches. On 2026-08-23, merged GPT Content-Generation Campaign 15 Packets A–D (736→742→748→754→760, 24 items: 10 bowtie, 9 highlight, 2 fill_in_blank, 2 dropdown_cloze, 1 ordered_response — prolonged ECT-induced seizure, meningococcemia, dynamic fluid responsiveness in sepsis, potentially reversible contributors to terminal delirium, A-a oxygen gradient, palliative breathlessness branches, anaphylactic transfusion reaction, malignant bowel obstruction, cardiac tamponade physiology and instability, PN bag/filter pre-connection inspection, delta ratio, vasa previa management branches and ruptured vasa previa, acquired methemoglobinemia, ASPEN PN high-pressure-alarm sequence, sickle-cell acute chest syndrome, acute splenic sequestration, and severe asthma exacerbation/transfer criteria). Claude promotion-gate content review: both calculations reverified by hand (A-a gradient (760−47)×0.21−40/0.8 = 99.73, 99.73−60 = 39.73 → 40 mm Hg; delta ratio anion gap 140−(100+12) = 28, (28−12)/(24−12) = 16/12 → 1.33), and every bowtie/highlight/dropdown_cloze/ordered_response key independently re-derived against the cited NG31/NHLBI/GINA/SMFM/ASPEN/NCBI sources. Bilingual parity confirmed field-by-field across all 24 items (0 findings). Found and fixed one defect before promotion: `gpt_format15_aa_gradient_fib` carried an empty `rationale.byChoice`, the only fill_in_blank item in the then-94-item promoted population lacking per-blank reasoning (its campaign sibling `gpt_format15_delta_ratio_fib` had one); added the missing bilingual entry to the raw file before `promote`. The four raw files also arrived as `CONTENT-GENERATION-CAMPAIGN-15-PACKET-*-PRODUCER-CANDIDATES-REPAIR-1-2026-08-19.json`, which matches no `CANONICAL_PREFIXES` route and failed `raw:preparation`; renamed to the `gpt-` lane convention before gating (no content change). No visual items (visual-necessity check not applicable). `npm run gate:raw` and `npm run audit` both GATE PASSED (0 ID collisions among the 24 new IDs across all 13 bundled banks; the two remaining warnings are the pre-existing unrelated `audit:stage-refs` revealsAllStages advisory and the distributional non-MCQ advisory — zero findings mention a `gpt_format15_` ID). Canonical diff verified purely additive: 24 added, 0 pre-existing items modified, prior order preserved, all keyed answers still resolving after the promotion-time shuffle. See Merged Source Batches. |
| `banks/hard-cases-canonical.json` | Codex/source-checked + Gemini/Claude reviewed | 66 | 2026-07-01: valid after Bucket 1B exhibit rhythm-strip conversion patch | Reviewed hard-case promotions through 2026-06-13; duplicate cleanup 2026-06-13; 2026-06-16 R1 regeneration content review (Claude promotion gate); 2026-07-01 visual presentation patch | 2026-07-01: `cs_adhf_pulm_edema_01/ed_assessment` and `gpt_stroke_..._warfarin_01/baseline_assessment` AFib rhythm strips rendered and inspected; older `cs_thyroid_storm_main` vitals_trend visual remains verified | `fixed-and-validated` | Started as the schema v1.1 hard-case seed bank covering sepsis from pneumonia and preeclampsia with severe features/magnesium toxicity. On 2026-06-05, merged 17 reviewed schema-valid hard/NGN questions from `banks/Pending cases/gemini-ngn-25-2026-06-05.json` and `banks/Pending cases/gemini-complex-hard-2026-06-05.json`; excluded traditional A-D batches and rejected the noncanonical gap-fill file. Later cleanup restored specific topic labels, replaced placeholder SATA distractors, replaced generic per-choice rationales, and tightened abusive-head-trauma/autonomic-dysreflexia wording for the `cs_ngn_*` case studies. On 2026-06-06, merged 9 reviewed unfolding case studies (29→38), then 5 reviewed Claude underserved-category case studies (38→43); see Merged Source Batches. On 2026-06-06, pruned redundant sa_serotonin_syndrome_01 (43→42) which overlapped with a full case study. On 2026-06-09, merged 4 high-acuity case studies (42→46) from `banks-raw/high-acuity-case-studies-raw.json` (3 cases) and `banks-raw/gem-merged.json` (1 case); bumped `meta.schemaVersion` 1.1→1.2 to admit the thyroid storm `vitals_trend` visual; see Merged Source Batches. Deterministic shuffle (`lib/shuffle.ts`) was applied retroactively to all MC/SATA/OR nested parts after the gate bypass was identified; `audit:references` confirms 0 new positional-language hazards introduced. On 2026-06-13, removed the byte-identical warfarin-bridge duplicate; the ledgered reviewed copy remains in claude-canonical.json. On 2026-06-15, the nine below-standard R1 seed cases (`case_burns_01`, `case_celiac_01`, `case_cirrhosis_01`, `case_gbs_01`, `case_pe_01`, `case_pph_01`, `case_stroke_01`, `cs_aki_01`, `cs_panc_01`) were purged in commit `5a1137d` pending regeneration (57→48; ledger count was not updated at the time). On 2026-06-16, merged the nine R1 regeneration upgrades (48→66): each is 1 unfolding `case_study` (6 NCJMM-step embedded items, except burns with 5 — sixth DP intentionally omitted per its `_compileManifest`, no weak filler) + 1 standalone `bowtie`. Cases: major thermal burn with inhalation injury/fluid creep, acute gallstone pancreatitis with cholangitis, Guillain-Barré respiratory compromise, postoperative pulmonary embolism with RV strain, acute variceal hemorrhage in cirrhosis, postpartum hemorrhage from uterine atony, celiac disease with dermatitis herpetiformis, acute ischemic stroke (warfarin/INR thrombolysis contraindication → thrombectomy → post-reperfusion ICH), and prerenal AKI with hyperkalemia. New unique `gpt_*` item ids (the spec's `case_*`/`cs_*` reuse ids were not carried over — no collision with any bank). Chain: Opus skeleton → GPT fact-check + compile → Gemini flag-only review (Run 2, all clear) → Claude promotion gate. Bumped `meta.schemaVersion` 1.2→1.5 to admit `bowtie`, `highlight`, and answer-revealed `rationale.visuals`. On 2026-07-01, manually patched `cs_adhf_pulm_edema_01` and `gpt_stroke_2026_06_16_case_acute_ischemic_stroke_warfarin_01` exhibits with AFib rhythm strips per Bucket 1B; no IDs or answer keys changed. |
| `banks/io-canonical.json` | GPT + Claude review | 8 | 2026-06-13: valid; schema 1.2 | 2026-06-13 comprehensive content review (Priority 6) | 2026-06-13: all 8 items verified — balance/net calculations verified; selfCheck passes | `fixed-and-validated` | 8 schema v1.2 I&O flowsheet visual items. Corrected 1 matrix inversion in `io_matrix_prerenal_aki_recheck_04`. |
| `banks/lab-canonical.json` | GPT U3 Lab Trend Bank (batches A + B) | 20 | 2026-06-09: valid after `allowedItemTypes` fix | 2026-06-09 full content review | 2026-06-09: all 20 visuals confirmed load-bearing (lab trend is the data required to answer); selfCheck passes; `lab_trend` kind extended with `allowedItemTypes` to support OR/dropdown_cloze/FIB item types | `fixed-and-validated` | New canonical bank created 2026-06-09. 20 schema v1.2 lab_trend visual questions (MC, matrix, ordered_response, dropdown_cloze, fill_in_blank). Required schema fix: `labTrendModule.allowedItemTypes` extended to include `ordered_response`, `dropdown_cloze`, `fill_in_blank`. |
| `banks/mar-canonical.json` | GPT + Claude review | 8 | 2026-06-13: valid; schema 1.2 | 2026-06-13 comprehensive content review (Priority 3) | 2026-06-13: all 8 items verified — high-alert meds administration/holding cues load-bearing; selfCheck passes | `fixed-and-validated` | 8 schema v1.2 Medication Administration Record (MAR) visual items. Covers metoprolol, diltiazem, enoxaparin, lispro, acetaminophen duplicate, sedation/RR monitoring, sepsis antibiotic, digoxin. |
| `banks/medlabel-canonical.json` | GPT/Gemini + Claude review | 8 | 2026-06-13: valid; schema 1.2 | 2026-06-13 comprehensive content review (Priority 5) | 2026-06-13: all 8 items verified — dosage calculations from label graphics load-bearing; selfCheck passes | `fixed-and-validated` | 8 schema v1.2 medication product label visual items. Covers heparin, morphine, KCl, enoxaparin, digoxin, cephalexin, furosemide, regular insulin. |
| `banks/visual-canonical.json` | Claude smoke batch + Codex review; Gemini EKG simulation batch + Claude review; Codex pacemaker backfill | 53 | 2026-07-01: valid after pacemaker overlay backfill; schemaVersion bumped 1.2→1.7 | 2026-06-06 rhythm-strip smoke review (3 originals, carries over) + 2026-06-08 EKG-50 content review + 2026-07-01 pacemaker presentation backfill review from existing reviewed items | 2026-07-01: all 53 items validate; new pacer items rendered and visually inspected; pacer `selfCheck` passes for capture/failure-to-capture/failure-to-sense/failure-to-pace contracts | `fixed-and-validated` | First reviewed schema v1.2 visual bank. Originally 3 deterministic rhythm-strip items: sinus bradycardia identification, pulseless VT immediate actions, and new-onset atrial fibrillation finding triage. Audit report `audit/rhythm-smoke-2026-06-06.report.md`. Promotion fix corrected the pulseless VT synchronized-cardioversion rationale and softened the adenosine rationale. 2026-06-07: renamed `banks/rhythm-canonical` → `banks/visual-canonical.json` (the dedicated home for all visual kinds) during the U0 renderer-registry refactor; item ids and content are byte-identical, so the review status carries over. On 2026-06-08, merged 50 reviewed Gemini EKG-simulation items (3→53); see Merged Source Batches. On 2026-07-01, retired text-only pacemaker items `ekg_b5_mc_04`, `ekg_b5_mc_05`, and `ekg_b5_matrix_10`; merged visual replacements `ekg_pacer_failure_to_capture_2026_07_01`, `ekg_pacer_failure_to_sense_2026_07_01`, and `ekg_pacer_failure_to_pace_2026_07_01`; see Merged Source Batches. |
| `banks/vitals-canonical.json` | Gemini U2 Vitals Trend Bank | 10 | 2026-06-08: valid | 2026-06-08 first-pass review | 2026-06-08: verified visual artifacts and selfCheck tests pass | `fixed-and-validated` | 10 schema v1.2 visual items for vitals trend integration. Patched `vit_05` to soften herniation certainty and `vit_10` to use minutes instead of hours. Replaced deprecated `timepointsHr` with `time`. |

## Merged Source Batches

| Source file | Merged into | Questions | Merge date | Notes |
|---|---|---:|---|---|
| `banks/banks-raw/gpt-campaign-15-packet-a-producer-candidates-repair-1-2026-08-19.json` + `-packet-b-` + `-packet-c-` + `-packet-d-` (received as `CONTENT-GENERATION-CAMPAIGN-15-PACKET-A–D-PRODUCER-CANDIDATES-REPAIR-1-2026-08-19.json`, renamed to the routable `gpt-` lane prefix before gating) | `banks/gpt-canonical.json` | 24 of 24 (6+6+6+6) | 2026-08-23 | Deleted after merge (736→742→748→754→760). GPT Content-Generation Campaign 15 Packets A–D: 10 bowtie, 9 highlight, 2 fill_in_blank, 2 dropdown_cloze, 1 ordered_response. Claude promotion-gate content review (producer≠checker): both numeric keys recomputed from first principles (A-a gradient 40 mm Hg; delta ratio 1.33), every bowtie/highlight/dropdown/ordered key independently re-derived, closed-world stem exclusions checked item-by-item (e.g. the tamponade item excludes tension pneumothorax and isolated hypovolemia in the stem; the transfusion item excludes fever/flank pain/hemoglobinuria/JVD; the methemoglobinemia item documents normal G6PD before keying methylene blue), and per-format answer counts reconciled against each stem's stated select-N. Bilingual parity confirmed field-by-field (0 findings). One defect found and fixed in the raw file before promotion: `gpt_format15_aa_gradient_fib` had an empty `rationale.byChoice` against a 94-of-94 house convention; bilingual per-blank entry added. `npm run normalize-raw-bank` reported 0 structural changes for all four packets. No visual items. `npm run gate:raw` and `npm run audit` GATE PASSED (0 ID collisions among the 24 new IDs across 13 bundled banks; only pre-existing unrelated Tier 2 advisories). Merged via `npm run consolidate`. Census 1906→1930 session units / 2637→2661 question-shaped records. |
| `banks/banks-raw/gpt-format13-scored-recovery-2026-07-28.json` + `gpt-format14-packet-a-2026-08-13-PRODUCER-REVISION-1.json` | `banks/gpt-canonical.json` | 15 of 15 (10+5) | 2026-08-18 | Deleted after merge (721→731→736). Batch 13 recovery (3 bowtie: LAST, malignant hyperthermia, PD-related peritonitis; 3 highlight: NHLBI metabolic syndrome, Kawasaki disease principal features, KDIGO stage 2 AKI; 1 fill_in_blank: UACR calculation; 3 dropdown_cloze: HBV/tetanus/varicella HCP-exposure PEP) and Batch 14 Packet A (1 bowtie: hypercalcemia of malignancy; 2 highlight: CDC PID minimum pelvic-examination criteria, true vs. commonly-misperceived MMR contraindications; 1 fill_in_blank: pack-year calculation; 1 dropdown_cloze: measles HCP-exposure PEP). Claude promotion-gate content review against cited ASRA/MHAUS/ISPD/NHLBI/AHA/KDIGO/NIDDK/CDC/Endocrine Society/NCI sources; all arithmetic reverified by hand; all keys independently re-derived. Found and fixed one bilingual terminology defect in the raw file before promotion: `gpt_format13_mh_bowtie` parameter token `p3` said "血清胰蛋白酶" (trypsin) instead of "血清类胰蛋白酶" (tryptase), inconsistent with the correct term already used in the same item's rationale. No visual items. `npm run gate:raw` and `npm run audit` GATE PASSED for both files (0 ID collisions among 15 new IDs across 13 bundled banks; only pre-existing unrelated Tier 2 advisories present). Merged via `npm run consolidate`. |
| `banks/banks-raw/gpt-format11a-bowtie-highlight-2026-07-18.json` + `gpt-format11b-highlight-fib-2026-07-18.json` + `gpt-format11c-ordered-dropdown-2026-07-18.json` | `banks/gpt-canonical.json` | 18 of 18 (6+6+6) | 2026-07-18 | Deleted after merge (751→769). GPT Scored-Format Batch 11, independently reviewed (Claude, three parallel reviewers, producer≠checker) against [`GPT-SCORED-FORMAT-BATCH-11-SPEC-2026-07-18.md`](Archive/root-cleanup-2026-07-19/GPT-SCORED-FORMAT-BATCH-11-SPEC-2026-07-18.md). All 18 primaries delivered, no reserves used. Pre-generation spec review flagged and Luke fixed a cross-dropdown mechanical-reveal design flaw in row 16 (adrenal insufficiency localization); independent review of the generated item confirmed the fix (three separate client mini-records, no answer derivable from another dropdown). Every fill-in-blank key recomputed from first principles (CrCl 48 mL/min, OI 15.0, ABI 0.94), every ordered-response permutation confirmed both structurally valid and clinically correct, every bowtie/highlight/dropdown key independently re-derived including the ADAMTS13-before-TPE sequencing item; zero clinical/math/logic defects found. Bilingual parity confirmed item-by-item across all 18; every `meta.source` matched its approved spec citation verbatim. The raw-generation `dropdown_cloze` correct-first habit recurred (9/9 in 11C) but was transparently repaired by the promotion-time shuffle fixed in the prior entry. 0 ID collisions among the 18 new IDs across all 13 bundled banks. `npm run audit` **GATE PASSED** (2,661 bundled IDs globally unique; only the pre-existing advisory visual-canonical distributional warning, unrelated). See the 2026-07-18 Batch 11 promotion entry above. |
| `banks/banks-raw/gpt-format8a-fib-2026-07-18.json` + `gpt-format8b-ordered-2026-07-18.json` + `gpt-format8c-bowtie-highlight-2026-07-18.json` + `gpt-format9a-bowtie-highlight-2026-07-18.json` + `gpt-format9b-highlight-fib-sata-2026-07-18.json` + `gpt-format9c-ordered-dropdown-2026-07-18.json` + `gpt-format10a-bowtie-highlight-2026-07-18.json` + `gpt-format10b-highlight-fib-2026-07-18.json` + `gpt-format10c-ordered-dropdown-2026-07-18.json` | `banks/gpt-canonical.json` | 53 of 53 (18+18+17) | 2026-07-18 | Deleted after merge (681→751). GPT Scored-Format Batches 8/9/10, independently reviewed (Claude, three parallel reviewers, producer≠checker). All 53 items clinically verified: every fill-in-blank numeric key recomputed from first principles, every ordered-response permutation confirmed both structurally valid and clinically correct, every bowtie/highlight/dropdown_cloze key independently re-derived; zero clinical/math/logic defects found. Bilingual parity confirmed item-by-item across all 53. Found (not clinical, structural) and fixed: all 18 `dropdown_cloze` blanks across Batches 9C and 10C keyed the correct option first 100% of the time — `lib/shuffle.ts` had no `dropdown_cloze` case despite the non-MCQ bias audit already declaring `SHUFFLE_AT_PROMOTION` as this defect's fix_class; added `shuffleDropdownCloze` (mirrors the existing bowtie per-zone shuffle) plus `scripts/tests/shuffle.ts`. This defect appeared identically in the GPT-self-checked batch (9) and the non-self-checked batch (10); no self-check quality difference observed for either defect class this review covered. 0 ID collisions among the 53 new IDs across all 13 bundled banks. `npm run audit` **GATE PASSED** (2,643 bundled IDs globally unique; only the pre-existing advisory visual-canonical distributional warning, unrelated). See the 2026-07-18 promotion entry above. |
| `banks/banks-raw/gpt-balance5-coverage-batch-2026-07-16.json` + `gpt-balance6a-coverage-batch-2026-07-16.json` + `gpt-balance6b-coverage-batch-2026-07-16.json` | `banks/gpt-canonical.json` | 54 of 54 (18+18+18) | 2026-07-16 | Deleted after merge (627→645→663→681). GPT Coverage Balance Batches 5/6A/6B, independently reviewed against their row-level commission manifests (8/4/3/3 and 11/4/3 category splits; 6/4/3/3/2 or 7/5/3/3 format mixes; 7/8/3 difficulty each) — all three matched exactly. All 54 items clinically verified: ABG/acid-base arithmetic reverified by hand (anion gap, Winter's formula, delta-gap corrected-bicarbonate for the DKA+vomiting mixed disorder), LAST/ARNI-washout/surgical-fire/PD-peritonitis/tracheostomy-discharge/OTP-handoff scenarios clinically sound, bilingual parity intact throughout, sources pinned to current CMS/HHS-OCR/DOJ-ADA-OVW/AHRQ/CDC/OSHA/SAMHSA/NICE/IDSA/ASRA/ATS/Merck/ASPR-TRACIE materials. No fixes required beyond the raw-gate provenance/rename/rendering repairs already recorded in PROJECT-HISTORY (`scripts/patches/2026-07-16-gpt-balance5-final-review.ts`, `scripts/patches/2026-07-16-gpt-balance6-inline-repair.ts`). 0 ID collisions (raw-vs-raw or raw-vs-canonical); no semantic duplicates found. `npm run audit` GATE PASSED (2573 bundled IDs globally unique; only the pre-existing advisory topic-license vocabulary warning and the pre-existing visual non-MCQ distributional advisory, both unrelated to this batch). See 2026-07-16 promotion entry in PROJECT-HISTORY.md. |
| `banks/banks-raw/gpt-2026-07-03-2114-t1.json` + `-t2.json` + `-t3.json` | `banks/gpt-canonical.json` | 18 of 18 | 2026-07-05 | Deleted after merge. GPT mixed-item smoke batch (3 bowtie, 2 ordered_response, 4 fill_in_blank, 5 dropdown_cloze, 4 highlight); no visuals. All clinically sound and all calculations reverified by hand; no fixes required. See 2026-07-05 promotion entry. |
| Manual canonical patch: rhythm-strip Bucket 1B conversions | `banks/claude-canonical.json`; `banks/hard-cases-canonical.json` | 4 visual placements | 2026-07-01 | Direct canonical edit per `rhythm-strip-pacemaker-overlay-codex-spec.md` because all targets are existing case-study entries or embedded leaves that cannot be routed through append-only consolidation without parent-ID collision. Converted `opus26_case_refeeding_syndrome_01_q3`, `opus26_case_refeeding_syndrome_01_q5`, `cs_adhf_pulm_edema_01/ed_assessment`, and `gpt_stroke_2026_06_16_case_acute_ischemic_stroke_warfarin_01/baseline_assessment`. Deferred `gemini_backfill_or_cardio_01`, `gpt_deepen_2026_06_22_bow_12`, and `gemini_c10_07` pending a separate rhythm-strip item-type placement policy decision. |
| `banks/banks-raw/visual-pacemaker-overlay-2026-07-01.json` | `banks/visual-canonical.json` | 3 | 2026-07-01 | Deleted after merge. Codex presentation backfill from existing reviewed pacemaker-malfunction items after the rhythm-strip pacer overlay landed. Retired old text-only IDs `ekg_b5_mc_04` → `ekg_pacer_failure_to_capture_2026_07_01`, `ekg_b5_mc_05` → `ekg_pacer_failure_to_sense_2026_07_01`, and `ekg_b5_matrix_10` → `ekg_pacer_failure_to_pace_2026_07_01`. Stems were rewritten so the rendered strip carries the finding; rationales retain the post-answer teaching. Clinical definitions cross-checked against NCBI/StatPearls pacemaker malfunction review: failure to pace = absent spike below programmed limit; failure to capture = spike without evoked QRS/P; sensing failure = inappropriate/asynchronous spikes during intrinsic activity. `visual-canonical.json` schemaVersion bumped 1.2→1.7 for pacer-bearing `rhythm_strip` visuals. |
| `banks/banks-raw/gemini-hpm-standalone-ngn-2026-06-22-a.json` | `banks/gemini-canonical.json` | 10 | 2026-06-22 | Deleted after merge. Gemini-generated, Codex-reviewed Health Promotion and Maintenance standalone NGN batch. Fixed Q7 Chinese connector artifact, removed unrelated SIDS glossary from Q3 car-seat item, and aligned Q9 breast-screening wording to biennial mammography starting at age 40. Promoted via deterministic shuffle to `banks/_promoted/`, audited, and consolidated. |
| `banks/banks-raw/gemini-ppt-standalone-ngn-2026-06-22-a.json` | `banks/gemini-canonical.json` | 10 | 2026-06-22 | Deleted after merge. Gemini-generated, Codex-reviewed Pharmacological and Parenteral Therapies standalone NGN batch. Reframed Q2 concentrated KCl as central-venous-catheter, infusion-pump, continuous-monitoring administration; replaced vesicant wording with high-alert/vein-irritating language; clarified Q5 as current digoxin-toxicity manifestations rather than risk factors. Promoted via deterministic shuffle to `banks/_promoted/`, audited, and consolidated. |
| `banks/banks-raw/gpt-lateral-incivility-2026-06-20.json` | `banks/gpt-canonical.json` | 2 | 2026-06-20 | Deleted after merge; case source archived to `Archive/case_sources/seed1-lateral-incivility.md`. GPT-generated, Claude promotion-gate reviewed. 1 unfolding `case_study` (6 embedded NGN items: highlight + matrix + MC + SATA + MC + SATA) + 1 standalone `bowtie`, Management of Care / Conflict Resolution. No fixes required — clinically accurate (amlodipine 5→10 mg uptitration, SBP>180 call parameter, hydralazine 10 mg IV rescue all coherent), bilingual parity intact, matrix key verified non-inverted, charge-nurse civility/safety-reporting actions sound. Merged via `npm run consolidate`. See 2026-06-20 promotion entry. |
| `banks/banks-raw/gpt-case-nurse-provider-conflict-2026-06-20.json` | `banks/gpt-canonical.json` | 2 | 2026-06-20 | Deleted after merge; case source archived to `Archive/case_sources/seed2-nurse-provider-conflict.md`. GPT-generated, Claude promotion-gate reviewed. 1 unfolding `case_study` (6 embedded NGN items: SATA + MC + MC + SATA + MC + matrix) + 1 standalone `bowtie`, Management of Care / Conflict Resolution. No fixes required — clinically accurate (peripheral KCl 10 mEq/100 mL and 10 mEq/hr protocol ceiling correctly flags the 40 mEq/100 mL over 1 h order as unsafe; CKD eGFR 34 worsening; graded assertiveness/CUS/two-challenge + chain-of-command escalation sound), bilingual parity intact, matrix key verified non-inverted. Merged via `npm run consolidate`. See 2026-06-20 promotion entry. |
| `banks/banks-raw/gpt-client-advocacy-refusal-2026-06-20.json` | `banks/gpt-canonical.json` | 2 | 2026-06-20 | Deleted after merge; case source archived to `Archive/case_sources/seed3-client-advocacy-refusal.md`. GPT-generated, Claude promotion-gate reviewed. 1 unfolding `case_study` (6 embedded NGN items: highlight + MC + MC + SATA + MC + matrix) + 1 standalone `bowtie`, Management of Care / Client Advocacy. No fixes required — ethics correct (capacitated adult's informed refusal governs; DPOAHC dormant until capacity is lost; consult-to-placate-family framed as coercive; advocacy = direct provider communication + documentation + palliative/social-work + family meeting), bilingual parity intact, matrix key verified non-inverted. Merged via `npm run consolidate`. See 2026-06-20 promotion entry. |
| `banks/banks-raw/gpt-unsafe-assignment-float-nurse.json` | `banks/gpt-canonical.json` | 2 | 2026-06-19 | Deleted after merge; case source archived to `Archive/case_sources/unsafe-assignment-float-nurse.md`. GPT-generated, Claude promotion-gate reviewed. 1 unfolding `case_study` (6 embedded NGN items) + 1 standalone `bowtie`, Management of Care / Prioritization & Delegation. No fixes required — clinically accurate (MAP arithmetic, vasoactive/nicardipine titration ranges, post-CEA neuro protocol all verified), bilingual parity intact, answer keys unambiguous. First merge via `npm run consolidate` (deterministic route + collision gate + recount). See 2026-06-19 unsafe-assignment promotion entry. |
| `banks/banks-raw/highlight-smoke-2026-06-14.json` | `banks/gpt-canonical.json` | 3 | 2026-06-14 | Deleted after merge. GPT-generated, Claude-reviewed (generator≠reviewer satisfied). First `highlight`-type items in the GPT canon; schemaVersion bumped 1.2→1.3. No fixes required — clinically accurate, bilingual parity intact, selections unambiguous. See 2026-06-14 promotion entry. |
| `banks/Pending cases/gemini-ngn-25-2026-06-05.json` | `banks/hard-cases-canonical.json` | 5 | 2026-06-05 | Deleted after merge. Review fixes included CKD lab-priority keying/rationale and COPD oxygen rationale refinement. |
| `banks/Pending cases/gemini-complex-hard-2026-06-05.json` | `banks/hard-cases-canonical.json` | 12 | 2026-06-05 | Deleted after merge. Review fixes included stale metadata count, DKA initial-fluid distractor, DKA insulin-calc timing, AMI lead localization, AMI medication caveats, pediatric dehydration wording, VAP oral-care guidance, and thyroid-storm distractor wording. |
| `banks/Pending cases/gemini-trad-batch-A-2026-06-05.json` | `banks/gemini-canonical.json` | 25 | 2026-06-05 | Deleted after merge. Consisted of 13 `trad_pa` and 12 `trad_ppt` questions. |
| `banks/Pending cases/gemini-trad-batch-B-2026-06-05.json` | `banks/gemini-canonical.json` | 25 | 2026-06-05 | Deleted after merge. Consisted of `trad_batchB` questions. |
| `banks/Pending cases/gemini-trad-batch-C-2026-06-05.json` | `banks/gemini-canonical.json` | 25 | 2026-06-05 | Deleted after merge. Consisted of `trad_batchC` questions. |
| `banks/Pending cases/gemini-trad-batch-D-2026-06-05.json` | `banks/gemini-canonical.json` | 25 | 2026-06-05 | Deleted after merge. Consisted of `trad_batchD` questions. |
| `banks/gap-fill-50.json` (former standalone bundled bank) | `banks/gemini-canonical.json` | 50 of 50 | 2026-06-06 | Deleted after consolidation. Antigravity-sourced `gap_50_*` gap-fill items (13 `ordered_response`, 13 `fill_in_blank`, 12 `dropdown_cloze`, 12 `matrix`) targeting Management of Care, Basic Care and Comfort, Safety and Infection Control, and Pharmacological/Parenteral Therapies. Already content-reviewed and `fixed-and-validated` as a standalone; folded into the Gemini bank to leave only LLM-named bundled banks. No re-review or fixes needed. |
| `banks/banks-raw/easy-questions-batch-2026-06-06.json` | `banks/gemini-canonical.json` | 50 of 50 | 2026-06-06 | Deleted after merge. Easy gap-filling batch (49 `multiple_choice` + 1 `select_all`), unique `easy_*` namespace, spanning prioritization/delegation, legal-ethical, med safety, adult health, perioperative, renal/GI, anticoagulation, burns, respiratory/infection, substance use, DKA, mental health, and cardiac fundamentals. Full content review: all 50 clinically sound with correct keys (e.g. opioid OD → respiratory depression, warfarin → soft toothbrush/electric razor, heparin → aPTT, active TB → airborne precautions); no fixes required. Near-duplicate scan found only loose concept overlaps with existing harder items (different stems/options/keys), kept intentionally to populate the previously under-served easy difficulty band. |
| `banks/banks-raw/10_hard_cases.json` | `banks/hard-cases-canonical.json` | 7 of 10 | 2026-06-06 | Deleted after merge. Assorted high-acuity unfolding case studies. Promoted `case_stroke_01`, `cs_aki_01`, `cs_panc_01`, `case_burns_01`, `case_pph_01`, `case_pe_01`, `case_cirrhosis_01`; topic labels stripped/Title-Cased on promotion. Fixed `case_burns_01` Rule-of-Nines error: stem burns "entire face" (anterior head = 4.5%), so TBSA = 31.5% and Parkland = 4 × 80 × 31.5 = 10,080 mL (was keyed 36%/11,520). Dropped 3 as duplicates of existing canonical case studies: `cs_sepsis_pneumonia_01` (≈`case_sepsis_pneumonia_01`), `cs_ami_01` (≈`case_ami_01`), and `case_dka_01` (hard ID collision with existing `case_dka_01`, same scenario). |
| `banks/banks-raw/antigravity-1.1-cases.json` | `banks/hard-cases-canonical.json` | 2 of 2 | 2026-06-06 | Deleted after merge. Zero-coverage topics: `case_gbs_01` (Guillain-Barré — ascending symmetric paralysis, FVC monitoring, ABC priorities) and `case_celiac_01` (Celiac — dermatitis herpetiformis, tTG-IgA, BROW gluten grains). Content reviewed clinically sound; no fixes required. |
| `banks/banks-raw/claude-2026-06-05-gapfill-moc-pharm.json` | `banks/claude-canonical.json` | 5 of 6 | 2026-06-06 | Deleted after merge. Census-driven gap-fill targeting Management of Care and Pharmacological/Parenteral Therapies; audit report `audit/claude-2026-06-05-gapfill-moc-pharm.report.md`. Promoted `claude_jun05_moc_case_mgmt_01`, `claude_jun05_moc_referral_slp_02`, `claude_jun05_moc_quality_improvement_03`, `claude_jun05_pharm_pca_opioid_safety_04`, `claude_jun05_pharm_clozapine_teaching_05`. Dropped `claude_jun05_pharm_insulin_mixing_06`: clinically correct but redundant with bundled `gemini_d2_insulin_01`. No fixes required on survivors. |
| `banks/banks-raw/claude-2026-06-06-underserved-case-studies.json` | `banks/hard-cases-canonical.json` | 5 of 5 | 2026-06-06 | Deleted after merge. Claude schema v1.1 case-study batch targeting under-served case-study categories: chest tubes/RRP, pressure injury/BCC, C. difficile/SIC, adult immunization/HPM, and IPV/PSI. Audit report `audit/claude-2026-06-06-underserved-case-studies.report.md`. Content reviewed against current sources; no keys changed. Promotion fixes tightened chest-tube wording, C. difficile soap-and-water/PPE-sequence wording, and pneumococcal age-threshold rationale. |
| `banks/banks-raw/rhythm-smoke-2026-06-06.json` | `banks/rhythm-canonical` (renamed to `banks/visual-canonical.json` on 2026-06-07) | 3 of 3 | 2026-06-06 | Deleted after merge. First schema v1.2 rhythm-strip smoke batch. Promoted `rhy_sinus_brady_001`, `rhy_vtach_001`, and `rhy_afib_001`; audit report `audit/rhythm-smoke-2026-06-06.report.md`. Promotion fix corrected the pulseless VT synchronized-cardioversion rationale and softened the adenosine rationale. |
| `banks/banks-raw/ekg-simulation-50.json` | `banks/visual-canonical.json` | 50 of 50 | 2026-06-08 | Deleted after merge. Gemini EKG-simulation batch using the rhythm-strip renderer (`ekg_b1`–`ekg_b5` namespaces): 36 `multiple_choice`, 9 `select_all`, 5 `matrix`; 44 carry rhythm-strip visuals, 6 correctly omit visuals for findings the renderer cannot depict (pacing spikes, ST-elevation, U waves, low-voltage QRS). Full content review: all keys clinically sound against current guidance (2020 AHA atropine 1 mg first-line, glucagon for beta-blocker OD, adenosine rapid-push technique, pulseless VT → unsynchronized defibrillation, amiodarone 150 mg/10 min for stable VT, Mobitz II → transcutaneous pacing, complete heart block → permanent pacemaker, VFib/asystole/PEA shockable-vs-not, pacemaker failure modes, anterior STEMI = V2–V4/LAD, Beck's triad, hyper/hypokalemia and TCA-overdose ECG changes); bilingual zh fluent with glossary + testTakingStrategy on every item. Promotion fixes: dropped misleading/un-renderable decorative visuals from `ekg_b5_mc_03` (stem states QT 0.52 s but strip rendered a normal QT), `ekg_b5_mc_01` (peaked-T anticipatory item), and `ekg_b5_sata_06` (caption claimed pacing capture the renderer cannot draw); corrected `ekg_b5_mc_02` visual `rateBpm` 50→48 to match the stem. Loose-overlap (not duplicate) note: `ekg_b4_mc_04` (pulseless-VT first action, MC) and `ekg_b2_sata_09` (afib instability, SATA) test the same scenarios as canonical `rhy_vtach_001`/`rhy_afib_001` but in different item types/focus; kept intentionally. |
| `banks/banks-raw/gemini-100-consolidated.json` (+ 10 raw `gemini-{bcc,sic,rrp,hpm,psi}-batch{1,2}.json` source files) | `banks/gemini-canonical.json` | 79 of 100 | 2026-06-05 | `banks/banks-raw/` deleted after merge. Gap-fill batches targeting the five lowest-covered categories (20 q each: Basic Care and Comfort, Safety and Infection Control, Reduction of Risk Potential, Health Promotion and Maintenance, Psychosocial Integrity). Full content review found clinical content sound (all dosage calcs, lithium ranges, screening-age guidelines, and keyed answers verified). Fixes applied to survivors: `gen_bcc_batch1_8` glossary typo (吞吞困难→吞咽困难), `gen_psi_batch1_1` garbled byChoice zh (比兴→否认), and trimmed duplicated `{{1}}/{{2}}` cloze tokens out of the `gen_sic_batch1_06` and `gen_hpm_batch1_6` stems. Dropped 21 near-duplicates: 13 duplicating existing canonical items (`gen_bcc_batch2_2`, `gen_sic_batch1_01/03/04`, `gen_rrp_batch1_02/03`, `gen_rrp_batch2_04/08`, `gen_hpm_batch1_8`, `gen_hpm_batch2_2/4`, `gen_psi_batch1_5/10`) and 8 duplicating each other across the batch1/batch2 split (`gen_bcc_batch2_1/3/4/9`, `gen_sic_batch2_5/7`, `gen_hpm_batch2_8`, `gen_psi_batch1_9`). Raw per-category batch files were schema-invalid as emitted (empty `rationale.byChoice`, a few missing `stem.zh`); the consolidated copy was the fixed, schema-valid promotion source. |
| `banks/banks-raw/high-acuity-case-studies-raw.json` | `banks/hard-cases-canonical.json` | 3 of 4 | 2026-06-09 | Deleted after merge. Promoted `cs_adhf_pulm_edema_01` (ADHF/pulmonary edema), `cs_stemi_vfib_04` (STEMI/VFib cardiac arrest, AHA ACLS verified), and `cs_sepsis_shock_01` (septic shock — SIRS framing softened to acknowledge Sepsis-3). Rejected `cs_pancreatitis_shock_03`: not defective, deferred — too close to existing `cs_panc_01` coverage for this pass. Audit report `audit/high-acuity-case-studies-promotion-2026-06-09.report.md`. |
| `banks/banks-raw/gem-merged.json` | `banks/hard-cases-canonical.json` | 1 of 3 | 2026-06-09 | Deleted after merge. Promoted `cs_thyroid_storm_main` (thyroid storm with vitals_trend visual; `timepointsHr` corrected to `time: {unit, values}`; schemaVersion bump 1.1→1.2). Rejected `cs_ad_01`: redundant with `cs_ngn_010_ad`. Rejected `cs_pe_2026_01`: duplicative of `cs_adhf_pulm_edema_01` (same scenario) and had misplaced `stem` field outside `caseStudy`. Audit report `audit/high-acuity-case-studies-promotion-2026-06-09.report.md`. |

| `banks/banks-raw/gpt-u3-labtrend-2026-06-09.json` | `banks/lab-canonical.json` | 10 of 10 | 2026-06-09 | Deleted after merge. GPT U3 lab_trend batch A. All 10 clinically sound; no fixes required. Topics: K+/furosemide, hyponatremia, creatinine/gentamicin, sepsis lactate/WBC, INR/warfarin — 5 MC + 5 matrix. Required `labTrendModule.allowedItemTypes` fix to admit OR/dropdown_cloze/FIB types (visuals load-bearing). |
| `banks/banks-raw/gpt-u3-labtrend-2026-06-09-b.json` | `banks/lab-canonical.json` | 10 of 10 | 2026-06-09 | Deleted after merge. GPT U3 lab_trend batch B. All 10 clinically sound; no fixes required. Topics: hyperkalemia emergency sequence (OR), prerenal AKI fluid response (cloze), magnesium decline (FIB), post-thyroidectomy calcium (MC), postoperative hemoglobin calculation (FIB), platelets/HIT (SATA), aPTT/heparin (cloze), worsening lactate (MC), DKA glucose+potassium (matrix), neutropenia/WBC (cloze). Cross-model review: GPT-generated, Claude-reviewed. |
| `banks/banks-raw/gemini-u5-fib-or-2026-06-09.json` | `banks/gemini-canonical.json` | 11 of 11 | 2026-06-09 | Deleted after merge. Gemini U5 FIB/OR batch (no visuals). Topics: GCS calculation (FIB), enteral nutrition pump rate (FIB), ANC calculation (FIB), TBSA/Rule of Nines (FIB), BMI calculation (FIB), I&O calculation (FIB), NG tube medication procedure (OR), paracentesis procedure (OR), PASS fire extinguisher (OR), abdominal assessment sequence (OR), tracheostomy suctioning (OR). All calculation answers verified correct. Cross-model review: Gemini-generated, Claude-reviewed. |
| `banks/banks-raw/gpt-u6-matrix-cloze-2026-06-09.json` | `banks/gpt-canonical.json` | 10 of 10 | 2026-06-09 | Deleted after merge. GPT U6 matrix/cloze batch A. All 10 clinically sound; no fixes required. Topics: vancomycin monitoring, infection precautions, post-thyroidectomy complications, delegation/scope, COPD respiratory deterioration, lithium toxicity, adrenal crisis, rhabdomyolysis/AKI, TRALI, febrile neutropenia. Cross-model review: GPT-generated, Claude-reviewed. |
| `banks/banks-raw/gpt-u6-matrix-cloze-2026-06-09-b.json` | `banks/gpt-canonical.json` | 10 of 10 | 2026-06-09 | Deleted after merge. GPT U6 matrix/cloze batch B. All 10 clinically sound; no fixes required. Topics: heparin safety/HIT, compartment syndrome, central line care, shift report prioritization, potassium shifts with insulin, theophylline toxicity, myasthenic crisis, HHS, acute pancreatitis, magnesium sulfate toxicity/preeclampsia. Cross-model review: GPT-generated, Claude-reviewed. |
| `banks/banks-raw/gemini-gapfill-case-2026-06-10.json` | `banks/gemini-canonical.json` | 10 of 10 | 2026-06-10 | Deleted after merge. Gemini gap-fill case-study batch. 10 `case_study` items spanning Health Promotion (4), Basic Care and Comfort (3), and Psychosocial Integrity (3); all medium difficulty. Cross-model review: Gemini-generated, GPT-reviewed, Claude-reviewed. 8 content fixes applied: (1) `case_mobility_07_q4` — corrected walker gait sequence, removed "simultaneously" from cloze stem; (2) `case_smoking_04_q2` — replaced "prior quit attempts" matrix row with trigger/coping-strategy row; (3) `case_imm_01_q2` — qualified Tdap option to "Tdap or Td booster (if due or immunization history unknown)"; (4) `case_osteo_02_q3` — renamed matrix columns to bone-specific language to distinguish bone-building vs. CV-only activities; (5) `case_osteo_02_q4` — corrected vitamin D byChoice rationale to specify cutaneous synthesis → hepatic/renal activation pathway; (6) `case_bowel_06_q2` — added "if not contraindicated" qualifier to 2000–3000 mL/day fluid row; (7) `case_sleep_05_q3` — softened earplug rationale to address symptom-vs-source distinction; (8) `case_wellness_03_q4` — softened unchanged-BMI rationale to acknowledge partial goal attainment. |
| `banks/banks-raw/gpt-case-premium-2026-06-10.json` | `banks/gpt-canonical.json` | 5 of 5 | 2026-06-10 | Deleted after merge. GPT premium unfolding case-study batch. 5 `case_study` items, all hard difficulty, full stages + per-question glossaries. Topics: adult preventive screening (Mandarin-speaking), caregiver burden/Parkinson's, T2DM night-shift self-management, pressure injury in SCI rehab, health literacy/hypothyroidism. Cross-model review: GPT-generated, Claude-reviewed. 1 structural fix: removed erroneous copy-pasted "screening" glossary entry from top-level `glossary` array in cases 02–05 (each left with only the correct "unfolding case" entry). Merge required bumping `meta.schemaVersion` of `gpt-canonical.json` from 1.0→1.2 to admit `case_study` items. |

| `banks/claude-canonical.json` (absorbing `opus-fixed.json` + `opus-psi-caregiver-fixed-2026-06-10.json`) | Opus 4.6 (institutional) + GPT 5.5 cleanup | 7 (merged into 57-item claude-canonical) | 2026-06-10: valid | 2026-06-10 full content review | N/A (no visual items) | `merged-and-deleted` | Consolidated into `banks/claude-canonical.json` on 2026-06-11 (schemaVersion bumped 1.0→1.2 to accommodate case_study). **opus-fixed.json** (6 BCC): Braden Scale risk factor matrix, wheelchair repositioning/support surface dropdown_cloze, IAD perineal skin care ordered_response, protein calculation fill_in_blank, assistive device safety matrix, wound healing sequence ordered_response. **opus-psi-caregiver** (1 PSI hard case_study): Linda Chen, 67, sole caregiver for husband with Parkinson disease; 6 sub-questions covering all 6 NCJMM skills. Routing rationale: both are Opus/Claude-generated; PSI caregiver case is hard but not high-acuity clinical so excluded from hard-cases-canonical. Source files deleted. |

| `banks/banks-raw/opus-fixed.json` | Opus 4.6 + GPT 5.5 | 6 | 2026-06-10: valid after fix | 2026-06-10: promoted to `banks/opus-fixed.json` | `merged-and-deleted` | Raw file deleted after promotion. See Reviewed Banks. |
| `banks/banks-raw/opus-psi-caregiver-fixed-2026-06-10.json` | Opus 4.6 + GPT 5.5 | 1 | 2026-06-10: valid | 2026-06-10: promoted to `banks/opus-psi-caregiver-fixed-2026-06-10.json` | `merged-and-deleted` | Raw file deleted after promotion. See Reviewed Banks. |
| `banks/banks-raw/gemini-cured-opus-agvd-2026-06-11.json` | Opus 4.6 + Gemini cure + GPT patch | 1 | 2026-06-11: valid | 2026-06-11: Claude final review (see 2026-06-11 log above) | `merged-and-deleted` | Merged into `banks/gemini-canonical.json` (770→771); `meta.schemaVersion` bumped 1.1→1.2. All audit tiers passed. Raw deleted. |
| `banks/banks-raw/gpt-tls-case-2026-06-11.json` | GPT-4o | 1 | 2026-06-11: valid | 2026-06-11: Claude content review — all keys verified, OR sequence clinically sound, no fixes required | `merged-and-deleted` | Merged into `banks/gpt-canonical.json` (183→184); 1 hard case_study: Tumor lysis syndrome (Burkitt lymphoma, Reduction of Risk Potential). All audit tiers passed. Raw deleted. |
| `banks/banks-raw/gpt-case-gap-2026-06-11-merged.json` | GPT-4o | 6 | 2026-06-11: valid | 2026-06-11: Claude content review — all arithmetic verified, OR sequences clinically defensible, no fixes required | `merged-and-deleted` | Merged into `banks/gpt-canonical.json` (184→190); 6 hard case_study items: ADHF, AKI, acute pancreatitis, adrenal crisis, urosepsis, anticoagulation bleeding (retroperitoneal/HIT). All audit tiers passed. Raw deleted. |
| `banks/banks-raw/gemini-cured-opus-scc-2026-06-11.json` + 4 `opus-*` files (CAR-T, ICIT, TPN, SE) | Opus 4.6; SCC cured by Gemini | 5 | 2026-06-11: all valid | 2026-06-11: Claude full content review — UMN signs/MSCC dexamethasone protocol correct; CAR-T CRS grading/ICE scoring accurate; ICI myocarditis mortality/tocilizumab mechanism correct; TPN CRBSI differential time-to-positivity and PICC-before-access-removal sequencing verified; SE fosphenytoin max rate, motor cessation ≠ EEG termination, rhabdomyolysis hydration all accurate. No fixes required. | `merged-and-deleted` | Merged into `banks/hard-cases-canonical.json` (46→51); shuffle applied via promote.ts; all audit tiers passed. Raw + intermediate promoted files deleted. Topics: Malignant Spinal Cord Compression (Physiological Adaptation), CAR-T CRS/ICANS (Reduction of Risk Potential), ICI Myocarditis (Pharmacological and Parenteral Therapies), Mucositis TPN CRBSI (Physiological Adaptation), Status Epilepticus (Physiological Adaptation). |
| `banks/banks-raw/gpt-gap-jun11-safety-mgmt.json` | GPT-4o | 10 of 10 | 2026-06-11 | Deleted after merge. Safety/Management/Psych/HPM gap-fill batch A. All 10 clinically sound; no fixes required. Topics: restraint monitoring protocol (OR), CAUTI prevention bundle (FIB), TB airborne precautions (SATA), SBAR handoff clinical deterioration (OR), teach-back discharge readiness for HF (cloze), anticipatory grief therapeutic response (cloze), colostomy body image disturbance (MC), average-risk colorectal cancer screening 45 yr/10 yr (FIB), prediabetes lifestyle modification (matrix), nonpharmacological musculoskeletal pain management (OR). Cross-model review: GPT-generated, Claude-reviewed. |
| `banks/banks-raw/gpt-gap-jun11-safety-mgmt-b.json` | GPT-4o | 10 of 10 | 2026-06-11 | Deleted after merge. Safety/Management/Psych/HPM gap-fill batch B. All 10 clinically sound; no fixes required. Topics: needlestick exposure response (OR), norovirus outbreak infection control/soap-and-water/bleach (FIB), varicella airborne+contact precautions (SATA), critical result closed-loop communication SBAR (OR), interpreter-supported discharge teaching (cloze), caregiver role strain communication (cloze), amputation body image disturbance (MC), cervical cancer screening 21 yr/3 yr (FIB), osteoporosis screening and prevention (matrix), dysphagia mealtime assistance (OR). Cross-model review: GPT-generated, Claude-reviewed. |
| `banks/banks-raw/gpt-gap-jun11-safety-mgmt-c.json` | GPT-4o | 10 of 10 | 2026-06-11 | Deleted after merge. Safety/Management/Psych/HPM gap-fill batch C. All 10 clinically sound; no fixes required. Topics: sterile dressing change surgical asepsis (OR), scabies contact precautions/24 hr post-treatment (FIB), meningococcal meningitis droplet precautions (SATA), interdisciplinary care conference coordination (OR), low-health-literacy wound teaching/return demonstration (cloze), spiritual distress EOL therapeutic presence (cloze), cultural beliefs and treatment planning cultural humility (MC), lung cancer screening USPSTF 20 pack-yr/age 80 (FIB), adult physical activity counseling (matrix), oral care for xerostomia (OR). Cross-model review: GPT-generated, Claude-reviewed. |

## Unreviewed / Pending Banks

| Bank file | Source | Questions | Schema validation | Content review | Status | Notes |
|---|---:|---:|---|---|---|---|
| `banks/Pending cases/gemini-ngn-gap-fill-2026-06-05.json` | Gemini | 5 raw case studies | 2026-06-05: invalid (`questions must be an array`) | 2026-06-05 schema-shape review only | `rejected` | File declares `schemaVersion: "1.1"` but uses a noncanonical `caseStudies`/`type`/`answer` shape rather than the app's `meta.questions` schema. Not merged into `hard-cases-canonical.json`; would need a deliberate conversion and full content review before use. |
| `banks/banks-raw/high-acuity-case-studies-raw.json` | Gemini | 4 case studies | 2026-06-08: schema-valid | 2026-06-09: reviewed and partially promoted | `merged-and-deleted` | Promoted 3 of 4 cases on 2026-06-09; `cs_pancreatitis_shock_03` deferred (not defective — too close to existing pancreatitis coverage). Raw file deleted after promotion. See Merged Source Batches. |
| `banks/banks-raw/gem-merged.json` | Gemini | 3 case studies | 2026-06-09: schema-valid | 2026-06-09: reviewed and partially promoted | `merged-and-deleted` | Promoted 1 of 3 cases on 2026-06-09 (`cs_thyroid_storm_main`). Rejected `cs_ad_01` (redundant) and `cs_pe_2026_01` (duplicate + schema irregularity). Raw file deleted after promotion. See Merged Source Batches. |

| `banks/banks-raw/gpt-all-raw-merged.json` | GPT-4o | 36 top-level / 106 total | 2026-06-10: valid (validate-bank OK) | 2026-06-10: full review — all en/zh pairs present, no ID collisions vs 1341 canonical, all FIB blanks populated, all OR orderings clinically verified (mobility, PI prevention, wheelchair transfer, IPV protocol), matrix selectionMode conformant, math checks passed (mammography USPSTF 2024: age 40 biennial; lung screening USPSTF 2021: age 50/20 pack-yr/15 yr; all arithmetic FIBs exact), IPV therapeutic communication and safety sequencing clinically sound. No fixes required. | `merged-and-deleted` | Promoted to `banks/gpt-all-raw-merged.json` on 2026-06-10, then consolidated into `banks/gpt-canonical.json` on 2026-06-11 (183 total top-level items). 36 top-level items (10 OR, 10 FIB, 16 case_study) + 70 embedded questions. Categories: Health Promotion (11), Psychosocial Integrity (8), Basic Care and Comfort (8), Management of Care (5), Safety and Infection Control (4). Topics target under-served non-clinical content lanes: caregiver burden, health literacy, mobility/rehab, pressure injury prevention, preventive screening, community resources, IPV safety, occupational exposure/vaccine, ostomy. Cross-model review: GPT-generated, Claude-reviewed. |

### 2026-06-11 — Acute GVHD unfolding case (case_study)
- Bank item: opus_agvd_case_agvhd_01 — 1 case_study, 6 embedded (5 multiple_choice + 1 matrix)
- Topic: Acute Graft-Versus-Host Disease | category: Physiological Adaptation | difficulty: hard | schema 1.2
- Chain (generator≠reviewer satisfied): Opus hub skeleton → Gemini compile → GPT review/patch → Claude final review
- Final review: schema valid; bilingual parity intact (9 EN cure-edits each carried a matching zh; no stale/empty/non-CJK zh); answer keys unchanged through the cure; zero positional language (EN + zh); topic English-only; no visuals (text exhibits — necessity gate N/A)
- Clinical fixes at cure (GPT patch): Stage 1 staging made coherent (skin 2 / GI 1 / liver 1 → grade II; baseline stool 620→280 mL/8h, Stage 1 1,480→900 mL/24h); Stage 2 relabeled grade III (was III–IV); ruxolitinib/steroid-refractory language nuanced; Q4 tacrolimus rationale made multifactorial (incl. fluconazole CYP3A4); Q2 softened "urgent"→"promptly"
- Merged 2026-06-11 → `banks/gemini-canonical.json` (770→771); `meta.schemaVersion` bumped 1.1→1.2; shuffle applied via promote.ts; all audit tiers passed (validate:bank / references / positions / integrity). Raw deleted.

### 2026-06-11 — 5 Opus oncology/neurology hard case studies

- Bank items (5 case_study, 29 embedded sub-items total after accepted CAR-T omission):
  - `opus_scc_case_01` — Malignant Spinal Cord Compression (Physiological Adaptation, hard) — 61yo NSCLC with T7 MSCC; 3-stage: MRI confirms + dexamethasone, pre-surgical, postop day 1; NGN skills: recognize_cues, take_action, analyze_cues, generate_solutions, evaluate_outcomes
  - `opus_car_t_crs_2026_06_11_case_01` — CAR-T CRS/ICANS (Reduction of Risk Potential, hard) — 58yo DLBCL post axi-cel; 3-stage: CRS Grade 1 → Grade 2 + ICANS → tocilizumab response; NGN skills: recognize_cues, generate_solutions, take_action, analyze_cues, evaluate_outcomes
  - `opus_icit_case_01` — ICI Myocarditis with hepatotoxicity (Pharmacological and Parenteral Therapies, hard) — 61yo melanoma on nivolumab + ipilimumab; 3-stage: ECG changes, LVEF 38%/PVCs, corticosteroid response; NGN skills: recognize_cues, analyze_cues, prioritize_hypotheses, generate_solutions, take_action, evaluate_outcomes
  - `opus_tpn_case_mucositis_01` — Mucositis TPN CRBSI (Physiological Adaptation, hard) — 58yo AML day 12, grade IV mucositis, CRBSI with S. epidermidis; 3-stage: sepsis unresponsive to fluids, preliminary culture + source control planning, confirmed CRBSI + PICC replaced; NGN skills: analyze_cues, generate_solutions, take_action, evaluate_outcomes, prioritize_hypotheses
  - `opus_case_se_01` — Status Epilepticus (Physiological Adaptation, hard) — 27yo known epilepsy, medication nonadherence; 3-stage: fosphenytoin, refractory SE + RSI, ICU rhabdomyolysis; NGN skills: recognize_cues, analyze_cues, generate_solutions, prioritize_hypotheses, evaluate_outcomes, take_action
- Chain (generator≠reviewer satisfied): Opus 4.6 generation; SCC additionally cured by Gemini; Claude final review
- Final review: all 5 schema-valid; bilingual parity intact; answer keys clinically verified (MSCC dexamethasone as first pharmacologic priority, enoxaparin hold pre-spinal surgery; CRS grading, toci before dexa for ICANS; ICI myocarditis hold + permanent discontinue for grade 3-4; TPN cannot be stopped independently, PICC removal after alternative access secured; SE motor cessation ≠ EEG termination, aggressive hydration for rhabdomyolysis); zero positional language; no visuals (text exhibits — necessity gate N/A). No fixes required.
- Logged omission accepted 2026-06-15: `{ case_id: "opus_car_t_crs_2026_06_11_case_01", omitted_dp_index: 5, dp_skill: "analyze_cues", reason: "merged-into-Q4: the lab-trend/end-organ analysis DP is already tested inside Q4's dedicated end-organ or coagulation dysfunction column with creatinine/oliguria and fibrinogen/D-dimer rows; a separate DP5 item would duplicate Q4.", adjudicated_by: "Claude", date: "2026-06-15", disposition: "accepted-omission", emitted_item_count: 5 }`. This reconciles the prior ledger count ambiguity; the bank has 5 embedded CAR-T items.
- Merged 2026-06-11 → `banks/hard-cases-canonical.json` (46→51); shuffle applied via promote.ts; all audit tiers passed. Raw + intermediate files deleted.

### 2026-06-12 — GPT CDI case study

- Bank item: `gpt_case_opus5_cdi_immunocompromised_01` — 1 case_study, 6 embedded (2 MC, 1 SATA, 1 dropdown_cloze, 1 matrix, 1 ordered_response)
- Topic: Clostridioides difficile colitis after broad-spectrum antibiotics | category: Safety and Infection Control | difficulty: hard | schema 1.2
- Chain: GPT-4o generation; Claude final review
- Final review: schema valid; bilingual parity intact; no positional language; no visuals (text exhibits). Clinical accuracy verified: antimotility contraindication in CDI, soap-and-water vs ABHR hand hygiene, oral vancomycin luminal mechanism, toxic megacolon monitoring, test-of-cure not recommended when symptoms resolve. No fixes required.
- Promoted 2026-06-12 → `banks/gpt-case-opus5-cdi-2026-06-11.json`; all audit tiers passed.

### 2026-06-12 — GPT warfarin/MVR case study

- Bank item: `gpt_case_warfarin_mvr_2026_06_11_01` — 1 case_study, 6 embedded (3 MC, 1 SATA, 1 dropdown_cloze, 1 matrix)
- Topic: Supratherapeutic warfarin after mechanical mitral valve replacement | category: Pharmacological and Parenteral Therapies | difficulty: hard | schema 1.2
- Chain: GPT-4o generation; Claude final review
- Final review: schema valid; bilingual parity intact; no positional language; no visuals. Clinical accuracy verified: hold-and-clarify for INR 5.2 with active bleeding, NSAID/warfarin interaction teaching (platelet inhibition + GI mucosal injury), oral vitamin K partial reversal strategy for stable mucocutaneous bleeding with competing valve thrombosis risk, IV vitamin K slow infusion + PCC for major hemorrhage, simultaneous rebleeding vs. thrombosis monitoring at handoff. No fixes required.
- Promoted 2026-06-12 → `banks/gpt-case-warfarin-mvr-2026-06-11-patched.json`; all audit tiers passed.

### 2026-06-12 — GPT Reduction of Risk / Basic Care gap fill (10 questions)

- Bank items: 10 standalone (3 ordered_response, 3 fill_in_blank, 2 matrix, 2 dropdown_cloze)
- Categories: Reduction of Risk Potential (5), Basic Care and Comfort (4), Management of Care (1)
- Topics: blood transfusion reaction response, postoperative drain monitoring, pressure injury staging, VTE prophylaxis, post-thoracentesis assessment, enteral feeding tolerance, hospital-acquired constipation management, IV phlebitis response, postoperative urinary retention, near-miss medication error reporting
- Chain: GPT-4o generation; Claude final review
- Schema fix: `ordered_response` max options extended from 5 → 6 in `src/schema.ts` to accommodate the clinically correct 6-step transfusion reaction sequence (A–F). Real NCLEX allows this; `select_all` already used 6.
- Final review: all 10 schema valid after schema fix; bilingual parity intact; no positional language; no visuals. Clinical content sound. No content fixes required.
- Promoted 2026-06-12 → `banks/gpt-gap-jun12-rrp-bcc.json`; all audit tiers passed.

### 2026-06-12 — GPT visual smoke test (10 visual questions)

- Bank items: 10 standalone visual questions (4 fill_in_blank, 3 matrix, 3 multiple_choice) across burn_map (3), io_record (3), medication_label (2), device_screen (2)
- Categories: Reduction of Risk Potential (3), Basic Care and Comfort (3), Pharmacological and Parenteral Therapies (1), Safety and Infection Control (2), Management of Care (1)
- Chain: GPT-4o generation; Claude final review
- Content fix: Q1 (Parkland burn rate) stem removed "1 hour after sustaining" timing detail — original wording created an ambiguity where the clinically correct answer (720 mL/hr for remaining 7 hours) differed from the textbook formula answer (630 mL/hr for 8 hours). Stem now reads "arrives immediately after" so 630 mL/hr is unambiguous.
- Arithmetic verified: TBSA 13.5% (head_ant 4.5 + arm_l_ant 4.5 + arm_l_post 4.5 ✓); IO balance +640 mL ✓; IO output 795 mL ✓; heparin 25,000U/250mL=100U/mL → 10 mL/hr ✓; enteral 240÷60=4hr ✓; Parkland 4×70×36=10,080, 5,040÷8=630 mL/hr ✓. All visual data answer-determinative (visual necessity gate passed).
- Promoted 2026-06-12 → `banks/gpt-visual-smoke-2026-06-12-a.json`; all audit tiers passed.

### 2026-06-12 — Opus code status / advance directive case study

- Bank item: `opus2_case_code_status_01` — 1 case_study, 5 embedded (4 MC, 1 SATA)
- Topic: Advance directive clarification and code status escalation in metastatic lung cancer with acute respiratory decline | category: Management of Care | difficulty: medium → hard | schema 1.2
- Chain: Opus 4.6 generation; Claude final review
- Final review: schema valid; bilingual parity intact; no positional language; no visuals. Clinical/legal accuracy verified: nurses cannot unilaterally enter DNAR/DNI; documentation of capacity and verbatim statements is the immediate priority; proportional escalation based on stability; RRT handoff must proactively communicate active refusal; morphine indicated for dyspnea by principle of double effect; incident report for system-level provider delay is correct closure step. No fixes required.
- Logged omission accepted 2026-06-15: `{ case_id: "opus2_case_code_status_01", omitted_dp_index: 6, dp_skill: "documentation", reason: "distributed-across-Q1-Q2-Q5: Q1 documents the verbatim statement and capacity, Q2 documents the provider conversation, and Q5 tests the contemporaneous-documentation principle by using a single retrospective end-of-shift note as a distractor; a dedicated DP6 item would overlap.", adjudicated_by: "Claude", date: "2026-06-15", disposition: "accepted-omission", emitted_item_count: 5 }`.
- Promoted 2026-06-12 → `banks/opus-code-status-escalation-opus2.json`; all audit tiers passed.

### 2026-06-12 — Opus vancomycin case study

- Bank item: `opus_vanco_case_01` — 1 case_study, 6 embedded (3 MC, 1 dropdown_cloze, 1 ordered_response, 1 matrix)
- Topic: Vancomycin infusion reaction and nephrotoxicity | category: Pharmacological and Parenteral Therapies | difficulty: hard | schema 1.2
- Chain: Opus 4.6 generation; Claude final review
- Final review: schema valid; bilingual parity intact; no positional language; no visuals. Clinical accuracy verified: vancomycin flushing syndrome vs. anaphylaxis differential (regional upper-body vs. generalized, no airway involvement); document as infusion-related ADR not allergy; hold-then-clarify for supratherapeutic trough in CKD; individualized ototoxicity baseline (patient has pre-existing SNHL); trough within range ≠ safe when AKI + tinnitus present; ACE inhibitor hold-and-clarify with AKI + hyperkalemia. No fixes required.
- Promoted 2026-06-12 → `banks/opus-vanco-case-2026-06-11.json`; all audit tiers passed.

### 2026-06-12 — Opus THA discharge / limited English proficiency case study

- Bank item: `opus1_case_tha_discharge_lep_01` — 1 case_study, 6 embedded (3 MC, 1 SATA, 1 ordered_response, 1 fill_in_blank)
- Topic: Discharge coordination after right total hip arthroplasty in a Mandarin-speaking client | category: Management of Care | difficulty: hard | schema 1.2
- Chain: Opus 4.6 generation; Claude final review
- Final review: schema valid; bilingual parity intact; no positional language; no visuals (text exhibits). Clinical accuracy verified: immediate qualified interpreter activation (not family, not delay); teach-back failure as clinical barrier not documentation task; interdisciplinary SATA: notify charge nurse, social work referral, home health initiation, stair assessment, rivaroxaban/renal trending, language-appropriate materials; renal trend with renally-cleared anticoagulant requires provider notification; SBAR handoff to home health must include language needs and interpreter requirement; 7-day pill organizer labeled in Mandarin as discharge enabler. No fixes required.
- Promoted 2026-06-12 → `banks/opus1-tha-discharge-case-study-patched.json`; all audit tiers passed.

### 2026-06-12 — Mechanical presentation normalization

- Applied idempotent deterministic presentation normalization to all 16 bundled top-level `banks/*.json` files.
- Canonicalized display arrays by stable IDs before seeded permutation for MC/SATA/ordered-response options, dropdown options, and matrix columns, including embedded case-study parts.
- This was not a clinical content promotion or review-status change. Question IDs, item types, answer keys, ordered-response correct sequences, matrix row/column mappings, rationale references, bilingual text, metadata, and question counts were preserved.
- Validation, rationale/reference audit, focused normalization tests, census regeneration, and production build passed. The deterministic non-MCQ Layer A audit was rebaselined; the prior Layer B final report remains unchanged.

### 2026-06-13 — Opus C. difficile / dehydration case study

- Bank item: `opus20_case_cdiff_01` — 1 case_study, 6 embedded (5 multiple_choice + 1 matrix)
- Topic: Clostridioides difficile infection with dehydration and contact-precaution teaching for family visitors | categories: Physiological Adaptation (Q1, Q6), Safety and Infection Control (Q2, Q3), Basic Care and Comfort (Q4), Pharmacological and Parenteral Therapies (Q5) | difficulty: medium | schema 1.2
- Chain: Opus 4.6 generation; Claude final review
- Final review: schema valid; bilingual parity intact; no positional language; no visuals (text exhibits — necessity gate N/A). Clinical accuracy verified: prerenal AKI vs. CKD progression distinction (creatinine 1.4→2.1 with 4 kg weight loss, tachycardia, hypotension, oliguria); CDC C. difficile contact precautions (gown + gloves for all room entry; alcohol-based hand sanitizer ineffective against spores — soap and water required); IAD/moisture-associated skin damage management (moisture barrier cream after gentle cleansing, avoid friction); FDA 2016 metformin eGFR thresholds (absolute CI <30, caution 30–45; eGFR 33 still below baseline 42, continue hold); matrix outcome evaluation (stool↓, WBC 18.2→12.4, lactate 1.2, UO 50 mL/hr = improvement; eGFR 33 < baseline 42 = ongoing monitoring). No fixes required.
- Promoted 2026-06-13 → `banks/opus20.json`; raw `banks/banks-raw/opus20.json` deleted; all audit tiers passed.

### 2026-06-13 — Opus warfarin / enoxaparin bridge case study

- Bank item: `opus_case_warfarin_bridge_01` — 1 case_study, 6 embedded (6 multiple_choice)
- Topic: Warfarin bridge therapy with enoxaparin after mechanical heart valve replacement — INR monitoring, ISMP high-alert medication interactions, subcutaneous injection technique, bleeding classification, dietary consistency, and occupational driving clearance | category: Pharmacological and Parenteral Therapies | difficulty: hard | schema 1.2
- Chain: Opus 4.6 generation; Claude final review (Priority 1 pass per `content-review-spec-2026-06-13.md`)
- Final review: schema valid; bilingual parity intact; no positional language; no visuals. Clinical accuracy verified: INR 1.9 = subtherapeutic (bridge continues until two consecutive INR 2.0–3.0 values ≥24 h apart); ibuprofen + dual anticoagulation = major bleeding risk requiring provider notification before discharge; aspiration before SubQ enoxaparin is incorrect (increases tissue trauma) and air bubble is NOT expelled from prefilled syringe; bleeding classification matrix: ICH (sudden headache+confusion) → emergent/911, coffee-ground emesis → emergent/911, bruising → clinic-level, recurrent nosebleed controlled with pressure → clinic-level; vitamin K dietary consistency (not elimination or large increase); no commercial truck driving until provider-cleared. All 6 sub-questions PASS.
- Merged 2026-06-13 → `banks/claude-canonical.json` (61→62); schema valid; all audit tiers passed.

### 2026-06-13 — 7 unfolding case studies (2 GPT + 5 Opus)

Seven unfolding case studies promoted in one pass. Chain: GPT/Opus generation; Claude (Opus 4.8) final review + promotion gate. All schema-valid after fixes; bilingual parity intact; no positional-language hazards; no visuals (all text exhibits — visual-necessity gate N/A). Each matrix item's `columnIds` were explicitly checked against column labels and rationale (per the standing matrix-inversion watch); none inverted. Deterministic shuffle applied via `npm run promote`; answer-reference integrity reverified post-shuffle.

GPT → `banks/gpt-canonical.json` (267→269):

- `gpt_opus21_case_colostomy_lep_discharge_01` — 1 case_study, 6 embedded (2 multiple_choice, 2 select_all, 1 matrix, 1 dropdown_cloze) | Safe discharge teaching for a limited-English-proficient patient with a new colostomy | category: Management of Care | difficulty: medium | schema 1.2. Verified: qualified medical interpreter required for formal discharge teaching (family member answering/guiding ≠ patient teach-back); colostomy escalation cues (dusky/black stoma, absent output with cramping/distension, peristomal breakdown vs. expected beefy-red moist stoma and looser early output); metformin-alone low hypoglycemia risk; teach-back/return-demonstration discharge criteria. All 6 PASS.
- `gpt_case_opus23_nat_toddler_01` — 1 case_study, 5 embedded (3 select_all, 1 matrix, 1 dropdown_cloze) | Suspected nonaccidental trauma in a toddler with occult fractures and inconsistent caregiver history | category: Management of Care | difficulty: hard | schema 1.2. Verified: posterior rib fracture + classic metaphyseal lesion + multiple fractures in different healing stages as NAT-specific cues; negative head CT and normal coags/calcium do not explain away suspicion; mandatory reporting on reasonable suspicion (not proof of guilt); confidentiality from alleged perpetrator and concurrent maternal-DV safety planning; no false CPS-outcome promises. All 5 PASS.

Opus → `banks/claude-canonical.json` (62→67):

- `opus22_case_postpartum_intrusive_thoughts_01` — 5 embedded (1 matrix, 2 select_all, 1 dropdown_cloze, 1 multiple_choice) | Postpartum depression with ego-dystonic intrusive thoughts | category: Psychosocial Integrity | difficulty: hard. Verified: ego-dystonic intrusive thoughts with intact reality testing vs. postpartum psychosis (command hallucinations/delusions = emergency escalation); notify prescriber with trend data rather than independently titrating sertraline; breastfeeding-compatible treatment; no abrupt discontinuation. All 5 PASS.
- `opus24_case_elder_neglect_med_mismanagement_01` — 6 embedded (1 matrix, 2 multiple_choice, 3 select_all) | Elder neglect with medication mismanagement in home health | category: Psychosocial Integrity | difficulty: hard. Verified: hypokalemia from given-furosemide/omitted-KCl (K 2.9, U waves, flat T, prolonged QT, bradycardia) as priority; mandatory neglect reporting on suspicion (proof of intent not required); peripheral KCl safety (infusion pump, telemetry, 10 mEq/hr — never IV push); Mg repletion to enable K correction; metformin held for AKI (eGFR <30, lactic-acidosis risk); improvement ≠ resolution for safe-discharge planning. All 6 PASS.
- `opus25_case_tb_airborne_treatment_monitoring_01` — 6 embedded (4 multiple_choice, 1 dropdown_cloze, 1 select_all) | Tuberculosis rule-out with airborne precautions and treatment monitoring | category: Safety and Infection Control | difficulty: hard. Verified: fit-tested N95 (not surgical mask) for AIIR entry; public-health contact investigation; ethambutol baseline visual acuity + red-green color discrimination (optic neuritis); HPA-axis suppression and adrenal crisis risk on abrupt chronic-prednisone cessation; hepatotoxicity monitoring against the stated provider threshold; TB psychosocial support without false infectiousness/discharge guarantees. All 6 PASS. **Fixes applied in this session:** added missing parent (umbrella) `stem` and embedded Q4 `stem` (both `en`/`zh`); converted four stages from a divergent `content`/`availableExhibitIds` shape to the canonical `exhibits: [{id,title,content}]` form (`stageN_progress`); `stageId` retained per canonical convention. Re-validated OK.
- `opus26_case_refeeding_syndrome_01` — 6 embedded (2 select_all, 3 multiple_choice, 1 dropdown_cloze) | Refeeding syndrome risk in severe anorexia nervosa | category: Physiological Adaptation | difficulty: hard. Verified against the case's own stated protocol: hold caloric advancement at phos <2.5 / K <3.5; oral sodium phosphate for phos 2.0–2.5 vs. IV potassium phosphate for phos <2.0; hypophosphatemia hallmark with QTc trend (420→480→440) tracking the derangement; notify provider for new PVCs/QTc prolongation; maintain the prescribed plan against the client's distress and food-hiding; avoid diuretics for refeeding edema; next confirmatory draw before advancing. All 6 PASS.
- `opus27_case_ipv_prenatal_care_01` — 6 embedded (3 multiple_choice, 1 dropdown_cloze, 2 select_all) | Intimate partner violence disclosure during routine prenatal care | category: Psychosocial Integrity | difficulty: hard. Verified: private screening (separate the partner with a routine reason); no promise of absolute confidentiality (limits described honestly; shared with clinical team, withheld from partner, no law-enforcement contact for adult IPV absent a stated trigger); child witnessing IPV may meet child-welfare reporting — consult provider; autonomy-respecting safety planning without forced separation; technology-facilitated abuse (portal/proxy/shared-device/insurance/phone access) and client-approved safe contact only; truthful non-revealing response to the returning partner. All 6 PASS.

- Promoted 2026-06-13 via `npm run promote`; raw `banks/banks-raw/` source files deleted after merge: `gpt_opus21_case_colostomy_lep_discharge_2026_06_13.json`, `gpt_case_opus23_nat_toddler_2026-06-13.json`, `opus22_case_postpartum_intrusive_thoughts_2026-06-13.json`, `opus24-elder-neglect-medication-mismanagement-2026-06-13.json`, `opus25-tb-airborne-treatment-monitoring-2026-06-13.json`, `opus26-refeeding-syndrome-2026-06-13.json`, `opus27-ipv-prenatal-care-2026-06-13.json`. All audit tiers passed (`validate:bank`, `audit:references`, `audit:positions`, `audit:integrity`).

### 2026-06-13 — Comprehensive content review (content-review-spec-2026-06-13.md)

Second-pass review covering all priorities in `content-review-spec-2026-06-13.md` (78 questions across 7 priorities). Cross-model: Gemini first pass → Claude second pass.

- **Priority 1 — Opus hard cases (7 case_study)**: All 7 PASS. Topics reviewed: discharge medication reconciliation with anticoagulation, postoperative opioid respiratory depression, IV potassium safety, postoperative SBAR, consent with interpreter, inpatient suicide risk, warfarin/enoxaparin bridge (see entry above).
- **Priority 2 — GPT NGN standalones and case studies**: Not re-reviewed in this pass (Gemini's first pass accepted; Gemini reported 8 matrix inversions fixed in `gpt-canonical.json` — see defect log addendum).
- **Priority 3 — MAR high-alert medications (8 items, `mar-canonical.json`)**: All 8 PASS. Topics: AV-nodal blocker hold parameters (metoprolol+diltiazem HR 58), insulin lispro meal availability, enoxaparin dose-held follow-up, acetaminophen duplicate products, opioid+benzodiazepine sedation (RR 10), warfarin+TMP-SMX interaction with new bleeding, missed sepsis antibiotic, digoxin hold (apical 52).
- **Priority 4 — FHR visuals (6 items, `gemini-canonical.json`)**: 5 PASS, 1 DEFECT FOUND AND FIXED. `fhr_gemini_smoke_2026_06_13_06`: all 4 matrix rows inverted — Gemini's prior claimed fix was not applied correctly; re-fixed via Node.js in this session. Columns: c1=True / c2=False. Correct keys: r1→c1 (absent variability = True), r2→c2 (baseline NOT in normal range — 95 bpm is bradycardia), r3→c2 (NOT predictive of normal acid-base — Category III = abnormal), r4→c1 (requires immediate resuscitation = True). Validation passed (777 questions).
- **Priority 5 — Medication label calculations (8 items, `medlabel-canonical.json`)**: All 8 PASS. All arithmetic verified: heparin infusion 12 mL/hr, morphine 0.4 mL, KCl 50 mL/hr, enoxaparin 0.4 mL, digoxin 2 tablets, cephalexin 2 capsules, furosemide matrix, regular insulin 0.12 mL.
- **Priority 6 burn (8 items, `burn-canonical.json`)**: All 8 PASS. Note: `meta.derived_values_keyed.tbsa_pct` shows rounded values (e.g., 32 for actual 31.5% TBSA) by design — `meta.round=0` causes `roundTo(31.5, 0)=32` in selfCheck; Parkland arithmetic uses the unrounded value internally. Confirmed not a defect.
- **Priority 6 device (8 items, `device-canonical.json`)**: All 8 PASS. All PCA and pump arithmetic verified: lockout 8 min → 7 doses max; PCA+basal 1.4 mg/hr max dose; delivered totals; infusion duration 120 min; enteral volume 600 mL; KCl pump-order mismatch (100 vs. 200 mL/hr).
- **Priority 6 IO (8 items, `io-canonical.json`)**: 7 PASS, 1 DEFECT FOUND AND FIXED. `io_matrix_prerenal_aki_recheck_04`: all 4 matrix rows inverted — Gemini's prior claimed fix was not applied correctly; re-fixed via Node.js in this session. Columns: c1=Appropriate / c2=Inappropriate. Correct keys: r1→c1 (notify provider: goal not met = Appropriate), r2→c1 (intake > output = Appropriate for patient with +910 mL balance), r3→c2 (increase fluids for "negative balance" — false premise, balance is POSITIVE = Inappropriate), r4→c1 (monitor lung sounds = Appropriate). Validation passed (8 questions).

**Net defects in this review pass: 2 (both Gemini matrix inversions that were claimed fixed but were not). Both corrected in this session.**

### 2026-06-13 — Early-bank semantic currency corrections

- Human adjudicator: Luke accepted all 32 active FIX proposals from semantic
  currency Sessions 01-05 and 10 without revision.
- Applied 290 exact bilingual/content edits across 29 Gemini questions, 2
  Claude questions, and 1 GPT question.
- Corrected current-guidance teaching for preventive screening, colonoscopy
  preparation, transmission-based precautions, meningitis, neutropenia,
  anticoagulation, DKA, sepsis, dysphagia, hypertension exercise, enalapril,
  posterior hip precautions, and metoprolol.
- Approved execution artifacts:
  `audit/early-bank-semantic/PROPOSAL-REVIEW-PACKET.md`,
  `audit/early-bank-semantic/currency/12-approved-execution.manifest.jsonl`,
  and `audit/early-bank-semantic/currency/12-approved-execution.report.md`.
- Superseded Session 07 REVIEW rows were not applied; Session 10's PPE doffing
  dismissal remains final.
- Census verification found `opus_case_warfarin_bridge_01` duplicated
  byte-for-byte in Claude and hard-cases banks. The ledger identifies Claude as
  its intended canonical destination, so the hard-cases duplicate was removed
  and its metadata count corrected. The Claude copy and all review status were
  preserved; global question IDs are unique.

| `banks/banks-raw/injection-site-smoke-raw-2026-06-15.json` | `banks/gpt-canonical.json` | 8 | 2026-06-15; corrected 2026-06-27 | Deleted after merge. GPT-generated, Claude-reviewed (generator≠reviewer satisfied). 8 `injection_site` visual questions: 4 MC route-identification (intradermal/subcutaneous/IM/IV), 1 MC target-layer (subcutaneous), 1 SATA IM visual cues, 2 matrix (subcutaneous cue classification, intradermal angle/layer accuracy). schemaVersion 1.2 — no bump required for gpt-canonical (already at 1.3). Matrix column-inversion check: both matrix items verified clean against rationale. IDs use `gpt_injection_smoke_*` namespace; the `inj_*` content lane gate does not apply (these are renderer smoke tests, not drug-route-table clinical items). On 2026-06-27, renderer audit found safe-route visuals could imply vessel puncture; canonical items were serializer-patched with typed `visual.vessel` / `meta.expected.vesselEntry` and the renderer/selfCheck/test contract was hardened. No answer keys, stems, options, or rationales changed. All audit tiers passed after correction. |
| `banks/banks-raw/opus-lithium_toxicity-2026-06-14.json` | `banks/claude-canonical.json` | 2 | 2026-06-15 | Deleted after merge. Opus-generated, Claude Sonnet-reviewed (generator≠reviewer satisfied). 2 top-level items: (1) `opus_case_lithium_toxicity_01` — unfolding case_study, 6 embedded MC, hard, Pharmacological and Parenteral Therapies; (2) `opus_case_lithium_toxicity_bowtie` — bowtie, hard. Clinical accuracy verified: HCTZ-lithium interaction via proximal tubular Na/Li co-transport; airway priority (aspiration risk with obtundation + active vomiting); hemodialysis indications (progressive neurotoxicity + impaired renal clearance + minimal IVF response); KCl peripheral IV limit (20 mEq/100 mL exceeds typical 10 mEq/100 mL → hold and clarify); post-dialysis rebound (intracellular redistribution); therapeutic communication (factual reassurance, no false promises, defer prescribing to MD). Bumped claude-canonical `meta.schemaVersion` 1.2→1.4 to admit the first `bowtie` item. No content fixes required. All audit tiers passed. |

### 2026-06-14 — GPT highlight smoke batch (highlight + case_study)

- Source: `banks/banks-raw/highlight-smoke-2026-06-14.json` (3 top-level items) →
  `banks/gpt-canonical.json` (269→272). First `highlight`-type items in any
  canon; `meta.schemaVersion` bumped 1.2→1.3.
- Items: (1) `hl_smoke_2026_06_14_aki_hyperkalemia_01` — highlight, AKI/severe
  hyperkalemia cue selection (oliguria, K⁺ 6.7, peaked T waves vs stable BP /
  mild pain); (2) `hl_smoke_2026_06_14_opioid_sedation_02` — highlight,
  opioid-induced respiratory depression (RR 8, hard to arouse, SpO₂ 88% vs
  prescribed-PCA context / pain 7/10); (3)
  `hl_smoke_2026_06_14_case_postpartum_preeclampsia_03` — case_study with a
  highlight sub-question (four severe-feature cues) + a multiple_choice
  sub-question (emergency evaluation first).
- Cross-model review (generator≠reviewer satisfied): GPT-generated, Claude final
  review. Clinical accuracy, bilingual parity, and answer unambiguity all pass;
  no visual stimulus (highlight is text; necessity gate N/A). No fixes required.
- Promotion: `shuffle()` left highlight segments in document order (clinical-note
  order preserved, `correct` IDs intact) and shuffled the nested MCQ options with
  `correct` remapped by ID. Merged the shuffled output; all audit tiers passed
  (validate:bank / references / positions / integrity). Raw + transient stubs
  deleted after the audit passed.

### 2026-06-15 — GPT injection-site smoke batch (8 visual items) + Opus lithium toxicity batch (1 case_study + 1 bowtie)

**GPT injection-site smoke batch → `banks/gpt-canonical.json` (272→279)**

- Source: `banks/banks-raw/injection-site-smoke-raw-2026-06-15.json`
- 8 `injection_site` visual items; schema 1.2; IDs: `gpt_injection_smoke_2026_06_15_*`
- Cross-model review: GPT-generated, Claude Sonnet 4.6 final review ✓
- Clinical accuracy: anatomy and route identification verified for all four parenteral routes (intradermal: 10–15°/dermis/bleb; subcutaneous: oblique/subQ layer; intramuscular: 90°/muscle; intravenous: tip in vessel lumen). Layer ordering (epidermis → dermis → subQ → muscle) confirmed correct throughout.
- Matrix inversion check: Q7 (subcutaneous cue matrix) and Q8 (intradermal technique matrix) — both verified column IDs match rationale direction; no inversion defect.
- Visual necessity gate: all 8 stems read "the nurse reviews the injection-site cross-section" without naming the route — the visual is required to answer every item. ✓
- Note: IDs use `gpt_injection_smoke_*` namespace; the `inj_*` content lane gate (pending strictest-tier route-table source verification) does not apply — these are renderer smoke tests covering anatomical route recognition, not drug-specific administration content.
- No schema bump required (gpt-canonical already at 1.3 > 1.2 of batch). No content fixes required.
- Promotion: `npm run promote` shuffled 8 items; manually merged; all audit tiers passed (validate:bank / references / positions / integrity). Raw + intermediate files deleted.
- 2026-06-27 correction: audit found the original renderer drew a fixed blood vessel for every route, causing subcutaneous and intramuscular needles to visually cross a vessel. Added typed `visual.vessel` (`target`/`bystander`/omitted) and `meta.expected.vesselEntry` to the 8 canonical rows with a serializer-safe transform; only `..._mc_intravenous_04` is `target`, `..._sata_im_cues_06` and `..._matrix_subq_cues_07` are `bystander`, and the remaining safe-route items omit a vessel. Renderer, selfCheck, schema docs, and tests now enforce that non-target vessels do not intersect the needle. No answer keys, stems, options, or rationales changed.

**Opus lithium toxicity batch → `banks/claude-canonical.json` (67→69)**

- Source: `banks/banks-raw/opus-lithium_toxicity-2026-06-14.json`
- 2 top-level items: `opus_case_lithium_toxicity_01` (case_study, 6 embedded) + `opus_case_lithium_toxicity_bowtie` (bowtie); schema 1.4
- Cross-model review: Opus 4.x generation, Claude Sonnet 4.6 final review ✓
- Clinical content verified (all 6 embedded sub-questions + bowtie):
  - Q1 (mechanism): HCTZ → volume depletion → compensatory proximal tubular Na+Li reabsorption → reduced clearance ✓ (established pharmacokinetic interaction)
  - Q2 (0930 priority): lateral position + suction + notify provider before labs/assessment ✓ (ABC: aspiration risk with obtundation + active vomiting)
  - Q3 (HD indication): decreased LOC + progressive neurotoxicity + impaired renal clearance + minimal IVF response — the decisive escalation triad ✓
  - Q4 (KCl safety): 20 mEq/100 mL via peripheral = 200 mEq/L, exceeds typical 100 mEq/L peripheral limit → hold and clarify ✓ (ISMP high-alert medication)
  - Q5 (post-HD rebound): 1.1→1.3 mEq/L = expected intracellular→plasma redistribution; serial monitoring required ✓
  - Q6 (therapeutic communication, SATA A/B/C): factual reassurance (improvement = positive sign), causal attribution (drug interaction + dehydration, not negligence), deferred prescribing (psychiatrist + patient decide together); correctly excludes false promises (D), scope violations (E), and dismissal (F) ✓
  - Bowtie: condition = severe lithium toxicity (not mania/gastroenteritis); actions = emergent HD + aspiration precautions (not IV fluids alone/next lithium dose); parameters = serial Li levels + neuro status (not glucose/calcium) ✓
- Bilingual parity: zh translations verified for all exhibits, options, rationales, testTakingStrategy. ✓
- Bumped claude-canonical `meta.schemaVersion` 1.2→1.4 (first `bowtie` item in claude-canonical).
- No content fixes required.
- Promotion: `npm run promote` shuffled 2 items; manually merged; all audit tiers passed. Raw + intermediate files deleted.

### 2026-06-16 — R1 regeneration batch (10 cases: 9 hard-case upgrades + 1 gpt consolidation rebuild)

Source spec: `R1-REGENERATION-FACT-PATTERNS.md`. Case sources: `banks/case_sources/*.md`. Gemini Run-2 flag review: `banks/banks-raw/gemini-case-review-flags-2026-06-16-run2.md` (all clear). Chain: Opus skeleton → GPT fact-check + compile → Gemini flag-only review → Claude promotion gate. Each case = 1 unfolding `case_study` + 1 standalone `bowtie`; schema 1.5; new unique `gpt_*` ids (no collision with any bank; the spec's `case_*`/`cs_*` reuse ids were not carried into the emitted files).

**Nine hard-case regeneration upgrades → `banks/hard-cases-canonical.json` (48→66)**

These replace the nine below-standard R1 seed cases purged in commit `5a1137d` (`case_burns_01`, `case_celiac_01`, `case_cirrhosis_01`, `case_gbs_01`, `case_pe_01`, `case_pph_01`, `case_stroke_01`, `cs_aki_01`, `cs_panc_01`). Sources/files:

- `gpt-case-burns-fluid-creep-2026-06-15.json` → `gpt_case_major_burn_inhalation_fluid_creep_01` (+ bowtie). 5 embedded items (sixth DP intentionally omitted per `_compileManifest`, no weak filler). Verified: Rule of Nines 31.5% TBSA, Parkland 4×80×31.5 = 10,080 mL, 5,040 mL / 7.33 h ≈ 687 mL/hr anchored to the 0600 burn time (not ED arrival), urine-output titration, fluid-creep recognition.
- `gpt-case-gallstone-pancreatitis-2026-06-16.json` → `gpt_case_gallstone_pancreatitis_01` (+ bowtie). Verified: cholangitis as evolving complication, ERCP source control, blood cultures + empiric antibiotics, early low-fat feeding when tolerated.
- `gpt-case-gbs-respiratory-compromise-2026-06-16.json` → `gpt_case_gbs_respiratory_compromise_01` (+ bowtie). Verified: ascending areflexic weakness post-Campylobacter, FVC <20 mL/kg or MIP weaker than −30 cmH2O intubation trigger ("less negative = weaker"), steroids-clarify, IVIG continued through airway transition.
- `gpt-case-pe-2026-06-16.json` → `gpt_case_pe_2026_06_16_case_pulmonary_embolism_01` (+ bowtie). Verified: post-TKA PE with RV strain, UFH titratability/protamine reversibility, recent-surgery thrombolysis bleeding-risk tension, intermediate-risk classification.
- `gpt-case-variceal-hemorrhage-cirrhosis-2026-06-16.json` → `gpt_case_variceal_hemorrhage_cirrhosis_2026_06_16_01` (+ bowtie). Verified: variceal source priority, octreotide + ceftriaxone prophylaxis, restrictive Hgb 7–8 target, NPO → band ligation, hepatic encephalopathy / SBP / hepatorenal arc.
- `gpt-pph-2026-06-16.json` → `gpt_pph_2026_06_16_case_01` (+ bowtie). Verified: uterine atony, misoprostol as second uterotonic (methylergonovine correctly avoided given PIH history), TXA, crossmatch, team response.
- `gpt-r1-regen-celiac-2026-06-16.json` → `gpt_r1_regen_case_celiac_01` (+ bowtie). Verified: malabsorption + dermatitis herpetiformis cluster, lifelong gluten-free diet, tTG-IgA + ferritin monitoring, DEXA.
- `gpt-stroke-acute-ischemic-stroke-warfarin-2026-06-16.json` → `gpt_stroke_2026_06_16_case_acute_ischemic_stroke_warfarin_01` (+ bowtie). Verified: stat INR 1.8 > 1.7 contraindicates alteplase → thrombectomy pivot, BP <185/110 with nicardipine, dysphagia screen, post-reperfusion ICH recognition and management.
- `gpt_case_aki_2026_06_16.json` → `gpt_case_aki_2026_06_16_case_prerenal_aki_hyperkalemia_01` (+ bowtie). Verified: prerenal signature (BUN:Cr >20:1, UNa <20), hold metformin/lisinopril/NSAIDs, hyperkalemia as immediate priority, calcium gluconate → insulin/dextrose, ECG morphology + hourly UOP.

Bumped hard-cases `meta.schemaVersion` 1.2→1.5.

**One gpt consolidation rebuild → `banks/gpt-canonical.json` (279→281)**

- `gpt-case-postpartum-preeclampsia-severe-2026-06-16.json` → `gpt_2026_06_16_case_postpartum_preeclampsia_severe_01` (+ bowtie). Late (day-4) postpartum preeclampsia with severe features; replaces the retired `hl_smoke_2026_06_14_case_postpartum_preeclampsia_03` smoke stub (already purged). Verified: severe-range ≥160/110 cluster, magnesium for seizure prophylaxis (not antihypertensive), immediate-release nifedipine for acute BP, seizure precautions; case ends at magnesium initiation / acute BP control and does not cross into the magnesium-toxicity arc owned by `case_preeclampsia_magnesium_01`. Bumped gpt-canonical `meta.schemaVersion` 1.3→1.5.

Review results: schema validation clean (all 10), bilingual parity clean (0 en/zh mismatches), keyed clinical answers verified against the spec fact patterns, all matrix `columnIds` spot-checked against rationale direction (no inversion). `npm run promote` applied the deterministic shuffle; cases merged into canonicals; `npm run audit` GATE PASSED (validate:bank / references / positions / integrity); `test:case-completeness` and `test:bowtie` pass. Intermediate promoted files removed from `banks/` root; raw files, case sources, R1 spec, and Gemini flag report archived to `Archive/r1-regeneration-2026-06-16/`.

### 2026-06-20 — GPT management/safety case batch (3 cases → `banks/gpt-canonical.json`, 293→299)

Three unfolding `case_study` + standalone `bowtie` pairs (6 top-level items, 18 embedded case parts), schema 1.5, all `gpt_*` ids, no collision with any bank. Case sources: seeds 4/5/8 in `banks/case_sources/` (now archived to `Archive/case_sources/`).

- `gpt-hipaa-disclosure-breach-2026-06-19.json` → `gpt_case_hipaa_disclosure_breach_01` (+ bowtie). Topic *Confidentiality & HIPAA* / Management of Care. Five concurrent privacy events in one shift (unverified caller, curiosity-driven EHR access, unauthorized employer fax, identifiable wound photo on personal phone, hallway HIV report). Verified: routine pain assessment is NOT a privacy event (q1 distractor); matrix q2 classifies completed-impermissible (Casey access, student photo) vs conditionally-permissible-after-authorization (employer fax, spouse caller) vs verbal-incidental-risk (hallway) — keys checked against labels, no inversion; q3/q5 prioritize the completed, broadest, logged EHR access over the still-contained single-device photo; q4/q6 enforce incident-report ≠ medical-record documentation (kept separate as QI/risk-management). Bowtie keys condition=unauthorized PHI access, actions=exit record + incident report, parameters=Privacy Officer breach determination + system safeguards (not postop vitals, not whether the spouse calls back).
- `gpt-mass-casualty-start-triage-2026-06-19.json` → `gpt_case_mass_casualty_start_triage_01` (+ bowtie). Topic *Disaster & Emergency Preparedness* / Safety and Infection Control. Seven casualties, industrial explosion + anhydrous-ammonia release, resource-limited ED. Verified START matrix q1: A/G black (apneic after airway reposition; G's faint carotid does not upgrade — breathing is the START endpoint), B/F green, C red (RR>30, cap refill 4s, AMS), D red (nonambulatory respiratory distress/stridor — chemical contamination is an entry barrier, not a triage downgrade), E yellow (18% TBSA but RR<30, perfusing, follows commands). q2 utilitarian rationale (greatest good) vs always-CPR/contamination-denial/age distractors; q3 sequences C into the trauma bay during D's mandatory decon; q5 ordered-response = PPE→remove clothing→irrigate→reassess/re-triage→ED entry→airway treatment (rescuer safety first); q6 evaluates by salvageable survival + no secondary contamination, rejecting zero-mortality and full-charting metrics.
- `gpt-unsafe-premature-discharge-2026-06-19.json` → `gpt_case_unsafe_premature_discharge_01` (+ bowtie). Topic *Discharge Planning & Handoff* / Management of Care. 71yo HFrEF (EF 30%) post-ADADHF with active 11:00 discharge order under bed-throughput pressure. Verified highlight q1 / matrix q2 separate treatment-response (improving weight, edema, JVD, BNP) from active barriers (exertional desat 89% needing O₂ recovery, failed teach-back, $95 unaffordable diuretic = the original admission trigger, lives-alone 2nd-floor walk-up + no scale, Cr 1.8>baseline 1.4, K 3.4 on continued diuresis) — matrix keys checked, no inversion; q3/q5 prioritize provider communication to hold the active order over secondary supports, with chain-of-command escalation if refused; q4 multi-domain mobilization (case management, social work, pharmacy, home health, family); q6 re-evaluation keys each barrier to a concrete resolution while BNP-alone remains supportive-only. Bowtie condition=unsafe premature discharge, actions=advocate-to-hold + mobilize team, parameters=repeat teach-back + functional/stair tolerance (not BNP or inpatient weight alone).

Review results: schema validation clean (all 3 parsed without curly-quote recovery); ID-collision check clean (0 — all 24 ids absent from canonical banks pre-merge); bilingual parity present across exhibits/options/rationales/strategy/glossary; all three matrices' `columnIds` spot-checked against column labels and rationale direction (no inversion, the recurring defect class). No visual items, so the visual-necessity gate is N/A. `_compileManifest` clean on all three (6 DPs + bowtie each, no omitted DPs, no `claudeReviewFlags`). `npm run promote` ran the case-completeness gate (passed), stripped `_compileManifest`, applied the deterministic shuffle → `banks/_promoted/`. `npm run consolidate` routed all three `gpt-` → `gpt-canonical.json` (collision gate clean, 293→295→297→299); staged files auto-consumed. `npm run audit` GATE PASSED (validate:bank 13 files / references / positions χ²=0.529 / integrity / ids 1954 globally-unique). Census regenerated (`census:check` clean: 1339 top-level, 615 embedded, 146 visuals). Raw drafts deleted; seeds 4/5/8 moved to `Archive/case_sources/`.

### 2026-06-20 — GPT conflict-resolution / client-advocacy batch (3 cases → `banks/gpt-canonical.json`, 293→305)

Three unfolding `case_study` + standalone `bowtie` pairs (6 top-level items, 18 embedded case parts), schema 1.5, all `gpt_*` ids, no collision with any bank. Case sources: `banks/case_sources/seed{1,2,3}-*.md` (now archived to `Archive/case_sources/`). All three are Management of Care; difficulty hard.

- `gpt-lateral-incivility-2026-06-20.json` → `gpt_case_lateral_incivility_01` (+ `_bowtie`). Topic *Conflict Resolution*. A charge nurse witnesses a senior nurse's dismissive bedside handoff to a new nurse that omits a same-day amlodipine uptitration (5→10 mg) and a hospitalist q4h-BP-monitoring order; the gap surfaces at 2200 as BP 186/102 with headache, crossing the ordered SBP>180 call parameter. Six embedded items walk the NCJMM arc (recognize_cues highlight → analyze_cues matrix → prioritize_hypotheses MC → generate_solutions SATA → take_action MC → evaluate_outcomes SATA); bowtie keys condition=incivility-driven communication breakdown, actions=notify hospitalist now + private behavior-focused conduct follow-up, parameters=handoff completeness + q4h adherence. Verified: hypertensive-urgency trajectory, hydralazine 10 mg IV rescue, separation of vague tone cues from concrete safety omissions, civility/safety-reporting pathways. Matrix key non-inverted.
- `gpt-case-nurse-provider-conflict-2026-06-20.json` → `gpt_case_nurse_provider_conflict_01` (+ `_bowtie`). Topic *Conflict Resolution*. A covering resident orders KCl 40 mEq in 100 mL NS over 1 h via a peripheral line for a post-op CKD-3b client (K 3.1, eGFR 34 worsening), exceeding the stated unit ceiling of 10 mEq/100 mL and 10 mEq/hr and requiring central access. The nurse holds, uses graded assertiveness/CUS + two-challenge, escalates via chain of command; the chief resident enters a protocol-compliant 10 mEq/100 mL over 1 h ×4 plan. Embedded arc: recognize_cues SATA → analyze_cues MC → prioritize_hypotheses MC → generate_solutions SATA → take_action MC → evaluate_outcomes matrix. Verified: peripheral KCl concentration/rate limits, renal-clearance hyperkalemia risk, "treat the need safely" over the unsafe-vs-no-treatment false dichotomy, no-delegation-of-an-unsafe-order. Matrix key non-inverted.
- `gpt-client-advocacy-refusal-2026-06-20.json` → `gpt_case_client_advocacy_refusal_01` (+ `_bowtie`). Topic *Client Advocacy*. An 82-y/o with end-stage HF (EF 15%), CKD-4, and progressive dysphagia makes an informed, capacity-documented refusal of PEG placement; her son claims DPOAHC authority that activates only on loss of capacity, and the physician floats scheduling the consult "to calm the family." Embedded arc: recognize_cues highlight → analyze_cues MC → prioritize_hypotheses MC → generate_solutions SATA → take_action MC → evaluate_outcomes matrix. Verified ethics: capacitated refusal governs, DPOAHC dormant, a consult used to placate family after refusal is coercive, advocacy = direct provider communication + documentation + palliative/social-work + structured family meeting; outcome judged by plan-goal alignment and patient feeling heard, not family satisfaction or nutrition labs. Matrix key non-inverted.

Review results: structural validation clean (all 3, then canonical re-validated at 305); manifest integrity verified by `audit:integrity` (3 draft files) pre-merge; bilingual parity present across exhibits/options/rationales/strategy/glossary; all three matrix keys spot-checked against column labels + rationale direction (no inversion). `npm run promote` staged the deterministic-shuffle output to `banks/_promoted/`; `npm run audit` GATE PASSED (validate:bank / references / positions / integrity / ids; 1954→1978 bundled IDs, all globally unique). Merged with a single `npm run consolidate` (dry-run confirmed route `gpt-` → `gpt-canonical.json`, collision gate, sequential 293→295→297→…→305 — `meta.count` recomputed to 305, staged files auto-consumed). Census regenerated (`census:check` clean). The 3 raw drafts deleted; the 3 case sources archived to `Archive/case_sources/`.

### 2026-06-19 — GPT unsafe-assignment float-nurse case (1 case → `banks/gpt-canonical.json`, 291→293)

One unfolding `case_study` + standalone `bowtie` pair (2 top-level items, 6 embedded case parts), schema 1.5, `gpt_*` ids, no collision with any bank. Case source: `banks/case_sources/unsafe-assignment-float-nurse.md` (now archived). Topic *Prioritization & Delegation* / Management of Care; difficulty hard.

- `gpt-unsafe-assignment-float-nurse.json` → `gpt_case_unsafe_assignment_01` (+ `_bowtie`). Scenario: a med-surg float nurse assigned step-down patients requiring vasoactive titration, arterial-line management, and an unfamiliar post-CEA neuro protocol — all outside her validated competencies — with a dismissive charge nurse. Six embedded items walk the full NCJMM arc (recognize_cues SATA → analyze_cues MC → prioritize_hypotheses MC → generate_solutions SATA → take_action matrix → evaluate_outcomes MC); the bowtie keys condition=unsafe assignment, actions=escalate + continue within-competency care, parameters=high-acuity reassigned + remaining load within competency. Verified: MAP arithmetic (88/53→MAP 64 at threshold; 108/62→MAP 77), norepinephrine 4→6 mcg/min and nicardipine 5→7.5 mg/hr titration ranges, post-CEA SBP 100–150 protocol, "never chart that an incident report was filed" (legal-privilege teaching, q6), and root-cause-over-symptom prioritization (q3). Distractors clean; bilingual parity complete across exhibits/options/rationales/strategy/glossary.

Review results: this is the **first promotion through the hardened gate** (the gate-fixes specced last session, implemented by Codex: `lib/canonical-routing.ts`, `scripts/consolidate.ts`, `scripts/audit/audit-ids.ts`, manifest-strip fix in `scripts/audit/audit-integrity.ts`). New-tooling test suites pass (`test:consolidate`, `test:audit-ids`, `test:audit-integrity`). `npm run promote` staged to `banks/_promoted/` (no longer pollutes `banks/` root). `npm run audit` GATE PASSED — and unlike the oncology batch above, **`audit:integrity` now actually verifies the manifest-bearing case draft** ("Integrity verified for 1 draft file(s)") instead of silently skipping it, and `audit:ids` enforces global ID uniqueness across all 13 files (1922→1930 bundled IDs). Merge was a single deterministic `npm run consolidate` (dry-run confirmed route `gpt-` → `gpt-canonical.json`, collision gate, 291+2=293) — no hand-merge, no byte-equality diffing needed. `meta.count` recomputed to 293; staged file auto-consumed. Census regenerated (`census:check` clean). Raw draft deleted; case source moved to `Archive/case_sources/`.

### 2026-06-19 — GPT oncology + transfusion-reaction batch (5 cases → `banks/gpt-canonical.json`, 281→291)

Five unfolding `case_study` + standalone `bowtie` pairs (10 top-level items, 30 embedded case parts), schema 1.5, all `gpt_*` ids, no collision with any bank. Case sources: `banks/case_sources/*.md`. Blind JSON review preceded the source material per workflow.

- `gpt-acute-hemolytic-transfusion-reaction-2026-06-19.json` → `gpt_case_acute_hemolytic_transfusion_reaction_01` (+ bowtie). Topic *Transfusion & Blood Products* / Safety and Infection Control. Verified: ABO-incompatible AHTR cue cluster (flank pain, rigors with ≥1 °C rise, hypotension, hemoglobinuria, impending doom within minutes); stop transfusion + new tubing/0.9% NS per protocol (do not flush residual blood, do not pull the line in a hypotensive client); preserve unit/tubing/labels; progression to shock + oliguric AKI + DIC; outcome judged by perfusion/UOP/K/Cr/coagulation, not temperature alone. `_compileManifest` Claude flag (confirm saline/new-tubing wording vs AABB/INS) resolved — content already scopes the rule to transfusion-reaction line management "per protocol," no broad crystalloid claim.
- `gpt-taco-vs-trali-2026-06-19.json` → `gpt_case_taco_vs_trali_01` (+ bowtie). Verified: second-unit volume-overload cluster (HTN, JVD, new S3, worsening edema, oliguria, crackles beyond chronic baseline, BNP 280→890, hydrostatic CXR) distinguishes TACO from TRALI; stop + high Fowler + O₂ + ordered furosemide (no bolus, no restart); resolution via O₂ weaning, diuresis, BNP downtrend (not Hgb rise). Baseline-vs-new cue discrimination is the teaching point.
- `gpt-ici-pneumonitis-2026-06-19.json` → `gpt_2026_06_19_case_ici_pneumonitis_01` (+ bowtie). Verified: pembrolizumab irAE pneumonitis (new dry cough + bilateral GGO + desaturation from baseline + CRP, day 9 post-cycle 4) vs the patient's "allergy" self-diagnosis; hold checkpoint inhibitor, O₂ first then protocol methylprednisolone, scope-appropriate communication (no restart promise, no "all treatment over"); response judged by SpO₂/RR/CRP trends. Minor style note: some drug/term tokens (corticosteroid, methylprednisolone) kept in English inside zh text; glossary covers them — not answer-affecting.
- `gpt-neutropenic-fever-nadir-2026-06-19.json` (curly-quote-recovered `.fixed.json`) → `gpt_case_neutropenic_fever_nadir_01` (+ bowtie). Verified against IDSA/ASCO standards: single oral temp ≥38.3 °C (or ≥38.0 °C sustained 1 h) at ANC 180 = emergency; cultures before antibiotics but first empiric dose within 1 h; no rectal procedures; normal lung/PICC exam does not lower urgency; Stage-2 progression to neutropenic sepsis (rising lactate 1.4→3.2, oliguria, hypotension) → bolus + escalation before repeat cultures; exact home return thresholds in discharge teaching.
- `gpt-case-svc-syndrome-2026-06-19.json` → `gpt_case_svc_syndrome_01` (+ bowtie). Verified: malignant SVC syndrome (above-diaphragm congestion sparing legs, non-collapsing JVD, chest-wall collaterals, position-dependent desaturation) escalating to airway emergency when stridor appears; O₂/upright/escalate/airway-ready; replacement IV must be non-upper-extremity (both arms drain the obstructed SVC, incl. PICC). Minor note: Q1 segment `s7` (diminished RUL breath sounds) is keyed correct with a generic "venous congestion" per-segment rationale that fits the mass effect, not venous return per se — defensible within the SVC-syndrome cue cluster, left as-is. `_compileManifest` flags (dexamethasone as closed-world provider order; HFNC params) resolved — doses are not learner-keyed.

Review results: structural validation clean (all 5, then canonical re-validated at 291); ID-collision check clean (0); all 5 matrices spot-checked `columnIds` against column labels + rationale direction (no inversion); bilingual parity present across exhibits/options/rationales/strategy/glossary. `npm run promote` ran the case-completeness gate (passed), stripped `_compileManifest`, applied the deterministic shuffle; 10 items manually merged into `gpt-canonical.json` and confirmed byte-identical to the promote output; `meta.count` 281→291 (schemaVersion already 1.5). `npm run audit` GATE PASSED (validate:bank / references / positions; integrity *skips* manifest-bearing case drafts by design — they fail its un-stripped `validateBankObject`). Census regenerated (`census.json` + `BANK-CENSUS.md`). Intermediate promoted files and the 5 raw drafts deleted; the 5 case sources (+ the compiler-prompt copy that lived alongside them) moved to `Archive/case_sources/` at session close.

### 2026-06-20 — GPT high-risk pharmacology batch (2 cases → `banks/gpt-canonical.json`, 305→309)

Two unfolding `case_study` + standalone `bowtie` pairs (4 top-level items, 12 embedded case parts), schema 1.5, all `gpt_*` ids, no collision with any bank. Case sources: `banks/case_sources/seed{6,7}-*.md` (now archived to `Archive/case_sources/`). Both Pharmacological and Parenteral Therapies; difficulty hard. **Final raw batch — `banks/banks-raw/` now empty.**

- `gpt-clozapine-toxicity-2026-06-20.json` → `gpt_case_clozapine_toxicity_01` (+ `_bowtie`). Topic *Psychotropic Medications*. 29yo with treatment-resistant schizophrenia on clozapine titration develops two concurrent sentinel toxicities at Day 18: febrile moderate neutropenia (T 38.7 °C + sore throat, ANC 980/µL = moderate per REMS 500–999) and clozapine-associated myocarditis (new chest pressure, resting HR 118, S3, bibasilar crackles, ankle edema, troponin 0.48→0.52, CRP 68→72, BNP 420, LVEF 45% with small pericardial effusion — all within the classic first-weeks-of-titration window). Embedded arc: recognize_cues matrix → analyze_cues SATA → prioritize_hypotheses MC → generate_solutions SATA → take_action ordered_response → evaluate_outcomes SATA; bowtie keys condition=dual toxicity, actions=hold clozapine + notify provider, parameters=ANC trend + troponin trend. Verified: q1 matrix separates urgent new cues (r1–r3) from previously-managed expected effects (drooling r4, orthostasis r5) and metabolic-monitoring glucose (r6) — key non-inverted; diagnostic-overshadowing distractors (anxiety/psychosis) consistently rejected; cultures-before-empiric-antibiotics and hold-the-causative-drug-then-escalate logic sound; q6 correctly refuses to read 4-hour vital-sign improvement as resolution while ANC and troponin/CRP remain adverse. `_compileManifest` clean (no `claudeReviewFlags`).
- `gpt-refeeding-syndrome-tpn-2026-06-20.json` → `gpt_case_refeeding_syndrome_tpn_01` (+ `_bowtie`). Topic *Parenteral Nutrition*. 62yo, BMI 17.1, ~5 weeks negligible intake, post Roux-en-Y revision; PN initiation triggers refeeding syndrome — simultaneous fall of phosphorus (2.8→1.8→1.3), potassium (3.5→3.1→2.9), magnesium (1.8→1.4→1.3) with rising glucose, then PVCs/prolonged QT, shallow respirations, proximal weakness, AMS, plus a concurrent evolving PICC-site infection (priority red herring). Embedded arc: recognize_cues highlight → analyze_cues dropdown_cloze → prioritize_hypotheses MC → generate_solutions SATA → take_action matrix → evaluate_outcomes matrix; bowtie keys condition=refeeding syndrome, actions=reduce-TPN-50% + aggressive K/Phos/Mg repletion on telemetry, parameters=electrolyte trend + rhythm/QT (rejecting glucose-alone and WBC-alone). Verified: q5/q6 matrix keys non-inverted; electrolyte-driven cardiac/respiratory compromise correctly prioritized over the PICC infection and over hyperglycemia; insulin-first correctly rejected (worsens hypokalemia); reduce-don't-abruptly-stop and cultures-before-vancomycin both keyed safely; q6 refuses premature resumption of the original TPN rate. Two `_compileManifest` `claudeReviewFlags` adjudicated and **accepted as-is**: (1) the 10 kcal/kg/day initiation is a closed-world facility/consult order (conservative end of ASPEN 10–20; no item answer hinges on 5-vs-10), and (2) the electrolyte-replacement thresholds/rates are exhibit-stated facility protocol the learner *applies* — spot-checked within monitored-central-line ranges (KCl ≤20 mEq/hr, phosphate ~7.5 mmol/hr, Mg 2 g/2 h). One bilingual-accuracy fix before promotion: Stage 1 zh "lower superior vena cava" was garbled as `下腔上腔静脉` → corrected to `上腔静脉下段` (targeted Chinese-string edit, re-validated immediately).

Review results: structural validation clean (both, then `gpt-canonical.json` re-validated at 309); bilingual parity present across exhibits/options/rationales/strategy/glossary; both matrix keys spot-checked against column labels + rationale direction (no inversion). `npm run promote` ran the case-completeness gate (passed), stripped `_compileManifest`, applied the deterministic shuffle → `banks/_promoted/`. `npm run audit` GATE PASSED (validate:bank 13 files / references / positions χ²=0.529 / `audit:integrity` verified 2 draft files / `audit:ids` 1978→1994 bundled IDs, all globally unique). Merged with a single `npm run consolidate` (dry-run confirmed route `gpt-` → `gpt-canonical.json`, collision gate clean, 305→307→309 — `meta.count` recomputed to 309, staged files auto-consumed). Census regenerated. The 2 raw drafts deleted and the 2 case sources archived to `Archive/case_sources/`; **`banks/banks-raw/` is now empty — no further batches pending.**

### 2026-06-20 — Highlight gap-fill batch (24 items → `gemini-canonical.json` 775→787, `gpt-canonical.json` 309→321)

Two cross-model `highlight` batches (12 items each, 24 total), schema 1.5, disjoint id prefixes (`gemini_hl_*`, `gpt_hl_*`), no collision with any bank. Generated by Gemini and gpt-5.5-thinking respectively; reviewed by Claude (generator never reviews its own batch). All single-answer "highlight the [unsafe action / priority cue / order to question]" items spanning Management of Care, Safety & Infection Control, Pharmacological Therapies, Psychosocial, Reduction of Risk Potential, and Health Promotion. No visuals — visual-necessity gate N/A.

- `gemini-hl-batch.json` (12 items, all `gemini_hl_*`). Topics: MoC prioritization (maternity float nurse must not take a cardiogenic-shock vasoactive titration), MoC delegation (RN-only swallowing evaluation — EAT not delegable), HIPAA (confirming a client's location to a reporter), client advocacy (open-cholecystectomy client believing they'll be "completely awake" = invalid informed consent under general anesthesia), discharge safety (loose throw rugs), C. diff contact precautions (alcohol rub does not kill spores — soap + water), fall risk (zolpidem + antihypertensive), transfusion (flank pain + apprehension = acute hemolytic reaction), digoxin toxicity (anorexia/nausea as earliest sign, furosemide-driven hypokalemia risk), enoxaparin hold (platelets 60,000 / HIT), suicide risk (specific plan + timeframe → 1:1), elder abuse (bilateral symmetric handprint bruising vs. age-related skin changes). All 12 clinically correct, single unambiguous key, byChoice covers every selectable segment, full bilingual parity across stem/segments/rationale/strategy/glossary. The maternity-float scenario is distinct from the unsafe-assignment float case promoted in 644778f ("maternity" appears 0× in canonical pre-merge) — not a near-duplicate.
- `gpt-hl-standalone-nonoverlap-2026-06-20.json` (12 items, all `gpt_hl_*`). Topics: chain of command (post-thyroidectomy neck swelling + provider "this can wait" → escalate), interpreter use (family member for risk/benefit consent is unsafe), code status (DNR vs. "full code during procedure" conflict must be clarified pre-transport), incident documentation (chart must not reference that an incident report was filed), LPN/LVN scope (heparin titration per aPTT is RN-only), restraint safety (tied to movable side rail, not bed frame), oxygen/fire safety (lit candle near O₂), airborne/TB (surgical mask instead of fit-tested N95), high-alert meds (KCl IV push — never), MAOI interaction (phenelzine + sertraline → serotonin syndrome), postop opioid respiratory depression (RR 8 after hydromorphone), immunization (live attenuated varicella during high-dose steroids). All 12 clinically correct. The chain-of-command item (`gpt_hl_moc_chain_command_01`) keys the inadequate provider response (s4) rather than the clinical cue (s3); the stem ("requires the charge nurse to use the chain of command") and the s3 byChoice rationale explicitly disambiguate — accepted as the subtlest but defensible item in the batch.

Review results: structural validation clean (`validate-bank` 12 + 12 OK pre-merge; all 13 canonical files re-validated post-merge). `npm run promote` applied the deterministic shuffle → `banks/_promoted/`. **Deliberate schema bump:** the hardened `consolidate` gate blocked the Gemini merge because `gemini-canonical.json` was at schema 1.2 while the highlight items require 1.5; bumped `gemini-canonical.json` meta `1.2 → 1.5` (backward-compatible superset — 1.3 highlight / 1.4 bowtie / 1.5 rationale.visuals are additive; `gpt-canonical.json` already 1.5) and re-ran. Merged with `npm run consolidate` (route `gemini-` → `gemini-canonical.json` 775→787, `gpt-` → `gpt-canonical.json` 309→321; collision gate clean; `meta.count` recomputed to 787 / 321; staged files auto-consumed). `npm run audit` GATE PASSED (validate:bank 13 files / references clean / positions χ²=0.529 PASS / `audit:integrity` 0 drafts, 2 not-yet-promoted / `audit:ids` 2018 bundled IDs all globally unique).

### 2026-06-20 — Gemini gap-fill + format-backfill batch (6 files, 37 top-level items / 40 embedded leaves → `gemini-canonical.json` 787→824)

Six raw Gemini batches (37 top-level items: 12 standalone format-backfill + 25 gap-fill spread across 10 case_study parents with 40 embedded NCJMM leaves, 2 bowtie + 3 highlight MoC items, 5 physadapt bowties, 5 physadapt highlights). All schema ≤1.5; `gemini-canonical.json` already at 1.5 (bumped in the prior highlight batch) so no further schema bump required. Disjoint `gemini_gap_*` / `gemini_backfill_*` ids; no collision with any bank. Reviewed by Claude (Gemini never reviews its own batch). This batch directly addresses the standing Physiological Adaptation case_study gap called out below (pyloric stenosis, croup, pediatric T1DM, cirrhosis/ascites, chronic HF cases + hepatic encephalopathy, thyroid storm, infective endocarditis, tension pneumothorax, hyperkalemia bowties).

- `gemini-format-backfill-2026-06-20-a.json` (12 standalone). VF CPR `ordered_response`, femoral-cath retroperitoneal-hemorrhage `highlight`, SSRI energy-surge suicide-risk `highlight`, delirium-tremens `bowtie`, HIT `bowtie`, med-safety `matrix` (crush ER KCl / clear-before-cloudy insulin), USPSTF colorectal `dropdown_cloze` (45 / 10 yr), diabetes self-management literacy `highlight`, COPD wellness `bowtie`, legal/ethical `highlight`, Jehovah's-Witness autonomy `bowtie`, myxedema-coma `highlight`. All clinically correct.
- `gemini-gap-hpm-bcc-psych-safety-cases.json` (5 case_study). Pediatric lead exposure, stage-1 HTN/DASH, palliative dyspnea/morphine, postpartum depression + suicide safety, START mass-casualty triage.
- `gemini-gap-moc-bowtie-highlight.json` (5). Delegation `bowtie`, informed-consent advocacy `highlight`, HIPAA `highlight`, geriatric discharge `bowtie`, legal-tort `highlight`.
- `gemini-gap-physadapt-bowtie.json` (5 `bowtie`). Hepatic encephalopathy, thyroid storm, infective endocarditis, tension pneumothorax, severe hyperkalemia — all textbook-correct.
- `gemini-gap-physadapt-cases.json` (5 case_study). Pyloric stenosis, croup, pediatric T1DM, cirrhosis/ascites home care, chronic HFrEF.
- `gemini-gap-physadapt-highlight.json` (5 `highlight`). Pancreatitis shock cues, myasthenic crisis, PE/DVT, Beck's-triad tamponade, post-thyroidectomy hypocalcemia.

Review findings: clinical content was strong (no item cut). Eight targeted repairs applied to raw before promotion — (1) **answer-ambiguity fix**: START triage MCQ had two valid RED triggers (RR>30 *and* can't-follow-commands); reworded stem to "assessed **first**" so RR is the unique key; (2) **internal contradiction**: pyloric-stenosis matrix presented pH 7.25 while its own lab exhibit showed pH 7.51 — reframed the matrix stem as a general acid-base concept question; (3) EPDS named "Edinburgh **Postpartum**" → "**Postnatal** Depression Scale"; (4) zh garble `心尖率快慢` → `心尖率`; (5–6) two stray untranslated English "and" inside Chinese strings; (7) `8岁男婴` (male *infant*) → `男孩` for an 8-year-old; (8) zh typo `分迷` → `昏迷` (myxedema). Glossary normalization: **stripped 26 non-canonical `termDef` (English-definition) fields** from the 4 gap files so the batch matches the canonical `{termEn, termZh, defZh}` schema and every existing bank (termDef is in no type, no validator, no renderer, and zero canonical banks); **populated the 5 empty MoC glossaries** with 2–3 canonical entries each.

Pipeline: `validate-bank` clean on all 6 (37 items). `npm run promote` ran the case-completeness gate (passed), stripped `_compileManifest`, applied the deterministic shuffle → `banks/_promoted/`. `npm run audit` GATE PASSED (validate:bank 13 files / references clean / positions χ²=0.529 PASS / `audit:integrity` verified 6 draft files / `audit:ids` 2018 IDs all globally unique). Merged with `npm run consolidate` (dry-run confirmed route `gemini-` → `gemini-canonical.json`, collision gate clean; sequential 787→799→804→809→814→819→824; `meta.count` recomputed to 824; staged files auto-consumed). Post-merge `validate:bank` + `audit:ids` re-run clean (2095 bundled IDs all unique). Census regenerated. The 6 raw drafts deleted after merge — `banks/banks-raw/` empty again.

### 2026-06-22 — Gemini HPM/PPT standalone NGN review and promotion (2 files, 20 items → `gemini-canonical.json` 824→844)

Two Gemini-generated standalone NGN batches reviewed by Codex: `banks/banks-raw/gemini-hpm-standalone-ngn-2026-06-22-a.json` (10 Health Promotion and Maintenance items) and `banks/banks-raw/gemini-ppt-standalone-ngn-2026-06-22-a.json` (10 Pharmacological and Parenteral Therapies items). Item-type mix: HPM has bowtie, highlight, dropdown_cloze, matrix, SATA, MC, and ordered_response; PPT has highlight, bowtie, dropdown_cloze, and SATA. No visuals — visual-necessity gate N/A.

Review findings and fixes: HPM Q7 Chinese connector artifact fixed (`and` → `并`); HPM Q3 unrelated SIDS glossary removed from the car-seat item; HPM Q9 breast-screening wording aligned to current biennial mammography guidance starting at age 40. PPT Q2 concentrated potassium chloride was the required medication-safety fix: the original 40 mEq/250 mL order was unsafe when framed as peripheral IV administration, so the item now explicitly uses a central venous catheter, infusion pump, and continuous cardiac monitoring, with "vesicant" language softened to high-alert/vein-irritating medication. PPT Q5 stem now asks for manifestations of current digoxin toxicity, keeping hypokalemia as a risk factor rather than a keyed manifestation.

Pipeline: patched via serializer-backed `scripts/patch-raw.ts` one-off scripts, validated both raw banks, promoted only these two files to `banks/_promoted/`, and ran `npm run audit` successfully (validate:bank 13 files / references clean / positions χ²=0.529 PASS / `audit:integrity` verified 2 draft files with 6 unrelated raw files not yet promoted / `audit:ids` 2095 bundled IDs unique before merge). Scoped dry-run initially blocked because `gemini-canonical.json` was schema 1.5 and these raw banks are schema 1.6; deliberately bumped Gemini canonical to 1.6, reran the scoped dry-run clean, then consolidated HPM and PPT sequentially (`824→834→844`). Raw sources deleted after merge; staged files auto-consumed.

### 2026-06-22 — Claude Management of Care standalone NGN review (2 raw files, 28 items; no promotion)

Cross-model content review completed for `banks/banks-raw/claude-moc-standalone-ngn-2026-06-21-a.json` and `banks/banks-raw/claude-moc-standalone-ngn-2026-06-21-b.json`. Claude generated the banks; Codex reviewed them. Scope was review only: a premature in-progress promotion was unwound, no canonical bank/census/history merge was retained, and both raw files remain in `banks/banks-raw/` for the later collective promotion gate.

Per-item verdicts: all 28 `accept` with no JSON edits.

| Item | Verdict | Reason |
|---|---|---|
| `claude_moc_deleg_uap_hl_01` | accept | UAP delegation split is predictable/stable care vs RN judgment; highlight distractors are appropriate. |
| `claude_moc_unsafe_orders_hl_02` | accept | KCl IV push, incomplete heparin titration, and morphine 10 mg IV q1h for an opioid-naive older adult are all appropriate clarify-before-carrying-out orders. |
| `claude_moc_informed_consent_hl_03` | accept | Invalid/incomplete consent cues are correctly keyed; provider disclosure vs nurse witnessing role is clear. |
| `claude_moc_incident_doc_hl_04` | accept | Medical-record entries are objective facts only; incident-report reference and blame/opinion are correctly excluded. |
| `claude_moc_discharge_coord_bt_05` | accept | Bowtie correctly frames unsafe discharge/care coordination, not intentional nonadherence. |
| `claude_moc_escalation_bt_06` | accept | Deterioration plus unanswered page requires rapid response/chain-of-command escalation. |
| `claude_moc_informed_refusal_bt_07` | accept | Competent informed refusal is correctly honored; forcing/coercing treatment is rejected. |
| `claude_moc_deleg_matrix_08` | accept | Lowest-safe-scope matrix keys are clinically defensible under common U.S. acute-care scope assumptions. |
| `claude_moc_notify_matrix_09` | accept | Prompt-notify vs routine-documentation rows match acuity/rationale direction. |
| `claude_moc_referrals_sata_10` | accept | Referrals match dysphagia, mobility/self-care, financial/home-care, and medication-cost needs. |
| `claude_moc_ama_sata_11` | accept | AMA nursing actions preserve autonomy, safety teaching, provider notification, and documentation without detention. |
| `claude_moc_med_error_order_12` | accept | Sequence prioritizes client assessment/safety, notification, orders/monitoring, charting, then incident report. |
| `claude_moc_deleg_process_order_13` | accept | Delegation sequence follows task/circumstance, person, direction, supervision/evaluation. |
| `claude_moc_assignment_mc_14` | accept | Stable chronic-wound dressing change is the only LPN/LVN-appropriate assignment. |
| `claude_moc_lpn_deleg_hl_b01` | accept | LPN/LVN tasks are routine/stable/reinforcement care; RN-only tasks are correctly excluded with state/facility caveat. |
| `claude_moc_intervene_cues_hl_b02` | accept | Immediate cues are ABC/perfusion/LOC threats; expected/stable postoperative findings are distractors. |
| `claude_moc_hipaa_breach_hl_b03` | accept | Public, unauthorized, and unattended-EHR disclosures are breaches; treatment/public-health/approved-contact disclosures are not. |
| `claude_moc_supervision_hl_b04` | accept | UAP actions needing intervention exceed role or create safety risk; routine stable tasks are appropriate. |
| `claude_moc_triage_priority_bt_b05` | accept | Threatened airway/stridor is the first priority; monitoring parameters match airway and LOC. |
| `claude_moc_advance_directive_bt_b06` | accept | Valid advance directive/DNR and self-determination are correctly honored while supporting family questions. |
| `claude_moc_uap_supervision_bt_b07` | accept | Abnormal UAP-reported vital signs require RN reassessment and provider notification. |
| `claude_moc_independent_action_matrix_b08` | accept | Independent vs provider-order actions are defensible; restraint row is appropriately caveated in rationale. |
| `claude_moc_see_first_matrix_b09` | accept | Urgent vs can-wait priorities match ABC/instability principles. |
| `claude_moc_telephone_order_sata_b10` | accept | Telephone-order safety steps include write-down/read-back/clarify/document/co-sign and reject carrying out unclear orders. |
| `claude_moc_impaired_colleague_sata_b11` | accept | Client safety, prompt reporting, policy, and factual documentation are correctly keyed. |
| `claude_moc_chain_command_order_b12` | accept | Unsafe-order escalation sequence is clinically and legally sound. |
| `claude_moc_discharge_process_order_b13` | accept | Discharge sequence correctly starts with written order and ends with documentation/departure. |
| `claude_moc_priority_mc_b14` | accept | ABC priority has one clear key; overlap with `claude_moc_see_first_matrix_b09` is acceptable because the format and client set differ. |

Matrix-inversion check: all four passed. `claude_moc_deleg_matrix_08` maps UAP/LPN/RN rows to the stated lowest safe scope; `claude_moc_notify_matrix_09` maps abnormal-change rows to provider notification and normal/stable rows to routine documentation; `claude_moc_independent_action_matrix_b08` maps repositioning/teaching/HOB elevation to independent action and PRN medication/indwelling catheter/restraints to provider-order dependent actions; `claude_moc_see_first_matrix_b09` maps ACS/hypoxemia/shock cues to urgent assessment and stable requests to can-wait.

Specific adjudications: state-variable LPN/LVN and independent-action items are acceptable as written because the stems/rationales scope them to common U.S. acute-care practice and state/facility policy; `claude_moc_see_first_matrix_b09` and `claude_moc_priority_mc_b14` both stay because prioritization is high-yield and they are not clones; `claude_moc_unsafe_orders_hl_02` cleanly keys morphine 10 mg IV q1h PRN for an opioid-naive older adult as excessive dose/frequency requiring clarification.

Review checks: no content edits were needed; bilingual fidelity spot-check passed on answer-bearing text; no near-clone found against canonical banks after unwinding the premature promotion; all item-type keys and by-choice rationales are defensible. Validation passed for both files with `npm run validate-bank -- banks/banks-raw/claude-moc-standalone-ngn-2026-06-21-a.json` and `npm run validate-bank -- banks/banks-raw/claude-moc-standalone-ngn-2026-06-21-b.json`. Both files are promotion-ready, pending the separate collective promotion/audit/consolidation gate.

### 2026-06-22 — Collective promotion gate (7 batches, 94 top-level items + 36 embedded leaves)

Ran the collective promotion gate over the full `banks/banks-raw/` slate (Claude operating the gate), in two consolidation passes:

**Pass 1 — 6 standalone NGN batches (82 items):**
- `claude-moc-standalone-ngn-2026-06-21-a/-b.json` (28 Management of Care items, schema 1.5) → `claude-canonical.json` **69→97**. Cross-model reviewed by Codex (see the 2026-06-22 Claude MoC review entry above — all 28 `accept`, no edits, four matrices confirmed non-inverted).
- `gemini-moc-standalone-ngn-2026-06-22-a.json` (10 MoC) + `gemini-sic-standalone-ngn-2026-06-21-a.json` (20 Safety & Infection Control), schema 1.6 → `gemini-canonical.json` **844→874**.
- `gpt-pharm-parenteral-easy-medium-2026-06-21-a/-b.json` (24 Pharmacological & Parenteral, schema 1.6) → `gpt-canonical.json` **321→345**.

**Pass 2 — 6 recovered GPT case_study batches (12 top-level + 36 embedded leaves):** `gpt-{caregiver-role-strain-dementia, infection-control-clustered-care, nine-month-well-child-safety, opioid-recovery-relapse-risk, overdue-preventive-screening, pressure-injury-prevention-mobility}-2026-06-21.json` (each a case_study + standalone bowtie, schema 1.6) → `gpt-canonical.json` **345→357**. These restore the cases lost earlier in the session (see resolved note below).

**Review provenance:** maintainer confirmed cross-model review of all content present in `banks/banks-raw/` at promotion time. The Claude MoC files were reviewed by Codex (logged above); the Gemini (`-moc`/`-sic`) and GPT (`-pharm`, plus the 6 recovered cases) batches were reviewed in their external GPT/Gemini sessions (not separately logged in this ledger).

Gate results: `validate-bank` clean on all raw + all 13 canonical post-merge; pre-merge sanity sweeps clean across both passes — 0 bilingual-parity issues (3 dosage-calculation strings flagged then confirmed legitimate: identical numerals/units in both languages, punctuation localized), 0 ID collisions (vs canonical or cross-file), 0 matrix structural problems. `npm run audit` **GATE PASSED** both passes (pass 2: references clean / positions χ²=0.330 / integrity verified 6 drafts / ids 2197 unique). `npm run consolidate` merged sequentially each pass; final `meta.count` claude **97**, gemini **874**, gpt **357**; staged files auto-consumed. Census regenerated (**1524 top-level / 721 embedded / 146 visuals**; `census:check` clean). Build green. Working tree also folded in Codex's gemini-hpm/ppt promotion (824→844). Committed and pushed to `main`.

### Content-loss note (RESOLVED) — 6 GPT case studies lost then recovered

Six GPT unfolding cases promoted earlier this session (`gpt-canonical` 321→333) were reverted when an "in-progress promotion was unwound" during parallel Codex work (per the 2026-06-22 Claude MoC review entry), and their untracked compiled JSON was deleted post-merge — unrecoverable from the repo. **Resolved:** the maintainer re-supplied the 6 raw case files, which were re-gated in Pass 2 above (`gpt-canonical` 345→357), restoring all `gpt_case_{caregiver_role_strain_dementia, infection_control_clustered_care, nine_month_well_child_safety, opioid_recovery_relapse_risk, overdue_preventive_screening, pressure_injury_prevention_mobility}_01` ids and their embedded leaves. `.md` source skeletons remain archived in `Archive/case_sources/`.

### 2026-06-22 — GPT fresh MoC / Pharm / Safety / Visual batch (34 items → `banks/gpt-canonical.json`, 357→391)

Status: `fixed-and-validated`. Claude operated the final review + promotion gate over the `gpt-*-fresh-2026-06-22` slate (generated externally by GPT; cross-model reviewed in the GPT session per maintainer):

- `gpt-moc-fresh-2026-06-22.json` — 10 Management of Care items (highlight + ordered_response): confidentiality/HIPAA, handoff, chain-of-command escalation, advance directives/DNR, conflict resolution, client advocacy, disaster preparedness, discharge teaching.
- `gpt-pharm-fresh-2026-06-22.json` — 8 Pharmacological & Parenteral items (bowtie + dropdown_cloze): warfarin over-anticoagulation, clozapine neutropenia, lithium toxicity, PN hyperglycemia, insulin error, refeeding electrolyte shift, digoxin toxicity, HIT.
- `gpt-sic-fresh-2026-06-22.json` — 8 Safety & Infection Control items (highlight + ordered_response): sterile technique, standard precautions, equipment checks, PPE doffing, fall prevention, evacuation safety, post-fall sequence, sterile-field setup.
- `gpt-vis-fresh-2026-06-22.json` — 8 visual items (MAR / medication_label / device_screen): all `Tier 1`, visual-necessary; arithmetic verified (heparin 10 mL/hr, morphine 0.2 mL, PN 720 min, KCl 50 mL/hr, PCA 1.2 mg/hr) and MAR-linked safety actions confirmed.

Pre-promotion fixes (Claude): 6 ASCII `" and "` tokens leaked into Chinese rationale/glossary strings (bilingual-parity defect) replaced with `和`, and one garbled zh sentence in `pharm_04` (`流程发现在此前已达指标…`) rewritten. All clinical keys, single-best answers, and ordered-response sequences confirmed correct.

Gate results: `validate-bank` clean on all 4 raw + all 13 canonical post-merge; `npm run audit` **GATE PASSED** (references clean / positions χ²=0.330 / integrity verified 4 drafts / ids 2245 unique). `npm run consolidate` merged sequentially → `gpt-canonical.json` **357→391**; staged files auto-consumed; raw drafts deleted. Census regenerated; build green.

### 2026-06-22 — GPT "deepen" MoC / Pharm / Safety / Escalation batch (48 items → `banks/gpt-canonical.json`, 391→439)

Status: `fixed-and-validated`. Claude operated the final review + promotion gate over the four `gpt-deepen-2026-06-22-*` raw banks (generated externally by GPT; cross-model reviewed in the GPT session per maintainer):

- `gpt-deepen-2026-06-22-bow.json` — 12 Pharmacological & Parenteral items (bowtie + dropdown_cloze): warfarin over-anticoagulation w/ GI bleed, HIT w/ limb ischemia, clozapine neutropenia, lithium toxicity, insulin hypoglycemia, abrupt-steroid-withdrawal adrenal crisis, refeeding syndrome, PN hyperglycemia, carvedilol hold, metformin/contrast hold, levothyroxine absorption, furosemide hypokalemia.
- `gpt-deepen-2026-06-22-esc.json` — 10 Management of Care items (bowtie + ordered_response): rapid-response activation, chain-of-command for contrast-allergy conflict, START disaster triage, hazmat decontamination, unverifiable-DNR-during-arrest, competent-client DNR/DNI vs family, transfusion-reaction sequence, mass-casualty incident command, hazmat doffing/decon order, code-status-change escalation.
- `gpt-deepen-2026-06-22-moc.json` — 12 Management of Care items (highlight + ordered_response): HIPAA breach ID, handoff/SBAR missing-element ID, privacy-incident sequence, interpreter advocacy, conflict resolution, wound-vac discharge planning, decision-making-capacity advocacy, transfer handoff, disclosure-log audit.
- `gpt-deepen-2026-06-22-sic.json` — 14 Safety & Infection Control items (highlight + ordered_response + bowtie): sterile-field breaks, hand-hygiene/standard-precautions, fall prevention, electrical-equipment hazard, PPE doffing, sterile-field setup, central-line/wound-irrigation contamination, sharps disposal, post-fall sequence, suction-equipment readiness.

Pre-promotion fixes (Claude, deterministic transform `scripts/fix-gpt-deepen-2026-06-22.ts`): (1) `ngnSkill` was title-case prose ("Recognize Cues") on all 48 items → normalized to the snake_case enum; (2) glossary key-shape repair on bow/moc, which were each missing one required bilingual field — bow `{term, en(def), zh(def)}` had no `termZh` (24 Chinese terms authored by Claude; non-schema English `en` definition dropped) and moc `{en(term), zh(term)}` had no `defZh` (24 Chinese definitions authored by Claude). esc/sic carried empty glossaries (ngnSkill-only fix). eGFR `defZh` de-duplicated against its authored `termZh`. All clinical keys, single-best answers, bowtie token sets, and ordered-response sequences confirmed correct; bilingual parity verified across all 48 items; obviously-decorative distractors (room temp, blanket color, TV volume) confirmed clearly wrong.

Gate results: `validate-bank` clean on all 4 raw + all 13 canonical post-merge; `npm run audit` **GATE PASSED** (references clean / positions χ²=0.345, max dev 0.9pp / integrity verified / ids 2327 unique across 13 files). `npm run consolidate` merged sequentially → `gpt-canonical.json` **391→439**; staged files auto-consumed; raw drafts deleted (backup in `scratch/raw-backup-2026-06-22/`). Build green.

### 2026-06-23 — GPT "deepen" round-3 trusted-agent batch (29 items → `banks/gpt-canonical.json`, 439→468)

Status: `clean-promoted`. Claude operated the final review + promotion gate over four `gpt-deepen-2026-06-22-b-*` raw banks generated from the minimal/"trusted-agent" prompt experiment in `GPT-DEEPEN-BLOCKS-2026-06-22-b.md` (per-format shape rules deferred to repo schema docs; only the semantic floor + answer-key warning carried inline). Disjoint `_b_` ID prefix avoids collision with the earlier `391→439` deepen batch.

- `gpt-deepen-2026-06-22-b-moc1.json` — 7 Management of Care (4 bowtie, 3 ordered_response): RRT activation for post-colectomy hemorrhage, DNR non-arrest dyspnea vs comfort-only, START red-tag by RR>30, verified-DNR/POLST honored mid-arrest despite proxy reversal, full START primary-triage sequence, IV-push-KCl policy-violation escalation chain, perioperative DNR required-reconsideration order.
- `gpt-deepen-2026-06-22-b-moc2.json` — 8 Management of Care (5 highlight, 3 fill_in_blank): incident-report HIPAA breach (voicemail to neighbor), SBAR drain-handoff missing notification threshold, disclosure-log entry contradicting client wishes, discharge-sheet advocacy violation, communication-accommodation override, qualified-interpreter blank, home-health follow-up destination, privacy-officer breach-review role.
- `gpt-deepen-2026-06-22-b-pharm.json` — 7 Pharmacological (3 ordered_response, 2 fill_in_blank, 2 dropdown_cloze): warfarin INR 5.6 hold sequence, heparin aPTT 128 stop/restart sequence, digoxin pre-dose hold + toxicity, warfarin-bridge INR blank, insulin-hypoglycemia 15-min recheck (numeric), ACE-I/spironolactone hyperkalemia hold cloze, apixaban GI-bleed hold + Hgb/Hct trend cloze.
- `gpt-deepen-2026-06-22-b-rrp.json` — 7 Reduction of Risk Potential (4 highlight, 3 bowtie): pre-dialysis critical K+ panel, neuraxial-anesthesia enoxaparin-timing checklist breach, post-liver-biopsy hemorrhage cue cluster, post-thyroidectomy hypocalcemia, dialysis disequilibrium syndrome, venous air embolism, acute compartment syndrome with palpable pulse.

Pre-promotion fixes: **none required.** All four files parsed first try; `validate-bank` OK on all (7+8+7+7=29, counts matched targets); `normalize-raw-bank` reported 0 structural changes on every file (no enum/glossary/curly-quote drift). Content review confirmed closed-world stems (every threshold/policy stated inline), no-filler distractors, full `rationale.byChoice` coverage of every option/segment/token/blank, unique ordered_response sequences, fill_in_blank closed-vocabulary `acceptable[]` with spelled-out variants, and English↔Simplified-Chinese parity throughout.

Gate results: `npm run audit` **GATE PASSED** (references clean / positions χ²=0.345, max dev 0.9pp / ids 2356 unique across 13 files). `npm run consolidate` routed all 29 → `gpt-canonical.json` **439→468**; staged files auto-consumed; raw drafts removed (backup in `scratch/raw-backup-2026-06-22-b/`). Census regenerated (1635 top-level / 721 embedded / 154 visuals). Root prompt files (combined block + 4 splits) archived to `Archive/gpt-deepen-2026-06-22-b-prompts/`.

Prompt-experiment verdict: the minimal "trusted-agent" prompt produced **zero schema errors and zero mechanical drift** across 29 items spanning 6 item types — a clear win for the bet that deferring shape rules to the repo docs would not raise the schema-error rate. Content quality was high: scenario diversity strong, closed-world discipline consistent, distractors clinically realistic. Shape lines remain a cheap re-add if a future round regresses.

### 2026-06-23 — GPT "deepen" bowtie/highlight batch (30 items → `banks/gpt-canonical.json`, 468→498)

Status: `clean-promoted`. Claude operated the final review + promotion gate over three `gpt-deepen-2026-06-23-*` raw banks (generated externally by GPT; initial review handoff at `Archive/root-cleanup-2026-06-24/GPT-DEEPEN-2026-06-23-CLAUDE-REVIEW-HANDOFF.md`). Disjoint `_2026_06_23_` ID prefix; the earlier degenerate/partial Instance-A `bow` output was moved to `Archive/degenerate-raw-2026-06-24/` and not promoted (it duplicated `_01`–`_05` ids).

- `gpt-deepen-2026-06-23-bow.json` — 10 `bowtie` (Reduction of Risk Potential / Physiological Adaptation / Pharmacological): COPD acute respiratory acidosis, postpartum DIC, enclosed-space inhalation injury, recurrent late decelerations on oxytocin, early septic shock, hyperkalemia with ECG changes, hepatic encephalopathy after GI bleed, adrenal crisis after missed steroids, insulin hypoglycemia (15-15 rule), apixaban major GI bleed.
- `gpt-deepen-2026-06-23-cue.json` — 10 `highlight` (Psychosocial / Safety & Infection Control / Health Promotion): therapeutic communication, CIWA-Ar alcohol-withdrawal escalation, opioid-safety intervention, acute suicide-risk cues, room-safety hazards, hand-hygiene/PPE breaches, postpartum warning signs, toddler home-safety, verbal de-escalation, restraint/sedation policy violations.
- `gpt-deepen-2026-06-23-bcc.json` — 5 `bowtie` + 5 `highlight` (Basic Care and Comfort): refeeding syndrome, TPN/enteral safety, mechanical bowel obstruction, urinary retention/catheter obstruction, PE from VTE after bedrest, immobility complications, sleep-rest opioid/caffeine safety, obstructive sleep apnea, opioid-induced neurotoxicity in palliative care, comfort-focused goals-of-care conflict.

Pre-promotion fixes: **none required.** All three files parsed first try; `validate-bank` OK (10+10+10=30); `normalize-raw-bank` reported 0 structural changes on every file. Content review confirmed closed-world stems (every threshold/policy stated inline), no-filler distractors, full `rationale.byChoice` coverage of every token/segment, and English↔Simplified-Chinese parity throughout. Codex's adjudication items (bow_01 acute-vs-acute-on-chronic respiratory acidosis, bow_05 septic-shock label, bow_06 insulin-dextrose glucose parameter, cue_04 prior-attempt as acute cue, cue_10 restraint duration, bcc_07 evening caffeine, bcc_09 palliative opioid-hold wording) were all reviewed and **accepted as-is** as defensible within their closed-world stems; the only one scrutinized closely (cue_04 s07, prior attempt 8 months ago) is defensible because a recent prior attempt belongs in an acute risk assessment alongside the active plan/means/command-hallucination cues in the same intake note.

Gate results: `npm run audit` **GATE PASSED** (references clean / positions χ²=0.345, max dev 0.9pp / integrity verified / ids 2356 unique across 13 files). `npm run consolidate` routed all 30 → `gpt-canonical.json` **468→498**; staged files auto-consumed; raw drafts deleted. Census regenerated (1665 top-level / 721 embedded / 154 visuals). Build green.

### 2026-06-25 — Phase A adversarial coherence-polish patch (`banks/gemini-canonical.json`, 2 items)

Status: `fixed-and-validated`. Applied the Phase A adversarial semantic audit's
two minor, key-preserving FIX findings from
`Archive/root-cleanup-2026-07-03/ADVERSARIAL-AUDIT-FINDINGS-2026-06-24.md`:

- CONCERN #1, `gemini_c9_01`: corrected the `rationale.correct` summary option
  letter from B to A in both English and Chinese. The keyed answer remains
  `["A"]`; option IDs and per-choice rationales were already correct.
- CONCERN #2, `gap_50_sic_03`: corrected the Chinese rationale disease term
  `流液` to `流感` for influenza. The matrix mapping remains influenza `r3` ->
  droplet `c2`.

Patch reason: "Phase A adversarial-audit coherence polish: gemini_c9_01 RI
transposed option letter (EN+ZH); gap_50_sic_03 BD zh lexical 流液→流感.
Key-preserving, no clinical change." Applied with
`scripts/patches/2026-06-25-phase-a-coherence-polish.ts` via canonical
`patch-raw --allow-canonical`; no raw/staging source file was involved and
`meta.count` remained 874.

### 2026-06-24 — Phase 2 unknown-key residual cleanup and strict gate

Status: `fixed-and-validated`. Codex ran the schema-hardening closeout cleanup over canonical banks after `npm run scan-unknown-keys` reported 16 residual off-schema occurrences across `gpt-canonical.json`, `hard-cases-canonical.json`, and `io-canonical.json`.

Cleanup was deterministic and non-semantic: `scripts/cleanup-unknown-key-residuals.ts` dry-run reported the expected 16 operations, then `npm run cleanup-unknown-keys -- --write` applied them. Removed duplicate/misnested or provenance-only keys: `gpt_case_unsafe_assignment_01.caseStudy.{rationale,testTakingStrategy,glossary}` after confirming each duplicated the question-level field; empty `gpt_fresh_2026_06_22_vis_07.meta.custom`; six duplicate `cs_copd_01_q1.rationale.byChoice[].id` values that duplicated `refId`; stray glossary `en` on `opus_tpn_case_mucositis_01_q3`; legacy nested `matrix.correct` on `gpt_pph_2026_06_16_case_01_q5`; and `io-canonical.json` bank-meta provenance keys `generatedAt`, `lane`, and `bankIdPrefix`. Renamed legacy `opus12_case_inpatient_suicide_risk_01.caseStudy.overview` to schema `summary`.

Standing gate change: `src/schema.ts` now supports `rejectUnknownKeys` strict validation sourced from `src/allowedKeys.ts`; promote/consolidate/validate-bank/audit paths opt in explicitly, while learner uploads remain forgiving by default. `scan-unknown-keys` remains diagnostic-only.

Verification: `npm run scan-unknown-keys` passed with 0 findings; `npm run test:schema-bank` passed including the `termDef` regression; `npm run validate-bank -- banks/*.json` passed with strict mode; `npm run audit` passed (integrity insufficient only because no raw drafts are present); final census/build verification completed.

### 2026-06-26 — Phase B coherence adversarial audit (no content change)

Status: `audit-complete` (advisory; no canonical content changed). Relational coherence audit of the 104-pair / 93-item Phase B slice (`audit/early-bank-semantic/coherence/2026-06-25-phaseB.slice.json`), dispatched producer-clean across three lanes — Claude Code / Claude Opus 4.8 (81 pairs), Codex / GPT-5 (6), Gemini / gemini-3.5-flash (46) — for 266 manifest rows total.

Result: **0 contradictions; all 266 rows DISMISS; `needsHumanReview` 0.** Every pair resolved to a coherent shared-decision dismissal or NULL-COHERENCE no-shared-decision dismissal. All lanes are flag-only, so no `banks/*.json` file was mutated, no schema/promote/consolidate cycle ran, and all bank counts are unchanged. Luke independently reviewed all three lanes and concurs.

Artifacts: merged findings `Archive/root-cleanup-2026-07-03/ADVERSARIAL-AUDIT-FINDINGS-2026-06-25.md`; merged manifest `audit/early-bank-semantic/coherence/ADVERSARIAL-AUDIT-2026-06-25.manifest.jsonl`; lane files `lanes/{claude,codex,gemini}.phaseB.*`. Architect quality finding on the Gemini lane: `Archive/root-cleanup-2026-06-26/CLAUDE-ARCHITECT-GEMINI-AUDIT-QUALITY-HANDOFF-2026-06-26.md` (decision recorded in `DECISIONS.md`).

### 2026-07-01 — Pacemaker overlay + Bucket 1B content review (7 items across 3 canonical banks)

Status: mixed — 5 items `content-reviewed`, 2 items `needs-human-clinical-review`.

This pass covered items whose learner-facing content was authored or rewritten in the rhythm-strip pacemaker overlay work (Spec E, Phases 0–3 + Bucket 1B addendum). Independent review by Claude Code + Gemini flag-only lane (with meta-assessment); report at `GEMINI-PACEMAKER-BUCKET1B-META-ASSESSMENT-2026-07-01.md`.

**Content-reviewed (both reviewers PASS; visual load-bearing confirmed):**
- `ekg_pacer_failure_to_capture_2026_07_01` (`visual-canonical.json`) — alternating captured/uncaptured spikes; FTC correctly rendered and keyed
- `ekg_pacer_failure_to_sense_2026_07_01` (`visual-canonical.json`) — spike at ~1.02s during T-wave repolarization; undersensing + R-on-T risk correctly taught
- `ekg_pacer_failure_to_pace_2026_07_01` (`visual-canonical.json`) — 3-second gap at 60/min set rate; FTP correctly rendered and keyed
- `opus26_case_refeeding_syndrome_01_q3` (`claude-canonical.json`) — PVC rhythm cue load-bearing (not named in stem; option A references "new PVCs")
- `opus26_case_refeeding_syndrome_01_q5` (`claude-canonical.json`) — sinus strip corroborates "electrolytes improved" case trajectory; borderline Principle 6 but accepted in case-study context

**Needs-human-clinical-review → RESOLVED (both dispositions approved by Luke per `CLAUDE-CODE-HANDOFF-PACEMAKER-BUCKET1B-CLOSEOUT-2026-07-01.md`):**
- `cs_adhf_pulm_edema_01` exhibit `ed_assessment` (`hard-cases-canonical.json`) — AFib strip removed (Option B: revert); content restored verbatim from git at commit `b32e14f` (`Heart Rate: 128 beats/minute, irregularly irregular` / `心率：128次/分钟，不规则且不规律`). Visual count: 161 → 160. Status: **fixed-and-validated**.
- `gpt_stroke_2026_06_16_case_acute_ischemic_stroke_warfarin_01` exhibit `baseline_assessment` (`hard-cases-canonical.json`) — Matrix `q1` row `r5` rewritten from "Irregularly irregular heart rhythm with atrial fibrillation history" to "Cardiac rhythm pattern on the baseline telemetry strip" (ZH: "基线遥测心律条上显示的心律模式"); correct mapping `r5 → c1` and rationale unchanged. AFib strip is now load-bearing for the matrix classify task. Status: **fixed-and-validated**.

Post-fix verification: `validate-bank` clean (66 questions); `test-visuals` passed; `audit` GATE PASSED; census 160 visuals; build green.

Minor non-blocking notes (no action needed without Luke's direction): `ekg_pacer_failure_to_capture_2026_07_01` has `topic: "Electrolyte Imbalances"` where the other two pacer items use `"Cardiovascular Disorders"`; same item's glossary ZH mentions "P波" (P-wave) which overgeneralizes to atrial pacing for a ventricular pacemaker item.

### 2026-07-03 — GPT evergreen smoke batch (6 items → gpt-canonical.json)

Status: `fixed-and-validated`. First maintenance-mode evergreen smoke batch generated from `gpt-evergreen-generation-prompt.md`: `gpt-2026-07-03-1344-t1.json`, routed to `gpt-canonical.json` via the `gpt-` model lane. Item mix: 1 `bowtie`, 1 `highlight`, 1 `ordered_response`, 1 `fill_in_blank`, 1 `dropdown_cloze`, and 1 `matrix`; no visuals and no case studies.

Review provenance: GPT/Codex generated the smoke batch; Claude Architect performed the semantic review; Luke adjudicated that review as the promotion-gate content review. Guardrails held on targeting, bilingual parity, closed-world stems, no-filler distractors, ID/reference integrity, matrix keying, and format licensing. Minor note accepted: `gpt_2026_07_03_1344_t1_01` has a weaker third bowtie condition distractor, but it remains a plausible novice misconception.

Pre-promotion fix: `gpt_2026_07_03_1344_t1_03` was remediated before promotion. The original suicide-crisis ordered response had a soft all-or-nothing boundary between staying/calling for help and removing pills from the client's hand. The revised item states immediate safety and means removal are already complete, then asks for the facility-stated follow-up protocol sequence: focused suicide risk assessment → safety precautions/continuous observation → provider/crisis-team notification → safety handoff → documentation. Patch applied via `scripts/patch-raw.ts` engine with exact preconditions and `--strict-parity`; post-patch validation passed with no parity warnings.

Verification: `normalize-raw-bank` reported 0 structural changes; `validate-bank` passed on the raw file; `promote` staged all 6 items with only advisory non-MCQ distribution warnings; `npm run audit` **GATE PASSED** (Tier 0/Tier 1 all pass; only pre-existing advisory distributional warnings); `consolidate -- --dry-run` confirmed `gpt-canonical.json` 534 + 6 = 540; `consolidate` merged the batch; `validate-bank -- banks/gpt-canonical.json` passed; `census` regenerated (1707 top-level / 721 embedded / 196 visuals). Consumed raw draft deleted from `banks/banks-raw/`.

### 2026-07-02 — GPT capnography + vitals-trend smoke batches (12 items → gpt-canonical.json)

Status: `content-reviewed` and promoted. Two GPT-generated smoke batches — `gpt-capnography-2026-07-02-turn-01-smoke.json` (6 items, IDs `cap_gpt_2026_07_02_t01_001`–`006`) and `gpt-vitals-trend-2026-07-02-turn-01-smoke.json` (6 items, IDs `vit_gpt_2026_07_02_t01_001`–`006`) — routed to `gpt-canonical.json` via the `gpt-` model lane. Item mix per batch: 2 multiple_choice, 2 select_all, 2 matrix. Clinical content was strong on arrival (Gemini-checked source); the defects were schema-shape, not clinical.

Schema-compliance fixes before promotion (deterministic, non-clinical):
- **`type` → `itemType`** on all 12 questions — generator emitted the legacy key, which caused cascade "unknown key" failures on `options`/`correct`/`matrix` (the validator could not resolve the item-type variant). Renamed via load→mutate→re-serialize.
- **`ngnSkill` title-case → snake_case** on the 6 capnography items (`"Recognize Cues"` → `recognize_cues`, etc.) via `npm run normalize-raw-bank -- --write`. The vitals batch omitted `ngnSkill` entirely (optional; left as-is).
- Everything else was already schema-valid: full category names, per-question `meta` provenance keys (all within `allowedKeySets.questionMeta`), matrix `{rows,columns,selectionMode}` / `correct:[{rowId,columnIds}]` shape, and bilingual `en`/`zh` parity.

Schema-version gate: both drafts declared `schemaVersion 1.7` while `gpt-canonical.json` was at `1.6`; `consolidate` hard-blocks a draft that out-declares its canonical. Content uses no 1.7-exclusive feature (1.7 = rhythm_strip pacer overlays; no rhythm_strip, no case_study, no rationale.visuals here), so both resolutions were safe. Per Luke's decision, bumped `gpt-canonical.json` `meta.schemaVersion 1.6 → 1.7` deliberately (declare-current; 1.7 is an additive superset) rather than downgrading the drafts. Bump done via serializer (single-line diff, 498 questions revalidated).

Matrix keying verified against the standing inversion-defect note: all 4 matrix items (`cap_…_004` rebreathing, `cap_…_006` opioid-apnea, `vit_…_003` hypovolemia, `vit_…_005` septic-shock) have `columnIds` correctly mapped to their column labels and rationale — no inversion. Visual necessity confirmed load-bearing for every item (the capnogram morphology / vitals trajectory carries the decisive cue the stem withholds).

Verification: `validate-bank` clean on both raw files; `promote` staged 6+6; `consolidate` merged 498 → 504 → 510; `npm run audit` **GATE PASSED** (only pre-existing advisory distributional warnings; gpt-canonical select_all pool n=93 → 97, no new finding class); `test-visuals` capnography + vitals-trend + session-sampler passed; `npm run census` regenerated (gpt-canonical 1.7/510, total visuals 160 → 172, 1677 top-level).

### 2026-07-02 — GPT capnography + vitals-trend turns 02–03 (24 items → gpt-canonical.json)

Status: `content-reviewed` and promoted. Four GPT batches following the turn-01 prompt-fix feedback: `gpt-capnography-2026-07-02-turn-02.json`, `-turn-03.json`, `gpt-vitals-trend-2026-07-02-turn-02.json`, `-turn-03.json` — 6 items each (IDs `{cap,vit}_gpt_2026_07_02_t0{2,3}_00[1-6]`), routed to `gpt-canonical.json`. Per-batch mix: 2 multiple_choice, 2 select_all, 2 matrix (8 MC / 8 SATA / 8 matrix total).

**Turn-01 feedback fully landed — zero schema-shape defects this round.** All 24 items used the `itemType` discriminator (no stray `type`), snake_case `ngnSkill` enum values, advanced ID prefixes (`t02`/`t03`, no collision with the `t01` items already in canonical), and `schemaVersion 1.7` (now matching canonical, so no consolidate version-gate friction). `validate-bank` clean on arrival; `normalize-raw-bank` reported 0 structural changes across all four.

Content review (all PASS):
- **Answer keys and matrix keying correct on all items.** All 8 matrix items verified against column labels and rationale per the standing inversion-defect note — no inversions. Several rows deliberately key a *counterfactual/false* claim to the negative column (e.g. vit t02_006 r4 "MAP progressively falling below 65" when MAP is rising 63→88; cap t03_005 r4 "shark-fin present" on a `normal` capnogram) — keying is robust under either reading.
- **MAP arithmetic internally consistent** across all vitals series (MAP ≈ DBP + (SBP−DBP)/3), including the load-bearing 65 mm Hg septic-shock threshold crossings (vit t03_005 MAP 59→79 on norepinephrine).
- **Visual necessity confirmed load-bearing throughout.** Consistent, strong design: stems present a reassuring surface (small drainage, moderate lochia, dry groin dressing, temperature normalizing after antipyretic) while the trend/waveform carries the deterioration the stem withholds.
- **High-quality clinically load-bearing distractors** correctly excluded: no 1 L bolus in cardiogenic shock with crackles (vit t02_005); don't delay antibiotics for cultures in urosepsis (vit t02_002); a dry groin dressing does not rule out retroperitoneal bleed (vit t03_006); mainstem-intubation vs. persistent bronchospasm keyed correctly (cap t03_006, the turn-01 safety trap).

Minor non-blocking note (no action): cap t03_005 row r4 references shark-fin morphology that is not present in that item's `normal` capnogram — a counterfactual distractor row; keyed answer ("does not support routine monitoring") holds either way.

Verification: `promote` staged 6×4; `consolidate` merged 510 → 516 → 522 → 528 → 534; `npm run audit` **GATE PASSED** (Tier-1 all pass; only pre-existing advisory SATA `correct_count_distribution` warnings; 4-opt MC χ²=0.272, n=453; 2422 IDs globally unique); `test-visuals` capnography + vitals-trend + session-sampler passed; `census` regenerated (gpt-canonical 1.7/534, total visuals 172 → 196, 1701 top-level). Consumed raw drafts deleted from `banks/banks-raw/`.

### 2026-07-02 — GPT capnography + vitals-trend smoke batches (12 items → gpt-canonical.json) (ADHF, AKI, acute pancreatitis, Reduction of Risk Potential) using case_study format to close the 93-item case_study gap (71 vs 164 target).

Matrix-item generation note: The 2026-06-13 promoted-content review found a recurring matrix-answer inversion defect across GPT, Gemini FHR, and IO batches. In affected items, the matrix columns themselves were clinically correct, but `correct[].columnIds` were reversed (`c1` keyed where `c2` should be, and vice versa). Future matrix generation/review sessions must explicitly verify each row’s keyed `columnIds` against the column labels and rationale before promotion. Do not rely on schema validation or selfCheck to catch this class of error, because the shape is valid even when the clinical key is inverted.

### 2026-07-05 — GPT mixed-item smoke batch, 3 files (18 items → gpt-canonical.json, 540→558)

Status: `content-reviewed` and promoted. Three raw drafts — `gpt-2026-07-03-2114-t1.json`, `-t2.json`, `-t3.json` — 6 items each, no visuals, no case studies. Item mix across the batch: 3 `bowtie`, 2 `ordered_response`, 4 `fill_in_blank`, 5 `dropdown_cloze`, 4 `highlight`. Topics: CO exposure, therapeutic-communication refusal, urine-output/heparin/DKA-fluid calculations, alcohol withdrawal, C. difficile spore precautions, imminent suicide risk, ECT recovery, KCl infusion rate, palliative dyspnea, postpartum hemorrhage sequencing, DKA acid-base/perfusion highlight, clozapine neutropenia hold parameters, post-thyroidectomy hypocalcemia, insulin correction-scale calculation, late FHR decelerations, and the Rule of 15 for hypoglycemia.

Content review (all PASS): all closed-world numeric answers reverified by hand (0.5 mL/kg/hr × 76 kg × 4 hr = 152 mL; 15 mL/kg × 64 kg = 960 mL; 40 mEq ÷ 10 mEq/hr = 4 hr; 312 mg/dL falls in the 301–350 correction-scale row = 8 units). Clinical keys checked and correct: pulse oximetry is falsely reassuring in CO poisoning (neuro status + carboxyhemoglobin, not SpO2, are the priority parameters); heparin gtt highlight correctly separates calculation inputs (order, weight, bag concentration) from monitoring-only cues (aPTT, IV patency, bag hang time); C. diff highlight correctly keys contact precautions + sporicidal cleaning over alcohol-only hand hygiene or airborne isolation; imminent-suicide bowtie correctly keys direct observation + means removal over a no-suicide contract; ECT confusion/mild headache correctly keyed as an expected transient finding, not stroke or treatment failure; clozapine highlight correctly keys ANC 850/uL (below the stated 1,000/uL hold threshold) plus fever/chills and sore throat/mouth ulcers as infection cues, while indication, drooling, and constipation are correctly excluded; post-thyroidectomy highlight correctly keys new stridor (airway) and perioral/fingertip tingling + Trousseau sign (cuff-induced hand spasm) + calcium 7.1 mg/dL as hypocalcemia cues; late-deceleration cloze correctly keys nadir-after-peak timing and lateral repositioning over increasing oxytocin. No fixes required — no clinical, arithmetic, or bilingual-parity defects found; every glossary term and rationale checked bilingual.

Verification: `validate-bank` clean on all 3 raw files; `normalize-raw-bank` reported 0 structural changes on all 3; `promote` staged 6+6+6 (only pre-existing advisory `ordered_response`/`template_repetition` distributional warnings, n too small to fail); `npm run audit` **GATE PASSED** before and after consolidation (Tier 0/1 all pass; 2446 IDs globally unique; only pre-existing advisory distributional warnings, no new finding class); `consolidate -- --dry-run` confirmed route to `gpt-canonical.json`; `consolidate` merged 540 → 546 → 552 → 558; `validate-bank -- banks/*.json` passed on all 13 bundled banks; `census` regenerated (1725 top-level / 721 embedded / 196 visuals); `npm run build` green. Consumed raw drafts deleted from `banks/banks-raw/`.

### 2026-07-14 — U11 `io_trend` §11 proof batch (4 items → visual-canonical.json, 53→57)

Status: `content-reviewed` and promoted. Raw draft `visual-iotrend-2026-07-14.json`, authored by GPT-5.6 Sol under the V3 two-pass protocol (`Archive/root-specs-2026-07-18/IO-TREND-PROOF-BATCH-BRIEF-2026-07-13-V3-PRODUCER-GPT56SOL.md` / `Archive/root-specs-2026-07-18/IO-TREND-PROOF-BATCH-KEY-REVEAL-2026-07-13-V3-ARCHITECT-ONLY.md`). Item mix: 1 `select_all` (`iot_hf_ckd_declining_output`), 2 `multiple_choice` matched pair (`iot_furosemide_late_partial_reversal`, `iot_furosemide_positive_to_negative_crossover`), 1 `matrix` (`iot_fluid_challenge_output_divergence`). This is the executable proof batch for the `io_trend` kind: each item is only valid if collapsing its series to `final_cumulative_net_ml` changes the answer.

**Two-pass protocol worked as designed, one layer up.** Sol's blind Pass 1 flagged that the architect's own intended Frame 3 key ("essentially unchanged" output) understated a genuine monotonic decline; the architect revised the key before Pass 2 rather than defending it (see KEY-REVEAL doc's 2026-07-14 revision note). Content review confirmed: no leaked headings/shape language anywhere, no management-action leakage into stems/options/rationale (all four frames correctly reframed as trend-interpretation, not action, per the V2→V3 fix), context lines byte-identical to the brief's §4 verbatim strings, and the Frame 2/4 matched pair uses an identical bilingual option set differing only in the keyed letter. All `derived_values_keyed` (interval net, cumulative net, final net, crossover index) reverified by hand against the brief's fixed tables — zero drift. Both source strings copied verbatim and routed correctly per frame (NICE CG174 for Frames 1/3, DailyMed furosemide monograph for Frames 2/4).

**Mechanical gate found 100% schema non-conformance on arrival** — none of the four items passed `validate-bank`: `visual.intakeMl`/`outputMl` parallel arrays instead of `visual.intervals: [{intakeMl,outputMl}]`; flat `rationale.en/zh` instead of `rationale.correct.en/zh`; `options[].text.en/zh` instead of flattened `options[].en/zh`; `correctAnswer`/`correctAnswers` instead of `correct` (array of ids, or `[{rowId,columnIds}]` for matrix); `category`/`topic`/`difficulty`/`testTakingStrategy`/`glossary` absent on all four items; envelope `meta` carried non-schema tracking keys (`batch`/`producer`/`authoredDate`). Root cause: V3's session-hygiene hardening (barring Sol from repo access, and marking `NCLEX-Question-Schema.md` "not needed by you") cut off the only doc specifying field names, and the brief itself never included a worked full-item example — only the `meta` JSONC extension block and interval tables. Recommendation relayed to the architect: add one minimal dummy-content worked example to future producer briefs; it costs nothing on session hygiene (no clinical signal) and would have prevented every mechanical defect below.

**Claude-authored scaffolding (new content, not Pass-1-verified — flagged here for visibility):** `category`/`topic`/`difficulty` assigned by precedent against existing `io_record`/`lab_trend`/`vitals_trend` fluid-balance and furosemide items already in the canonical banks (Frame 1: Physiological Adaptation / Fluid and Electrolyte Balance / medium; Frames 2 & 4: Pharmacological and Parenteral Therapies / Diuretic Therapy / hard; Frame 3: Physiological Adaptation / Renal & Gastrointestinal Disorders / hard). `testTakingStrategy`, `glossary` (2 terms/item), and `rationale.byChoice` (one correct/incorrect explanation per option, required by schema for option-type items) were authored fresh per item, derived directly from each item's own fixed dataset and already-reviewed rationale — no new clinical claims introduced. `matrix.selectionMode: "single_per_row"` added (each row picks exactly one of supported/not-supported).

Verification: `validate-bank` clean after remap; `test-visuals` io-trend suite passed; canonical `visual-canonical.json` `meta.schemaVersion` deliberately bumped 1.7 → 2.0 (io_trend's authoring target) before consolidation, per the version-gate guard; `promote` staged 4 (only the pre-existing advisory `select_all`/`correct_count_distribution` finding, n=1, non-blocking); `consolidate` merged 53 → 57; `npm run audit` **GATE PASSED** (Tier 0/1 all pass; 2450 IDs globally unique; 4-opt MC χ²=0.288, n=455; only pre-existing advisory distributional warnings, no new finding class); `census` regenerated (1729 top-level / 721 embedded / 200 visuals); `npm run build` green. Raw draft deleted from `banks/banks-raw/`.

### 2026-07-15 — GPT-5.6 Sol standalone format-gap batch (16 items → gpt-canonical.json, 558→574)

Status: `content-reviewed` and promoted. Raw draft `gpt-production-standalone-format-gap-batch-2026-07-14.json`, the first standalone (non-case, non-visual) batch from the GPT-5.6 Sol producer, filling underrepresented item-type coverage: 5 `bowtie`, 4 `highlight`, 4 `fill_in_blank`, 3 `ordered_response`. Topics: panic-level anxiety therapeutic communication, alcohol withdrawal delirium, post-ECT recovery and pre-ECT checklist, severe OHSS, accidental tracheostomy decannulation, burn inhalation-injury cues, oxytocin-induced uterine tachysystole with late decelerations, blood-transfusion refusal/autonomy, reflection technique, COWS opioid-withdrawal scale, SIADH after subarachnoid hemorrhage, direct suicide-risk screening, hyperkalemia treatment sequencing, dry-chemical burn decontamination sequencing, toddler choking algorithm.

**Schema-clean on arrival.** `validate-bank` and `normalize-raw-bank` both passed with zero changes needed; all `category`/`ngnSkill` enum values valid; no ID collisions against existing banks. Content review found no clinical, arithmetic, or sequencing defects — every ordered_response sequence, protocol reference, and rationale checked against its cited source (ASAM alcohol-withdrawal guideline, ABA inhalation-injury criteria, ASRM OHSS guideline, UK Kidney Assoc hyperkalemia sequence, AHA/Red Cross toddler-choking algorithm, ANA autonomy principles, NIDA COWS, StatPearls SIADH/ECT); bilingual parity intact on spot-check.

**Topic-vocabulary governance gap found and resolved before promotion** (not a schema blocker — `question.topic` is schema-free-text; this is project-level canonical-vocabulary hygiene per `TOPIC-VOCABULARY-DECISIONS.md`). 4 of 16 items carried topics outside the canonical set. Litigated against actual live-bank counts, not the producer's own framing of them — full reasoning and the GPT-proposed-and-partly-declined disposition are recorded in `TOPIC-VOCABULARY-DECISIONS.md` § "GPT-5.6 Sol format-gap batch review (Jul 15)". Resolution: added `Intrapartum Fetal Monitoring` as a new canonical STRICT `Reduction of Risk Potential` topic (backed by 8 pre-existing consistent items and a dedicated `fetal_monitoring` visual kind) and migrated those 8 legacy lowercase rows to the canonical casing via `cleanup-topic-metadata.ts --allow-canonical` (which also swept 18 pre-existing already-approved exact aliases it doesn't allow scoping around — caregiver-strain casing, Restraint Safety, Airborne Precautions, Postoperative Complications); retagged the tracheostomy item to the existing `Respiratory & Infectious Disorders` topic rather than minting a scenario-specific one; recategorized the two Burn Management items from Reduction of Risk Potential to Physiological Adaptation, matching the topic's STRICT license and a standing Gemini-pass precedent, rather than widening the topic's license on unaudited historical drift (a GPT-proposed SHARED license was declined; deferred as an open question with a scoped audit spec — see `TOPIC-VOCABULARY-DECISIONS.md`). No stem/answer/rationale/difficulty/`ngnSkill` changed by any of this — metadata-only, so the prior clinical review stands without a re-review.

Verification: `validate-bank` and `normalize-raw-bank` clean after the metadata patch; `test:topic-vocabulary` passed (50 canonical topics, 114 aliases); `validate-bank -- banks/claude-canonical.json banks/gemini-canonical.json banks/gpt-canonical.json` passed after the topic migration write; `promote` staged 16; `npm run audit` **GATE PASSED** (Tier 0/1 all pass; 2450 IDs globally unique; 4-opt MC χ²=0.288, n=455; only pre-existing advisory distributional warnings — visual-canonical select_all `correct_count_distribution`, n=11 — no new finding class); `consolidate -- --dry-run` confirmed route to `gpt-canonical.json`; `consolidate` merged 558 → 574; `validate-bank -- banks/*.json` passed on all 13 bundled banks; `census` regenerated (1745 top-level / 721 embedded / 200 visuals); `npm run build` green. Raw draft deleted from `banks/banks-raw/`.

### 2026-07-16 — GPT MOC/SIC + Coverage Balance batches 2 and 3 (54 items → gpt-canonical.json, 574→628)

Status: `content-reviewed` and promoted. Three standalone (non-case, non-visual) GPT batches, each 18 items, commissioned to close Management of Care / Safety and Infection Control / Pharmacological and Parenteral Therapies / Reduction of Risk Potential gaps: `gpt-mocsic-coverage-batch-2026-07-15.json` (Client Advocacy, Conflict Resolution, Confidentiality & HIPAA, PPE & Sterile Technique, Standard Precautions & Hygiene, Disaster & Emergency Preparedness), `gpt-balance2-coverage-batch-2026-07-15.json` (Client Advocacy, Confidentiality & HIPAA, Conflict Resolution, Discharge Planning & Handoff, Psychotropic Medications, Parenteral Nutrition, Cardiovascular & Endocrine Medications, Disaster & Emergency Preparedness, PPE & Sterile Technique, Standard Precautions & Hygiene, Intrapartum Fetal Monitoring, ABG & Acid-Base Interpretation), `gpt-balance3-coverage-batch-2026-07-16.json` (Discharge Planning & Handoff, Client Advocacy, Confidentiality & HIPAA, Conflict Resolution, Dosage Calculations, Anticoagulant Therapy, Psychotropic Medications, Parenteral Nutrition, Disaster & Emergency Preparedness, PPE & Sterile Technique, Standard Precautions & Hygiene, Perioperative Care, Procedural Complications & Dialysis, Intrapartum Fetal Monitoring). Item-type mix across all three: bowtie, highlight, matrix, select_all, fill_in_blank, dropdown_cloze, ordered_response — no visual (`itemType` visual) items in this set, so the five-gate visual workflow does not apply.

The three raw drafts arrived already carrying a completed pre-checker pass (see `PROJECT-HISTORY.md` "Raw Gate Preparation" entries and `scripts/patches/2026-07-15-gpt-mocsic-final-review.ts`, `scripts/patches/2026-07-15-gpt-balance2-final-review.ts`, `scripts/patches/2026-07-16-gpt-balance3-final-review.ts`, the declarative records of those transformations). This entry is the independent Claude final content review + promotion required before the content counts as reviewed study material. Full read of all 54 items: every ordered_response/bowtie sequence checked against its cited inline facility policy or source (ANA Code of Ethics, ADA/DOJ effective-communication and accessibility guidance, HHS HIPAA Privacy/Security Rule provisions incl. 45 CFR 164.512/164.524/164.526/164.308, OSHA respiratory-protection and bloodborne-pathogens standards, CDC core infection-prevention/measles/injection-safety guidance, AHRQ TeamSTEPPS tools, ASH sickle-cell pain guideline, DailyMed labeling for lamotrigine/linezolid/sertraline/empagliflozin/doxorubicin/enoxaparin/olanzapine/SMOFlipid, ASA neuromuscular-blockade monitoring guideline, NICE perioperative hypothermia guideline, KDOQI dialysis-access ischemia guideline, ACOG intraamniotic-infection guidance, ASPR TRACIE evacuation/utility-failure references); the doxorubicin BSA arithmetic (150 mg ÷ 1.72 m² = 87.2 mg/m², correctly keyed above the 60–75 mg/m² protocol range) independently recomputed and confirmed. No unsafe or ambiguous clinical claims, no keyed-answer inversions, no bilingual-parity gaps found.

**Filename routing fix.** All three raw files arrived named with an underscore after `gpt` (`gpt_mocsic_...`, `gpt_balance2_...`, `gpt_balance3_...`), which does not match the `gpt-` (hyphen) prefix in `CANONICAL_PREFIXES` (`lib/canonical-routing.ts`) that every prior GPT-authored standalone batch uses. `consolidate --dry-run` correctly refused to route on the underscored names. Renamed both the `banks/banks-raw/` and freshly-promoted `banks/_promoted/` copies to the hyphenated convention (`gpt-mocsic-coverage-batch-2026-07-15.json`, `gpt-balance2-coverage-batch-2026-07-15.json`, `gpt-balance3-coverage-batch-2026-07-16.json`) before re-running the gate; question `id` values (which already used the `gpt_*` prefix family and drove no routing decision) were left untouched. No content changed by the rename.

**Post-consolidation audit fix.** After merge, `audit:references` flagged a positional-language hazard on `gpt_balance3_2026_07_16_fib_confidentiality_hipaa_04`'s `rationale.byChoice[0].zh` — a false positive from the `\([A-Da-d]\)` hazard pattern matching the `(b)` in an inline-repeated `45 CFR § 164.524(b)(2)(i)` citation, not an actual option-letter reference. No other item in any canonical bank repeats a CFR subsection citation inside rationale text (the citation lives in `meta.source` everywhere else), so this was the one outlier. Applied `scripts/patches/2026-07-16-gpt-balance3-cfr-citation-hazard-fix.ts` via `patch-raw --allow-canonical` to drop the inline `(b)(2)(i)` citation from both `en` and `zh` byChoice rationale, matching the established sibling-item style; `meta.source` remains the sole holder of the exact pin cite. No answer key, stem, or clinical claim changed.

Verification: `normalize-raw-bank` on all three raw files — 0 structural changes; `promote` staged 18+18+18; `npm run audit` **GATE PASSED** after the rename and the CFR-citation patch (Tier 0/1 all pass; 2520 IDs globally unique; 4-opt MC χ²=0.288, n=455; only the pre-existing advisory distributional warning — visual-canonical select_all `correct_count_distribution`, n=11 — no new finding class); `consolidate -- --dry-run` confirmed route to `gpt-canonical.json` for all three; `consolidate` merged sequentially 574 → 592 → 610 → 628; `validate-bank -- banks/*.json` passed on all 13 bundled banks; `test:topic-vocabulary` passed (50 canonical topics, 114 aliases, no new topic outside the canonical set); `npx tsc -b --pretty false` clean; `census` regenerated (1799 top-level / 721 embedded / 200 visuals); `census:check` confirmed up to date; `npm run build` green. All three raw drafts deleted from `banks/banks-raw/` (now empty).

### 2026-07-16 — Burn Management 42-row metadata reconciliation and SHARED license

Status: `independently-adjudicated` and applied. The architect review artifact expanded the original
29-item exact-topic worklist to 42 candidates by including six embedded case leaves, six off-canonical
topic-drift items, and one semantic counterexample. Gemini independently reviewed the population;
the gate seat then re-read all 42 live stems, keys, rationales, and case context against the verified
official NCSBN 2026 Appendix A pages. Final gate disposition: 40 architect/Gemini routes accepted,
row 23 held for removal/quarantine as a renderer-smoke-style non-nursing item, and row 34 revised to
PA / `Cardiovascular Disorders` because its three keyed rows span burn, septic, and cardiogenic shock.

Applied 27 metadata corrections across `banks/burn-canonical.json`,
`banks/gemini-canonical.json`, `banks/gpt-canonical.json`, and
`banks/hard-cases-canonical.json`. The deterministic producer-seat applicator is
`Archive/burn-management-topic-audit-2026-07-16/Gemini-apply-manifest.ts`; the gate override for row
34 was applied with
`Archive/burn-management-topic-audit-2026-07-16/2026-07-16-burn-gate-row34-topic-reroute.ts`
through `patch-raw --allow-canonical`.
No stem, option, answer key, rationale, clinical claim, visual data, or derived value changed. Row 23
was deliberately left untouched pending a separate removal/quarantine decision.

`Burn Management` is now SHARED across Pharmacological and Parenteral Therapies, Reduction of Risk
Potential, and Physiological Adaptation. After route-outs and the hold, its 36 exact-topic items are
Pharm 17 / RRP 8 / PA 11. The durable keyed-construct boundary and all route-outs are recorded in
`TOPIC-VOCABULARY-DECISIONS.md` and
`Archive/burn-management-topic-audit-2026-07-16/BURN-MANAGEMENT-TOPIC-AUDIT-GATE-HANDOFF-2026-07-16.md`.

Verification: `validate-bank` passed all 13 bundled banks; `npm run audit` **GATE PASSED** (2520
globally unique IDs; only the pre-existing advisory non-MCQ distribution warning); topic vocabulary,
migration-guard, residual-proposal, and residual-rerun tests passed; `test-visuals` passed including
burn-map self-check/conformance/parity; `npx tsc -b --pretty false` passed; census regenerated at
1799 top-level / 721 embedded / 200 visuals and `census:check` passed; production build passed.

### 2026-07-16 — Architect-ratified row-23 retirement (`gpt-canonical.json`, 628→627)

Status: `retired-from-delivery`. Following architect ratification of the independent Burn Management
gate, removed `gpt_visual_smoke_2026_06_12_matrix_burn_regions_03` from learner-facing canonical
content. The schema-valid matrix tested only whether named regions were visibly shaded; it did not
test TBSA computation, assessment interpretation, or nursing judgment. No metadata reroute was
performed, and the retirement does not change the retained 36-item Burn Management rollup (Pharm 17
/ RRP 8 / PA 11).

Preservation and application: before removal, the exact question object was written to the
non-bundled archive
`Archive/retired-bank-items-2026-07-16/gpt_visual_smoke_2026_06_12_matrix_burn_regions_03.json`.
Its recorded and independently recomputed payload SHA-256 is
`312dd633059f1a33e064e118ca204c59d1666e2780bd1c6443d09154fa36daa0`. The deterministic applicator
`Archive/burn-management-topic-audit-2026-07-16/2026-07-16-retire-burn-region-smoke-item.ts` used
the canonical-mode `removeQuestion`
primitive, recomputed `meta.count` from 628 to 627, and made no change to any retained bank item.
Also corrected the stale primary `Burn Management` row in `TOPIC-VOCABULARY-DECISIONS.md` from
STRICT to the already-executable SHARED Pharm / RRP / PA license.

Verification: the retired ID is absent from every bundled top-level bank; the archive payload hash
round-trip passed; recursive exact-topic recount remains Pharm 17 / RRP 8 / PA 11; `validate-bank`
passed all 13 bundled banks; `npm run audit` **GATE PASSED** with all 2,519 bundled IDs globally unique
and only the pre-existing advisory distribution warning; topic-vocabulary, migration-guard,
residual-proposal, and residual-rerun tests passed; `test-visuals` passed including burn-map
self-check/conformance/parity; `npx tsc -b --pretty false` passed; topic dry-run artifacts were
regenerated; coverage report is 1,798 total questions / 199 visuals / 10 burn maps; census regenerated
at 1,798 top-level / 721 embedded / 199 visuals and `census:check` passed; production build passed.

### 2026-07-16 — IV-fluid taxonomy, Safety label, and substance terminology cleanup

Status: `architect-ratified metadata migration`. Added the STRICT Pharmacological and Parenteral
Therapies topic `IV Fluid Calculations` and applied the exact nine-item audit manifest: six topic-only
corrections and three category-plus-topic corrections, including the embedded
`sepsis_pneumonia_fluid_calc` leaf. The separate `gemini_jun05_b_fib_fluid_03` residual was not counted
in the nine; its keyed generic intake/output net-balance construct moved to Basic Care and Comfort /
`Nutritional & Fluid Support`. Burn Management remained closed and its retained 36-item population was
not re-adjudicated.

The separate quiet migration renamed the controlled category `Safety and Infection Control` to
`Safety and Infection Prevention and Control` across the enum, all 291 canonical-bank category fields,
active generation/schema documentation, topic licenses, and generated reports. The 13% category
weight, semantics, and population were unchanged. Legacy uploaded banks are normalized before
validation; existing stored uploads and translation-reveal events are normalized on read. Finally,
the two identified live English `substance abuse` strings in `gemini_b3_02` and `gemini_b3_10` were
changed to `substance misuse`; Chinese wording, keys, and clinical claims were unchanged.

Verification: `validate-bank` passed all 13 bundled banks and the current raw balance-5 draft;
`npm run audit` passed Tier 0/1 with 2,519 globally unique IDs and report-only topic-license plus the
pre-existing non-MCQ distribution advisories; topic vocabulary, topic migration guards, residual
proposal/rerun, recursive population, topic-license, IV-manifest, schema-bank, translation-telemetry,
storage-migration, and coverage-report tests passed; `npx tsc -b --pretty false` passed. Census and
coverage artifacts were regenerated at 1,798 top-level records, 143 case containers, 721 embedded
parts, and 2,376 scored leaves; Safety remains 228 top-level / 277 scored leaves, while
`IV Fluid Calculations` is 8 top-level / 9 scored leaves. `census:check` and the production build passed.

### 2026-07-16 — GPT Scored-Format Batch 7 promotion (`gpt-canonical.json`, 681→698)

Status: `promoted`. Independent review (Claude, producer≠checker against GPT's own self-review pass)
of all 18 Batch 7 candidates across the three raw files (`gpt-format7a-fib-2026-07-16.json`,
`gpt-format7b-ordered-2026-07-16.json`, `gpt-format7c-bowtie-highlight-2026-07-16.json`). Independently
recomputed all six fill-in-the-blank keys from first principles against the supplied equations/tables
(corrected sodium 136 mEq/L, effective osmolality 344 mOsm/kg, CURB65 4, renal SOFA component 3, PRBC
rates 100 and 131 mL/hr) — all matched the stored keys. Verified the five ordered-response `correct`
arrays are full permutations of their `options` ids. Verified both bowtie items' 1/2/2 key structure
and both highlight items' bounded correct sets against their stems. Read every bilingual pair inline;
found no parity gaps. Cross-checked all cited guideline sources (Endotext, ADA Standards of Care 2026,
NICE NG250, Surviving Sepsis Campaign 2026, Sepsis-3, ASAM AWM 2020, ASPEN PN Care Pathway, AABB
Circular of Information, ABA burn-care guidelines) against the tested clinical decisions; no
inaccuracies found. Checked all 18 raw IDs against every canonical bank; no collisions.

Confirmed GPT's own held-item finding: `gpt_format7b_dry_chemical_skin_decontamination` materially
duplicates two already-bundled ordered-response items — `gpt_fmtgap_2026_07_14_or_dry_chemical_burn_15`
(`banks/gpt-canonical.json`) and `gemini_b4_06` (`banks/gemini-canonical.json`) — all three test the
identical PPE → remove clothing → brush powder → irrigate → reassess dry-chemical decontamination
sequence with only cosmetic stem variation. Adjudicated as a confirmed duplicate (not a replace
candidate) and dropped rather than promoted. Because `banks/banks-raw/` is gitignored and has no git
provenance, the exact payload was preserved before the drop at
`Archive/retired-bank-items-2026-07-16/gpt_format7b_dry_chemical_skin_decontamination.json`
(`payloadSha256` `1e88e6f522627a1e2708154738a67580a5d521f5c014238b102569694eb7e86f`, method
`sha256(JSON.stringify(question, null, 2))`). The drop itself was applied via the raw-scoped
`removeQuestion` primitive in `scripts/patches/2026-07-16-gpt-format7b-drop-duplicate.ts`
(`gpt-format7b-ordered-2026-07-16.json` 6→5), leaving the other 17 items unchanged. The Batch 7C
producer-side source-pin corrections recorded in
`scripts/patches/2026-07-16-gpt-format7c-final-review.ts` (mislabeled ADA hypoglycemia section;
current Surviving Sepsis Campaign 2026 guideline links for both sepsis items) were already baked into
the raw file at review time and are unchanged by this promotion.

Promoted the resulting 17 items (6 fill-in-blank + 5 ordered-response + 6 bowtie/highlight) via
`npm run promote` → `npm run consolidate`: `gpt-format7a-fib-2026-07-16.json` (+6),
`gpt-format7b-ordered-2026-07-16.json` (+5), `gpt-format7c-bowtie-highlight-2026-07-16.json` (+6) all
routed into `gpt-canonical.json`, 681→698. No metadata reroute beyond standard consolidation.

Verification: `validate-bank` passed all three raw files pre-promotion with zero normalization drift;
`npm run audit` **GATE PASSED** post-consolidation with all 2,590 bundled IDs globally unique (13 bank
files) and only the pre-existing advisory non-MCQ distributional warning on unrelated
`visual-canonical` select_all items; `test:grading`, `test:highlight`, `test:bowtie`, and
`test:schema-bank` passed both pre- and post-consolidation; `npx tsc -b` passed; census regenerated at
1,869 session units / 2,447 scored leaves / 199 visual artifacts and `census:check` passed; production
build passed. The three raw drafts remain in `banks/banks-raw/` pending this ledger update, per
`audit:integrity`'s draft-retention contract.

### 2026-07-19 — GPT Direct-Case Pilot C/D promotion (`gpt-canonical.json`, 769→771)

Status: `promoted`. Pilot Cases C (`gpt-direct-case-pilot-case-c-2026-07-19.json`, intrapartum fetal
monitoring/CTG) and D (`gpt-direct-case-pilot-case-d-2026-07-19.json`, acute asthma/serial ABGs) were
authored against `GPT-DIRECT-CASE-PRODUCER-CONTRACT-2026-07-19.md`. Codex ran the checker pass required
by that contract (normalization, `validate-bank`, stage-reference/collision review) and held both for
repair rather than clearing them; Claude independently re-derived every blocking finding from the raw
JSON and the contract text before repairing, rather than accepting the checker report at face value.

Confirmed findings — Case C: (1) reverse leakage into Part 4 — the 10:30 stage narrative stated the
team reassessed "after continued observation," directly stating Part 4's keyed dd2 action (continue
CTG, assess sustained improvement), which the contract's §6 non-linear-navigation clause makes a live
risk, not a theoretical one; Part 5 option D separately leaked Part 4's dd1 classification by naming
the event "an acceleration ... after stimulation." (2) Baseline-terminology drift — the 10:09 exhibit
labeled an instantaneous point value "a baseline of 150/min" and folded "the next 5 minutes" of
observation into an "immediate response" exhibit, while the 10:30 exhibit called a range "145 to
150/min" the baseline, both inconsistent with the case's own glossary definition of baseline as a
value over a stable observation period. (3) The producer receipt's file-size claim (28,964 bytes) was
wrong; actual file size was 40,607 bytes (verified via `ls -la`, not corrected in-file since it was a
chat-receipt claim, not stored data).

Confirmed findings — Case D: (1) The 10:15 reassessment reported SpO₂ 97% after an oxygen increase
with no titration, described as "protocol-directed" care; GINA's stated adult target ceiling on
supplemental oxygen is 95% (verified via web search against the GINA guideline, not 96% as the
checker's report stated), so the untitrated 97% conflicted with guidance. (2) Part 5's matrix
rationale asserted specific comparability rules (no positive-pressure ventilation preserves PaCO₂/pH
comparability; increased oxygen means PaO₂/SpO₂ improvement can't establish improved gas exchange) that
the cited GINA pages support only in general terms (controlled oxygen, reassessment, ABGs, PEF), not as
an exact stated rule — a source-scope gap under the contract's §8 criterion-transcription rule.

Repairs applied via the raw-scoped `patch-raw` engine (load → mutate → re-serialize, no hand-edited
JSON): `scripts/patches/2026-07-19-gpt-casepilot-case-c-final-review.ts` (12 ops — reworded the leaking
10:30 narrative and Part 5 option D/rationale without collapsing either part's construct; fixed the
10:09/10:30 exhibits to keep one genuinely immediate response and one determined baseline value; also
softened Part 2's stem from "increase concern" to "contribute to current concern" since ongoing
oxytocin was already present at the 09:00 baseline, not newly arising) and
`scripts/patches/2026-07-19-gpt-casepilot-case-d-final-review.ts` (3 ops — retitrated the 10:15 oxygen
exhibit to a target-consistent SpO₂ 95% / PaO₂ 80 mm Hg pairing; added an exact additional source,
Respiratory Therapy Zone's ABG Oxygenation Interpretation article on "corrected hypoxemia" under
supplemental oxygen, alongside the existing GINA citation for Part 5's `meta.source`). Both raw files
passed `normalize-raw-bank` with zero structural drift and `validate-bank` after patching.

A post-consolidation `audit:topic-license` pass surfaced one additional pre-existing finding not
raised by either the checker or the initial repair pass: Case D's Part 4
(`gpt_casepilot_2026_07_19_d_part_4_order_safety`, a medication-order-safety SATA item) was authored
with topic "Respiratory & Infectious Disorders," which `src/topics.ts` strictly licenses only under
category "Physiological Adaptation," while the part declares category "Pharmacological and Parenteral
Therapies." Retopicked (not recategorized) to "Medication Safety & Admin" — licensed for
"Pharmacological and Parenteral Therapies" and a better content match for a part that tests clarifying
IV aminophylline, sedation, and routine-antibiotic orders — via
`scripts/patches/2026-07-19-case-d-part4-topic-license.ts`, applied in canonical mode directly to
`gpt-canonical.json` after consolidation.

Promoted via `npm run promote` → `npm run consolidate`: both cases routed into `gpt-canonical.json`,
769→770→771.

Verification: `validate-bank` passed both raw files pre-promotion with zero normalization drift;
`npm run audit` **GATE PASSED** post-consolidation and post-topic-fix, with all 2,673 bundled IDs
globally unique across 13 bank files, `audit:stage-refs` resolving all embedded case-study stage
references (including both cases' 5/5 `answerableAfterStageId` anchors, manually re-verified since no
raw-mode anchor linter exists yet per the producer contract's §12 acknowledgment), and
`audit:topic-license` clean after the Part 4 retopic; only the pre-existing advisory non-MCQ
distributional warning on unrelated `visual-canonical` select_all items remained. Census regenerated at
1,942 session units / 2,528 scored leaves / 199 visual artifacts; `census:check` and the production
build passed. The two raw drafts remain in `banks/banks-raw/` pending this ledger update, per
`audit:integrity`'s draft-retention contract, and will be deleted next.

### 2026-07-21 — GPT July 15–16 construct-disposition removal (`gpt-canonical.json`, 771→721)

Status: `retired-and-repair-quarantined`. The owner accepted the complete disposition from the
108-item outer-ring construct audit: 58 KEEP, 13 FIX, and 37 RETIRE. The 37 retired questions were
removed from delivery and preserved at
`Archive/gpt-july16-construct-dispositions-2026-07-21/retired-items.json`; the 13 FIX questions were
removed from delivery and preserved for repair/adjudication at
`Archive/gpt-july16-construct-dispositions-2026-07-21/quarantined-fix-items.json`. They may return only
through a separate producer/checker repair and the normal promotion pipeline. The archive manifest
records source-bank and payload hashes.

Applied the declarative 50-ID manifest via
`scripts/patches/2026-07-21-gpt-july16-construct-dispositions.ts`, reducing
`banks/gpt-canonical.json` from 771 to 721 questions and updating `meta.count`. The source bank SHA-256
was `61664a6bef854ec8d7a3a0113779a4773135724aabfdec65b970b7ac6464c5d2`; the resulting bank SHA-256 is
`2a3bb79809e1407e8c915965e6212898c58dc721ceb54de701e5e2b374e0e389`.
`audit/july16-coverage-construct-audit-2026-07-21/post-removal-verification.json` proves that all 37
retired and 13 quarantined IDs are absent, all 721 retained question payload hashes are unchanged,
and retained order is unchanged.

The exact-removal coverage analysis found 14 affected category-topic pairs but zero pairs reduced to
zero, and the post-removal 13-bank population retains operational capacity in every category for a
50-question session. Therefore no immediate replacements were generated for the 32
replacement-conditional retirements. This is a coverage decision, not a claim that the generated
forward content-priority list is empty.

Verification: all 13 bundled banks passed `validate-bank`; `npm run audit` passed its gates with the
expected no-raw-draft integrity notice and pre-existing stage-reference advisory; grading, highlight,
bowtie, schema-bank, topic-vocabulary, and topic-license regressions passed; TypeScript passed; census
and coverage artifacts regenerated at 1,892 session units / 2,478 scored leaves / 199 visual
artifacts; `census:check`, production build, and `git diff --check` passed.

### 2026-08-29 — Campaign 16 Phase D combined failing bow-tie repair

Status: `reviewed-canonical-correction`. The Phase D paired/unpaired roster was repaired in place after
the exact future payloads cleared the owner-authorized independent checker at
`audit/campaign-16-phase-d-check-2026-08-29-r2-retry-1/` with
`CAMPAIGN16_PHASE_D_CONTENT_READY` and 12/12 `PASS_STANDALONE` dispositions. Paired provenance is the
frozen 2026-08-23 standalone bow-tie answerability census (`report.md` and `adjudication.jsonl`); the
unpaired exercise-associated hypoglycemia provenance is the Phase C r5 adjudication plus the owner
disposition preserved in `audit/campaign-16-phase-c-closeout-2026-08-28-r6/owner-adjudication.md`.

Reviewed target IDs (12):

- `gpt_case_caregiver_role_strain_dementia_01_bowtie`
- `gpt_case_infection_control_clustered_care_01_bowtie`
- `gpt_case_acute_hemolytic_transfusion_reaction_01_bowtie`
- `gpt_case_client_advocacy_refusal_01_bowtie`
- `gpt_case_lateral_incivility_01_bowtie`
- `gpt_case_mass_casualty_start_triage_01_bowtie`
- `gpt_case_gbs_respiratory_compromise_01_bowtie`
- `gpt_case_hipaa_disclosure_breach_01_bowtie`
- `gpt_case_neutropenic_fever_nadir_01_bowtie`
- `gpt_case_unsafe_premature_discharge_01_bowtie`
- `gpt_pph_2026_06_16_case_01_bowtie`
- `gpt_format7c_exercise_hypoglycemia_bowtie`

Applied `scripts/patches/2026-08-29-campaign16-phase-d-bowtie-repair.ts` for the recorded reason
“Campaign 16 Phase D: independently reviewed construct-preserving repair of 12 standalone bow-tie
premise defects”: 225 exact declarative field operations (201 in `banks/gpt-canonical.json`, 24 in
`banks/hard-cases-canonical.json`). The patch preserved all IDs, categories, topics, difficulties,
item types, NGN skills, token IDs/order, keyed selections, 3/4/4 response shape, 1/2/2 scoring
cardinality, and the tested constructs; P26 non-authorized-field preservation passed 12/12. Direct
English/Simplified-Chinese inspection passed for every changed learner-facing field. All repairs were
premise-neutral except the GBS IVIG safety qualifier, which the independent checker accepted against
the FDA-approved GAMMAGARD LIQUID prescribing information recorded in the repair manifest.

Verification: the live candidate hashes matched the checker-frozen after-payload hashes 12/12;
38/38 prior-`PASS_STANDALONE` controls, 11/11 companions, and all non-target record payloads/order were
unchanged. The pre-write dry run and post-write zero-write idempotency check passed. Explicit
`validate-bank -- banks/*.json`, unknown-key scan, aggregate audit, bow-tie, grading, schema-bank,
authorial-constraint and producer-vocabulary regressions, TypeScript, `census:check`, production build,
and `git diff --check` all exited 0; census artifacts were not regenerated. Full receipts are under
`audit/campaign-16-phase-d-bowtie-repair-2026-08-29-r2/`.


## Campaign 16 Phase E R4 — checked boundary repair (2026-09-10 commission; post-freeze execution 2026-09-11 UTC)

Local deterministic repair applied under [R4](scratch/CAMPAIGN-16-PHASE-E-451-BOUNDARY-REPAIR-WORK-ORDER-2026-09-09-R4.md), SHA-256 `8cd476c23f2b6cadb07ae8115fd675fbbfc3f60acb46d7a521d5d1da30b2558b`. Evidence: [commission receipt](audit/campaign-16-anchor-boundary-repair-2026-09-09-r1/closeout.md). Publication and acceptance remain pending; no Git mutation is part of this commission.

Producer **Codex / GPT-6 Astra**, with the producing-team contributions disclosed in `producer-method.md` and `evidence/producer-delegation.json`; independent content checker **Claude Code / Claude Opus 5**. Both completed all 451 rows across 93 parents in the frozen 27 parent-whole packets. All checker packets were frozen blind before unblinding. Producer freeze SHA-256 `151c1327a5d9fa4decf9897200f2d336e55cea31d0f978317a7653c5c4193e4a`; checker freeze SHA-256 `f506178017ce44c6b4429d2125e2542ad89eb56565c4fab82dece08b32b5ba43`.

Literal E.1 acceptance was deterministic: only identical baseline or stage judgments with both HIGH and both PARALLEL were patchable. No third semantic adjudication occurred. All three checker MEDIUM rows and its explicit EXCEPTION remained exceptions. Accounting: **451 = 369 repairedBaseline + 16 repairedStage + 66 exceptions**. Only the 385-row repaired subset is structurally closed; 66 explicit pure-omission exceptions remain fail-open.

| Bank | Baseline | Stage | Exception | Opening schema | Final schema |
|---|---:|---:|---:|---|---|
| `banks/claude-canonical.json` | 46 | 5 | 7 | 2.0 | 2.1 |
| `banks/gemini-canonical.json` | 38 | 2 | 6 | 2.0 | 2.1 |
| `banks/gpt-canonical.json` | 201 | 7 | 35 | 2.0 | 2.1 |
| `banks/hard-cases-canonical.json` | 84 | 2 | 18 | 1.8 | 2.1 |

Each bank receives accepted typed baseline and therefore its exact envelope version bump was authorized. The commission-specific serializer tool passed its synthetic self-tests and validated an atomic one-field metadata change with full parsed equality after version restoration. Each bump preceded one canonical P15 patch for that bank: 51, 40, 208, and 86 exact `setValue` operations respectively. No raw/staging question file was produced, promoted, consolidated, or deleted: this is the explicitly authorized P15 in-place correction path.

| Bank | Opening SHA-256 | Final SHA-256 |
|---|---|---|
| `banks/claude-canonical.json` | `25f53ded1ac21da4ca9d211040c3f6110ebee38d72ba41d0fc64fe358ba73b71` | `9777aaad1f40ad7be449a7399e7d3706060a6a8e19d5d54909d121ab8480c69e` |
| `banks/gemini-canonical.json` | `3dc416a4652f5f5712219dde7de87b92f0697fac953750b8abb8fc0dbb976bb6` | `fd98f560f93851c82b6c691aeeb3f3897aee3c2bf7a9268d973a0c7c7fff2901` |
| `banks/gpt-canonical.json` | `d7d228afc282bd15bc730be4ca5b3d2c7c14c017bbc14f3d12a7cbccbfef0f20` | `154c31f860790d5e90f23dae2dabfd31fba32ca46cc53a38b038cc56af30d469` |
| `banks/hard-cases-canonical.json` | `5d47b79a1e63fe5f852eab7b4ab9b8db6ca7e9ec924037d5e81de8a8bb3ee3d1` | `8af1a86256278900b619f83812087dfb0e940ea349a00ceddef9fe2f079ca8e3` |

Disjoint final-exception reason combinations (66 total):

- `PRODUCER_EXCEPTION; BOUNDARY_DISPOSITION_DISAGREEMENT`: 6.
- `CHECKER_EXCEPTION; BOUNDARY_DISPOSITION_DISAGREEMENT`: 1.
- `BOUNDARY_DISPOSITION_DISAGREEMENT`: 48.
- `CHECKER_NON_HIGH`: 2.
- `STAGE_ID_DISAGREEMENT`: 1.
- `PRODUCER_EXCEPTION; PRODUCER_BILINGUAL_UNCERTAIN; BOUNDARY_DISPOSITION_DISAGREEMENT`: 1.
- `PRODUCER_EXCEPTION; PRODUCER_NON_HIGH; BOUNDARY_DISPOSITION_DISAGREEMENT`: 6.
- `CHECKER_NON_HIGH; STAGE_ID_DISAGREEMENT`: 1.

Positive H.1 proof passed across all 13 banks. No learner-facing or scoring field outside `answerableAfterStageId` changed. All 66 exception parts are deep-equal before/after with both anchors absent; all legacy `stageId` fields, ids/order, stage payloads, counts, and `meta.count` are unchanged. All primary anchors outside the accepted set are unchanged. All nine unaffected banks remain byte-identical. The 75 out-of-scope strict-only `missingRequiredAnchor` identities remain exactly unchanged.

Required validation, aggregate audit, stage-reference sweeps, regression implementations, TypeScript, and production build passed. Four work-order npm aliases (`test:typed-baseline`, `test:typed-baseline-scanner`, `test:typed-baseline-survey`, `test:typed-baseline-ui`) are absent in the pinned package manifest; each literal command failure is retained and the corresponding existing `scripts/tests/*.ts` implementation passed via `npx tsx`. No package alias was added. Strict stage-reference failure is expected and exactly reconciles to the 66 exceptions, with zero unresolved findings; the 75 existing legacy-only findings are separate. The previously admitted `test:single-row-lab-panels` manifest drift remains a known pre-existing failure and is not relabeled PASS.

Census followed H.3: initial stale check, regeneration, exact JSON/Markdown diff reconciliation, then passing `census:check`. Stable movement is confined to the four approved bank schema versions and their derived composition (1,809 session units in those four banks); no question/content count moved. Generator time and input-commit provenance refreshed normally. Producer-independent checker confirmation of this census movement remains required before acceptance; see `census-reconciliation.json`. The external production `file://` smoke passed for the frozen final build, including baseline global context with zero Updates and the exact accepted stage prefix; the full tree and source/bank hashes were rechecked after the witness. See the commission build-identity and smoke receipts. Architect conformance review and any publication decision remain separate. `PROJECT-HISTORY.md` and `DECISIONS.md` are unchanged.


## Quarantined Question Forge batch — independent review and promotion (2026-09-11)

Promoted `banks/banks-raw/gpt-2026-08-30-1642-t1.json` (6 items, schema 2.0) into
`banks/gpt-canonical.json`: `773 + 6 = 779`. Producer was an external Question Forge **GPT**
instance (2026-08-30); independent content review and promotion by **Claude Code / Claude Opus 5**,
satisfying producer ≠ checker. This discharges the condition carried by
[the raw intake note](audit/quarantined-content-intake-2026-09-11-r1.md) and its terminal receipt,
which staged the recovered batch as `RAW_UNREVIEWED` and explicitly withheld promotion pending
fresh independent non-GPT semantic and source review. Full receipt:
[independent review and promotion](audit/quarantined-content-intake-2026-09-11-r1-independent-review-and-promotion.md).

The candidate was promoted **byte-unchanged** from intake — SHA-256
`9f0ec549e35ef9c50244298a3a77bd016d1e78d7706533e37747ad16bd1daa0c` at both intake and promotion;
`normalize-raw-bank` reported 0 structural changes and no hand-edit was made. `gpt-canonical.json`
moved `154c31f860790d5e90f23dae2dabfd31fba32ca46cc53a38b038cc56af30d469` →
`a4b7d10a7c0a0e6bdb9bbbc4cb34c726a889ee35b6340171e6015f6e8af27004`; the opening hash matches the
final Campaign 16 Phase E R4 hash recorded above, so promotion began from the accepted post-R4 state.

All six items were accepted. The three currency risks the producer packet flagged for fresh
attention resolved as follows: the **oxytocin/tachysystole** and **CMS discharge-planning/caregiver-support**
items are closed-world — each quotes its governing protocol or policy in the stem, so neither depends
on live guideline currency — while the **Cu-IUD emergency-contraception window** was source-verified
against CDC U.S. Selected Practice Recommendations 2024 (MMWR 2024;73(3)), which states placement
within 5 days of the first act of unprotected intercourse; the stem explicitly excludes the
ovulation-based branch, preserving a single finite answer. Bilingual parity swept clean across every
`en`/`zh` pair and all glossary entries. The two nearest semantic neighbors in the destination bank
(`gpt_case_nurse_provider_conflict_01`, `gpt_deepen_2026_06_23_bow_04`) were read in full and are
neither functional duplicates nor contradictory.

Verification: `gate:raw`, `promote`, `consolidate`, aggregate `audit`, `census:check`,
`validate-bank -- banks/*.json`, `tsc --noEmit`, and `test:grading` / `test:schema-bank` /
`test:audit-ids` / `test:consolidate` all passed. The canonical diff was verified structurally and
not by gate result alone: exactly 6 IDs added, 0 removed, **0 pre-existing questions modified**,
pre-existing order preserved, additions appended at the tail, `meta.count` 773 → 779,
`meta.schemaVersion` unchanged at 2.1, and correct-answer text identical before and after the
deterministic shuffle for every item. `audit:positions` and both `audit:non-mcq-bias` subchecks
returned `INSUFFICIENT` — the batch has no multiple-choice items and six items is below the
distributional threshold — and are recorded as absence of evidence, not as PASS. The two aggregate
warnings are pre-existing (the 66 frozen Campaign 16 exceptions; a `visual-canonical` `select_all`
spread) and reference none of the new IDs. Census was regenerated; movement is confined to the six
added items and their derived composition (1,943 → 1,949 session units).

One observation is carried forward as successor work rather than repaired here: the deterministic
shuffle presented the ordered-response item as `B,A,C,D,E` against correct `A,B,C,D,E`, leaving 3 of
5 tokens in final position, where the authored raw order was better scrambled. Across 188
`ordered_response` items in the canonical banks the mean fixed-position fraction is 0.220, 10 items
are at or above 60%, and 3 are fully pre-sorted — so this is in the unfavorable tail of an existing
distribution, not a new defect. No hand-edit was made, since hand-patching deterministic pipeline
output would violate the no-hand-merge invariant. A shuffle-quality floor for `ordered_response`
presentation order is proposed as successor work and would also address the 3 fully pre-sorted
legacy items.

## Campaign 17 Phase C raw batch — independent review and promotion (2026-09-12)

Promoted `gpt-2026-09-12-0609-t1.json`, `gpt-2026-09-12-0609-t2.json`, and
`gpt-2026-09-12-0609-t3.json` (6 items each, 18 total, schema 2.0) into `banks/gpt-canonical.json`:
`779 + 6 = 785`, `785 + 6 = 791`, `791 + 6 = 797`. Producer was **Codex / GPT-6** on the isolated
Campaign 17 worktree (`codex/campaign-17-residual-successor-2026-09-12`, based on accepted mainline
`d895d851ae5c7b4c29aab74534bf4d4ad44f42e0`); independent content review and promotion by
**Claude Code / Claude Sonnet 5**, satisfying producer ≠ checker. The frozen source is
[the Phase C freeze](audit/campaign-17-residual-successor-2026-09-12-r1/phase-c-freeze.json)
(commit `5304eff1468426d5f14ce029beb8bb9754dad91c`) and its
[README](audit/campaign-17-residual-successor-2026-09-12-r1/phase-c/README.md), which named this
review as the required next step before any promotion. This review ran on a dedicated branch
(`review/campaign-17-phase-c-independent-claude-2026-09-12`, off `main` at the same base commit)
without checking out or altering the producer worktree; the frozen Phase A/B/D artifacts under the
same audit root were not opened or touched.

Before use, all three raw files' SHA-256 hashes were independently recomputed and matched exactly
against `phase-c-freeze.json`'s manifest (`a43bb40b…`, `e74b7524…`, `189e9dd0…`), confirming the
frozen content was unmodified. All 18 items were then read and reviewed in full: clinical accuracy
against the batch's 20 cited sources (CDC U.S. MEC, ADA/EASD/JBDS/AACE/DTS 2024 DKA consensus, ACOG/
NICE fetal-monitoring definitions, ASPEN refeeding criteria, and others), internal numeric
consistency (IV/gravity-infusion arithmetic, ABG interpretation, the euglycemic-DKA glucose
threshold), bilingual parity across every `en`/`zh` stem, rationale, distractor, glossary, and
option pair, and answer unambiguity against each item's own stated closed-world protocol/threshold.
No clinical or bilingual defect was found; no content was altered from the frozen originals — all 18
items were promoted byte-identical to the frozen raw.

Verification: `validate-bank` (all three files individually, then all 13 canonical banks together),
`gate:raw` (all three files as one candidate set against all 13 canonical comparison banks),
`normalize-raw-bank` (0 structural changes on each file — already normalized), `promote`,
`consolidate`, aggregate `audit`, `census:check` → `census` → `census:check`, `tsc --noEmit`, and
`test:grading` / `test:schema-bank` / `test:audit-ids` / `test:consolidate` all passed. The canonical
diff was verified structurally: exactly 18 IDs added (`gpt_2026_09_12_0609_t{1,2,3}_{01..06}`), 0
removed, 0 pre-existing questions modified, pre-existing order preserved, additions appended at the
tail, `meta.count` 779 → 797, `meta.schemaVersion` unchanged at 2.1, and `gpt-canonical.json`'s
SHA-256 moved `a4b7d10a…` → `2fffca3f…` from the exact hash recorded at the end of the prior
(Quarantined Question Forge) ledger entry, confirming an unbroken chain of custody. `gate:raw`'s
`audit:positions` and both `audit:non-mcq-bias` subchecks returned `INSUFFICIENT` — the batch has no
multiple-choice items and 18 items is below the distributional threshold — recorded as absence of
evidence, not as PASS, matching the producer's own preflight receipts. The aggregate audit's two
warnings (the 66 frozen Campaign 16/17-Phase-A residual exceptions; a `visual-canonical` `select_all`
distributional finding) are pre-existing and reference none of the new IDs. Census was regenerated;
movement is confined to the 18 added items and their derived composition (1,949 → 1,967 session
units; 2,535 → 2,553 scored leaves).

Process note: the `banks/banks-raw/` staging copies were deleted immediately after `consolidate`
rather than after this ledger entry was written, out of the runbook's documented order
(`docs/AGENTS-RUNBOOK.md` → Ledger Procedure). No content was at risk — the reviewed originals remain
immutable in the Phase C freeze commit above — but the sequencing itself should have followed the
runbook exactly; noted here rather than silently corrected.

Campaign 17 Phase A (66 residual dispositions) and Phase B (75 legacy-primary survey) remain open,
unreviewed producer proposals under the same audit root and are unaffected by this entry. Phase D
(image reconnaissance) likewise remains open. This entry discharges only the Phase C raw-content
condition recorded in
[the Phase C README](audit/campaign-17-residual-successor-2026-09-12-r1/phase-c/README.md) and the
[producer handoff](audit/campaign-17-residual-successor-2026-09-12-r1/HANDOFF.md).

## Campaign 17 Phase A/B overnight implementation + Temperature Counterpart R1 — independent review and integration (2026-09-13)

This entry closes the Campaign 17 Phase A/B residual population left open by the prior entry, plus
the separately produced Temperature Counterpart R1 packet, through four distinct, explicitly
distinguished layers: (1) the original Campaign 17 A/B **disposition review** at commit `19ae7a7`
(`audit/campaign-17-phase-a-independent-review-claude-opus-2026-09-12-r1/`,
`.../phase-b-independent-review-claude-opus-2026-09-12-r1/`), which authorized *what* to fix but did
not implement it; (2) the **overnight producer implementation** by Codex/GPT-6 on
`codex/overnight-c17-ab-2026-09-13` (commits `f482dbd`, `1e2e82c`, `9d6891b`, based on
`511f66b7b7cb830649613793f0264725be25d450`), which applied 64 Phase A repairs (17 anchor-only, 47
content), all 75 Phase B same-value primary-anchor migrations, and staged two complete-parent
replacements as unpromoted raw; (3) this session's **independent implementation review** by
Claude/Opus, cold producer-independent (no prior context on this specific implementation), which read
every producer-flagged high-judgment decision in full (the postpartum-preeclampsia/refeeding/TACO
disclosed-title departure, the AKI/hyperkalemia 7-row indicated/unsafe matrix, the opioid-safety and
ICI `ordered_response`→matrix/`select_all` conversions, the thyroid-storm corticosteroid-sequencing
correction, the pediatric-dehydration reclassification, the well-child unsupported-premise removal,
and the `opus_scc_case_01` collateral terminology fix), live-verified the clinically load-bearing
claims among them against current external sources (rapid-IV-calcium-push danger in hyperkalemia;
thyroid-storm beta-blocker→PTU→iodine sequencing with glucocorticoid as concurrent, not
sequence-locked, therapy; handheld-fan/trigeminal-nerve dyspnea relief; central-line differential
time-to-positivity ≥2h per IDSA/CLABSI literature), independently reconstructed the 471-field diff
count and the ordered_response/matrix/Health-Promotion/Pediatric-topic census movement bottom-up from
the actual item-type conversions rather than accepting the producer's arithmetic, and spot-verified
one Phase B migration at the byte level (single `answerableAfterStageId` field added, matching the
pre-existing `stageId`, no other change) — accepting all 139 applied rows; and (4) **replacement
review and in-place integration**, covering both raw replacements
(`raw/gemini-c17-palliative-replacement.json` for `gemini_gap_case_palliative_care_03`,
`raw/hard-cases-c17-mucositis-replacement.json` for `opus_tpn_case_mucositis_01`), read in full and
independently accepted, then applied in place under their existing parent/child identities via
`scripts/patches/2026-09-13-overnight-c17-palliative-replacement.ts` and
`.../2026-09-13-overnight-c17-mucositis-and-temperature.ts` (P15 `setValue` `--allow-canonical`), not
appended as new content — resolving the two `revealsAllStages` fail-open findings the raw replacements
had left open.

**Temperature Counterpart R1** (Codex/GPT-6, `codex/overnight-temperature-2026-09-13`, commit
`a4ef139`, proposals-only, 0 canonical edits at commit time) was reviewed as a separate successor
layer, bound to the Campaign 17 state above per the packet's own coordination policy
(`audit/temperature-counterpart-2026-09-13-r1/campaign17-overlap.json`): all 16 adjudications (14
display-equivalent normalizations, 2 source-value reconciliations) were independently reviewed; the
two source-value reconciliations were checked by independent arithmetic — TC-04 (38.3 °C → 100.9 °F,
extending a prior July-audit decision to the English side) and TC-14 (preserving the typed
101.2 °F/38.4 °C measurement as authoritative over a Chinese-side rounding-drift artifact from
re-converting an already-rounded value) — and the three Campaign 17-overlap fields (TC-04, TC-08,
TC-09) were confirmed disjoint from the content Campaign 17 touched on those same parents. The
packet's own `verify-packet.mjs` was independently re-executed (not just re-read) from a clean
invocation and reproduced an identical result. All 17 proposed field edits were then folded into a
single integrated patch on top of the accepted Campaign 17 state — never as a second, competing
rewrite of the same surface — via `scripts/patches/2026-09-13-overnight-temperature-claude.ts`,
`.../2026-09-13-overnight-temperature-gpt.ts`, and the 5 temperature ops appended to
`.../2026-09-13-overnight-c17-mucositis-and-temperature.ts` (P15 `replaceText`, single-language edits;
run without `--strict-parity` because each op is a deliberate one-sided display fix, not a bilingral
content edit, and the tool's parity warnings were reviewed and confirmed benign for every row).

Verification, run on the fully combined tree: `validate-bank` (all 13 canonical banks), aggregate
`audit` (GATE PASSED; the pre-existing `visual-canonical` `select_all` distributional advisory is the
only warning and is unrelated to this change; `audit:integrity` reports INSUFFICIENT because no raw
drafts remain staged), `tsc -b` (clean), `test:schema-bank`, `test:audit-stage-refs`,
`test:audit-references`, `test:grading`, `test:case-completeness`, `test:structured-measurements`,
`test:raw-bank-normalization`, `test:promote`, `test:raw-gate` (all passed), `npm run build` (clean,
including `validate:build-info`), and `census:check` → `census` → `census:check` (the expected
staleness — `ordered_response` 243→242, `select_all` 379→380, `dropdown_cloze` 291→290,
`multiple_choice` 690→691, matching the two replacements' item-type conversions exactly — was
investigated, matched the independently predicted deltas before regeneration, then cleared). Canonical
SHA-256 chain of custody: `claude-canonical.json` `9777aaad…` → `949f8245…`;
`gemini-canonical.json` `fd98f560…` → `e1c602e8…`; `gpt-canonical.json` `2fffca3f…` → `d908e244…`
(the opening hash matches the closing hash of the Phase C entry above, confirming an unbroken chain);
`hard-cases-canonical.json` `8af1a862…` → `c660e413…`. All four one-off patch scripts under
`scripts/patches/2026-09-13-overnight-*.ts` are committed as the exact, reviewable record of every
operation applied.

This entry fully discharges Campaign 17 Phase A (66/66) and Phase B (75/75), both replacement rows,
and Temperature Counterpart R1 (16/16). Phase D (image reconnaissance) remains open and unaffected.
Matrix-first-coherence 42-candidate findings, N-01 resolving-anchor calibration, the combined
construct/answerability instrument spec, and the July 21 P31 reconciliation are separate overnight
lanes reviewed under the same 2026-09-13 commission but recorded in their own artifacts; none
authorized a canonical mutation and none is folded into this entry.

## INT-01 — RG-01 accepted same-ID repairs, early canonical integration (2026-11-19)

Executes the frozen INT-01 work order (`scratch/RG01-EARLY-INTEGRATION-CLAUDE-CODE-WORK-ORDER-2026-11-18.md`,
sha256 `07b89866…adeafb`) under Corrections C1 (`scratch/CONVENTION-SIEVE-REPAIR-CAMPAIGN-CORRECTIONS-C1-2026-11-18.md`,
sha256 `5d251f76…aa17`) §C1-2 isolated-worktree route, on owner dispatch of
`scratch/rg01-early-integration-2026-11-18/LAUNCH-CLAUDE-CODE-INT01-C1.md`. Owner approvals R-3 (P2
conformance) and R-6 (early integration order), 2026-11-18. Integrator: Claude Code / Claude Opus 5.5,
default effort, session `58afc99c-a815-41af-991c-b2df2db2cfdd` — mechanical integration only; this
seat discharges no content review. (Earlier the same day this session also supplied the native-byte
mechanical evidence recorded in the conformance record; it made no conformance or content judgment.)

**Integrated items** (all in `banks/gemini-canonical.json`, same ID, same position, option identities
and display order, `byChoice` refIds, taxonomy and glossary unchanged; applied in order Q-0013, Q-0018,
Q-0007; no item skipped):

| Pilot | ID | Changed surface | Key |
|---|---|---|---|
| Q-0013 (Q-RG-0008) | `gemini_b4_06` (`ordered_response`, `questions[220]`) | 15 `setValue` ops / 16 leaves: bilingual `stem`, `correct`, `rationale.correct`, `rationale.byChoice[D,B,A,C]`, `testTakingStrategy` | **Changed on the same ID:** `D,B,A,C` → `D,A,B,C` (disrobe before skin decontamination; dry-to-wet for a named water-compatible agent) |
| Q-0018 (Q-RG-0007) | `gemini_sic_ngn_2026_06_21_q1` (`questions[854]`) | 6 ops / 6 leaves, explanation only: bilingual `rationale.correct`, `rationale.byChoice[A]`, `testTakingStrategy` | Unchanged `A,B,C,D,E` |
| Q-0007 (Q-RG-0009) | `gen_sic_batch2_3` (`questions[594]`) | 8 ops / 8 leaves: bilingual `stem`, `rationale.correct`, `rationale.byChoice[A]`, `testTakingStrategy` | Unchanged `A,B,C,D` |

**Provenance and review.**
- Producer: the RG-01 repair producer, Claude Code / Claude Opus 5.5.
- Content checker: Codex-hosted `gpt-6.2-astra`, high effort, session `01a1ed0b-0858-7c43-ba06-35c197948fe5`,
  identity accepted under owner ruling R-2. Its Stage A was identity-exposed (non-blind R2 evidence);
  Stage B/C dispositions retained under R-1. Stage C ACCEPT for all three items in
  `RG-01-STAGE-C-DISPOSITION.md` (sha256 `1378f82f…dc5e`), including qualification 13 on Q-0013.
- P2 spec conformance: GPT architectural control seat (owner-relayed), `RG-01-P2-CONFORMANCE.json`
  sha256 `5e5d01f9385e7e8509d502eab43cabed79bd8624ce7f1175498a058d5e0e1754` (`.md`
  `d0353ca7ca3f43b550b74cb941cf22ac96399b5370e709935440e326d6d18f4e`): Q-0007 CONFORMANT, Q-0013
  CONFORMANT_WITH_NOTES (producer description "skin beneath clothing" is more specific than the
  stem; not a scope departure), Q-0018 CONFORMANT.
- Owner rulings: `OWNER-RG01-CUSTODY-AND-MODEL-RULINGS-2026-11-18.md` sha256
  `4b21e1466900bb13b05d8fe14be4cb5203d7096f3a6ac11d8a9e5ece4c6693e1`; route
  `OWNER-ASTRA-REPAIR-GATE-ROUTE.md` sha256 `9c9c99f8fe0596751b47dd633fe50722b604c1cea71c7b9d6b1288bf2bd9c015`.

**Patch files** (P15 declarative exact-before `setValue`, run `--allow-canonical --strict-parity`;
each differs from its frozen candidate `patch.ts` only in the import specifier, proved by textual diff):
`scripts/patches/2026-11-18-rg01-q-0013-gemini_b4_06.ts`,
`scripts/patches/2026-11-18-rg01-q-0018-gemini_sic_ngn_2026_06_21_q1.ts`,
`scripts/patches/2026-11-18-rg01-q-0007-gen_sic_batch2_3.ts`. Every run exited 0 with all ops FIX, no
parity warnings and post-write validation PASS. After each step the target record hashed to its bound
candidate item hash (`31c65fc9…d227`, `cdf74630…6acd`, `42f05a3c…4baa`), and every other record, its
order, the envelope and `meta` (`count` 874) deep-equalled the pre-step state.

**Bank SHA-256 chain** (`gemini-canonical.json`): `e1c602e8…573a` (opening; equals the closing hash of
the Campaign 17 entry above) → `dc53149b…4e49` (Q-0013) → `71a931ec…220d` (Q-0018) →
`47fd14d534febd160622313056d674d09d7164a444341faf9312fb1279a610b8` (Q-0007, final). No other bank changed.

**Verification**, on the integrated worktree tree (exit codes): `validate-bank -- banks/*.json` 0 (all
13 canonical banks); `audit` 0 (GATE PASSED; the only warning is the pre-existing `visual-canonical`
`select_all` distributional advisory, unrelated; `audit:integrity` INSUFFICIENT because no raw drafts
are staged); `tsc -b --pretty false` 0; `build` 0; `test:schema-bank` 0; `test:grading` 0;
`test:audit-references` 0; `test:audit-stage-refs` 0; `test:raw-bank-normalization` 0; `test:promote` 0;
`test:raw-gate` 0; `census:check` 0 (no census movement expected or observed; not regenerated). No
check failed, so the pre-existing-failure rule was not invoked.

**Learner history (Q-0013).** Past attempts are not regraded; statistics stay pooled under the same ID;
Needs-review state from earlier attempts persists until one full-marks attempt.

No raw or staging bank file was consumed or deleted (candidates remain under gitignored `scratch/`).
`PROJECT-HISTORY.md` publication is deferred to the post-review merge seat. Local commit only — not
pushed, merged or deployed.

## INT-02 — RG-02 eligible units, canonical integration, partial (2026-11-19)

Executes the frozen INT-02 work order R2 (`scratch/RG02-INTEGRATION-INT02-CLAUDE-CODE-WORK-ORDER-2026-11-19.md`,
sha256 `ce91d29ac59e92e65ee19db2b5a2287e367f0225eb465c793bf2203c4dc09bf9`, 27,771 B), on the owner's dispatch of
`scratch/rg02-integration-2026-11-19/LAUNCH-CLAUDE-CODE-INT02.md` (sha256
`17a18d5d947ad9c1abecfb17e4503b91860aed7137c9077fec5faddb166cc464`). The launch was generated by
`owner-precheck.sh`, which returned `RESULT: PASS` before dispatch. Integrator: Claude Code / Claude Opus 5.5, default
effort, session `937b9a42-ff90-4b94-acd3-cbdd7958de0a`. Integration is mechanical only, and this seat discharges no
content review. Isolated worktree on branch `claude/rg02-integration-2026-11-19`.

**Integration base (Option B).** INT-01 commit `C` = `1b07ea192426e7cbb9db1303ad73a2e7adb8604b` (single parent
`5069dc2`). Its final gemini sha256 is `G` = `47fd14d534febd160622313056d674d09d7164a444341faf9312fb1279a610b8`,
recomputed from the git object. Architect acceptance of INT-01's receipt:
`scratch/rg01-early-integration-2026-11-18/INT01-ARCHITECT-ACCEPTANCE-2026-11-19.md`, sha256
`40ee7afcd6f446abb5a2197d88817433acb296d7cc5e2f5ebf95d278fa6dffbb`. Its `C` and `G` equal the single
`INT01_LOCAL_COMMIT` queue event (terminal status `INT01_COMMITTED_LOCAL_NOT_PUSHED`).

**Landed units** (all in `banks/gemini-canonical.json`, same ID, same position, `ordered_response`). Option identities,
`byChoice` refIds, taxonomy and glossary are unchanged. Applied serially in order §0 order:

| Unit | ID | Changed surface | Key |
|---|---|---|---|
| Q-B-02-0025 | `gemini_c6_02` (`questions[336]`) | 11 `setValue` ops: bilingual `options[C,D,E]`, `rationale.correct`, `rationale.byChoice[E]`; `rationale.byChoice[A]` zh only (declared parity exception) | Unchanged `A,B,C,D,E` |
| Q-B-02-0024 | `gap_50_ppt_02` (`questions[736]`) | 10 ops: bilingual `stem`, `options[D]`, `rationale.correct`, `rationale.byChoice[C]`, `testTakingStrategy` | Unchanged `A,B,C,D` |
| Q-B-02-0014 | `gap_50_mc_06` (`questions[702]`) | 9 ops: bilingual `stem`, `options[A]`, `rationale.correct`, `rationale.byChoice[A]`; `correct` | **Changed on the same ID:** `A,B,C,D` → `B,A,C,D` |
| Q-B-02-0003 | `gap_50_mc_08` (`questions[704]`) | 11 ops: bilingual `options[B,C]`, `rationale.correct`, `rationale.byChoice[C]`, `testTakingStrategy`; `correct` | **Changed on the same ID:** `A,B,C,D` → `A,B,D,C` |

**Skipped units** (`SKIPPED_AT_INTEGRATION`; each rollback verified byte-exact; their originals stay in the bank unchanged):

- **Q-B-02-0016 (`gemini_b10_07`).** Skipped because of a defect in the integrator's own check script at order §3
  step 6 sub-step 4. A field-name parse error made the candidate-hash comparison fail. The rule for any sub-step 2–5
  failure applied: rollback, then skip. The order has no retry provision, so the unit was not re-run. Its content
  eligibility is unchanged. Note: `scratch/rg02-integration-2026-11-19/failed/Q-B-02-0016/INTEGRATOR-NOTE.md`.
- **TB-Q0020 (`gemini_p8_04` → `claude_rg02_ahtr_immediate_actions_01`)** and **TB-B02-0022 (`gap_50_bcc_10` →
  `claude_rg02_infratentorial_positioning_01`).** Failed at order §3 step 7 sub-step 5. In each, the guarded retirement,
  the staged raw copy, `gate:raw` and `promote` all passed. The staged record then differed from the raw item in the
  array order of `rationale.byChoice` as well as `options`; every entry was identical by refId, and `correct` and all
  other fields were identical. The promotion pipeline (`lib/raw-promotion-preview.ts`: `shuffle`, then
  `normalizeBankPresentations`) reorders `rationale.byChoice`. Order §3 step 7.5 allows only the `options` order to
  differ ("Any other difference fails the unit; do not adapt"). Both units rolled back to their pre-state. Nothing was
  consolidated, no raw file was consumed, and `banks/claude-canonical.json` is unchanged. Staged-file sha256 (discarded):
  `ad070aac…8efa` (TB-Q0020), `fd92ca48…f92b` (TB-B02-0022).

**Provenance and review.**
- Producer (landed units): the RG-02 producer, Claude Code / Claude Opus 5.5, session `ab2cf247-33ae-4066-beaf-94618ed692ec`.
  The A7 producer (`dd444d89-8b0b-4c9c-9cd7-ee8e4d08d7b1`) produced TB-B02-0022, which did not land.
- Content checker: Codex-hosted `gpt-6.2-astra`, high effort, per the owner's attestation
  `scratch/convention-sieve-repair-r2-2026-11-18/conformance/RG-02-OWNER-CHECKER-MODEL-ATTESTATION-2026-11-19.md`
  (sha256 `6a60c05049205556c26aea717e817f2a1580942fce2052dcb22f795b319f2355`). Observed identity `GPT-6 (Codex)`,
  session `01a1f544-8cb3-7f51-8507-38a34952710d`.
- Gate: RG-02 three-stage, with a single Stage C reveal and its supplement. Stage C review
  `rg02/x2/checker/RG-02-STAGE-C-REVIEW.md` (sha256 `fa8140fa…d370`); supplement `rg02/public/stage-c/STAGE-C-SUPPLEMENT.md`
  (`05487ef8…42a2`); final P2 record `conformance/RG-02-FINAL-P2-CONFIRMATION-2026-11-19.md`
  (`ceb7a82f85e830ca55f3b3bb6f108d5938a56f29dd7f25ac707502175c0cf206`); register
  `conformance/RG-02-FINAL-DISPOSITION-REGISTER-2026-11-19.json` (`2c83c50c8dc97bb0ba1e36f22f8145167bc4fd3ff857a8d08a2500f4ec06fc38`).
  All paths are under `scratch/convention-sieve-repair-r2-2026-11-18/`. Each landed unit is Stage C ACCEPT, P2
  CONFORMANT_WITH_NOTES, and `ELIGIBLE_FOR_INTEGRATION_ORDER`.
- Q-B-02-0025 ran without `--strict-parity`. Its parity-warning set equalled the declared exception set
  `{gemini_c6_02|rationale.byChoice[refId=A]|zh}` exactly. The other three ran with `--strict-parity` and produced no
  warnings.

**Patch files** (P15 declarative exact-before `setValue`, run `--allow-canonical`). Each differs from its frozen
`patch.ts` only in the import specifier, proved by a one-line textual diff:
`scripts/patches/2026-11-19-rg02-q-b-02-0025-gemini_c6_02.ts` (`28b4514e…1645`),
`scripts/patches/2026-11-19-rg02-q-b-02-0024-gap_50_ppt_02.ts` (`0907abc9…68b2`),
`scripts/patches/2026-11-19-rg02-q-b-02-0014-gap_50_mc_06.ts` (`f291933d…1405`),
`scripts/patches/2026-11-19-rg02-q-b-02-0003-gap_50_mc_08.ts` (`07d36c2c…4ff1`). Every run exited 0 with all ops FIX
and post-write validation PASS. After each step, the target record hashed to its bound candidate item hash
(`8b0f5972…6f77`, `b9872462…5d9d`, `26387945…29c7`, `adbfb452…5f0f`). Every other record, their order, the envelope and
`meta` (`count` 874) deep-equalled the pre-step state. No patch file of a skipped unit is committed.

**Bank SHA-256 chain** (`gemini-canonical.json`): `47fd14d5…10b8` (opening; equals `G`) → `61a5de7f…bdb2`
(Q-B-02-0025) → `232d59d5…7668` (Q-B-02-0024) → `2b90ccc3…a721` (Q-B-02-0014) →
`8d8ce95083027674f63ccde99a52e318ab070265b5c8a5d8ea7b932a4879ee5c` (Q-B-02-0003, final). `meta.count` stays 874.
`claude-canonical.json` is unchanged at `60b2812e…87e69` (96).

**Verification**, on the integrated worktree tree (exit codes):
- `validate-bank -- banks/*.json` 0.
- `audit` 0: GATE PASSED. The only warning is the pre-existing `visual-canonical` `select_all` distributional
  advisory, identical to INT-01's. `audit:integrity` reports INSUFFICIENT because no raw draft remains.
- `tsc -b --pretty false` 0; `build` 0.
- Tests, each 0: `test:schema-bank`, `test:grading`, `test:audit-references`, `test:audit-stage-refs`,
  `test:audit-ids`, `test:raw-bank-normalization`, `test:promote`, `test:consolidate`, `test:raw-gate`,
  `test:shuffle`, `test:case-completeness`.
- `census:check` 0. No Track B unit landed (k = 0), so no census movement was expected and the census was not
  regenerated.

No check failed, so the pre-existing-failure rule was not invoked.

**Learner history.** For the same-ID key changes (Q-B-02-0014, Q-B-02-0003): past attempts are not regraded,
statistics pool under the same ID, and Needs-review persists until one full-marks attempt. No retirement landed, so
`gemini_p8_04` and `gap_50_bcc_10` stay live and their history is unaffected.

No raw or staging bank file was consumed. `PROJECT-HISTORY.md` publication is deferred to the merge seat. This is a
local commit only, not pushed, merged or deployed.

## INT-03 — RG-02 residual units, canonical integration (2026-11-19)

Executes the frozen INT-03 work order R2 (`scratch/RG02-RESIDUAL-INTEGRATION-INT03-CLAUDE-CODE-WORK-ORDER-2026-11-19.md`,
sha256 `e6d2a6fa24bc4f8710ec4d83cf0958f47cfbb0266a14a48e5053f006bf9e41f7`, 42,738 B), on the owner's dispatch of
`scratch/int03-rg02-residual-2026-11-19/LAUNCH-CLAUDE-CODE-INT03.md` (sha256
`200fec8726686f814133f7b418ce6614a39b4d822d089e829d1c532218a12977`). The launch was generated by
`owner-precheck-int03.sh`, which returned `RESULT: PASS` before dispatch. It also applies the owner's additive procedural
correction C1, recorded at
`scratch/int03-rg02-residual-2026-11-19/continuation-c1/INT03-R2-CORRECTION-C1-OWNER-AUTHORIZATION-2026-11-19.md`
(sha256 `caf07432723f4af668959df8b4c3b18600bad23132ff1081b06c6ef864c13b92`). C1 was issued after the first run stopped at order §3 step 7.3, recorded as
`INT03_STOPPED_NO_COMMIT` in `scratch/int03-rg02-residual-2026-11-19/INT03-INTEGRATION-RECEIPT-2026-11-19.md`. In that
run, `scripts/patch-raw.ts`'s canonical-mode scope guard refused the control-run form `--in pre.json --out post.json`.
C1 corrects step 7.3 to an in-place run on a copy (`--in post.json --out post.json`), and moves new evidence to
`scratch/int03-rg02-residual-2026-11-19/continuation-c1/`. That stopped run's evidence is preserved unchanged.
Integrator: Claude Code / Claude Opus 5.5, default effort, session `3d071759-dbc7-4f4d-aa04-c73382b3c949`. Integration is
mechanical only, and this seat discharges no content review. Isolated worktree on branch `claude/rg02-int03-2026-11-19`.

**Integration base (Option B, inheriting INT-02).** INT-02 commit `C2` = `9e2d3f0024316d2e1afa23f3649a4aeabb9151b8`
(single parent `1b07ea19…04b`). Its gemini sha256 is `G2` = `8d8ce95083027674f63ccde99a52e318ab070265b5c8a5d8ea7b932a4879ee5c`
(874), and claude is `60b2812e…87e69` (96), both recomputed from the git object. Architect acceptance of INT-02's receipt:
`scratch/int03-rg02-residual-2026-11-19/INT02-ARCHITECT-ACCEPTANCE-2026-11-19.md`, sha256
`fc9bd27c32de83b085718281acce08f7f0fd237ac3c440a24a61991aec097986`. It names the same `C2` and `G2` as the single
`INT02_LOCAL_COMMIT` queue event. INT-02's records are preserved unchanged: the INT-02 evidence manifest (sha256
`19393168500e38abdbeb822431b53e69349317261a3276e63b9f3c76c8e83fb6`, 133 entries) recomputes byte-equal. INT-02's
`SKIPPED_AT_INTEGRATION` records for these three units remain true as records of that run.

**Landed units:**

| Unit | ID(s) | Changed surface | Key |
|---|---|---|---|
| Q-B-02-0016 | `gemini_b10_07` (`banks/gemini-canonical.json`, `questions[190]`, same ID, same position) | 11 `setValue` ops: bilingual `stem`, `options[C]`, `rationale.correct`, `rationale.byChoice[C]`, `rationale.byChoice[D]`; `correct` | **Changed on the same ID:** `A,B,C,D` → `A,B,D,C` |
| TB-Q0020 | `gemini_p8_04` → `claude_rg02_ahtr_immediate_actions_01` | Retired from gemini (`ordered_response`, `questions[134]` of the batch pre-state); replacement appended to `banks/claude-canonical.json` (`select_all`). Taxonomy unchanged: Management of Care / Prioritization & Delegation / medium / `take_action` | Replacement `A,C,D,F` |
| TB-B02-0022 | `gap_50_bcc_10` → `claude_rg02_infratentorial_positioning_01` | Retired from gemini (`ordered_response`, `questions[719]` of the batch pre-state); replacement appended to claude (`select_all`). Taxonomy unchanged: Basic Care and Comfort / Mobility & Immobility / hard / no `ngnSkill` | Replacement `A,B,C,D` |

**Track B lineage and raw custody.**
- TB-Q0020: `gemini_p8_04` → `claude_rg02_ahtr_immediate_actions_01`. Source raw
  `claude-rg02-tb-q0020-ahtr-immediate-actions-2026-11-18.json` (sha256 `6108da54…f117`) is deleted from
  `banks/banks-raw/` by order §3 step 13. Custody: `scratch/int03-rg02-residual-2026-11-19/continuation-c1/consumed-raw/TB-Q0020/claude-rg02-tb-q0020-ahtr-immediate-actions-2026-11-18.json`.
- TB-B02-0022: `gap_50_bcc_10` → `claude_rg02_infratentorial_positioning_01`. Source raw
  `claude-rg02-tb-b02-0022-infratentorial-positioning-2026-11-18.json` (sha256 `901b3f8c…7e9f`) is deleted from
  `banks/banks-raw/` by step 13. Custody: `scratch/int03-rg02-residual-2026-11-19/continuation-c1/consumed-raw/TB-B02-0022/claude-rg02-tb-b02-0022-infratentorial-positioning-2026-11-18.json`.
- The durable raw copies under `scratch/convention-sieve-repair-r2-2026-11-18/track-b/` are untouched.

**Q-B-02-0016.** INT-02 skipped this unit because of a defect in the integrator's check script (a field-name parse error),
not for any content reason. INT-03 applied the frozen candidate unchanged: the patch file differs from the frozen
`patch.ts` (`36ddb462…486f`) only in its import specifier, and the target hashes to the bound candidate
`53e6de203da98d72ae786d41f3aab33acff9dd50f16f51ee01a50af0692079ab`. Before application, the corrected helper `H_A`
(`continuation-c1/tools/h_a.mjs`, sha256 `53e53574…4d0f`) passed all nine required controls (A-P1, A-N1…A-N8):
`scratch/int03-rg02-residual-2026-11-19/continuation-c1/controls/A/results/SUMMARY.txt`. The control run used C1's
corrected in-place form, and `pre.json` was proved unchanged. Application was one attempt with `--strict-parity`: exit 0,
11 ops, all FIX, post-write validation PASS, no parity warnings, and `H_A` check PASS. The other 873 records, their order,
the envelope and `meta` (`count` 874) deep-equal the pre-state.

**Track B equivalence.** INT-02 R2's frozen equality criterion did not allow for the pipeline's `rationale.byChoice`
reordering (`lib/raw-promotion-preview.ts` → `normalizeBankPresentations`). INT-03 applied the owner's corrected
criterion through the checker `H_B` (`continuation-c1/tools/h_b.mjs`, sha256 `376d77f5…892f`). Under that criterion,
`options` and `rationale.byChoice` may be permuted; identifiers must be unique with identical sets; option objects must be
deep-equal by `id` and rationale entries by `refId`; `correct` must be equal; and every other field must be exactly
equal. `H_B` passed all ten controls per unit against INT-02's discarded staged files, read-only:
`scratch/int03-rg02-residual-2026-11-19/continuation-c1/controls/B-SUMMARY.txt`. The runbook integrity audit then ran
with the raw and promoted files both present. The production pipeline was not modified: all 11 baseline file hashes are
unchanged. Both units ran as one atomic promotion batch (attempt 1,
`continuation-c1/attempts/TB-batch-1/`, outcome `CONSOLIDATED`). The fallback was not needed.

**TB-Q0020 declaration-timing nonconformance** (final P2 record §6, verbatim):

**Fact.** Order §5 requires `DECLARED-SURFACE.json` to be written before any patch runs. For TB-Q0020, the first retirement dry run and the replacement build and validation ran before the declaration existed. Only `retire-patch.ts`, fixing the target ID and the expected payload hash, predated them. The producer recorded `writtenBeforePatchRun: false`.

**Standing disposition (RG-02 P2 D-1, unchanged).** Accepted as a recorded procedural nonconformance with §5 as written, not material to the content gate.

**What the rerun shows, and what it does not.** After the declaration, the producer re-ran the retirement evidence, meta accounting, isolated validation and `gate:raw`, with identical verdicts. That shows the outputs reproduce. It does not cure the original timing violation, and it cannot show that the declaration was not shaped by the first results. The Stage C checker independently records the same: the first execution did not meet the declaration-first condition.

**TB-B02-0022.** The replacement half's ACCEPT applied Stage C supplement §1 (no numeric bed angle required) to the
replacement half only.

**Provenance and review.**
- Producers: the RG-02 producer, Claude Code / Claude Opus 5.5, session `ab2cf247-33ae-4066-beaf-94618ed692ec`, for
  Q-B-02-0016 and TB-Q0020; the A7 producer, session `dd444d89-8b0b-4c9c-9cd7-ee8e4d08d7b1`, for TB-B02-0022.
- Content checker: Codex-hosted `gpt-6.2-astra`, high effort, per the owner's attestation
  `scratch/convention-sieve-repair-r2-2026-11-18/conformance/RG-02-OWNER-CHECKER-MODEL-ATTESTATION-2026-11-19.md`
  (sha256 `6a60c05049205556c26aea717e817f2a1580942fce2052dcb22f795b319f2355`). Observed identity `GPT-6 (Codex)`,
  session `01a1f544-8cb3-7f51-8507-38a34952710d`.
- Gate: RG-02 three-stage, with a single Stage C reveal and its supplement. Stage C review
  `rg02/x2/checker/RG-02-STAGE-C-REVIEW.md` (sha256 `fa8140fa4788e44e0e8377ff81d89c3c6c4cb1ebd656e73ddecbebda91aad370`);
  supplement `rg02/public/stage-c/STAGE-C-SUPPLEMENT.md` (`05487ef80b852d84c502291c6cb372a01d1a37e2ab28a84be1cdd9ee4f2442a2`);
  final P2 record `conformance/RG-02-FINAL-P2-CONFIRMATION-2026-11-19.md`
  (`ceb7a82f85e830ca55f3b3bb6f108d5938a56f29dd7f25ac707502175c0cf206`); register
  `conformance/RG-02-FINAL-DISPOSITION-REGISTER-2026-11-19.json` (`2c83c50c8dc97bb0ba1e36f22f8145167bc4fd3ff857a8d08a2500f4ec06fc38`).
  All paths are under `scratch/convention-sieve-repair-r2-2026-11-18/`. Q-B-02-0016 is Stage C ACCEPT; both halves of
  TB-Q0020 and of TB-B02-0022 are Stage C ACCEPT. All three are P2 CONFORMANT_WITH_NOTES and
  `ELIGIBLE_FOR_INTEGRATION_ORDER`.

**Patch files** (P15, run `--allow-canonical`). Each differs from its frozen source only in the import specifier, proved
by a one-line textual diff:
- `scripts/patches/2026-11-19-int03-q-b-02-0016-gemini_b10_07.ts` (`cd74430803989a7851133769cc5b33421e65f5fb2f2bc469c36c5f4f05e3f635`)
- `scripts/patches/2026-11-19-int03-tb-q0020-retire-gemini_p8_04.ts` (`855cdbe15d663970886c9179a9c3715161af9c2d826c615a085c306ba1c08889`): `PRECONDITION GUARD PASS` with
  payload hash `655a6bc7…1e29`, one `DROP`.
- `scripts/patches/2026-11-19-int03-tb-b02-0022-retire-gap_50_bcc_10.ts` (`209615d2cd774085e3e80832b460c002337a90ba4aee4a9f2581b90325d2abfe`): `PRECONDITION GUARD PASS` with
  payload hash `f2743011…f67a`, one `DROP`.

Each retirement left the remaining records deep-equal and in their original order, lowering `meta.count` by exactly 1
with no other `meta` change.

**Bank SHA-256 chain.**
- `gemini-canonical.json`: `8d8ce950…ee5c` (opening; equals `G2`, 874) → `8ab2201c17e2d4ade8fcb559c4bdd443120e403e460f0481520420fafa3ee794`
  (Q-B-02-0016, 874) → `68dae512b133e5807ef0310c3889bfe3b533f6d14adb7fb7f4f74c1d6931f601` (retire `gemini_p8_04`, 873) →
  `a0a78e391a3d4f867d935ecc2ac60d0a5fcc879f1a3ebfc4538576c45dfc1c39` (retire `gap_50_bcc_10`, 872, final).
- `claude-canonical.json`: `60b2812e…87e69` (96) → `2a356826c08ac3aef0f3ec134d8e521f430a777fec05666a4a20492fb88e8194`
  (98, final).
- Staged files (sha256): TB-Q0020 `ad070aac62efd698a31175ed2b399b5556da9d570e6dbece2be79577fad38efa`, and TB-B02-0022
  `fd92ca48bc71b600f7cd1e651e8032f4c988031c42d7c8095bdc5f92dcfef92b`. Both are byte-identical to INT-02's discarded
  staged files.
- Consolidation appended in lexicographic staged-filename order: `claude_rg02_infratentorial_positioning_01`, then
  `claude_rg02_ahtr_immediate_actions_01`. The 96 prior claude records are deep-equal and in order, and gemini is
  unchanged by consolidation.

**Checks** (exit codes; logs under `continuation-c1/attempts/TB-batch-1/logs/` and `continuation-c1/logs/11-verify/`):

*Track B batch (step 10):*
- `gate:raw --file` 0 for each raw. INSUFFICIENT appeared only for `audit:positions` and the two `audit:non-mcq-bias`
  checks.
- `promote` 0, staging exactly 2 files.
- `H_B` 0 for each unit.
- `audit:integrity` 0: `[PASS] audit:integrity` / `Integrity verified for 2 draft file(s). 0 not yet promoted.`
- `audit` 0, GATE PASSED, with the same integrity line.
- `consolidate --dry-run` 0; `consolidate` 0.

*Full verification (step 11):*
- `validate-bank -- banks/*.json` 0.
- `audit` 0: GATE PASSED. `audit:integrity` printed `Integrity verified for 0 draft file(s). 2 not yet promoted.`, as
  expected with the consolidated raws still present. The only warning is the pre-existing `visual-canonical`
  `select_all` distributional advisory, identical to INT-02's.
- `tsc -b --pretty false` 0; `build` 0.
- Tests, each 0: `test:schema-bank`, `test:grading`, `test:audit-references`, `test:audit-stage-refs`, `test:audit-ids`,
  `test:raw-bank-normalization`, `test:promote`, `test:consolidate`, `test:raw-gate`, `test:shuffle`,
  `test:case-completeness`.

*Census (k = 2):*
- `census:check` 1, stale as expected → `census` 0 → `census:check` 0.
- The only distribution movement is `ordered_response` −2 and `select_all` +2. Top-level: 189 → 187 and 221 → 223.
  Scored-leaf: 242 → 240 and 380 → 382.
- Bank-file counts: gemini 874 → 872 and claude 96 → 98.
- Category, topic, difficulty and `ngnSkill` distributions did not move. The generation stamps (`generatedAt`,
  `inputGitSha`) were regenerated.

No check failed, so the pre-existing-failure rule was not invoked.

**Learner history.**
- Q-B-02-0016 (same-ID key change): past attempts are not regraded, statistics pool under the same ID, and Needs-review
  persists until one full-marks attempt.
- Track B: each retired ID (`gemini_p8_04`, `gap_50_bcc_10`) shows as "No longer in the current question bank", and orphan
  rows remain. Each replacement (`claude_rg02_ahtr_immediate_actions_01`, `claude_rg02_infratentorial_positioning_01`)
  samples as unseen, and no history carries over.

**Skipped units:** none.

`PROJECT-HISTORY.md` publication is deferred to the merge seat. This is a local commit only, not pushed, merged or
deployed.

## INT-01–INT-03 — publication candidate for `main` (2026-11-20)

The INT-01 (`1b07ea192426e7cbb9db1303ad73a2e7adb8604b`), INT-02 (`9e2d3f0024316d2e1afa23f3649a4aeabb9151b8`) and INT-03 (`e27ffc5674318ea3ebd389e71a4be2ca64e6f50d`) local commits, with the IV push sequence r2 commit (`5069dc294649c6ee15fed1bc15585cd4097d493d`) beneath them, form the publication candidate unchanged: no commit in that line was rebased, squashed or amended. Merge commit `7616c80009dc80ea9ed84bd55aaf6182764eae28` has first parent INT-03 and second parent `main` at `48d8d70ea73a6a16a2c69f2aeac98703a1588f8e`, the October text-hygiene commits. Its only conflict, in `PROJECT-HISTORY.md`, was resolved by keeping both sides' entries. The commit that adds this entry is the candidate head; it reaches `main` only by fast-forward.

No bank file, census artifact or earlier ledger text changed in the merge or in this entry's commit. Bank SHA-256 in the candidate equals INT-03's: `gemini-canonical.json` `a0a78e391a3d4f867d935ecc2ac60d0a5fcc879f1a3ebfc4538576c45dfc1c39` and `claude-canonical.json` `2a356826c08ac3aef0f3ec134d8e521f430a777fec05666a4a20492fb88e8194`. Counts are in [BANK-CENSUS.md](BANK-CENSUS.md). The statements "local commit only, not pushed, merged or deployed" in the INT-01, INT-02 and INT-03 entries, and "not merged to `main` or deployed" in the 2026-11-16 IV push entry, describe the state when each was written.

Architect acceptances are under `scratch/rg01-early-integration-2026-11-18/` (INT-01), `scratch/int03-rg02-residual-2026-11-19/` (INT-02) and `scratch/publication-int01-int03-2026-11-20/` (INT-03). The publication work order `scratch/PUBLICATION-INT01-INT03-CLAUDE-CODE-WORK-ORDER-2026-11-20.md` and its receipts, including deployment and learner-smoke results, are local-only. The RG-02 content gate remains closed, and every held item stays outside the banks.

## INT-R2-1 — A-1 priority single-item repairs, canonical integration (2026-11-20)

Executes the frozen INT-R2-1 work order (`AgentCommons/shrimp-dogfooding-reconciliation-2026-11-20-r1/r2-orders/INT-R2-1-A1-CANONICAL-INTEGRATION.md`,
sha256 `52c0bb019c3608cc46ba2c47e856469818bc53945e0ccb28a1fb13477c4e59f5`) on owner launch, under `REPAIR_DISPATCH_R2.md`
(sha256 `2e5174503d45ba2580bcdb50c4cca5d914f45e4ce621f3946379269b1eef504d`) CT-1 to CT-12 and §5, and the A-1 order
`r2-orders/A-1-PRIORITY-ITEM-REPAIR.md` (sha256 `5e611325e2368a66a864d97f7d0bf92faa73bec7154148eda0097da6fbc09294`).
P2 spec conformance: architect seat (Claude Opus 5.5, claude.ai), `r2-orders/R2-ARCHITECT-A1-P2-CONFORMANCE-2026-11-20-2215.md`
(sha256 `24c53b4682d209b2c2ae6532629c26edc53d6c7afe400d384eeb90081d6bf61f`), terminal `A1_UNITS_ELIGIBLE_7_HELD_0`.
Integrator: Claude Code / Claude Opus 5.5 (`claude-opus-5-5`), high effort, session `cfd411c1-787a-4ba5-8687-569ec0999fb6`
(fresh; outside the order's excluded set) — mechanical integration only. This seat discharges no content review.
Worktree `Project Shrimp R2-INT-R2-1 worktree`, branch `claude/r2-int-r2-1`, base `origin/main` =
`be60ceb74eb84b693300c5e8112020d6938a2a88` (equals the expected base; no drift). Evidence: `scratch/dogfood-r2-2026-11-20/INT-R2-1/`.

**Checker records** (`scratch/dogfood-r2-2026-11-20/A-1/`): `route-astra/checker/CHECK.json` sha256
`570fc00c98c6c6f0160f3b1f31024fd61802e0b19399908380d14b821d5037ff` (`A1_ASTRA_CHECK_COMPLETE_ACCEPT_4_HOLD_0`);
`route-claude-check/CHECK.json` `d25882b555b8dce33082d63af6553dc8f351a3d0288888901033e80ea50d3c71` (A-U4 ACCEPT_WITH_NOTES);
`route-claude-check/return-1/CHECK.json` `a2961dcd8820cf2d38585a19f57b82dc3993f78df05200937842364d566bc51e` (A-U7 ACCEPT_WITH_NOTES).
Freezes `route-claude/PRODUCER-FREEZE.sha256` (`fcb8d781…6ba`) and `route-claude/return-1/RETURN-FREEZE.sha256` (`6ce0bb6a…f29a`)
verified with `shasum -c` (all lines OK).

**Integrated items** (same ID, same position; no ID added or retired; applied serially in this order; no unit skipped):

| Unit | ID (bank) | Findings | Change class | Changed surface (`setValue` ops) | Key |
|---|---|---|---|---|---|
| A-U1 | `gpt_gap_jun12_matrix_iv_phlebitis_01` (`gpt-canonical`) | F-16, F-04f | Same-ID key change; topic | 16: `topic`; `correct[1].columnIds[0]`; `matrix.columns[c1,c2]` en/zh; `rationale.correct`, `byChoice[r1,r2,r5]`, `testTakingStrategy` en/zh | **Changed:** row r2 rekeyed `c1` → `c2`. Topic `Sleep & Rest` → `Skin & Wound Care` (category unchanged) |
| A-U2 | `gpt_deepen_2026_06_22_b_moc2_07` (`gpt-canonical`) | F-24 | Accepted-answer set changed | 11: `stem`, `blanks[b1].prompt` en/zh; `blanks[b1].acceptable`; `rationale.correct`, `byChoice[b1]`, `testTakingStrategy` en/zh | Accepted set changed (OD-2 removals recorded in `A-1/route-astra/A-U2/GRADING.json`) |
| A-U6 | `gpt_case_taco_vs_trali_01_bowtie` (`gpt-canonical`) | F-07c | Text-only | 8: `stem`; `bowtie.actions.tokens[act_oxygen_position]`; `rationale.correct`, `byChoice[cond_taco]` (en/zh) | Unchanged. Parent case `gpt_case_taco_vs_trali_01` untouched |
| A-U3 | `trad_batchD_02` (`gemini-canonical`) | F-09, F-04b | Option content changed, key unchanged; topic | 5: `topic`; `options[C]`, `byChoice[C]` en/zh | Unchanged. Topic `Maternal-Newborn Care & Teaching` → `Laboratory & Diagnostic Tests` (category unchanged) |
| A-U5 | `gap_50_mc_01` (`gemini-canonical`) | F-10 | Text-only (mechanical deletion) | 2: `clozeStem` en/zh | Unchanged |
| A-U7 | `trad_batchD_14` (`gemini-canonical`) | F-05b | Same-ID key change | 15: `correct`; `options[E]` en/zh; `rationale.correct`, `byChoice[A,B,D,E]`, `testTakingStrategy` en/zh | **Changed:** `A,B,C` → `A,B,C,D` (face shield added to the key) |
| A-U4 | `ekg_b3_mc_07` (`visual-canonical`) | F-17a, F-17b | Text-only | 4: `visual.caption` en/zh; `testTakingStrategy` en/zh | Unchanged; stimulus and selfCheck unchanged |

**Provenance and review.**
- A-U1, A-U2, A-U3, A-U6 (Astra route; substantive authorship GPT): producer Codex-hosted `gpt-6.2-astra`, high effort,
  session `01a1fa86-2f0c-7751-97bb-3c3678be73f7`, patch commit `a46d1b95a7eae6b9676d60cf3cfeb740df4f810d`; checker Claude Opus 5.5,
  session `b80926ca-c558-4a3c-98c9-67c43ee7b2e1` (A-U3 ACCEPT; A-U1, A-U2, A-U6 ACCEPT_WITH_NOTES).
- A-U4, A-U7 (Claude route; authorship neither Claude nor GPT): producer Claude Opus 5.5, session
  `24532916-4203-407a-acd1-64bb328b6f0b` (round 1) and `3aba6f2c-e713-4c59-a759-7bf11fa86262` (A-U7 return 1), patch commit
  `6416fdee24ccfcc795e8a8ffd1a3f6fa3324c52b` (parent `8a637ac`, whose round-1 A-U7 patch is superseded and was not applied);
  checker Codex-hosted `gpt-6.2-astra`, high effort, session `01a1faa3-ba8d-7c61-a3d6-25401e9a2dab` (both rounds; ACCEPT_WITH_NOTES).
- A-U5: producer Claude Opus 5.5, session `24532916-4203-407a-acd1-64bb328b6f0b`, commit `6416fdee…`; mechanical deletion by
  owner ruling ("A-U5 mechanical"), no content checker (CT-5(b) not engaged); architect mechanical conformance PASS.
- Architect notes R-1 to R-9 and new findings NF-A2-1, NF-A3-1, NF-A4-1, NF-A4-2, NF-A5-1, NF-A5-2, NF-A6-1, NF-A7-1 stand as
  recorded in the conformance record; none was commissioned or acted on here.

**Patch files** (P15 declarative exact-before `setValue`; written into the worktree from the bound commits with `git show`, each
sha256 equal to its binding, not edited; run `--allow-canonical --strict-parity`):
`scripts/patches/2026-11-20-r2a-a-u1.ts` (`e6834205…3cef`), `…-a-u2.ts` (`6603bb5e…f660`), `…-a-u6.ts` (`bbf4ad5d…b5b3`),
`…-a-u3.ts` (`6bb085b7…bf13`), `…-a-u5-gap_50_mc_01.ts` (`5e38e969…0153`), `…-a-u7-trad_batchD_14.ts` (`3c8035a0…66cb`),
`…-a-u4-ekg_b3_mc_07.ts` (`e7cabd15…a1a3`). Every run exited 0, every planned op applied as FIX, no parity warnings, post-write
validation PASS. Before each step the target record hashed to its bound baseline; after it, to its bound candidate
(`sha256(JSON.stringify(q, null, 2))`), and every other record, record order, the envelope and `meta` deep-equalled the pre-step state.

**Bank SHA-256 chains.**
- `gpt-canonical.json`: `d908e244…b2a0` → `9c3fce20…62ad` (A-U1) → `d69d907c…ece6` (A-U2) →
  `03d8ef12857c8d55d9bd7c48fbe9ae1aa5ab52985c2f2a80f48cd4d21f5987cd` (A-U6, final).
- `gemini-canonical.json`: `a0a78e39…1c39` (equals INT-03's closing hash) → `fab22f81…67a9` (A-U3) → `824aba6b…24e5` (A-U5) →
  `ce54d216cb0b695929b1ba2d9c944f27d709c350a1116f4ffcee5158c4ac1663` (A-U7, final).
- `visual-canonical.json`: `e42e2a3f…f9e4` → `b2acc8ff2b59c3d45e6f3a41d98e38e7ebcd4b8b620010633dcb36bcae585c36` (A-U4, final).
No other bank changed.

**Verification** (exit codes; baseline at `be60ceb` before any patch → integrated): `validate-bank -- banks/*.json` 0 → 0;
`audit` 0 → 0; `audit:references` 0 → 0; `audit:references:widened` 1 → 1 (pre-existing, identical failure class; occurrences
455 in 93 items → 453 in 92 items; the two removed are A-U4's `testTakingStrategy` en/zh option references; none added; none in
the seven items); `test-visuals` 0 → 0 and `tsx scripts/tests/rhythm-strip.ts` 0 → 0 on the integrated `visual-canonical.json`
(architect R-9); `test:grading` 0 → 0; `test:audit-references` 0 → 0; `test:schema-bank` 0 → 0; `tsc -b --pretty false` 0 → 0;
`build` 0 → 0. Gate logs are byte-identical between runs except the build bundle name and size.

**Census.** `census:check` 1 (stale; movement expected) → `npm run census` 0 → `census:check` 0. Movement is exactly the two
same-category topic moves: Basic Care and Comfort Sleep & Rest 23→22 / Skin & Wound Care 15→16 (session units), 30→29 / 21→22
(scored leaves); Reduction of Risk Potential Laboratory & Diagnostic Tests 50→51 / Maternal-Newborn 12→11 (session units), 81→82 /
15→14 (scored leaves); and their derived prompt lists (Sleep & Rest enters `prioritizeTopics` and Parenteral Nutrition leaves its
tail; Laboratory & Diagnostic Tests 84 reorders in `avoidTopics`), plus `generatedAt` / `inputGitSha`. No category, item-type,
difficulty, total or other count moved. Producer-independent confirmation of this movement rests with the architect's acceptance.

**Provenance.** `npm run provenance:banks` 0; only `generatedAt` and `inputGitSha` changed (no ID added or retired), so the file
was restored to its committed bytes and is not part of this commit.

**Learner history.**
- Same-ID key change — A-U1 (row r2 rekeyed) and A-U7 (face shield added to the key): past attempts are not regraded; statistics
  stay pooled under the same ID; Needs-review state from earlier attempts persists until one full-marks attempt.
- Accepted-answer set changed — A-U2 (OD-2 removals recorded in its `GRADING.json`).
- Option content changed, key unchanged — A-U3.
- Text-only change — A-U4, A-U5, A-U6.

Exposure and benchmark: all seven pre-repair hashes are recorded privately under A-1 (architect R-8); the next benchmark excludes
or refreshes all seven and treats `gpt_case_taco_vs_trali_01` as exposed. `PROJECT-HISTORY.md` publication is deferred to the
PUB-R2-2 seat. Local commit only — not pushed, merged or deployed.

## INT-R2-2 — B-2 C1/A1 positional-reference repairs and D-2 T01/T08 zh-only repairs, canonical integration (2026-11-22)

Executes the frozen INT-R2-2 work order (`AgentCommons/shrimp-dogfooding-reconciliation-2026-11-20-r1/r2-orders/INT-R2-2-B2-D2-CANONICAL-INTEGRATION.md`,
sha256 `784619595f1b5c7653ad9f41d58f86a6adceb7016af176a0dce5a11cc9fbdc4c`) on owner launch, under `REPAIR_DISPATCH_R2.md`
(sha256 `2e5174503d45ba2580bcdb50c4cca5d914f45e4ce621f3946379269b1eef504d`) CT-1 to CT-12 and §5, the B-2 order (`3c890d4a419bbcf5c4aa8c218f78d8dff5dd91428dd2446e40e06866527505f2`) and the
D-2 order (`f3ff0690c95f682da09e13c4bb12ece804446de6c1ebc8be4e98fe120b31c22b`). P2 spec conformance: architect seat (Claude Opus 5.5, claude.ai),
`r2-orders/R2-ARCHITECT-B2-D2-P2-CONFORMANCE-2026-11-22.md` (sha256 `29ee6e587b486b526e1bf1918c5229177749ffb9b26c74851e0bc67e27a71b19`), terminals
`B2_TRANCHE_C1_ELIGIBLE_24_HELD_1`, `B2_TRANCHE_A1_ELIGIBLE_9_HELD_0`, `D2_TRANCHE_1_ELIGIBLE_20_HELD_0`, `D2_TRANCHE_8_ELIGIBLE_13_HELD_2`; its §6 is the scope.
Integrator: Claude Code / Claude Opus 5.5 (`claude-opus-5-5`), high effort, session `ae74ea66-5b44-4eff-aaf9-be19c42134c2`
(fresh; not the architect and not any producer or checker session of these four tranches) — mechanical integration only. This seat
discharges no content review: content rests on the tranche checkers (CT-5(c): delta-scoped) and conformance on the architect.
Worktree `Project Shrimp R2-INT-R2-2 worktree`, branch `claude/r2-int-r2-2`, base `origin/main` = `8112373324280b8d6cd0fa296e3459bb2feb0420` (PUB-R2-2; equals the
expected base, no drift). Evidence: `scratch/dogfood-r2-2026-11-20/INT-R2-2/` (unit table `UNITS.json` sha256
`e542e59efca1b3466da20e6d4177aea1dd7fa621846ea64fdb37a8238047395e`, derived from the frozen manifests before any write).

**Bound records** (`scratch/dogfood-r2-2026-11-20/`; native `shasum -a 256`, every freeze verified with `shasum -c`, all lines OK):
`B-2/TRANCHES-B2.json` `2f9d7de4…b8e3`, `D-2/TRANCHES-ELIGIBLE.json` `308f66cf…f73f`;
producer freezes C1 `1a7e31c2…09be`, A1 `HANDOFF.sha256` `815a95b7…90b2`, T01 `d3dd9069…c0be`, T08 `c2068a38…8ef2`;
checker records C1 `rulings.json` `d0ff1b76…ae12`, A1 `CHECK.json` `94da5448…855e`, T01 `DISPOSITIONS.json` `49461609…a6d6`,
T08 `dispositions.json` `1f07d55a…6544`. Each patch commit has the single parent `be60ceb` and adds only its tranche's patch files (25, 9, 20, 8).

**Integrated units** — 59 same-ID, same-position, text-only repairs; no ID added or retired; applied serially in §0 order (C1, A1, T01, T08;
producer-manifest order within each); no unit skipped. A D-2 unit is one parent with all of its leaves.

*B-2 C1 (P4 positional-reference rewrites, B-2R; Claude route).* Patch commit `22353cd0efecfe138d791e447ff6605bfca76c2a`; producer Claude Opus 5.5 `443a3252-a080-4f07-a7da-08e28503c5d9`; checker Codex `gpt-6.2-astra` high `01a20663-6697-7702-a1f6-7c4fadfabdad`; terminals `B2_C1_PRODUCER_HANDOFF` / `B2_C1_CHECK_COMPLETE_ACCEPT_24_HOLD_1`.

| # | ID (bank) | Finding class | Producer / checker | Ops | Parity | Disposition |
|---:|---|---|---|---:|---|---|
| 1 | `ekg_b2_sata_06` (`visual-canonical`) | B-2R reference rewrite | Opus `443a3252…` / Astra `01a20663-6697…` | 2 | strict, none | ACCEPT |
| 2 | `gemini_backfill_bt_medsafe_05` (`gemini-canonical`) | B-2R reference rewrite | Opus `443a3252…` / Astra `01a20663-6697…` | 2 | strict, none | ACCEPT_WITH_NOTES |
| 3 | `gemini_d2_digoxin_03` (`gemini-canonical`) | B-2R reference rewrite | Opus `443a3252…` / Astra `01a20663-6697…` | 2 | strict, none | ACCEPT_WITH_NOTES |
| 4 | `gemini_d2_doac_03` (`gemini-canonical`) | B-2R reference rewrite | Opus `443a3252…` / Astra `01a20663-6697…` | 2 | strict, none | ACCEPT_WITH_NOTES |
| 5 | `gemini_d2_insulin_04` (`gemini-canonical`) | B-2R reference rewrite | Opus `443a3252…` / Astra `01a20663-6697…` | 2 | strict, none | ACCEPT_WITH_NOTES |
| 6 | `gemini_jun05_a_mc_lithium_toxicity_36` (`gemini-canonical`) | B-2R reference rewrite | Opus `443a3252…` / Astra `01a20663-6697…` | 1 | single-locale, 1 expected warning | ACCEPT_WITH_NOTES |
| 7 | `trad_ppt_04` (`gemini-canonical`) | B-2R reference rewrite | Opus `443a3252…` / Astra `01a20663-6697…` | 1 | single-locale, 1 expected warning | ACCEPT_WITH_NOTES |
| 8 | `gemini_backfill_dc_wellness_07` (`gemini-canonical`) | B-2R reference rewrite | Opus `443a3252…` / Astra `01a20663-6697…` | 2 | strict, none | ACCEPT_WITH_NOTES |
| 9 | `gemini_jun05_a_cloze_anaphylaxis_17` (`gemini-canonical`) | B-2R reference rewrite | Opus `443a3252…` / Astra `01a20663-6697…` | 2 | strict, none | ACCEPT |
| 10 | `gemini_jun05_a_cloze_breastfeeding_08` (`gemini-canonical`) | B-2R reference rewrite | Opus `443a3252…` / Astra `01a20663-6697…` | 2 | strict, none | ACCEPT |
| 11 | `gemini_jun05_a_cloze_croup_55` (`gemini-canonical`) | B-2R reference rewrite | Opus `443a3252…` / Astra `01a20663-6697…` | 2 | strict, none | ACCEPT |
| 12 | `gemini_jun05_a_cloze_depression_23` (`gemini-canonical`) | B-2R reference rewrite | Opus `443a3252…` / Astra `01a20663-6697…` | 2 | strict, none | ACCEPT |
| 13 | `gemini_jun05_a_cloze_glaucoma_48` (`gemini-canonical`) | B-2R reference rewrite | Opus `443a3252…` / Astra `01a20663-6697…` | 2 | strict, none | ACCEPT |
| 14 | `gemini_jun05_a_cloze_siadh_di_38` (`gemini-canonical`) | B-2R reference rewrite | Opus `443a3252…` / Astra `01a20663-6697…` | 2 | strict, none | ACCEPT |
| 15 | `ekg_b2_mc_07` (`visual-canonical`) | B-2R reference rewrite | Opus `443a3252…` / Astra `01a20663-6697…` | 2 | strict, none | ACCEPT_WITH_NOTES |
| 16 | `ekg_b3_mc_04` (`visual-canonical`) | B-2R reference rewrite | Opus `443a3252…` / Astra `01a20663-6697…` | 2 | strict, none | ACCEPT |
| 17 | `ekg_b4_sata_07` (`visual-canonical`) | B-2R reference rewrite | Opus `443a3252…` / Astra `01a20663-6697…` | 2 | strict, none | ACCEPT |
| 18 | `gemini_b1_02` (`gemini-canonical`) | B-2R reference rewrite | Opus `443a3252…` / Astra `01a20663-6697…` | 2 | strict, none | ACCEPT |
| 19 | `gemini_b1_04` (`gemini-canonical`) | B-2R reference rewrite | Opus `443a3252…` / Astra `01a20663-6697…` | 2 | strict, none | ACCEPT |
| 20 | `gemini_backfill_bt_legal_11` (`gemini-canonical`) | B-2R reference rewrite | Opus `443a3252…` / Astra `01a20663-6697…` | 2 | strict, none | ACCEPT |
| 21 | `gemini_backfill_bt_wellness_09` (`gemini-canonical`) | B-2R reference rewrite | Opus `443a3252…` / Astra `01a20663-6697…` | 2 | strict, none | ACCEPT |
| 22 | `gemini_backfill_mx_medsafe_06` (`gemini-canonical`) | B-2R reference rewrite | Opus `443a3252…` / Astra `01a20663-6697…` | 2 | strict, none | ACCEPT |
| 23 | `gemini_c10_02` (`gemini-canonical`) | B-2R reference rewrite | Opus `443a3252…` / Astra `01a20663-6697…` | 2 | strict, none | ACCEPT_WITH_NOTES |
| 24 | `gemini_c3_07` (`gemini-canonical`) | B-2R reference rewrite | Opus `443a3252…` / Astra `01a20663-6697…` | 2 | strict, none | ACCEPT_WITH_NOTES |

*B-2 A1 (P4 positional-reference rewrites, B-2R; Astra route).* Patch commit `1b0ba22dd60a816722d9e299469ee187826eeee5`; producer Codex `gpt-6.2-astra` high `01a1ff71-89d1-70b2-b061-4b2a0bee5d9c`; checker Claude Opus 5.5 `af709efc-a3b4-4296-a01f-c137d5f09d4b`; terminals `B2_A1_PRODUCER_HANDOFF` / `B2_A1_CHECK_COMPLETE_ACCEPT_9_HOLD_0`.

| # | ID (bank) | Finding class | Producer / checker | Ops | Parity | Disposition |
|---:|---|---|---|---:|---|---|
| 1 | `gpt_u3_labtrend_2026_06_09_b_cloze_inr_amiodarone_09` (`lab-canonical`) | B-2R reference rewrite | Astra `01a1ff71…` / Opus `af709efc…` | 4 | strict, none | ACCEPT |
| 2 | `gpt_format11c_water_deprivation_desmopressin_interpretation` (`gpt-canonical`) | B-2R reference rewrite | Astra `01a1ff71…` / Opus `af709efc…` | 6 | strict, none | ACCEPT |
| 3 | `gpt_format9c_delayed_hemolytic_reaction` (`gpt-canonical`) | B-2R reference rewrite | Astra `01a1ff71…` / Opus `af709efc…` | 6 | strict, none | ACCEPT |
| 4 | `gpt_format9c_noisy_respiratory_secretions` (`gpt-canonical`) | B-2R reference rewrite | Astra `01a1ff71…` / Opus `af709efc…` | 6 | strict, none | ACCEPT |
| 5 | `gpt_u3_labtrend_2026_06_09_b_cloze_sodium_overcorrection_08` (`lab-canonical`) | B-2R reference rewrite | Astra `01a1ff71…` / Opus `af709efc…` | 4 | strict, none | ACCEPT_WITH_NOTES |
| 6 | `gpt_u3_labtrend_2026_06_09_cloze_calcium_thyroidectomy_09` (`lab-canonical`) | B-2R reference rewrite | Astra `01a1ff71…` / Opus `af709efc…` | 4 | strict, none | ACCEPT |
| 7 | `gpt_u3_labtrend_2026_06_09_cloze_magnesium_decline_08` (`lab-canonical`) | B-2R reference rewrite | Astra `01a1ff71…` / Opus `af709efc…` | 4 | strict, none | ACCEPT |
| 8 | `gemini_hpm_ngn_2026_06_22_q3` (`gemini-canonical`) | B-2R reference rewrite | Astra `01a1ff71…` / Opus `af709efc…` | 2 | strict, none | ACCEPT |
| 9 | `gpt_2026_07_03_2114_t1_03_urine_output_fib` (`gpt-canonical`) | B-2R reference rewrite | Astra `01a1ff71…` / Opus `af709efc…` | 2 | strict, none | ACCEPT |

*D-2 T01 (zh-only meaning repairs; Astra route).* Patch commit `2dfa4a2eb809121a030b3faa844130691864ca12`; producer Codex `gpt-6.2-astra` high `01a1ff72-7f23-7152-be48-96e19127ea07`; checker Claude Opus 5.5 `069d695f-fc44-446f-8733-78f2c353fdc6`; terminals `D2_T01_PRODUCER_HANDOFF` / `D2_T01_CHECKER_COMPLETE_ACCEPT_20_HELD_0`.

| # | ID (bank) | Finding class | Producer / checker | Ops | Parity | Disposition |
|---:|---|---|---|---:|---|---|
| 1 | `cap_gpt_2026_07_02_t01_001` (`gpt-canonical`) | D-2 zh delta | Astra `01a1ff72…` / Opus `069d695f…` | 9 | zh-only, 9 expected warnings | ACCEPT_WITH_NOTES |
| 2 | `cap_gpt_2026_07_02_t01_002` (`gpt-canonical`) | D-2 zh delta | Astra `01a1ff72…` / Opus `069d695f…` | 9 | zh-only, 9 expected warnings | ACCEPT_WITH_NOTES |
| 3 | `cap_gpt_2026_07_02_t01_003` (`gpt-canonical`) | D-2 zh delta | Astra `01a1ff72…` / Opus `069d695f…` | 9 | zh-only, 9 expected warnings | ACCEPT |
| 4 | `cap_gpt_2026_07_02_t01_004` (`gpt-canonical`) | D-2 zh delta | Astra `01a1ff72…` / Opus `069d695f…` | 12 | zh-only, 12 expected warnings | ACCEPT_WITH_NOTES |
| 5 | `cap_gpt_2026_07_02_t01_005` (`gpt-canonical`) | D-2 zh delta | Astra `01a1ff72…` / Opus `069d695f…` | 10 | zh-only, 10 expected warnings | ACCEPT_WITH_NOTES |
| 6 | `cap_gpt_2026_07_02_t01_006` (`gpt-canonical`) | D-2 zh delta | Astra `01a1ff72…` / Opus `069d695f…` | 13 | zh-only, 13 expected warnings | ACCEPT |
| 7 | `cap_gpt_2026_07_02_t02_001` (`gpt-canonical`) | D-2 zh delta | Astra `01a1ff72…` / Opus `069d695f…` | 11 | zh-only, 11 expected warnings | ACCEPT |
| 8 | `cap_gpt_2026_07_02_t02_002` (`gpt-canonical`) | D-2 zh delta | Astra `01a1ff72…` / Opus `069d695f…` | 10 | zh-only, 10 expected warnings | ACCEPT_WITH_NOTES |
| 9 | `cap_gpt_2026_07_02_t02_003` (`gpt-canonical`) | D-2 zh delta | Astra `01a1ff72…` / Opus `069d695f…` | 11 | zh-only, 11 expected warnings | ACCEPT |
| 10 | `cap_gpt_2026_07_02_t02_004` (`gpt-canonical`) | D-2 zh delta | Astra `01a1ff72…` / Opus `069d695f…` | 9 | zh-only, 9 expected warnings | ACCEPT |
| 11 | `cap_gpt_2026_07_02_t02_005` (`gpt-canonical`) | D-2 zh delta | Astra `01a1ff72…` / Opus `069d695f…` | 14 | zh-only, 14 expected warnings | ACCEPT |
| 12 | `cap_gpt_2026_07_02_t02_006` (`gpt-canonical`) | D-2 zh delta | Astra `01a1ff72…` / Opus `069d695f…` | 11 | zh-only, 11 expected warnings | ACCEPT |
| 13 | `cap_gpt_2026_07_02_t03_001` (`gpt-canonical`) | D-2 zh delta | Astra `01a1ff72…` / Opus `069d695f…` | 11 | zh-only, 11 expected warnings | ACCEPT |
| 14 | `cap_gpt_2026_07_02_t03_002` (`gpt-canonical`) | D-2 zh delta | Astra `01a1ff72…` / Opus `069d695f…` | 12 | zh-only, 12 expected warnings | ACCEPT |
| 15 | `cap_gpt_2026_07_02_t03_003` (`gpt-canonical`) | D-2 zh delta | Astra `01a1ff72…` / Opus `069d695f…` | 10 | zh-only, 10 expected warnings | ACCEPT |
| 16 | `cap_gpt_2026_07_02_t03_004` (`gpt-canonical`) | D-2 zh delta | Astra `01a1ff72…` / Opus `069d695f…` | 10 | zh-only, 10 expected warnings | ACCEPT_WITH_NOTES |
| 17 | `cap_gpt_2026_07_02_t03_005` (`gpt-canonical`) | D-2 zh delta | Astra `01a1ff72…` / Opus `069d695f…` | 13 | zh-only, 13 expected warnings | ACCEPT |
| 18 | `cap_gpt_2026_07_02_t03_006` (`gpt-canonical`) | D-2 zh delta | Astra `01a1ff72…` / Opus `069d695f…` | 15 | zh-only, 15 expected warnings | ACCEPT |
| 19 | `vit_gpt_2026_07_02_t01_001` (`gpt-canonical`) | D-2 zh delta | Astra `01a1ff72…` / Opus `069d695f…` | 10 | zh-only, 10 expected warnings | ACCEPT_WITH_NOTES |
| 20 | `vit_gpt_2026_07_02_t01_002` (`gpt-canonical`) | D-2 zh delta | Astra `01a1ff72…` / Opus `069d695f…` | 9 | zh-only, 9 expected warnings | ACCEPT |

*D-2 T08 (zh-only meaning repairs; Claude route).* Patch commit `d0b4bf57d1cd89e695b4ff57da92eb96d271e978`; producer Claude Opus 5.5 `529cc092-66d8-4bfe-9289-321edbebb12b`; checker Codex `gpt-6.2-astra` high `01a20663-8fe0-7bc2-8f75-526e36a57593`; terminals `D2_T08_PRODUCER_HANDOFF` / `D2_T08_CHECKER_COMPLETE_ACCEPT_13_HELD_2`.

| # | ID (bank) | Finding class | Producer / checker | Ops | Parity | Disposition |
|---:|---|---|---|---:|---|---|
| 1 | `gemini_p7_10` (`gemini-canonical`) | D-2 zh delta | Opus `529cc092…` / Astra `01a20663-8fe0…` | 4 | zh-only, 4 expected warnings | ACCEPT_WITH_NOTES |
| 2 | `cap_08` (`capnography-canonical`) | D-2 zh delta | Opus `529cc092…` / Astra `01a20663-8fe0…` | 1 | zh-only, 1 expected warning | ACCEPT_WITH_NOTES |
| 3 | `cs_sepsis_shock_01` (`hard-cases-canonical`) | D-2 zh delta | Opus `529cc092…` / Astra `01a20663-8fe0…` | 1 | zh-only, 1 expected warning | ACCEPT_WITH_NOTES |
| 4 | `dev_pca_max_dose_basal_01` (`device-canonical`) | D-2 zh delta | Opus `529cc092…` / Astra `01a20663-8fe0…` | 1 | zh-only, 1 expected warning | ACCEPT |
| 5 | `ekg_b1_mc_05` (`visual-canonical`) | D-2 zh delta | Opus `529cc092…` / Astra `01a20663-8fe0…` | 1 | zh-only, 1 expected warning | ACCEPT |
| 6 | `ekg_b1_sata_07` (`visual-canonical`) | D-2 zh delta | Opus `529cc092…` / Astra `01a20663-8fe0…` | 1 | zh-only, 1 expected warning | ACCEPT_WITH_NOTES |

**Not integrated.** Held (patch files not materialized): `gemini_b1_06` (C1 HOLD), `claude_cs_jun06_adult_immunization_hpm_01` and
`dev_pca_lockout_max_demands_01` (T08 HOLD); they return under the conformance record's §3 launch amendment and ride a later integration if
accepted. NO_CHANGE_CONFIRMED (T08, no patch, nothing to integrate): `gemini_d5_09`, `gemini_d8_08`, `cap_01`, `cap_02`, `cap_03`, `cap_05`,
`claude_cs_jun06_pressure_injury_bcc_01`. Architect new findings NF-D1-1 to NF-D1-4, NF-B1-1 to NF-B1-4 and NF-D8-1 to NF-D8-5 stand as recorded;
none was commissioned or acted on here.

**Patch application** (P15 declarative exact-before `setValue`; each file written from its bound commit with `git show`, sha256 equal to the
producer record, not edited; `--allow-canonical`, plus `--strict-parity` for every bilingual B-2 unit). Every run exited 0 and every planned op
applied as FIX (311 ops: C1 46, A1 38, T01 218, T08 9). Parity warnings equalled the expected set exactly: none for the 31 strict units; the one
recorded single-locale warning each for `gemini_jun05_a_mc_lithium_toxicity_36` (zh edited, en untouched) and `trad_ppt_04` (en edited, zh
untouched), as in C1 `patch-runs.log`; and one "zh edited, en untouched" warning per changed zh field for every D-2 unit (227), equal to each
producer's per-unit `patch-run.log`. Before each unit the target record hashed to its frozen baseline (D-2: parent hash), and after it to its
producer candidate under both conventions (`json2`, `stableJson0`), which also equals the checker-recorded candidate; every other record, record
order, the envelope and `meta` deep-equalled the pre-unit state.

**Bank SHA-256** (before → after; no other bank changed):
- `capnography-canonical.json` (1 unit): `36d72a89405fe4400f27b3b8969cdbe1c51f3217151f8b2592b7f877d636f20c` → `e4f941635d24b3ce64160b9c366458ed9538f699560471016477c26b5f611e9d`.
- `device-canonical.json` (1 unit): `83d5a6ac7219524f4c528265291cbee2ed5b2f17c13fbeb3649342bae2e4aac5` → `4d358c50a18bca822a2c1385a503c0b34016706d0dbb64f66b2ca9187045f9ec`.
- `gemini-canonical.json` (22 units): `ce54d216cb0b695929b1ba2d9c944f27d709c350a1116f4ffcee5158c4ac1663` → `3c4b41f9d11a8f58ce588908307bca85e3bc10e5ca6a480d72086d17b365c8ce`.
- `gpt-canonical.json` (24 units): `03d8ef12857c8d55d9bd7c48fbe9ae1aa5ab52985c2f2a80f48cd4d21f5987cd` → `1f09ecb546f8e07f1e3a0bc90eb375ac52c189994266a371d2ef3c0a1da5e029`.
- `hard-cases-canonical.json` (1 unit): `c660e41367de8b7de73ccc4ab565b3f3ea94ce01f63fb0e66edc8814074750ba` → `7ec420d9a75a8e650bff064e89a39340a6aed5e917ae4cb3654a7b9511bc1ac6`.
- `lab-canonical.json` (4 units): `1038cb68f6b91f6a2c981562d97ad9e16179db9b1332c75725fd538595c44b05` → `ddbe9d05b515bd28ef6b36cb30829a4640f74bc4c96d0cc721355cb337efb9e2`.
- `visual-canonical.json` (6 units): `b2acc8ff2b59c3d45e6f3a41d98e38e7ebcd4b8b620010633dcb36bcae585c36` → `32a4704447fdca6bc27e561751b7faefb0f2c73d6ea08542fa6c567ed89891c4`.

**Verification** (exit codes; baseline at `8112373` before any patch → integrated): `validate-bank -- banks/*.json` 0 → 0;
`audit` 0 → 0 (advisory text-hygiene 949 → 944; TH11 zh-untranslated 9 → 4; no new class); `audit:references` 0 → 0 (legacy);
`test-visuals` 0 → 0 (visual-, capnography- and device-canonical changed text only); `test:grading` 0 → 0; `test:audit-references` 0 → 0;
`test:schema-bank` 0 → 0; `tsc -b --pretty false` 0 → 0; `build` 0 → 0; `audit:references:widened` 1 → 1 (pre-existing, identical
failure class): 453 occurrences in 92 items → 256 in 59. Scripted against the frozen `TRANCHES-B2.json` records: all
197 frozen occurrences of the 33 landed B-2 units are gone and the removal is exactly those 197; 0 new anywhere (D-2 units: 0 before, 0 after);
every other occurrence (including the 250 frozen records of unlanded B-2 items) identical by bank, item, field, locale, offsets, token,
rules and classification.

**Census.** `census:check` 0 on the integrated tree without regeneration (text-only deltas; no census movement). Not committed.

**Provenance.** `npm run provenance:banks` 0; only `generatedAt` and `inputGitSha` changed (no ID added or retired), so the file was restored
to its committed bytes and is not part of this commit.

**Learner history.** Every unit is a text-only change. No key changed, no ID moved, and no history is affected. (Mechanical proof: across the
59 target items, 311 leaves changed, one per op, every one an `.en`/`.zh` string — `.zh` only for D-2 — with the leaf structure unchanged.)

Exposure and benchmark: pre-repair hashes of all 59 units are recorded in `UNITS.json` (both conventions). `PROJECT-HISTORY.md` publication is
deferred to the PUB-R2-3 seat. Local commit only — not pushed, merged or deployed.

## INT-R2-3 — B-2 C1 and D-2 T08 return-1 repairs, canonical integration (2026-11-22)

Executes the frozen INT-R2-3 work order (`AgentCommons/shrimp-dogfooding-reconciliation-2026-11-20-r1/r2-orders/INT-R2-3-RETURNS-CANONICAL-INTEGRATION.md`,
sha256 `494478da723a088600334a2f23ab9139e7f80152dcb95a445a9193dae83e00b8`) on owner launch, under `REPAIR_DISPATCH_R2.md`
(sha256 `2e5174503d45ba2580bcdb50c4cca5d914f45e4ce621f3946379269b1eef504d`) CT-1 to CT-12 and §5, and the INT-R2-2 order's procedure (`784619595f1b5c7653ad9f41d58f86a6adceb7016af176a0dce5a11cc9fbdc4c`).
P2 conformance of the returns and acceptance of INT-R2-2: architect seat (Claude Opus 5.5, claude.ai),
`r2-orders/R2-ARCHITECT-INT-R2-2-ACCEPTANCE-AND-RETURNS-2026-11-22.md` (sha256 `f8c8898ac2e6352dc633a51c46340207c27206294d0ded8b3d68f7a7e08641c6`), dispositions
`INT_R2_2_ACCEPTED`, `B2_TRANCHE_C1_RETURN_1_ELIGIBLE_1_HELD_0` and `D2_TRANCHE_8_RETURN_1_ELIGIBLE_2_HELD_0`.
Integrator: Claude Code / Claude Opus 5.5 (`claude-opus-5-5`), high effort, session `2caec125-f72c-4adf-a08b-9f4b5bae4d61`
(fresh; not the architect, not any producer or checker of these returns or their round 1, and not the INT-R2-2 integrator) — mechanical
integration only. This seat discharges no content review: content rests on the return checkers (CT-5(c): delta-scoped) and conformance on
the architect.
Worktree `Project Shrimp R2-INT-R2-3 worktree`, branch `claude/r2-int-r2-3`, base the INT-R2-2 commit `95e99dcfc5a4034541b2ef25f859537cbcc6f9d9` (Option B: INT-R2-2 is
accepted but not yet published; `origin/main` = `8112373`, as expected). Evidence: `scratch/dogfood-r2-2026-11-20/INT-R2-3/` (unit table `UNITS.json`
sha256 `2c266cbc5b160b0b9fd5b6c96a764aa500dc8c0c634809a65492d8b60cd72c7b`, derived from the frozen records before any write).

**Bound records** (`scratch/dogfood-r2-2026-11-20/`; native `shasum -a 256`, every freeze verified with `shasum -c`, all lines OK):
`B-2/TRANCHES-B2.json` `2f9d7de4…b8e3`, `D-2/TRANCHES-ELIGIBLE.json` `308f66cf…f73f`;
return freezes C1 `5804bcb4…15e6`, T08 `067a9725…e1ff`;
return-checker records C1 `disposition.json` `f1ec8c65…7eeb` (freeze `1aab8c01…950a`),
T08 `dispositions.json` `ec160b96…49f4` (freeze `5648a38d…f228`).
Return commits: `1c912da` (single parent `22353cd`) modifies only the `gemini_b1_06` patch; `3ebf7889` (single parent `d0b4bf5`) modifies only the
two T08 patches. The superseded round-1 blobs of these three files (at `22353cd` and `d0b4bf5`) were never applied.

**Integrated units** — 3 same-ID, same-position, text-only repairs; no ID added or retired; applied serially in §0 order; no unit skipped.
A D-2 unit is one parent with all of its leaves.

| # | ID (bank) | Tranche / round-1 hold | Finding class | Return producer / return checker | Ops | Parity | Disposition |
|---:|---|---|---|---|---:|---|---|
| 1 | `gemini_b1_06` (`gemini-canonical`) | B-2 C1 return 1 / C1 checker HOLD (B2_C1_CHECK_COMPLETE_ACCEPT_24_HOLD_1) | B-2R reference rewrite | Opus `84553744…` / Astra `01a20663-6697…` | 2 | strict, none | ACCEPT_WITH_NOTES |
| 2 | `claude_cs_jun06_adult_immunization_hpm_01` (`hard-cases-canonical`) | D-2 T08 return 1 / T08 checker HOLD (D2_T08_CHECKER_COMPLETE_ACCEPT_13_HELD_2) | D-2 zh delta | Opus `f5e357c0…` / Astra `01a20663-8fe0…` | 3 | zh-only, 3 expected warnings | ACCEPT |
| 3 | `dev_pca_lockout_max_demands_01` (`device-canonical`) | D-2 T08 return 1 / T08 checker HOLD (D2_T08_CHECKER_COMPLETE_ACCEPT_13_HELD_2) | D-2 zh delta | Opus `f5e357c0…` / Astra `01a20663-8fe0…` | 1 | zh-only, 1 expected warning | ACCEPT |

Return producers: Claude Opus 5.5 fresh sessions (fallback authorized), C1 `84553744-b86a-4cf8-bf15-513b9fcd8a10`, T08 `f5e357c0-fe89-45c5-bbf8-894d395753df`.
Return checkers: the round-1 Codex `gpt-6.2-astra` high checkers, resumed, C1 `01a20663-6697-7702-a1f6-7c4fadfabdad`, T08 `01a20663-8fe0-7bc2-8f75-526e36a57593`;
terminals `B2_C1_RECHECKED` and `D2_T08_RECHECKED`. Option B zh of `gemini_b1_06` (NF-B1-2) and options D of the two T08 parents (NF-D8-3)
were outside the return surfaces and are unchanged; those findings stand as recorded and were not acted on here.

**Patch application** (P15 declarative exact-before `setValue`; each file written from its bound return commit with `git show`, sha256 equal
to the producer record, not edited; `--allow-canonical`, plus `--strict-parity` for `gemini_b1_06`). Every run exited 0 and every planned op
applied as FIX (6 ops: `gemini_b1_06` 2, `claude_cs_jun06_adult_immunization_hpm_01` 3, `dev_pca_lockout_max_demands_01` 1). Parity warnings equalled the expected set exactly:
none for the strict unit, and one "zh edited, en untouched" warning per changed zh field for each D-2 unit (3 and 1), equal to each return
producer's per-unit `patch-run.log` (unit 09's set includes the round-1 exhibit op carried byte-unchanged). Before each unit the target record
hashed to its frozen baseline (D-2: parent hash), and after it to its return candidate under both conventions (`json2`, `stableJson0`),
which also equals the return checker's recorded candidate; every other record, record order, the envelope and `meta` deep-equalled the
pre-unit state.

**Bank SHA-256** (before → after; no other bank changed; each "before" equals the INT-R2-2 "after" for that bank):
- `device-canonical.json` (1 unit): `4d358c50a18bca822a2c1385a503c0b34016706d0dbb64f66b2ca9187045f9ec` → `b9a8ab194fe1f06ee32f88a4367ffe365a6ecdd33ef534756d164b5f5db08b8b`.
- `gemini-canonical.json` (1 unit): `3c4b41f9d11a8f58ce588908307bca85e3bc10e5ca6a480d72086d17b365c8ce` → `24fb3ec25353efad35a09b406c6e4b33cc5dd782e77d096d6823f31eebff63b1`.
- `hard-cases-canonical.json` (1 unit): `7ec420d9a75a8e650bff064e89a39340a6aed5e917ae4cb3654a7b9511bc1ac6` → `defe094335f891f6b89e0ae3d5829259ed7a5360ff79decfcd804434ddab9c17`.

**Verification** (exit codes; baseline at `95e99dc` before any patch → integrated): `validate-bank -- banks/*.json` 0 → 0;
`audit` 0 → 0 (advisory output byte-identical); `audit:references` 0 → 0 (legacy); `test-visuals` 0 → 0 (device-canonical changed
text only); `test:grading` 0 → 0; `test:audit-references` 0 → 0; `test:schema-bank` 0 → 0; `tsc -b --pretty false` 0 → 0; `build` 0 → 0;
`audit:references:widened` 1 → 1 (pre-existing, identical failure class): 256 occurrences in 59 items → 250 in
58. Scripted against the frozen `TRANCHES-B2.json` records: exactly the 6 frozen occurrences of `gemini_b1_06` are gone and the
removal is exactly those 6; 0 new anywhere (D-2 units: 0 before, 0 after); every other occurrence identical by bank,
item, field, locale, offsets, token, rules and classification, including the 244 frozen records of still-unlanded B-2 items (the
197 frozen records of the 33 INT-R2-2-landed items are absent at the base and after).

**Census.** `census:check` 0 on the integrated tree without regeneration (text-only deltas; no census movement). Not committed.

**Provenance.** `npm run provenance:banks` 0; only `generatedAt` and `inputGitSha` changed (no ID added or retired), so the file was restored
to its committed bytes and is not part of this commit.

**Learner history.** Text-only. No key changed, no ID moved, and no history is affected. (Mechanical proof: across the
3 target items, 6 leaves changed, one per op, every one an `.en`/`.zh` string — `.zh` only for D-2 — with the leaf structure unchanged.)

Exposure and benchmark: pre-repair hashes of all 3 units are recorded in `UNITS.json` (both conventions). `PROJECT-HISTORY.md` publication is
deferred to the PUB-R2-3 seat, which publishes `95e99dc` and this commit together. Local commit only — not pushed, merged or deployed.

## INT-R2-4 — R2 holiday wave 1: D-2 zh-only repairs (T02–T07, T14–T16, T08F1) and B-2 C2 positional-reference repairs, canonical integration (2026-11-27)

Executes the frozen INT-R2-4 work order (`AgentCommons/shrimp-dogfooding-reconciliation-2026-11-20-r1/r2-orders/INT-R2-4-HOLIDAY-WAVE-1-CANONICAL-INTEGRATION.md`,
sha256 `83b1bb145f17305cf2334c6fb56b829b45f5c30819f8f3fc68b229a3e03e6ea1`) on owner launch (launch text `r2-orders/R2-ARCHITECT-LAUNCH-INT-R2-4-PUB-R2-5-2026-11-27.md`,
sha256 `34c8c715a26983a904e3abb6dc9056f3b7194d31531cc4377061a169d1669947`), under `REPAIR_DISPATCH_R2.md` (sha256 `2e5174503d45ba2580bcdb50c4cca5d914f45e4ce621f3946379269b1eef504d`) CT-1 to CT-12 and §5,
the D-2 order (`f3ff0690c95f682da09e13c4bb12ece804446de6c1ebc8be4e98fe120b31c22b`), the B-2 order (`3c890d4a419bbcf5c4aa8c218f78d8dff5dd91428dd2446e40e06866527505f2`) and the holiday-wave amendments AM-7 to AM-10
(`348e4355537f536a1fccedf10bf34aaa3e11ff690d6cb8687471d057468a9ce8`; AM-8 is the mandate) with AM-7(c)-1 (`e1b315c729b8157990a809ae0e01baf94326f8b2eb393f4cea1b59645b3a268d`).
P2 spec conformance: architect seat (Claude Opus 5.5, claude.ai), `r2-orders/R2-ARCHITECT-HOLIDAY-WAVE-1-P2-CONFORMANCE-2026-11-27.md`
(sha256 `3a836aeb86c74919c7557af3162c7cd271e9b01faefbcaebbf9570aa0092780f`) and `r2-orders/R2-ARCHITECT-T08F1-P2-CONFORMANCE-AND-WAVE-1-INT-SCOPE-2026-11-27.md`
(sha256 `445ec0b353a204245ea65e1c18e021a69a00e8681091d3f34a4bc3db173e746c`; its §4 is the scope, terminal `WAVE_1_INT_SCOPE_68_UNITS`), tranche terminals
`D2_TRANCHE_2_ELIGIBLE_17_HELD_0`, `D2_TRANCHE_3_ELIGIBLE_3_HELD_2`, `D2_TRANCHE_4_ELIGIBLE_2_HELD_1`, `D2_TRANCHE_5_ELIGIBLE_4_HELD_0`, `D2_TRANCHE_6_ELIGIBLE_3_HELD_0`, `D2_TRANCHE_7_ELIGIBLE_5_HELD_0`, `D2_TRANCHE_14_ELIGIBLE_19_HELD_1`, `D2_TRANCHE_15_ELIGIBLE_15_HELD_2`, `D2_TRANCHE_16_ELIGIBLE_19_HELD_1`, `D2_T08F1_ELIGIBLE_1_HELD_0`, `B2_TRANCHE_C2_ELIGIBLE_22_HELD_3`.
Integrator: Claude Code / Claude Opus 5.5 (`claude-opus-5-5`), high effort, session `14b67574-3e8b-47ef-ac56-00afd32ad45a` (fresh, no prior R2 role;
pre-evidence literal search for its own ID across the R2 evidence and reconciliation trees: zero matches) — mechanical integration only. This seat
discharges no content review: content rests on the tranche checkers (CT-5(c): delta-scoped) and conformance on the architect.
Worktree `Project Shrimp R2-INT-R2-4 worktree`, branch `claude/r2-int-r2-4`, base `origin/main` = `0488897437e807845fc0a297b6704fb88968b8ca` (PUB-R2-4; equals the expected base, no
drift). Evidence: `scratch/dogfood-r2-2026-11-20/INT-R2-4/` (unit table `UNITS.json` sha256
`e8d5caf24dd0692f7de5724c7751f9da976a7225b33a79490364bbc0e4710683`, derived by script from the frozen producer manifests and checker dispositions before any write).

**Bound records** (`scratch/dogfood-r2-2026-11-20/`; native `shasum -a 256`, every freeze verified with `shasum -c`, all lines OK at the listed entry counts):
`D-2/TRANCHES-ELIGIBLE.json` `308f66cf…f73f`, `D-2/ROUTES.json` `7287b4e8…d58f`, `D-2/FREEZE.sha256` `050e402e…5792`,
`B-2/TRANCHES-B2.json` `2f9d7de4…b8e3`, `B-2/FREEZE-B2.sha256` `4bca2e70…66a4`; producer / checker freezes
T02 `e10a5620…cf9e` / `4691ae22…8a09`, T03 `22cd563c…24f3` / `45f5559f…a483`, T04 `0da511e5…7457` / `4ad467b9…165b`, T05 `0bb11daf…e8b8` / `1fec9a0e…512f`, T06 `c0354455…70a2` / `0713d680…964c`, T07 `42ef0ad3…cb58` / `0e9f68a5…8e8e`, T14 `b99254b7…46fc` / `f0715d18…a959`, T15 `35a321f5…a096` / `283d08d2…df73`, T16 `4fd93d01…a021` / `991b4dc7…90a8`, T08F1 `e6906fe1…cc75` / `e52ecf2e…02b6`, C2 `e7a0bef8…5339` / `6b145995…88e0`.
Patch commits (each a commit object adding only its tranche's `scripts/patches/` files, empty `banks/` diff, added set equal to the producer
manifest's patch set; parents per AM-7(c)): `15f0eb9` ← `0488897` (17), `ab4ca98` ← `15f0eb9` (5), `9e6a297` ← `ab4ca98` (3); `9bd8106` ← `0488897` (4),
`d36b13b` ← `9bd8106` (3), `cc3294c` ← `d36b13b` (5); `6efc0c8` ← `0488897` (7), `8626ae0` ← `6efc0c8` (3), `8e983f1` ← `8626ae0` (4), `e0973bd` ← `8e983f1` (1);
`28bead0` ← `0488897` (25). The T14–T16 checker freezes' `replay/scripts/patch-raw.ts` symlink resolved natively (case A; no fallback used).

**Integrated units** — 68 same-ID, same-position, text-only repairs (46 D-2 parents, 22 B-2 items); no ID added or retired;
applied serially in §0 order (producer-manifest order within each tranche; C2 in `MANIFEST.json` `units` key order); no unit skipped. A D-2 unit is one parent
with all of its leaves.

*D-2 T02 (zh-only meaning repairs; Astra route).* Patch commit `15f0eb919f6273f8d4a6338fca05bbeadf9578df`; producer Codex `gpt-6.2-astra` high `01a21634-b0b3-73c2-a5fe-9aef11d486dc`; checker Claude Opus 5.5 `6fd57faa-5d26-4050-a1dc-6db8e16b48bd`; terminals `D2_TRANCHE_2_ELIGIBLE_17_HELD_0` (architect), `D2_T02_CHECKER_COMPLETE_ACCEPT_17_HELD_0` (checker).

| # | ID (bank) | Finding class | Producer / checker | Ops | Parity | Disposition |
|---:|---|---|---|---:|---|---|
| 1 (unit 01) | `vit_gpt_2026_07_02_t01_003` (`gpt-canonical`) | D-2 zh delta | Astra `01a21634-b0b3…` / Opus `6fd57faa…` | 11 | zh-only, 11 expected warnings | ACCEPT_WITH_NOTES |
| 2 (unit 02) | `vit_gpt_2026_07_02_t01_004` (`gpt-canonical`) | D-2 zh delta | Astra `01a21634-b0b3…` / Opus `6fd57faa…` | 9 | zh-only, 9 expected warnings | ACCEPT_WITH_NOTES |
| 3 (unit 03) | `vit_gpt_2026_07_02_t01_005` (`gpt-canonical`) | D-2 zh delta | Astra `01a21634-b0b3…` / Opus `6fd57faa…` | 12 | zh-only, 12 expected warnings | ACCEPT_WITH_NOTES |
| 4 (unit 04) | `vit_gpt_2026_07_02_t01_006` (`gpt-canonical`) | D-2 zh delta | Astra `01a21634-b0b3…` / Opus `6fd57faa…` | 12 | zh-only, 12 expected warnings | ACCEPT |
| 5 (unit 05) | `vit_gpt_2026_07_02_t02_001` (`gpt-canonical`) | D-2 zh delta | Astra `01a21634-b0b3…` / Opus `6fd57faa…` | 9 | zh-only, 9 expected warnings | ACCEPT |
| 6 (unit 06) | `vit_gpt_2026_07_02_t02_002` (`gpt-canonical`) | D-2 zh delta | Astra `01a21634-b0b3…` / Opus `6fd57faa…` | 15 | zh-only, 15 expected warnings | ACCEPT |
| 7 (unit 07) | `vit_gpt_2026_07_02_t02_003` (`gpt-canonical`) | D-2 zh delta | Astra `01a21634-b0b3…` / Opus `6fd57faa…` | 7 | zh-only, 7 expected warnings | ACCEPT_WITH_NOTES |
| 8 (unit 08) | `vit_gpt_2026_07_02_t02_004` (`gpt-canonical`) | D-2 zh delta | Astra `01a21634-b0b3…` / Opus `6fd57faa…` | 11 | zh-only, 11 expected warnings | ACCEPT_WITH_NOTES |
| 9 (unit 09) | `vit_gpt_2026_07_02_t02_005` (`gpt-canonical`) | D-2 zh delta | Astra `01a21634-b0b3…` / Opus `6fd57faa…` | 12 | zh-only, 12 expected warnings | ACCEPT_WITH_NOTES |
| 10 (unit 10) | `vit_gpt_2026_07_02_t02_006` (`gpt-canonical`) | D-2 zh delta | Astra `01a21634-b0b3…` / Opus `6fd57faa…` | 9 | zh-only, 9 expected warnings | ACCEPT |
| 11 (unit 11) | `vit_gpt_2026_07_02_t03_001` (`gpt-canonical`) | D-2 zh delta | Astra `01a21634-b0b3…` / Opus `6fd57faa…` | 8 | zh-only, 8 expected warnings | ACCEPT_WITH_NOTES |
| 12 (unit 12) | `vit_gpt_2026_07_02_t03_002` (`gpt-canonical`) | D-2 zh delta | Astra `01a21634-b0b3…` / Opus `6fd57faa…` | 11 | zh-only, 11 expected warnings | ACCEPT_WITH_NOTES |
| 13 (unit 13) | `vit_gpt_2026_07_02_t03_003` (`gpt-canonical`) | D-2 zh delta | Astra `01a21634-b0b3…` / Opus `6fd57faa…` | 10 | zh-only, 10 expected warnings | ACCEPT |
| 14 (unit 14) | `vit_gpt_2026_07_02_t03_004` (`gpt-canonical`) | D-2 zh delta | Astra `01a21634-b0b3…` / Opus `6fd57faa…` | 10 | zh-only, 10 expected warnings | ACCEPT |
| 15 (unit 15) | `vit_gpt_2026_07_02_t03_005` (`gpt-canonical`) | D-2 zh delta | Astra `01a21634-b0b3…` / Opus `6fd57faa…` | 11 | zh-only, 11 expected warnings | ACCEPT |
| 16 (unit 16) | `vit_gpt_2026_07_02_t03_006` (`gpt-canonical`) | D-2 zh delta | Astra `01a21634-b0b3…` / Opus `6fd57faa…` | 11 | zh-only, 11 expected warnings | ACCEPT |
| 17 (unit 17) | `gpt_2026_06_19_case_ici_pneumonitis_01_bowtie` (`gpt-canonical`) | D-2 zh delta | Astra `01a21634-b0b3…` / Opus `6fd57faa…` | 9 | zh-only, 9 expected warnings | ACCEPT_WITH_NOTES |

*D-2 T03 (zh-only meaning repairs; Astra route).* Patch commit `ab4ca98b812a97ab695029bc46c3f2ac9dcb858f`; producer Codex `gpt-6.2-astra` high `01a21634-b0b3-73c2-a5fe-9aef11d486dc`; checker Claude Opus 5.5 `6fd57faa-5d26-4050-a1dc-6db8e16b48bd`; terminals `D2_TRANCHE_3_ELIGIBLE_3_HELD_2` (architect), `D2_T03_CHECKER_COMPLETE_ACCEPT_3_HELD_2` (checker).

| # | ID (bank) | Finding class | Producer / checker | Ops | Parity | Disposition |
|---:|---|---|---|---:|---|---|
| 1 (unit 02) | `gpt_2026_07_03_2114_t3_clozapine_infection_highlight_02` (`gpt-canonical`) | D-2 zh delta | Astra `01a21634-b0b3…` / Opus `6fd57faa…` | 8 | zh-only, 8 expected warnings | ACCEPT_WITH_NOTES |
| 2 (unit 03) | `gpt_balance5_2026_07_16_bt_cardiovascular_endocrine_medications_12` (`gpt-canonical`) | D-2 zh delta | Astra `01a21634-b0b3…` / Opus `6fd57faa…` | 7 | zh-only, 7 expected warnings | ACCEPT_WITH_NOTES |
| 3 (unit 05) | `gpt_case_client_advocacy_refusal_01` (`gpt-canonical`) | D-2 zh delta | Astra `01a21634-b0b3…` / Opus `6fd57faa…` | 13 | zh-only, 13 expected warnings | ACCEPT_WITH_NOTES |

*D-2 T04 (zh-only meaning repairs; Astra route).* Patch commit `9e6a2970d2ff19ee9e72da453b1714f4d0c80609`; producer Codex `gpt-6.2-astra` high `01a21634-b0b3-73c2-a5fe-9aef11d486dc`; checker Claude Opus 5.5 `6fd57faa-5d26-4050-a1dc-6db8e16b48bd`; terminals `D2_TRANCHE_4_ELIGIBLE_2_HELD_1` (architect), `D2_T04_CHECKER_COMPLETE_ACCEPT_2_HELD_1` (checker).

| # | ID (bank) | Finding class | Producer / checker | Ops | Parity | Disposition |
|---:|---|---|---|---:|---|---|
| 1 (unit 01) | `gpt_case_gallstone_pancreatitis_01` (`hard-cases-canonical`) | D-2 zh delta | Astra `01a21634-b0b3…` / Opus `6fd57faa…` | 7 | zh-only, 7 expected warnings | ACCEPT_WITH_NOTES |
| 2 (unit 02) | `gpt_case_hipaa_disclosure_breach_01` (`gpt-canonical`) | D-2 zh delta | Astra `01a21634-b0b3…` / Opus `6fd57faa…` | 18 | zh-only, 18 expected warnings | ACCEPT_WITH_NOTES |

*D-2 T05 (zh-only meaning repairs; Astra route).* Patch commit `9bd81066c7f002355648dbbb7c7a13ddb683c57d`; producer Codex `gpt-6.2-astra` high `01a21634-e3bc-7b63-908f-170f1af48fa6`; checker Claude Opus 5.5 `a0fe9cd3-28a1-40b6-abe1-cd9d724825c0`; terminals `D2_TRANCHE_5_ELIGIBLE_4_HELD_0` (architect), `D2_T05_CHECKER_COMPLETE_ACCEPT_4_HELD_0` (checker).

| # | ID (bank) | Finding class | Producer / checker | Ops | Parity | Disposition |
|---:|---|---|---|---:|---|---|
| 1 (unit 01) | `gpt_case_mass_casualty_start_triage_01` (`gpt-canonical`) | D-2 zh delta | Astra `01a21634-e3bc…` / Opus `a0fe9cd3…` | 7 | zh-only, 7 expected warnings | ACCEPT_WITH_NOTES |
| 2 (unit 02) | `gpt_case_nine_month_well_child_safety_01_bowtie` (`gpt-canonical`) | D-2 zh delta | Astra `01a21634-e3bc…` / Opus `a0fe9cd3…` | 1 | zh-only, 1 expected warning | ACCEPT_WITH_NOTES |
| 3 (unit 03) | `gpt_case_nine_month_well_child_safety_01` (`gpt-canonical`) | D-2 zh delta | Astra `01a21634-e3bc…` / Opus `a0fe9cd3…` | 5 | zh-only, 5 expected warnings | ACCEPT_WITH_NOTES |
| 4 (unit 04) | `gpt_case_nurse_provider_conflict_01` (`gpt-canonical`) | D-2 zh delta | Astra `01a21634-e3bc…` / Opus `a0fe9cd3…` | 4 | zh-only, 4 expected warnings | ACCEPT |

*D-2 T06 (zh-only meaning repairs; Astra route).* Patch commit `d36b13bc82309f597bdef57e422a1c8f2ca0d6bb`; producer Codex `gpt-6.2-astra` high `01a21634-e3bc-7b63-908f-170f1af48fa6`; checker Claude Opus 5.5 `a0fe9cd3-28a1-40b6-abe1-cd9d724825c0`; terminals `D2_TRANCHE_6_ELIGIBLE_3_HELD_0` (architect), `D2_T06_CHECKER_COMPLETE_ACCEPT_3_HELD_0` (checker).

| # | ID (bank) | Finding class | Producer / checker | Ops | Parity | Disposition |
|---:|---|---|---|---:|---|---|
| 1 (unit 01) | `gpt_case_opioid_recovery_relapse_risk_01` (`gpt-canonical`) | D-2 zh delta | Astra `01a21634-e3bc…` / Opus `a0fe9cd3…` | 9 | zh-only, 9 expected warnings | ACCEPT_WITH_NOTES |
| 2 (unit 02) | `gpt_case_overdue_preventive_screening_01` (`gpt-canonical`) | D-2 zh delta | Astra `01a21634-e3bc…` / Opus `a0fe9cd3…` | 8 | zh-only, 8 expected warnings | ACCEPT_WITH_NOTES |
| 3 (unit 03) | `gpt_case_pe_2026_06_16_case_pulmonary_embolism_01` (`hard-cases-canonical`) | D-2 zh delta | Astra `01a21634-e3bc…` / Opus `a0fe9cd3…` | 6 | zh-only, 6 expected warnings | ACCEPT |

*D-2 T07 (zh-only meaning repairs; Astra route).* Patch commit `cc3294cce83cef8f55326b4474b35a7ca4d53c08`; producer Codex `gpt-6.2-astra` high `01a21634-e3bc-7b63-908f-170f1af48fa6`; checker Claude Opus 5.5 `a0fe9cd3-28a1-40b6-abe1-cd9d724825c0`; terminals `D2_TRANCHE_7_ELIGIBLE_5_HELD_0` (architect), `D2_T07_CHECKER_COMPLETE_ACCEPT_5_HELD_0` (checker).

| # | ID (bank) | Finding class | Producer / checker | Ops | Parity | Disposition |
|---:|---|---|---|---:|---|---|
| 1 (unit 01) | `gpt_case_unsafe_assignment_01` (`gpt-canonical`) | D-2 zh delta | Astra `01a21634-e3bc…` / Opus `a0fe9cd3…` | 10 | zh-only, 10 expected warnings | ACCEPT_WITH_NOTES |
| 2 (unit 02) | `gpt_case_unsafe_premature_discharge_01` (`gpt-canonical`) | D-2 zh delta | Astra `01a21634-e3bc…` / Opus `a0fe9cd3…` | 4 | zh-only, 4 expected warnings | ACCEPT |
| 3 (unit 03) | `gpt_pharm_easy_medium_2026_06_21_a_matrix_high_alert_admin_09` (`gpt-canonical`) | D-2 zh delta | Astra `01a21634-e3bc…` / Opus `a0fe9cd3…` | 7 | zh-only, 7 expected warnings | ACCEPT |
| 4 (unit 04) | `gpt_pharm_easy_medium_2026_06_21_b_mc_potassium_iv_push_12` (`gpt-canonical`) | D-2 zh delta | Astra `01a21634-e3bc…` / Opus `a0fe9cd3…` | 7 | zh-only, 7 expected warnings | ACCEPT |
| 5 (unit 05) | `gpt_pph_2026_06_16_case_01` (`hard-cases-canonical`) | D-2 zh delta | Astra `01a21634-e3bc…` / Opus `a0fe9cd3…` | 4 | zh-only, 4 expected warnings | ACCEPT_WITH_NOTES |

*D-2 T14 (zh-only meaning repairs; Claude route).* Patch commit `6efc0c8ea8195aa07dfa47d5cbefcbfb912aa8aa`; producer Claude Opus 5.5 `1f05a1df-778a-4235-8f1c-454052c9704c`; checker Codex `gpt-6.2-astra` high `01a21a6e-c7e5-7480-abb1-0b9470df944e`; terminals `D2_TRANCHE_14_ELIGIBLE_19_HELD_1` (architect), `D2_T14_CHECKER_COMPLETE_ACCEPT_19_HELD_1` (checker).

| # | ID (bank) | Finding class | Producer / checker | Ops | Parity | Disposition |
|---:|---|---|---|---:|---|---|
| 1 (unit 03) | `gemini_b1_07` (`gemini-canonical`) | D-2 zh delta | Opus `1f05a1df…` / Astra `01a21a6e-c7e5…` | 1 | zh-only, 1 expected warning | ACCEPT_WITH_NOTES |
| 2 (unit 04) | `gemini_b10_06` (`gemini-canonical`) | D-2 zh delta | Opus `1f05a1df…` / Astra `01a21a6e-c7e5…` | 1 | zh-only, 1 expected warning | ACCEPT |
| 3 (unit 06) | `gemini_b2_08` (`gemini-canonical`) | D-2 zh delta | Opus `1f05a1df…` / Astra `01a21a6e-c7e5…` | 1 | zh-only, 1 expected warning | ACCEPT |
| 4 (unit 10) | `gemini_c1_07` (`gemini-canonical`) | D-2 zh delta | Opus `1f05a1df…` / Astra `01a21a6e-c7e5…` | 1 | zh-only, 1 expected warning | ACCEPT |
| 5 (unit 11) | `gemini_c1_09` (`gemini-canonical`) | D-2 zh delta | Opus `1f05a1df…` / Astra `01a21a6e-c7e5…` | 1 | zh-only, 1 expected warning | ACCEPT |
| 6 (unit 12) | `gemini_c10_04` (`gemini-canonical`) | D-2 zh delta | Opus `1f05a1df…` / Astra `01a21a6e-c7e5…` | 2 | zh-only, 2 expected warnings | ACCEPT_WITH_NOTES |
| 7 (unit 20) | `gemini_d2_doac_01` (`gemini-canonical`) | D-2 zh delta | Opus `1f05a1df…` / Astra `01a21a6e-c7e5…` | 3 | zh-only, 3 expected warnings | ACCEPT |

*D-2 T15 (zh-only meaning repairs; Claude route).* Patch commit `8626ae09aad5ccb6a09703202bcfe0f57e4c322f`; producer Claude Opus 5.5 `1f05a1df-778a-4235-8f1c-454052c9704c`; checker Codex `gpt-6.2-astra` high `01a21a6e-c7e5-7480-abb1-0b9470df944e`; terminals `D2_TRANCHE_15_ELIGIBLE_15_HELD_2` (architect), `D2_T15_CHECKER_COMPLETE_ACCEPT_15_HELD_2` (checker).

| # | ID (bank) | Finding class | Producer / checker | Ops | Parity | Disposition |
|---:|---|---|---|---:|---|---|
| 1 (unit 12) | `gemini_gapfill_case_2026_06_10_case_imm_01` (`gemini-canonical`) | D-2 zh delta | Opus `1f05a1df…` / Astra `01a21a6e-c7e5…` | 2 | zh-only, 2 expected warnings | ACCEPT_WITH_NOTES |

*D-2 T16 (zh-only meaning repairs; Claude route).* Patch commit `8e983f1c4adc9e986ddb252e83409ace72f17a8d`; producer Claude Opus 5.5 `1f05a1df-778a-4235-8f1c-454052c9704c`; checker Codex `gpt-6.2-astra` high `01a21a6e-c7e5-7480-abb1-0b9470df944e`; terminals `D2_TRANCHE_16_ELIGIBLE_19_HELD_1` (architect), `D2_T16_CHECKER_COMPLETE_ACCEPT_19_HELD_1` (checker).

| # | ID (bank) | Finding class | Producer / checker | Ops | Parity | Disposition |
|---:|---|---|---|---:|---|---|
| 1 (unit 03) | `gemini_jun05_a_sata_central_line_11` (`gemini-canonical`) | D-2 zh delta | Opus `1f05a1df…` / Astra `01a21a6e-c7e5…` | 1 | zh-only, 1 expected warning | ACCEPT_WITH_NOTES |
| 2 (unit 13) | `gemini_ppt_ngn_2026_06_22_q9` (`gemini-canonical`) | D-2 zh delta | Opus `1f05a1df…` / Astra `01a21a6e-c7e5…` | 6 | zh-only, 6 expected warnings | ACCEPT_WITH_NOTES |
| 3 (unit 17) | `trad_batchB_01` (`gemini-canonical`) | D-2 zh delta | Opus `1f05a1df…` / Astra `01a21a6e-c7e5…` | 1 | zh-only, 1 expected warning | ACCEPT |

*D-2 T08F1 (AM-10 NF-D8-1 follow-up on the INT-R2-2 T08 landing; Claude route).* Patch commit `e0973bdfd6b5bc1380e40ea7c2173db580690a88`; producer Claude Opus 5.5 `1f05a1df-778a-4235-8f1c-454052c9704c`; checker Codex `gpt-6.2-astra` high `01a21b62-8642-7df2-b2a5-41f3c46ee515`; terminals `D2_T08F1_ELIGIBLE_1_HELD_0` (architect), `D2_T08F1_CHECKER_COMPLETE_ACCEPT_1_HELD_0` (checker).

| # | ID (bank) | Finding class | Producer / checker | Ops | Parity | Disposition |
|---:|---|---|---|---:|---|---|
| 1 | `cs_sepsis_shock_01` (`hard-cases-canonical`) | D-2 NF-D8-1 follow-up | Opus `1f05a1df…` / Astra `01a21b62-8642…` | 1 | zh-only, 1 expected warning | ACCEPT |

*B-2 C2 (P4 positional-reference rewrites, B-2R; Claude route).* Patch commit `28bead0ed96a0dca896de4c26b3782a473947ab7`; producer Claude Opus 5.5 `66350a10-8992-4f5f-8a2d-3f22e3eedccf`; checker Codex `gpt-6.2-astra` high `01a21a6e-ec66-7e42-9d85-b97feae91476`; terminals `B2_TRANCHE_C2_ELIGIBLE_22_HELD_3` (architect), `B2_C2_CHECK_COMPLETE_ACCEPT_22_HOLD_3` (checker).

| # | ID (bank) | Finding class | Producer / checker | Ops | Parity | Disposition |
|---:|---|---|---|---:|---|---|
| 1 | `gemini_c9_05` (`gemini-canonical`) | B-2R reference rewrite | Opus `66350a10…` / Astra `01a21a6e-ec66…` | 2 | strict, none | ACCEPT_WITH_NOTES |
| 2 | `gemini_d6_toddler_lead_poisoning_07` (`gemini-canonical`) | B-2R reference rewrite | Opus `66350a10…` / Astra `01a21a6e-ec66…` | 2 | strict, none | ACCEPT_WITH_NOTES |
| 3 | `gemini_gap_case_postpartum_depression_04` (`gemini-canonical`) | B-2R reference rewrite | Opus `66350a10…` / Astra `01a21a6e-ec66…` | 2 | strict, none | ACCEPT_WITH_NOTES |
| 4 | `gemini_jun05_a_matrix_appendicitis_45` (`gemini-canonical`) | B-2R reference rewrite | Opus `66350a10…` / Astra `01a21a6e-ec66…` | 2 | strict, none | ACCEPT |
| 5 | `gemini_jun05_a_matrix_asthma_exacerbation_07` (`gemini-canonical`) | B-2R reference rewrite | Opus `66350a10…` / Astra `01a21a6e-ec66…` | 2 | strict, none | ACCEPT_WITH_NOTES |
| 6 | `gemini_jun05_a_matrix_consent_57` (`gemini-canonical`) | B-2R reference rewrite | Opus `66350a10…` / Astra `01a21a6e-ec66…` | 2 | strict, none | ACCEPT_WITH_NOTES |
| 7 | `gemini_jun05_a_matrix_delirium_22` (`gemini-canonical`) | B-2R reference rewrite | Opus `66350a10…` / Astra `01a21a6e-ec66…` | 2 | strict, none | ACCEPT |
| 8 | `gemini_jun05_a_matrix_disaster_triage_27` (`gemini-canonical`) | B-2R reference rewrite | Opus `66350a10…` / Astra `01a21a6e-ec66…` | 2 | strict, none | ACCEPT |
| 9 | `gemini_jun05_a_matrix_hip_precautions_50` (`gemini-canonical`) | B-2R reference rewrite | Opus `66350a10…` / Astra `01a21a6e-ec66…` | 2 | strict, none | ACCEPT |
| 10 | `gemini_jun05_a_matrix_pancreatitis_16` (`gemini-canonical`) | B-2R reference rewrite | Opus `66350a10…` / Astra `01a21a6e-ec66…` | 2 | strict, none | ACCEPT_WITH_NOTES |
| 11 | `gemini_jun05_a_mc_cushings_addisons_39` (`gemini-canonical`) | B-2R reference rewrite | Opus `66350a10…` / Astra `01a21a6e-ec66…` | 1 | single-locale, 1 expected warning | ACCEPT_WITH_NOTES |
| 12 | `gemini_jun05_a_mc_delegation_21` (`gemini-canonical`) | B-2R reference rewrite | Opus `66350a10…` / Astra `01a21a6e-ec66…` | 1 | single-locale, 1 expected warning | ACCEPT |
| 13 | `gemini_jun05_a_mc_ect_prep_42` (`gemini-canonical`) | B-2R reference rewrite | Opus `66350a10…` / Astra `01a21a6e-ec66…` | 1 | single-locale, 1 expected warning | ACCEPT_WITH_NOTES |
| 14 | `gemini_jun05_a_mc_ibd_diet_46` (`gemini-canonical`) | B-2R reference rewrite | Opus `66350a10…` / Astra `01a21a6e-ec66…` | 1 | single-locale, 1 expected warning | ACCEPT_WITH_NOTES |
| 15 | `gemini_jun05_a_mc_pad_care_54` (`gemini-canonical`) | B-2R reference rewrite | Opus `66350a10…` / Astra `01a21a6e-ec66…` | 1 | single-locale, 1 expected warning | ACCEPT |
| 16 | `gemini_jun05_a_mc_pph_priority_32` (`gemini-canonical`) | B-2R reference rewrite | Opus `66350a10…` / Astra `01a21a6e-ec66…` | 1 | single-locale, 1 expected warning | ACCEPT |
| 17 | `gemini_jun05_a_mc_schizo_boundary_52` (`gemini-canonical`) | B-2R reference rewrite | Opus `66350a10…` / Astra `01a21a6e-ec66…` | 1 | single-locale, 1 expected warning | ACCEPT_WITH_NOTES |
| 18 | `gemini_jun05_a_or_chest_tube_disconnection_13` (`gemini-canonical`) | B-2R reference rewrite | Opus `66350a10…` / Astra `01a21a6e-ec66…` | 1 | single-locale, 1 expected warning | ACCEPT_WITH_NOTES |
| 19 | `gemini_jun05_a_or_client_elopement_14` (`gemini-canonical`) | B-2R reference rewrite | Opus `66350a10…` / Astra `01a21a6e-ec66…` | 1 | single-locale, 1 expected warning | ACCEPT |
| 20 | `gemini_jun05_a_or_dka_management_25` (`gemini-canonical`) | B-2R reference rewrite | Opus `66350a10…` / Astra `01a21a6e-ec66…` | 1 | single-locale, 1 expected warning | ACCEPT |
| 21 | `gemini_jun05_a_or_epiglottitis_33` (`gemini-canonical`) | B-2R reference rewrite | Opus `66350a10…` / Astra `01a21a6e-ec66…` | 1 | single-locale, 1 expected warning | ACCEPT |
| 22 | `gemini_jun05_a_or_ppe_donning_56` (`gemini-canonical`) | B-2R reference rewrite | Opus `66350a10…` / Astra `01a21a6e-ec66…` | 2 | strict, none | ACCEPT_WITH_NOTES |

**Not integrated.** Held (patch files present in their commits but not materialized): `gpt_2026_06_19_case_ici_pneumonitis_01` (T03 unit 01 HOLD), `gpt_case_caregiver_role_strain_dementia_01` (T03 unit 04 HOLD), `gpt_case_lateral_incivility_01` (T04 unit 03 HOLD), `gemini_hl_sic_precautions_06` (T15 unit 14 HOLD), `gemini_gap_case_hypertension_lifestyle_02` (T15 unit 09 HOLD), `gemini_ppt_ngn_2026_06_22_q8` (T16 unit 12 HOLD), `gemini_d9_04` (C2 HOLD), `gemini_jun05_a_matrix_cardiac_cath_18` (C2 HOLD), `gemini_jun05_a_or_thyroid_storm_40` (C2 HOLD);
`gemini_d10_07` (T14 unit 19 HOLD, no patch). They go to the returns order and ride a later integration if accepted.
NO_CHANGE_CONFIRMED (no patch, nothing to integrate): T14 (12) `ekg_b3_mc_01`, `ekg_b4_mc_06`, `gemini_b2_03`, `gemini_b7_05`, `gemini_b8_02`, `gemini_b9_06`, `gemini_c10_10`, `gemini_c2_01`, `gemini_c4_04`, `gemini_d1_01_matrix_dka_hhs`, `gemini_d1_04_cloze_hypomagnesemia`, `gemini_d10_06`;
T15 (14) `gemini_d2_insulin_01`, `gemini_d2_insulin_02`, `gemini_d4_05`, `gemini_d7_01`, `gemini_d8_04`, `gemini_d9_03`, `gemini_d9_09`, `gemini_gap_bt_thyroid_storm_02`, `gemini_gap_case_pediatric_croup_02`, `gemini_gap_hl_pancreatitis_01`, `gemini_gapfill_case_2026_06_10_case_smoking_04`, `gemini_hpm_ngn_2026_06_22_q4`, `gemini_hpm_ngn_2026_06_22_q7`, `gemini_jun05_a_fib_heparin_calc_53`;
T16 (16) `gemini_jun05_a_mc_advance_directives_01`, `gemini_jun05_a_mc_cane_ambulation_02`, `gemini_jun05_b_cloze_cath_20`, `gemini_jun05_b_fib_pediatric_04`, `gemini_moc_ngn_2026_06_22_q6`, `gemini_moc_ngn_2026_06_22_q8`, `gemini_p6_burn_02`, `gemini_p6_burn_03`, `gemini_p6_burn_04`, `gemini_ppt_ngn_2026_06_22_q10`, `gemini_sic_ngn_2026_06_21_q17`, `gen_psi_batch1_8`, `gen_rrp_batch1_06`, `trad_batchC_19`, `trad_batchD_22`, `trad_pa_07`.
Not commissioned here: every return-1 commit (branches `*-return-1`) and every tranche of the fresh producer sessions P-A1 to P-A5, P-C1 and P-C2.
Out-of-scope findings (including NF-C2-1 and NF-T8F1-1) stand as recorded; none was acted on here.

**Patch application** (P15 declarative exact-before `setValue`; each file written from its bound commit with `git show`, sha256 equal to the
producer record and to the git blob, not edited; `--allow-canonical`, plus `--strict-parity` for the 11 bilingual C2 items). Every run exited 0 and
every planned op applied as FIX (356 ops: T02 177, T03 28, T04 25, T05 17, T06 23, T07 32, T14 10, T15 2, T16 8, T08F1 1, C2 33). Parity warnings equalled the expected set exactly, as a set:
none for the 11 strict C2 items; one `<id> rationale.correct: zh edited, en untouched` warning each for the 11 single-locale C2 items (11), as in
the final section of C2 `patch-runs.log`; and one "zh edited, en untouched" warning per changed zh field for every D-2 unit (323: 322 tranche + 1 T08F1),
equal to each producer's per-unit `patch-run.log` (and, for T14–T16, to the checker's `exactWarnings`). Before each unit the target record hashed to
its producer baseline (D-2: parent hash), and after it to its producer candidate under both conventions (`json2`, `stableJson0`), which also equals
the checker-recorded candidate; every other record, record order, the envelope and `meta` deep-equalled the pre-unit state.

**Bank SHA-256** (before → after; no other bank changed; each "before" equals the bank at the base):
- `gemini-canonical.json` (33 units): `24fb3ec25353efad35a09b406c6e4b33cc5dd782e77d096d6823f31eebff63b1` → `61e1ae3229ca8d8ec36267a976d82e7fbe534a2c9707802e0795ca9cb3f5666b`.
- `gpt-canonical.json` (31 units): `1f09ecb546f8e07f1e3a0bc90eb375ac52c189994266a371d2ef3c0a1da5e029` → `18f063a5de202dbeb0ee7e0e080dbce140c8931dc4f41abc87c0982a42ab4845`.
- `hard-cases-canonical.json` (4 units): `defe094335f891f6b89e0ae3d5829259ed7a5360ff79decfcd804434ddab9c17` → `ab1ec1f9aa7f74a1b56bbe551b000ba6005984c7c79ae8d5c5a31869e4922b96`.

**Verification** (exit codes; baseline at `0488897` before any patch → integrated): `validate-bank -- banks/*.json` 0 → 0;
`audit` 0 → 0 (advisory text-hygiene 944 in 114 items → 942 in 113 items; TH9 zh-ascii-quote L-ZH 126 → 124; no item newly flagged); `audit:references` 0 → 0 (legacy);
`test-visuals` 0 → 0 (no visual bank in scope); `test:grading` 0 → 0; `test:audit-references` 0 → 0; `test:schema-bank` 0 → 0;
`test:bank-provenance` 0 → 0; `tsc -b --pretty false` 0 → 0; `build` 0 → 0; `audit:references:widened` 1 → 1 (pre-existing, identical failure class):
250 occurrences in 58 items → 143 in 36 (the expected totals). Scripted against the frozen `TRANCHES-B2.json` records: every
occurrence of the 22 landed C2 items is gone (107 at the base, all frozen, 0 after) and the removal is exactly those; 0 new anywhere (D-2 units:
0 before, 0 after); every other occurrence identical by bank, item, field, locale, offsets, token, rules and classification, including
the 12 frozen occurrences of the 3 held C2 items and the 125 frozen records of other never-landed B-2 items (the 203 frozen records of the
34 items landed by INT-R2-2 and INT-R2-3 are absent at the base and after).

**Census.** `census:check` 0 on the integrated tree without regeneration, before and after this ledger append (text-only deltas; no census
movement). Not committed.

**Provenance.** `npm run provenance:banks` 0; only `generatedAt` and `inputGitSha` changed (no ID added or retired), so the file was restored
to its committed bytes and is not part of this commit.

**Learner history.** Every unit is a text-only change. No key changed, no ID moved, and no history is affected. (Mechanical proof: across the
68 target items, 356 leaves changed, equal as a set to the leaves addressed by the 356 applied ops, every one an `.en`/`.zh` string — `.zh` only
for D-2 — with the leaf structure unchanged; in each bank only the unit records differ.)

Exposure and benchmark: pre-repair hashes of all 68 units are recorded in `UNITS.json` (both conventions). `PROJECT-HISTORY.md` publication is
deferred to the PUB-R2-5 seat. Local commit only — not pushed, merged or deployed.

## INT-R2-5 — R2 later wave 2: D-2 zh-only repairs (T09–T13, T17–T25), D-2 return-1 units (T03, T04, T14–T16), B-2 C3/C4 positional-reference repairs, and B-2 C2 return-1 under owner exception EX-KRC-1, canonical integration (2026-12-01)

Executes the frozen superseding INT-R2-5 REV1 work order (`AgentCommons/shrimp-dogfooding-reconciliation-2026-11-20-r1/r2-orders/INT-R2-5-LATER-WAVE-2-CANONICAL-INTEGRATION-REV1.md`,
sha256 `9fab4356f43c6fefd23bc389022295858cb118b60e7e5a1d00f81e2816f17c04`) on owner launch (launch text `r2-orders/R2-ARCHITECT-LAUNCH-INT-R2-5-PUB-R2-7-REV1-2026-12-01.md`,
sha256 `4f1a4c79ced41405294ceea4aa0cc1c68ab99d2ef8032e14a416aecd8cdc4d8a`). The superseded order `INT-R2-5-LATER-WAVE-2-CANONICAL-INTEGRATION.md` (`8d77be55…8f60`) was not executed.
Governing: `REPAIR_DISPATCH_R2.md` (`2e517450…504d`) CT-1 to CT-12 and §5; the D-2 order (`f3ff0690…c22b`) and the B-2 order (`3c890d4a…05f2`);
AM-7 to AM-10 (`348e4355…9ce8`; AM-8 is the mandate), the managed-worktree amendment (`e1b315c7…268d`), AM-12 (`6a669523…7966`),
the returns order (`8fcd99f9…f8b6`), and owner exception EX-KRC-1 (`R2-OWNER-EXCEPTION-EX-KRC-1-2026-12-01.md`, `af6aaca7…506b`; §1, §5 and §7 are integration conditions).
P2 spec conformance: architect seat (Claude Opus 5.5, claude.ai), `R2-ARCHITECT-LATER-WAVE-2-P2-CONFORMANCE-AND-INT-SCOPE-2026-12-01.md`
(`30dfbd56…a278`), `R2-ARCHITECT-EX-KRC-1-P2-CONFORMANCE-AND-WAVE-INCLUSION-2026-12-01.md` (`0fdbc7d2…c3a5`) and
`R2-ARCHITECT-K-RD-EXCLUSION-AND-SUPERSEDING-SCOPE-2026-12-01.md` (`85605c9f…3836`); architect terminals `LATER_WAVE_2_P2_ELIGIBLE_130_HELD_4`, `INT_R2_5_SCOPE_130_UNITS`, `K_RD_EXCLUDED_INFRA_4`, `LATER_WAVE_2_SUPERSEDING_SCOPE_130_UNITS`.
Integrator: Claude Code / Claude Opus 5.5 (`claude-opus-5-5`), high effort, session `04794867-b7d9-4929-9d05-1fe11cff8ec7` (fresh, no prior R2 role; pre-evidence
literal search for its own ID across the R2 evidence, reconciliation and scratch trees: zero matches; no delegation) — mechanical integration only. This seat
discharges no content review: content rests on the tranche checkers (CT-5(c): delta-scoped), and for the four EX-KRC-1 units on the owner exception; conformance rests on the architect.
Worktree `Project Shrimp R2-INT-R2-5 worktree`, branch `claude/r2-int-r2-5`, base `origin/main` = `a622da547a4bfeaa909634e6fb36f414f6098151` (PUB-R2-6; equals the expected base, no drift).
Evidence: `scratch/dogfood-r2-2026-11-20/INT-R2-5/`. Unit table `INT-R2-5-UNITS.json` `47884479…1ee8`, verified by script before any write into `UNITS-VERIFIED.json` `18444ba7…5f31`.

**Bound records** (`scratch/dogfood-r2-2026-11-20/`; native `shasum -a 256`; every freeze verified with `shasum -c` from its own directory, all lines OK at the scope record §2 entry counts):
`D-2/FREEZE.sha256` `050e402e…5792`, `D-2/ROUTES.json` `7287b4e8…d58f`, `B-2/FREEZE-B2.sha256` `4bca2e70…66a4`, `B-2/TRANCHES-B2.json` `2f9d7de4…b8e3`;
producer, checker and return freezes (44): `D-2/T09/producer/PRODUCER-FREEZE.sha256` `db2549d2…fed1`, `D-2/T09/checker/CHECKER-FREEZE.sha256` `f031de57…491e`, `D-2/T10/producer/PRODUCER-FREEZE.sha256` `77da2b0e…a3b2`, `D-2/T10/checker/CHECKER-FREEZE.sha256` `a5ea09a0…f32d`, `D-2/T11/producer/PRODUCER-FREEZE.sha256` `276ba069…e455`, `D-2/T11/checker/CHECKER-FREEZE.sha256` `a6669d69…760a`, `D-2/T12/producer/PRODUCER-FREEZE.sha256` `70934865…522d`, `D-2/T12/checker/CHECKER-FREEZE.sha256` `6b16700a…f49f`, `D-2/T13/producer/PRODUCER-FREEZE.sha256` `5f1cc7d9…8e61`, `D-2/T13/checker/CHECKER-FREEZE.sha256` `0cab2a24…0824`, `D-2/T17/producer/PRODUCER-FREEZE.sha256` `ec279624…bfb3`, `D-2/T17/checker/CHECKER-FREEZE.sha256` `fe4a84a9…5cdd`, `D-2/T18/producer/PRODUCER-FREEZE.sha256` `a28c03e6…3074`, `D-2/T18/checker/CHECKER-FREEZE.sha256` `f1a1587b…16fe`, `D-2/T19/producer/PRODUCER-FREEZE.sha256` `d8a66270…2ee7`, `D-2/T19/checker/CHECKER-FREEZE.sha256` `09e8f23e…ffbb`, `D-2/T20/producer/PRODUCER-FREEZE.sha256` `29c9fe71…1564`, `D-2/T20/checker/CHECKER-FREEZE.sha256` `a8c6787a…734e`, `D-2/T21/producer/PRODUCER-FREEZE.sha256` `c6e22960…192f`, `D-2/T21/checker/CHECKER-FREEZE.sha256` `65628847…0666`, `D-2/T22/producer/PRODUCER-FREEZE.sha256` `394c759d…1367`, `D-2/T22/checker/CHECKER-FREEZE.sha256` `98d195af…13d1`, `D-2/T23/producer/BLOCKED-EVIDENCE.sha256` `0ca7f288…74e4`, `D-2/T23/producer-2/PRODUCER-FREEZE.sha256` `f106cc3b…40a6`, `D-2/T23/checker/CHECKER-FREEZE.sha256` `a72f2b4b…f0b4`, `D-2/T24/producer/PRODUCER-FREEZE.sha256` `64220b0b…3732`, `D-2/T24/checker/CHECKER-FREEZE.sha256` `4cc81ac0…7018`, `D-2/T25/producer/PRODUCER-FREEZE.sha256` `c05da1ba…d16e`, `D-2/T25/checker/CHECKER-FREEZE.sha256` `98a5aab7…c188`, `D-2/T03/return-1/RETURN-FREEZE.sha256` `5b8a368a…185c`, `D-2/T03/checker/return-1/CHECKER-RETURN-FREEZE.sha256` `9ef7332c…26e8`, `D-2/T04/return-1/RETURN-FREEZE.sha256` `fa33d0d2…4ad0`, `D-2/T04/checker/return-1/CHECKER-RETURN-FREEZE.sha256` `7cf6f05b…dad6`, `D-2/T14/return-1/RETURN-FREEZE.sha256` `331bfb76…79fe`, `D-2/T14/checker/return-1/CHECKER-RETURN-FREEZE.sha256` `75b4930d…e79c`, `D-2/T15/return-1/RETURN-FREEZE.sha256` `c3bdaaca…466c`, `D-2/T15/checker/return-1/CHECKER-RETURN-FREEZE.sha256` `3bc06608…cc2f`, `D-2/T16/return-1/RETURN-FREEZE.sha256` `b4ba6e2b…7ba4`, `D-2/T16/checker/return-1/CHECKER-RETURN-FREEZE.sha256` `60be5754…3216`, `B-2/C3/producer/PRODUCER-FREEZE.sha256` `864f044b…12da`, `B-2/C3/checker/CHECKER-FREEZE.sha256` `7084837b…58db`, `B-2/C4/producer/PRODUCER-FREEZE.sha256` `08622621…684b`, `B-2/C4/checker/CHECKER-FREEZE.sha256` `4b8625b3…01d2`, `B-2/C2/return-1/RETURN-FREEZE.sha256` `aaeb7db6…4f24`.
The T14–T16 `checker/return-1` freezes' `private/replay/scripts/patch-raw.ts` symlink resolved natively (case A; the fallback was not used).
Patch commits (each with exactly its single scope-record §5 parent, only its listed `scripts/patches/*.ts` paths, and an empty `banks/` diff):
D2-T09 `c94aaca` ← `0488897` (9), D2-T10 `7ab7939` ← `c94aaca` (4), D2-T11 `b622d67` ← `7ab7939` (6), D2-T12 `35981d9` ← `0488897` (7), D2-T13 `7c15eed` ← `35981d9` (10), D2-T17 `fc34f02` ← `0488897` (5), D2-T18 `cdbaabc` ← `fc34f02` (7), D2-T19 `3ba0838` ← `cdbaabc` (7), D2-T20 `a3865fa` ← `0488897` (4), D2-T21 `c4338f4` ← `a3865fa` (4), D2-T22 `a3bec71` ← `c4338f4` (13), D2-T23 `1e3dfb6` ← `a622da5` (11), D2-T24 `e5402ed` ← `1e3dfb6` (7), D2-T25 `81b5c2d` ← `0488897` (2), D2-T03R `f992cfa` ← `9e6a297` (2), D2-T04R `64f0ed3` ← `f992cfa` (1), D2-T14R `57a76d5` ← `e0973bd` (1), D2-T15R `0bb444e` ← `57a76d5` (2), D2-T16R `9637ca6` ← `0bb444e` (1), B2-C3 `1affa6b` ← `0488897` (25), B2-C4 `c69b3d0` ← `1affa6b` (2), B2-C2R `793cba8` ← `28bead0` (4).

**Integrated units** — 130 of 130 same-ID, same-position, text-only repairs; no ID added or retired; applied serially in unit-table `order` (1–130); no unit skipped.
A D-2 unit is one parent with all of its leaves. Every unit's patch file is committed under `scripts/patches/`: 129 byte-copies of their source blobs and one generated rider (below).

*D-2 T09 (zh-only meaning repairs; Astra route).* Patch commit `c94aacae8f90bc7602588be93a200d64f6056141`; producer Codex `gpt-6.2-astra` high `01a21cfd-a2ea-7882-85ea-092bfdf17b2a`; checker Claude Code / Claude Opus 5.5 `0e434eba-85f2-47ed-b45d-c13c6d34497c`; checker terminal `D2_T09_CHECKER_COMPLETE_ACCEPT_10_HELD_0`.

| # | ID (bank) | Finding class | Producer / checker | Ops | Parity | Disposition | Bank sha256 after unit |
|---:|---|---|---|---:|---|---|---|
| 1 (unit 01) | `gpt_2026_06_16_case_postpartum_preeclampsia_severe_01` (`gpt-canonical`) | D-2 zh delta | Astra `01a21cfd-a2ea…` / Opus `0e434eba…` | 1 | zh-only, 1 expected warning | ACCEPT | `1226a469…d33f` |
| 2 (unit 02) | `gpt_2026_07_03_2114_t1_04_heparin_rate_highlight` (`gpt-canonical`) | D-2 zh delta | Astra `01a21cfd-a2ea…` / Opus `0e434eba…` | 4 | zh-only, 4 expected warnings | ACCEPT | `7b31cf40…04f5` |
| 3 (unit 03) | `gpt_2026_07_03_2114_t1_05_alcohol_withdrawal_dropdown` (`gpt-canonical`) | D-2 zh delta | Astra `01a21cfd-a2ea…` / Opus `0e434eba…` | 3 | zh-only, 3 expected warnings | ACCEPT_WITH_NOTES | `5b8deed3…aa12` |
| 4 (unit 04) | `gpt_2026_07_03_2114_t2_04_kcl_duration_fib` (`gpt-canonical`) | D-2 zh delta | Astra `01a21cfd-a2ea…` / Opus `0e434eba…` | 1 | zh-only, 1 expected warning | ACCEPT | `aaf4bb87…3f3e` |
| 5 (unit 05) | `gpt_2026_07_03_2114_t2_05_palliative_dyspnea_dropdown` (`gpt-canonical`) | D-2 zh delta | Astra `01a21cfd-a2ea…` / Opus `0e434eba…` | 5 | zh-only, 5 expected warnings | ACCEPT_WITH_NOTES | `6f8fd3f9…2a5a` |
| 6 (unit 06) | `gpt_2026_07_03_2114_t3_dka_highlight_acid_base_01` (`gpt-canonical`) | D-2 zh delta | Astra `01a21cfd-a2ea…` / Opus `0e434eba…` | 7 | zh-only, 7 expected warnings | ACCEPT | `0fcc7e7a…e078` |
| 7 (unit 07) | `gpt_2026_07_03_2114_t3_fetal_cloze_late_deceleration_05` (`gpt-canonical`) | D-2 zh delta | Astra `01a21cfd-a2ea…` / Opus `0e434eba…` | 7 | zh-only, 7 expected warnings | ACCEPT_WITH_NOTES | `da4a3eab…00c3` |
| 8 (unit 08) | `gpt_2026_07_03_2114_t3_hypoglycemia_cloze_rule15_06` (`gpt-canonical`) | D-2 zh delta | Astra `01a21cfd-a2ea…` / Opus `0e434eba…` | 1 | zh-only, 1 expected warning | ACCEPT_WITH_NOTES | `c4e186aa…1963` |
| 9 (unit 09) | `gpt_2026_07_03_2114_t3_insulin_correction_fib_04` (`gpt-canonical`) | D-2 zh delta | Astra `01a21cfd-a2ea…` / Opus `0e434eba…` | 3 | zh-only, 3 expected warnings | ACCEPT_WITH_NOTES | `bc0d612f…8311` |

*D-2 T10 (zh-only meaning repairs; Astra route).* Patch commit `7ab79390fca6e5158116ba72f040b4f53faf9b17`; producer Codex `gpt-6.2-astra` high `01a21cfd-a2ea-7882-85ea-092bfdf17b2a`; checker Claude Code / Claude Opus 5.5 `0e434eba-85f2-47ed-b45d-c13c6d34497c`; checker terminal `D2_T10_CHECKER_COMPLETE_ACCEPT_5_HELD_0`.

| # | ID (bank) | Finding class | Producer / checker | Ops | Parity | Disposition | Bank sha256 after unit |
|---:|---|---|---|---:|---|---|---|
| 10 (unit 01) | `gpt_case_acute_hemolytic_transfusion_reaction_01` (`gpt-canonical`) | D-2 zh delta | Astra `01a21cfd-a2ea…` / Opus `0e434eba…` | 1 | zh-only, 1 expected warning | ACCEPT | `cd63ea65…4b83` |
| 11 (unit 02) | `gpt_case_aki_2026_06_16_case_prerenal_aki_hyperkalemia_01` (`hard-cases-canonical`) | D-2 zh delta | Astra `01a21cfd-a2ea…` / Opus `0e434eba…` | 4 | zh-only, 4 expected warnings | ACCEPT_WITH_NOTES | `287469ef…fb7c` |
| 12 (unit 03) | `gpt_case_caregiver_role_strain_dementia_01_bowtie` (`gpt-canonical`) | D-2 zh delta | Astra `01a21cfd-a2ea…` / Opus `0e434eba…` | 8 | zh-only, 8 expected warnings | ACCEPT_WITH_NOTES | `60196766…c799` |
| 13 (unit 04) | `gpt_case_client_advocacy_refusal_01_bowtie` (`gpt-canonical`) | D-2 zh delta | Astra `01a21cfd-a2ea…` / Opus `0e434eba…` | 3 | zh-only, 3 expected warnings | ACCEPT | `7b89d019…7641` |

*D-2 T11 (zh-only meaning repairs; Astra route).* Patch commit `b622d67fbb0c930c7efb67fdd5f5844b69aa4d49`; producer Codex `gpt-6.2-astra` high `01a21cfd-a2ea-7882-85ea-092bfdf17b2a`; checker Claude Code / Claude Opus 5.5 `0e434eba-85f2-47ed-b45d-c13c6d34497c`; checker terminal `D2_T11_CHECKER_COMPLETE_ACCEPT_6_HELD_0`.

| # | ID (bank) | Finding class | Producer / checker | Ops | Parity | Disposition | Bank sha256 after unit |
|---:|---|---|---|---:|---|---|---|
| 14 (unit 01) | `gpt_case_gbs_respiratory_compromise_01` (`hard-cases-canonical`) | D-2 zh delta | Astra `01a21cfd-a2ea…` / Opus `0e434eba…` | 5 | zh-only, 5 expected warnings | ACCEPT | `4a08bd6a…290a` |
| 15 (unit 02) | `gpt_case_lateral_incivility_01_bowtie` (`gpt-canonical`) | D-2 zh delta | Astra `01a21cfd-a2ea…` / Opus `0e434eba…` | 4 | zh-only, 4 expected warnings | ACCEPT_WITH_NOTES | `4b1e18e0…d6a0` |
| 16 (unit 03) | `gpt_case_major_burn_inhalation_fluid_creep_01` (`hard-cases-canonical`) | D-2 zh delta | Astra `01a21cfd-a2ea…` / Opus `0e434eba…` | 7 | zh-only, 7 expected warnings | ACCEPT_WITH_NOTES | `6c112a25…4d8a` |
| 17 (unit 04) | `gpt_case_opioid_recovery_relapse_risk_01_bowtie` (`gpt-canonical`) | D-2 zh delta | Astra `01a21cfd-a2ea…` / Opus `0e434eba…` | 2 | zh-only, 2 expected warnings | ACCEPT_WITH_NOTES | `a1037fd9…31ff` |
| 18 (unit 05) | `gpt_case_overdue_preventive_screening_01_bowtie` (`gpt-canonical`) | D-2 zh delta | Astra `01a21cfd-a2ea…` / Opus `0e434eba…` | 4 | zh-only, 4 expected warnings | ACCEPT_WITH_NOTES | `ab16e5e3…7ed4` |
| 19 (unit 06) | `gpt_case_pressure_injury_prevention_mobility_01` (`gpt-canonical`) | D-2 zh delta | Astra `01a21cfd-a2ea…` / Opus `0e434eba…` | 5 | zh-only, 5 expected warnings | ACCEPT | `382a241c…4c0c` |

*D-2 T12 (zh-only meaning repairs; Astra route).* Patch commit `35981d90cf1585d609242ad6a3e7b57b09f4f458`; producer Codex `gpt-6.2-astra` high `01a21d02-e572-7040-b20a-530a229cda49`; checker Claude Code / Claude Opus 5.5 `2b3d23cf-40dd-44ef-9c00-cb35d5cab600`; checker terminal `D2_T12_CHECKER_COMPLETE_ACCEPT_12_HELD_0`.

| # | ID (bank) | Finding class | Producer / checker | Ops | Parity | Disposition | Bank sha256 after unit |
|---:|---|---|---|---:|---|---|---|
| 20 (unit 01) | `gpt_case_variceal_hemorrhage_cirrhosis_2026_06_16_01` (`hard-cases-canonical`) | D-2 zh delta | Astra `01a21d02-e572…` / Opus `2b3d23cf…` | 3 | zh-only, 3 expected warnings | ACCEPT_WITH_NOTES | `c5089d8a…7645` |
| 21 (unit 04) | `gpt_deepen_2026_06_23_bow_02` (`gpt-canonical`) | D-2 zh delta | Astra `01a21d02-e572…` / Opus `2b3d23cf…` | 1 | zh-only, 1 expected warning | ACCEPT | `51fd0550…fbad` |
| 22 (unit 08) | `gpt_pharm_easy_medium_2026_06_21_a_bowtie_insulin_hypoglycemia_06` (`gpt-canonical`) | D-2 zh delta | Astra `01a21d02-e572…` / Opus `2b3d23cf…` | 3 | zh-only, 3 expected warnings | ACCEPT | `cbb87a21…048e` |
| 23 (unit 09) | `gpt_pharm_easy_medium_2026_06_21_a_highlight_cefazolin_allergy_08` (`gpt-canonical`) | D-2 zh delta | Astra `01a21d02-e572…` / Opus `2b3d23cf…` | 6 | zh-only, 6 expected warnings | ACCEPT | `3226c0ea…2ba3` |
| 24 (unit 10) | `gpt_pharm_easy_medium_2026_06_21_a_highlight_warfarin_rec_07` (`gpt-canonical`) | D-2 zh delta | Astra `01a21d02-e572…` / Opus `2b3d23cf…` | 9 | zh-only, 9 expected warnings | ACCEPT | `4ceba4d1…6801` |
| 25 (unit 11) | `gpt_pharm_easy_medium_2026_06_21_a_matrix_anticoagulant_teach_10` (`gpt-canonical`) | D-2 zh delta | Astra `01a21d02-e572…` / Opus `2b3d23cf…` | 7 | zh-only, 7 expected warnings | ACCEPT | `da012649…59d5` |
| 26 (unit 12) | `gpt_pharm_easy_medium_2026_06_21_a_mc_allergy_hold_12` (`gpt-canonical`) | D-2 zh delta | Astra `01a21d02-e572…` / Opus `2b3d23cf…` | 4 | zh-only, 4 expected warnings | ACCEPT_WITH_NOTES | `b28a2ae5…1d15` |

*D-2 T13 (zh-only meaning repairs; Astra route).* Patch commit `7c15eed183298a3822c46d4fc6618d7fcfca6935`; producer Codex `gpt-6.2-astra` high `01a21d02-e572-7040-b20a-530a229cda49`; checker Claude Code / Claude Opus 5.5 `2b3d23cf-40dd-44ef-9c00-cb35d5cab600`; checker terminal `D2_T13_CHECKER_COMPLETE_ACCEPT_11_HELD_0`.

| # | ID (bank) | Finding class | Producer / checker | Ops | Parity | Disposition | Bank sha256 after unit |
|---:|---|---|---|---:|---|---|---|
| 27 (unit 01) | `gpt_pharm_easy_medium_2026_06_21_a_sata_naloxone_teaching_11` (`gpt-canonical`) | D-2 zh delta | Astra `01a21d02-e572…` / Opus `2b3d23cf…` | 9 | zh-only, 9 expected warnings | ACCEPT | `7861e24d…cbc7` |
| 28 (unit 02) | `gpt_pharm_easy_medium_2026_06_21_b_fib_insulin_infusion_rate_01` (`gpt-canonical`) | D-2 zh delta | Astra `01a21d02-e572…` / Opus `2b3d23cf…` | 1 | zh-only, 1 expected warning | ACCEPT_WITH_NOTES | `de318b95…88a7` |
| 29 (unit 03) | `gpt_pharm_easy_medium_2026_06_21_b_fib_vancomycin_rate_02` (`gpt-canonical`) | D-2 zh delta | Astra `01a21d02-e572…` / Opus `2b3d23cf…` | 1 | zh-only, 1 expected warning | ACCEPT | `aaa6b7ee…54e0` |
| 30 (unit 04) | `gpt_pharm_easy_medium_2026_06_21_b_highlight_apixaban_bleeding_rec_07` (`gpt-canonical`) | D-2 zh delta | Astra `01a21d02-e572…` / Opus `2b3d23cf…` | 8 | zh-only, 8 expected warnings | ACCEPT_WITH_NOTES | `e5715003…cd59` |
| 31 (unit 05) | `gpt_pharm_easy_medium_2026_06_21_b_highlight_gentamicin_toxicity_08` (`gpt-canonical`) | D-2 zh delta | Astra `01a21d02-e572…` / Opus `2b3d23cf…` | 4 | zh-only, 4 expected warnings | ACCEPT | `9f92a579…0036` |
| 32 (unit 06) | `gpt_pharm_easy_medium_2026_06_21_b_matrix_patient_teaching_safety_10` (`gpt-canonical`) | D-2 zh delta | Astra `01a21d02-e572…` / Opus `2b3d23cf…` | 3 | zh-only, 3 expected warnings | ACCEPT_WITH_NOTES | `9a95768a…7fe8` |
| 33 (unit 07) | `gpt_r1_regen_case_celiac_01_bowtie` (`hard-cases-canonical`) | D-2 zh delta | Astra `01a21d02-e572…` / Opus `2b3d23cf…` | 2 | zh-only, 2 expected warnings | ACCEPT_WITH_NOTES | `5186f6ba…9ca8` |
| 34 (unit 08) | `gpt_r1_regen_case_celiac_01` (`hard-cases-canonical`) | D-2 zh delta | Astra `01a21d02-e572…` / Opus `2b3d23cf…` | 2 | zh-only, 2 expected warnings | ACCEPT_WITH_NOTES | `5d357b77…0f85` |
| 35 (unit 09) | `gpt_stroke_2026_06_16_case_acute_ischemic_stroke_warfarin_01_bowtie` (`hard-cases-canonical`) | D-2 zh delta | Astra `01a21d02-e572…` / Opus `2b3d23cf…` | 6 | zh-only, 6 expected warnings | ACCEPT | `9359bee6…19c1` |
| 36 (unit 10) | `gemini_hpm_ngn_2026_06_22_q8` (`gemini-canonical`) | D-2 zh delta | Astra `01a21d02-e572…` / Opus `2b3d23cf…` | 1 | zh-only, 1 expected warning | ACCEPT_WITH_NOTES | `31493329…d031` |

*D-2 T17 (zh-only meaning repairs; Astra route).* Patch commit `fc34f02a5380e204bcef3e94de0b75f90a97971b`; producer Codex `gpt-6.2-astra` high `01a21ef8-0808-7e10-b328-ba811353371f`; checker Claude Code / Claude Opus 5.5 `0f2b9815-de39-4e46-ac56-8898525807a4`; checker terminal `D2_T17_CHECKER_COMPLETE_ACCEPT_16_HELD_0`.

| # | ID (bank) | Finding class | Producer / checker | Ops | Parity | Disposition | Bank sha256 after unit |
|---:|---|---|---|---:|---|---|---|
| 37 (unit 02) | `gpt_2026_07_03_2114_t1_06_dka_fluid_fib` (`gpt-canonical`) | D-2 zh delta | Astra `01a21ef8-0808…` / Opus `0f2b9815…` | 1 | zh-only, 1 expected warning | ACCEPT | `ad782f05…57eb` |
| 38 (unit 03) | `gpt_2026_07_03_2114_t2_01_cdiff_spores_bowtie` (`gpt-canonical`) | D-2 zh delta | Astra `01a21ef8-0808…` / Opus `0f2b9815…` | 7 | zh-only, 7 expected warnings | ACCEPT_WITH_NOTES | `12960f75…9c0c` |
| 39 (unit 04) | `gpt_2026_07_03_2114_t2_02_imminent_suicide_bowtie` (`gpt-canonical`) | D-2 zh delta | Astra `01a21ef8-0808…` / Opus `0f2b9815…` | 1 | zh-only, 1 expected warning | ACCEPT | `18f62dae…404a` |
| 40 (unit 06) | `gpt_2026_07_03_2114_t2_06_pph_sequence_or` (`gpt-canonical`) | D-2 zh delta | Astra `01a21ef8-0808…` / Opus `0f2b9815…` | 4 | zh-only, 4 expected warnings | ACCEPT_WITH_NOTES | `974eb277…204c` |
| 41 (unit 07) | `gpt_2026_07_03_2114_t3_post_thyroidectomy_hypocalcemia_highlight_03` (`gpt-canonical`) | D-2 zh delta | Astra `01a21ef8-0808…` / Opus `0f2b9815…` | 8 | zh-only, 8 expected warnings | ACCEPT_WITH_NOTES | `1f288d7c…f475` |

*D-2 T18 (zh-only meaning repairs; Astra route).* Patch commit `cdbaabcc6c3b9c2caf5f65b59c592aa425ace216`; producer Codex `gpt-6.2-astra` high `01a21ef8-0808-7e10-b328-ba811353371f`; checker Claude Code / Claude Opus 5.5 `0f2b9815-de39-4e46-ac56-8898525807a4`; checker terminal `D2_T18_CHECKER_COMPLETE_ACCEPT_13_HELD_0`.

| # | ID (bank) | Finding class | Producer / checker | Ops | Parity | Disposition | Bank sha256 after unit |
|---:|---|---|---|---:|---|---|---|
| 42 (unit 03) | `gpt_balance5_2026_07_16_dc_psychotropic_medications_09` (`gpt-canonical`) | D-2 zh delta | Astra `01a21ef8-0808…` / Opus `0f2b9815…` | 2 | zh-only, 2 expected warnings | ACCEPT | `b1c5ec9a…0d8a` |
| 43 (unit 04) | `gpt_balance5_2026_07_16_hl_psychotropic_medications_10` (`gpt-canonical`) | D-2 zh delta | Astra `01a21ef8-0808…` / Opus `0f2b9815…` | 2 | zh-only, 2 expected warnings | ACCEPT_WITH_NOTES | `f3514085…424d` |
| 44 (unit 05) | `gpt_balance5_2026_07_16_mx_parenteral_nutrition_11` (`gpt-canonical`) | D-2 zh delta | Astra `01a21ef8-0808…` / Opus `0f2b9815…` | 3 | zh-only, 3 expected warnings | ACCEPT_WITH_NOTES | `401b4d0b…7296` |
| 45 (unit 09) | `gpt_case_acute_hemolytic_transfusion_reaction_01_bowtie` (`gpt-canonical`) | D-2 zh delta | Astra `01a21ef8-0808…` / Opus `0f2b9815…` | 1 | zh-only, 1 expected warning | ACCEPT_WITH_NOTES | `00029019…dddb` |
| 46 (unit 11) | `gpt_case_gallstone_pancreatitis_01_bowtie` (`hard-cases-canonical`) | D-2 zh delta | Astra `01a21ef8-0808…` / Opus `0f2b9815…` | 1 | zh-only, 1 expected warning | ACCEPT | `0f9184e2…1b3d` |
| 47 (unit 12) | `gpt_case_gap_2026_06_11_case_family_coping_chronic_diagnosis_08` (`gpt-canonical`) | D-2 zh delta | Astra `01a21ef8-0808…` / Opus `0f2b9815…` | 1 | zh-only, 1 expected warning | ACCEPT_WITH_NOTES | `d87272ac…640c` |
| 48 (unit 13) | `gpt_case_gap_2026_06_11_case_grief_depression_safety_10` (`gpt-canonical`) | D-2 zh delta | Astra `01a21ef8-0808…` / Opus `0f2b9815…` | 1 | zh-only, 1 expected warning | ACCEPT_WITH_NOTES | `b3abfe4b…cf42` |

*D-2 T19 (zh-only meaning repairs; Astra route).* Patch commit `3ba08381d9c015f248adae180b21184b7095cfa8`; producer Codex `gpt-6.2-astra` high `01a21ef8-0808-7e10-b328-ba811353371f`; checker Claude Code / Claude Opus 5.5 `0f2b9815-de39-4e46-ac56-8898525807a4`; checker terminal `D2_T19_CHECKER_COMPLETE_ACCEPT_8_HELD_0`.

| # | ID (bank) | Finding class | Producer / checker | Ops | Parity | Disposition | Bank sha256 after unit |
|---:|---|---|---|---:|---|---|---|
| 49 (unit 02) | `gpt_case_gap_2026_06_11_case_chronic_self_management_07` (`gpt-canonical`) | D-2 zh delta | Astra `01a21ef8-0808…` / Opus `0f2b9815…` | 1 | zh-only, 1 expected warning | ACCEPT_WITH_NOTES | `3c00b48f…bddd` |
| 50 (unit 01) | `gpt_case_gap_2026_06_11_case_post_stroke_outpatient_rehab_09` (`gpt-canonical`) | D-2 zh delta | Astra `01a21ef8-0808…` / Opus `0f2b9815…` | 1 | zh-only, 1 expected warning | ACCEPT_WITH_NOTES | `88f9c243…ea06` |
| 51 (unit 03) | `gpt_case_gbs_respiratory_compromise_01_bowtie` (`hard-cases-canonical`) | D-2 zh delta | Astra `01a21ef8-0808…` / Opus `0f2b9815…` | 2 | zh-only, 2 expected warnings | ACCEPT_WITH_NOTES | `19084723…3e7c` |
| 52 (unit 05) | `gpt_case_major_burn_inhalation_fluid_creep_01_bowtie` (`hard-cases-canonical`) | D-2 zh delta | Astra `01a21ef8-0808…` / Opus `0f2b9815…` | 1 | zh-only, 1 expected warning | ACCEPT_WITH_NOTES | `3d8a4d60…41c8` |
| 53 (unit 06) | `gpt_case_mass_casualty_start_triage_01_bowtie` (`gpt-canonical`) | D-2 zh delta | Astra `01a21ef8-0808…` / Opus `0f2b9815…` | 1 | zh-only, 1 expected warning | ACCEPT | `81042489…8384` |
| 54 (unit 07) | `gpt_case_neutropenic_fever_nadir_01` (`gpt-canonical`) | D-2 zh delta | Astra `01a21ef8-0808…` / Opus `0f2b9815…` | 1 | zh-only, 1 expected warning | ACCEPT_WITH_NOTES | `cf54ac1e…9d60` |
| 55 (unit 08) | `gpt_case_nurse_provider_conflict_01_bowtie` (`gpt-canonical`) | D-2 zh delta | Astra `01a21ef8-0808…` / Opus `0f2b9815…` | 2 | zh-only, 2 expected warnings | ACCEPT_WITH_NOTES | `c488a217…f3ca` |

*D-2 T20 (zh-only meaning repairs; Astra route).* Patch commit `a3865fa8b9393f74327da2f7ccf6f974e36dd42e`; producer Codex `gpt-6.2-astra` high `01a21ef9-3dc5-7f11-9258-897e5582717a`; checker Claude Code / Claude Opus 5.5 `92368b7e-311f-4fa4-9c11-8cf296820636`; checker terminal `D2_T20_CHECKER_COMPLETE_ACCEPT_5_HELD_0`.

| # | ID (bank) | Finding class | Producer / checker | Ops | Parity | Disposition | Bank sha256 after unit |
|---:|---|---|---|---:|---|---|---|
| 56 (unit 02) | `gpt_case_pe_2026_06_16_case_pulmonary_embolism_01_bowtie` (`hard-cases-canonical`) | D-2 zh delta | Astra `01a21ef9-3dc5…` / Opus `92368b7e…` | 2 | zh-only, 2 expected warnings | ACCEPT_WITH_NOTES | `0e3d2076…1f99` |
| 57 (unit 03) | `gpt_case_premium_2026_06_10_case04_pressure_injury_rehab` (`gpt-canonical`) | D-2 zh delta | Astra `01a21ef9-3dc5…` / Opus `92368b7e…` | 1 | zh-only, 1 expected warning | ACCEPT_WITH_NOTES | `f648e874…6dc6` |
| 58 (unit 04) | `gpt_case_premium_next_case_ipv_safety_planning_06` (`gpt-canonical`) | D-2 zh delta | Astra `01a21ef9-3dc5…` / Opus `92368b7e…` | 1 | zh-only, 1 expected warning | ACCEPT | `50db91cc…8c39` |
| 59 (unit 05) | `gpt_case_premium_next_case_rehab_pressure_bowel_02` (`gpt-canonical`) | D-2 zh delta | Astra `01a21ef9-3dc5…` / Opus `92368b7e…` | 1 | zh-only, 1 expected warning | ACCEPT_WITH_NOTES | `f83ef56c…b9a1` |

*D-2 T21 (zh-only meaning repairs; Astra route).* Patch commit `c4338f43b0ad72bd1603249d17d49215ffe6d9a8`; producer Codex `gpt-6.2-astra` high `01a21ef9-3dc5-7f11-9258-897e5582717a`; checker Claude Code / Claude Opus 5.5 `92368b7e-311f-4fa4-9c11-8cf296820636`; checker terminal `D2_T21_CHECKER_COMPLETE_ACCEPT_5_HELD_0`.

| # | ID (bank) | Finding class | Producer / checker | Ops | Parity | Disposition | Bank sha256 after unit |
|---:|---|---|---|---:|---|---|---|
| 60 (unit 01) | `gpt_case_svc_syndrome_01` (`gpt-canonical`) | D-2 zh delta | Astra `01a21ef9-3dc5…` / Opus `92368b7e…` | 2 | zh-only, 2 expected warnings | ACCEPT | `6340fed0…6422` |
| 61 (unit 02) | `gpt_case_taco_vs_trali_01` (`gpt-canonical`) | D-2 zh delta | Astra `01a21ef9-3dc5…` / Opus `92368b7e…` | 5 | zh-only, 5 expected warnings | ACCEPT_WITH_NOTES | `d19f7dab…d2be` |
| 62 (unit 03) | `gpt_case_variceal_hemorrhage_cirrhosis_2026_06_16_01_bowtie` (`hard-cases-canonical`) | D-2 zh delta | Astra `01a21ef9-3dc5…` / Opus `92368b7e…` | 2 | zh-only, 2 expected warnings | ACCEPT | `6ded9dbe…0e61` |
| 63 (unit 04) | `gpt_case_warfarin_mvr_2026_06_11_01` (`gpt-canonical`) | D-2 zh delta | Astra `01a21ef9-3dc5…` / Opus `92368b7e…` | 1 | zh-only, 1 expected warning | ACCEPT | `a69edb1a…6023` |

*D-2 T22 (zh-only meaning repairs; Astra route).* Patch commit `a3bec71306989e4489cc93ba00757b0abff696c5`; producer Codex `gpt-6.2-astra` high `01a21ef9-3dc5-7f11-9258-897e5582717a`; checker Claude Code / Claude Opus 5.5 `92368b7e-311f-4fa4-9c11-8cf296820636`; checker terminal `D2_T22_CHECKER_COMPLETE_ACCEPT_20_HELD_0`.

| # | ID (bank) | Finding class | Producer / checker | Ops | Parity | Disposition | Bank sha256 after unit |
|---:|---|---|---|---:|---|---|---|
| 64 (unit 02) | `gpt_deepen_2026_06_22_bow_04` (`gpt-canonical`) | D-2 zh delta | Astra `01a21ef9-3dc5…` / Opus `92368b7e…` | 1 | zh-only, 1 expected warning | ACCEPT | `e847a0c2…38f3` |
| 65 (unit 07) | `gpt_deepen_2026_06_23_bcc_04` (`gpt-canonical`) | D-2 zh delta | Astra `01a21ef9-3dc5…` / Opus `92368b7e…` | 1 | zh-only, 1 expected warning | ACCEPT_WITH_NOTES | `a64e1809…04f3` |
| 66 (unit 08) | `gpt_deepen_2026_06_23_bow_01` (`gpt-canonical`) | D-2 zh delta | Astra `01a21ef9-3dc5…` / Opus `92368b7e…` | 1 | zh-only, 1 expected warning | ACCEPT_WITH_NOTES | `26f581f4…5137` |
| 67 (unit 09) | `gpt_deepen_2026_06_23_bow_03` (`gpt-canonical`) | D-2 zh delta | Astra `01a21ef9-3dc5…` / Opus `92368b7e…` | 1 | zh-only, 1 expected warning | ACCEPT | `5b773708…3499` |
| 68 (unit 10) | `gpt_deepen_2026_06_23_bow_04` (`gpt-canonical`) | D-2 zh delta | Astra `01a21ef9-3dc5…` / Opus `92368b7e…` | 3 | zh-only, 3 expected warnings | ACCEPT_WITH_NOTES | `7db61e7f…9a10` |
| 69 (unit 11) | `gpt_deepen_2026_06_23_bow_05` (`gpt-canonical`) | D-2 zh delta | Astra `01a21ef9-3dc5…` / Opus `92368b7e…` | 1 | zh-only, 1 expected warning | ACCEPT | `d7338988…d809` |
| 70 (unit 12) | `gpt_deepen_2026_06_23_bow_06` (`gpt-canonical`) | D-2 zh delta | Astra `01a21ef9-3dc5…` / Opus `92368b7e…` | 2 | zh-only, 2 expected warnings | ACCEPT | `1412cbb3…5989` |
| 71 (unit 13) | `gpt_deepen_2026_06_23_bow_07` (`gpt-canonical`) | D-2 zh delta | Astra `01a21ef9-3dc5…` / Opus `92368b7e…` | 1 | zh-only, 1 expected warning | ACCEPT | `6101dcad…60fa` |
| 72 (unit 14) | `gpt_deepen_2026_06_23_bow_08` (`gpt-canonical`) | D-2 zh delta | Astra `01a21ef9-3dc5…` / Opus `92368b7e…` | 1 | zh-only, 1 expected warning | ACCEPT | `b6d97f2a…acd9` |
| 73 (unit 15) | `gpt_deepen_2026_06_23_bow_09` (`gpt-canonical`) | D-2 zh delta | Astra `01a21ef9-3dc5…` / Opus `92368b7e…` | 1 | zh-only, 1 expected warning | ACCEPT | `3f4334b1…9ebb` |
| 74 (unit 16) | `gpt_deepen_2026_06_23_bow_10` (`gpt-canonical`) | D-2 zh delta | Astra `01a21ef9-3dc5…` / Opus `92368b7e…` | 1 | zh-only, 1 expected warning | ACCEPT | `3802bdec…c2b7` |
| 75 (unit 19) | `gpt_format10b_rapid_shallow_breathing_index` (`gpt-canonical`) | D-2 zh delta | Astra `01a21ef9-3dc5…` / Opus `92368b7e…` | 3 | zh-only, 3 expected warnings | ACCEPT | `aab814c1…7e67` |
| 76 (unit 20) | `gpt_format10c_occupational_sharps_hiv_pep_sequence` (`gpt-canonical`) | D-2 zh delta | Astra `01a21ef9-3dc5…` / Opus `92368b7e…` | 1 | zh-only, 1 expected warning | ACCEPT | `2d473ed6…0414` |

*D-2 T23 (zh-only meaning repairs; Astra route; producer-2 evidence only).* Patch commit `1e3dfb629bde45328940e8aa0036b4e1430d5a0b`; producer Codex `gpt-6.2-astra` high `01a22017-d125-72f2-a67f-9ca8e3a0b58a`; checker Claude Code / Claude Opus 5.5 `c951b1d0-a9ad-4e2b-9d94-bf2652e144e0`; checker terminal `D2_T23_CHECKER_COMPLETE_ACCEPT_20_HELD_0`.

| # | ID (bank) | Finding class | Producer / checker | Ops | Parity | Disposition | Bank sha256 after unit |
|---:|---|---|---|---:|---|---|---|
| 77 (unit 06) | `gpt_format8b_abg_specimen_workflow` (`gpt-canonical`) | D-2 zh delta | Astra `01a22017-d125…` / Opus `c951b1d0…` | 1 | zh-only, 1 expected warning | ACCEPT_WITH_NOTES | `9a5be12a…30a1` |
| 78 (unit 07) | `gpt_format8b_doxorubicin_extravasation` (`gpt-canonical`) | D-2 zh delta | Astra `01a22017-d125…` / Opus `c951b1d0…` | 2 | zh-only, 2 expected warnings | ACCEPT | `0c408631…6093` |
| 79 (unit 08) | `gpt_format8b_toddler_unknown_ingestion` (`gpt-canonical`) | D-2 zh delta | Astra `01a22017-d125…` / Opus `c951b1d0…` | 3 | zh-only, 3 expected warnings | ACCEPT_WITH_NOTES | `0487cf73…b703` |
| 80 (unit 10) | `gpt_format9a_npwt_escalation` (`gpt-canonical`) | D-2 zh delta | Astra `01a22017-d125…` / Opus `c951b1d0…` | 1 | zh-only, 1 expected warning | ACCEPT | `028aa606…e8b0` |
| 81 (unit 14) | `gpt_gap_2026_06_12_nonmcq_balanced_b_case_interpreter_consent_02` (`gpt-canonical`) | D-2 zh delta | Astra `01a22017-d125…` / Opus `c951b1d0…` | 2 | zh-only, 2 expected warnings | ACCEPT_WITH_NOTES | `d0b98ba4…08a4` |
| 82 (unit 15) | `gpt_pharm_easy_medium_2026_06_21_a_bowtie_opioid_sedation_05` (`gpt-canonical`) | D-2 zh delta | Astra `01a22017-d125…` / Opus `c951b1d0…` | 2 | zh-only, 2 expected warnings | ACCEPT | `36704314…28cb` |
| 83 (unit 16) | `gpt_pharm_easy_medium_2026_06_21_a_fib_cefazolin_rate_03` (`gpt-canonical`) | D-2 zh delta | Astra `01a22017-d125…` / Opus `c951b1d0…` | 1 | zh-only, 1 expected warning | ACCEPT_WITH_NOTES | `5d8622f7…0b5c` |
| 84 (unit 17) | `gpt_pharm_easy_medium_2026_06_21_a_fib_kcl_rate_04` (`gpt-canonical`) | D-2 zh delta | Astra `01a22017-d125…` / Opus `c951b1d0…` | 1 | zh-only, 1 expected warning | ACCEPT_WITH_NOTES | `92b3bb53…e29c` |
| 85 (unit 18) | `gpt_pharm_easy_medium_2026_06_21_b_bowtie_vancomycin_infusion_reaction_06` (`gpt-canonical`) | D-2 zh delta | Astra `01a22017-d125…` / Opus `c951b1d0…` | 1 | zh-only, 1 expected warning | ACCEPT_WITH_NOTES | `c64e5052…5619` |
| 86 (unit 19) | `gpt_pharm_easy_medium_2026_06_21_b_fib_acetaminophen_peds_volume_04` (`gpt-canonical`) | D-2 zh delta | Astra `01a22017-d125…` / Opus `c951b1d0…` | 1 | zh-only, 1 expected warning | ACCEPT | `a5e05bd8…7195` |
| 87 (unit 20) | `gpt_pharm_easy_medium_2026_06_21_b_fib_morphine_volume_03` (`gpt-canonical`) | D-2 zh delta | Astra `01a22017-d125…` / Opus `c951b1d0…` | 1 | zh-only, 1 expected warning | ACCEPT | `e7cb9dad…9876` |

*D-2 T24 (zh-only meaning repairs; Astra route).* Patch commit `e5402eda933d021835a9cdac3e4a7ab3b23fe721`; producer Codex `gpt-6.2-astra` high `01a22017-d125-72f2-a67f-9ca8e3a0b58a`; checker Claude Code / Claude Opus 5.5 `c951b1d0-a9ad-4e2b-9d94-bf2652e144e0`; checker terminal `D2_T24_CHECKER_COMPLETE_ACCEPT_10_HELD_0`.

| # | ID (bank) | Finding class | Producer / checker | Ops | Parity | Disposition | Bank sha256 after unit |
|---:|---|---|---|---:|---|---|---|
| 88 (unit 01) | `gpt_pharm_easy_medium_2026_06_21_b_matrix_iv_infusion_safety_09` (`gpt-canonical`) | D-2 zh delta | Astra `01a22017-d125…` / Opus `c951b1d0…` | 2 | zh-only, 2 expected warnings | ACCEPT | `162436d1…fbe6` |
| 89 (unit 02) | `gpt_pharm_easy_medium_2026_06_21_b_sata_transfusion_reaction_11` (`gpt-canonical`) | D-2 zh delta | Astra `01a22017-d125…` / Opus `c951b1d0…` | 1 | zh-only, 1 expected warning | ACCEPT | `39eab22e…e16b` |
| 90 (unit 03) | `gpt_pph_2026_06_16_case_01_bowtie` (`hard-cases-canonical`) | D-2 zh delta | Astra `01a22017-d125…` / Opus `c951b1d0…` | 2 | zh-only, 2 expected warnings | ACCEPT_WITH_NOTES | `4b4dbd2a…1b6e` |
| 91 (unit 05) | `iot_fluid_challenge_output_divergence` (`visual-canonical`) | D-2 zh delta | Astra `01a22017-d125…` / Opus `c951b1d0…` | 1 | zh-only, 1 expected warning | ACCEPT | `18b2884a…6d09` |
| 92 (unit 06) | `iot_furosemide_late_partial_reversal` (`visual-canonical`) | D-2 zh delta | Astra `01a22017-d125…` / Opus `c951b1d0…` | 1 | zh-only, 1 expected warning | ACCEPT | `83ee9557…0a16` |
| 93 (unit 07) | `iot_furosemide_positive_to_negative_crossover` (`visual-canonical`) | D-2 zh delta | Astra `01a22017-d125…` / Opus `c951b1d0…` | 1 | zh-only, 1 expected warning | ACCEPT | `91a24ed1…8934` |
| 94 (unit 09) | `trad_batchB_14` (`gemini-canonical`) | D-2 zh delta | Astra `01a22017-d125…` / Opus `c951b1d0…` | 5 | zh-only, 5 expected warnings | ACCEPT_WITH_NOTES | `68845b7b…8418` |

*D-2 T25 (zh-only meaning repairs; Claude route).* Patch commit `81b5c2d96d36797fd27cae390b864b54249ec661`; producer Claude Code / Claude Opus 5.5 `2d4a9feb-37e6-45b8-9542-d1f4e1987d0b`; checker Codex `gpt-6.2-astra` high `01a222c4-3ef7-7930-89a0-5a4df74bbc11`; checker terminal `D2_T25_CHECKER_COMPLETE_ACCEPT_3_HELD_0`.

| # | ID (bank) | Finding class | Producer / checker | Ops | Parity | Disposition | Bank sha256 after unit |
|---:|---|---|---|---:|---|---|---|
| 95 (unit 01) | `trad_pa_21` (`gemini-canonical`) | D-2 zh delta | Opus `2d4a9feb…` / Astra `01a222c4-3ef7…` | 2 | zh-only, 2 expected warnings | ACCEPT | `007af473…a516` |
| 96 (unit 02) | `trad_ppt_08` (`gemini-canonical`) | D-2 zh delta | Opus `2d4a9feb…` / Astra `01a222c4-3ef7…` | 1 | zh-only, 1 expected warning | ACCEPT | `65b3b991…70b7` |

*D-2 T03 return 1 (R-A; Astra route).* Patch commit `f992cfaf6be184f6adb3db55440cf334539cffcd`; producer Codex `gpt-6.2-astra` high `01a21634-b0b3-73c2-a5fe-9aef11d486dc`; checker Claude Code / Claude Opus 5.5 `8fb40c4f-f01c-48b3-87d3-a6a18927f459`; checker terminal `D2_T03_RETURN_1_CHECK_COMPLETE_ACCEPT_2_HELD_0`.

| # | ID (bank) | Finding class | Producer / checker | Ops | Parity | Disposition | Bank sha256 after unit |
|---:|---|---|---|---:|---|---|---|
| 97 (unit 01) | `gpt_2026_06_19_case_ici_pneumonitis_01` (`gpt-canonical`) | D-2 zh delta, return 1 | Astra `01a21634-b0b3…` / Opus `8fb40c4f…` | 22 | zh-only, 22 expected warnings | ACCEPT | `cd9938d5…5844` |
| 98 (unit 04) | `gpt_case_caregiver_role_strain_dementia_01` (`gpt-canonical`) | D-2 zh delta, return 1 | Astra `01a21634-b0b3…` / Opus `8fb40c4f…` | 19 | zh-only, 19 expected warnings | ACCEPT_WITH_NOTES | `a9984251…673b` |

*D-2 T04 return 1 (R-A; Astra route).* Patch commit `64f0ed391a8427153262fb97a3d0dc893a4c5d2e`; producer Codex `gpt-6.2-astra` high `01a21634-b0b3-73c2-a5fe-9aef11d486dc`; checker Claude Code / Claude Opus 5.5 `8fb40c4f-f01c-48b3-87d3-a6a18927f459`; checker terminal `D2_T04_RETURN_1_CHECK_COMPLETE_ACCEPT_1_HELD_0`.

| # | ID (bank) | Finding class | Producer / checker | Ops | Parity | Disposition | Bank sha256 after unit |
|---:|---|---|---|---:|---|---|---|
| 99 (unit 03) | `gpt_case_lateral_incivility_01` (`gpt-canonical`) | D-2 zh delta, return 1 | Astra `01a21634-b0b3…` / Opus `8fb40c4f…` | 22 | zh-only, 22 expected warnings | ACCEPT | `27f109f0…3dc4` |

*D-2 T14 return 1 (R-B; Claude route).* Patch commit `57a76d521280f4003c6cf43658c85638879c9a4e`; producer Claude Code / Claude Opus 5.5 `97126f95-893c-4f4e-85cf-abcf6482a8ca`; checker Codex `gpt-6.2-astra` high `01a21a6e-c7e5-7480-abb1-0b9470df944e`; checker terminal `D2_T14_RETURN_1_CHECK_COMPLETE_ACCEPT_1_HELD_0`.

| # | ID (bank) | Finding class | Producer / checker | Ops | Parity | Disposition | Bank sha256 after unit |
|---:|---|---|---|---:|---|---|---|
| 100 (unit 19) | `gemini_d10_07` (`gemini-canonical`) | D-2 zh delta, return 1 | Opus `97126f95…` / Astra `01a21a6e-c7e5…` | 1 | zh-only, 1 expected warning | ACCEPT | `aba4c387…b4ae` |

*D-2 T15 return 1 (R-B; Claude route).* Patch commit `0bb444eca32865ac9a3b6a13b45c80c97e2dff7a`; producer Claude Code / Claude Opus 5.5 `97126f95-893c-4f4e-85cf-abcf6482a8ca`; checker Codex `gpt-6.2-astra` high `01a21a6e-c7e5-7480-abb1-0b9470df944e`; checker terminal `D2_T15_RETURN_1_CHECK_COMPLETE_ACCEPT_2_HELD_0`.

| # | ID (bank) | Finding class | Producer / checker | Ops | Parity | Disposition | Bank sha256 after unit |
|---:|---|---|---|---:|---|---|---|
| 101 (unit 09) | `gemini_gap_case_hypertension_lifestyle_02` (`gemini-canonical`) | D-2 zh delta, return 1 | Opus `97126f95…` / Astra `01a21a6e-c7e5…` | 1 | zh-only, 1 expected warning | ACCEPT | `af68cebf…cf1c` |
| 102 (unit 14) | `gemini_hl_sic_precautions_06` (`gemini-canonical`) | D-2 zh delta, return 1 | Opus `97126f95…` / Astra `01a21a6e-c7e5…` | 1 | zh-only, 1 expected warning | ACCEPT | `9e83f24e…c437` |

*D-2 T16 return 1 (R-B; Claude route).* Patch commit `9637ca602cfab735696494c3946476592c5fd742`; producer Claude Code / Claude Opus 5.5 `97126f95-893c-4f4e-85cf-abcf6482a8ca`; checker Codex `gpt-6.2-astra` high `01a21a6e-c7e5-7480-abb1-0b9470df944e`; checker terminal `D2_T16_RETURN_1_CHECK_COMPLETE_ACCEPT_1_HELD_0`.

| # | ID (bank) | Finding class | Producer / checker | Ops | Parity | Disposition | Bank sha256 after unit |
|---:|---|---|---|---:|---|---|---|
| 103 (unit 12) | `gemini_ppt_ngn_2026_06_22_q8` (`gemini-canonical`) | D-2 zh delta, return 1 | Opus `97126f95…` / Astra `01a21a6e-c7e5…` | 3 | zh-only, 3 expected warnings | ACCEPT | `a48fb4c6…ebf7` |

*B-2 C3 (P4 positional-reference rewrites, B-2R; Claude route).* Patch commit `1affa6bad735e9b2c72a291eee5b60cf7f0ca3f3`; producer Claude Code / Claude Opus 5.5 `70ae5041-56ca-4301-8718-4ebe45563cc4`; checker Codex `gpt-6.2-astra` high `01a222c4-20ed-7942-aacc-8b9cedf83615`; checker terminal `B2_C3_CHECK_COMPLETE_ACCEPT_22_HOLD_3`.

| # | ID (bank) | Finding class | Producer / checker | Ops | Parity | Disposition | Bank sha256 after unit |
|---:|---|---|---|---:|---|---|---|
| 104 | `gemini_jun05_a_or_trach_suction_51` (`gemini-canonical`) | B-2R reference rewrite | Opus `70ae5041…` / Astra `01a222c4-20ed…` | 2 | strict parity, no warnings | ACCEPT | `773bf001…5734` |
| 105 | `gemini_jun05_a_or_transfusion_reaction_05` (`gemini-canonical`) | B-2R reference rewrite | Opus `70ae5041…` / Astra `01a222c4-20ed…` | 1 | zh-only, 1 expected warning | ACCEPT | `bba7adf0…f765` |
| 106 | `gemini_jun05_a_sata_bowel_elimination_20` (`gemini-canonical`) | B-2R reference rewrite | Opus `70ae5041…` / Astra `01a222c4-20ed…` | 2 | strict parity, no warnings | ACCEPT | `4532c215…4ca2` |
| 107 | `gemini_jun05_a_sata_gerd_lifestyle_44` (`gemini-canonical`) | B-2R reference rewrite | Opus `70ae5041…` / Astra `01a222c4-20ed…` | 3 | zh-only, 1 expected warning | ACCEPT_WITH_NOTES | `f425dbfb…8987` |
| 108 | `gemini_jun05_a_sata_joint_protection_49` (`gemini-canonical`) | B-2R reference rewrite | Opus `70ae5041…` / Astra `01a222c4-20ed…` | 2 | strict parity, no warnings | ACCEPT | `834c1fb7…a1ab` |
| 109 | `gemini_jun05_a_sata_ocd_interventions_43` (`gemini-canonical`) | B-2R reference rewrite | Opus `70ae5041…` / Astra `01a222c4-20ed…` | 2 | strict parity, no warnings | ACCEPT | `f7e83a1d…8bed` |
| 110 | `gemini_jun05_a_sata_pacemaker_41` (`gemini-canonical`) | B-2R reference rewrite | Opus `70ae5041…` / Astra `01a222c4-20ed…` | 2 | strict parity, no warnings | ACCEPT_WITH_NOTES | `c66cae72…996e` |
| 111 | `gemini_jun05_a_sata_preeclampsia_31` (`gemini-canonical`) | B-2R reference rewrite | Opus `70ae5041…` / Astra `01a222c4-20ed…` | 2 | strict parity, no warnings | ACCEPT | `2285ea9e…df5c` |
| 112 | `gemini_jun05_a_sata_seizure_precautions_34` (`gemini-canonical`) | B-2R reference rewrite | Opus `70ae5041…` / Astra `01a222c4-20ed…` | 2 | strict parity, no warnings | ACCEPT | `cbd7fdaa…09a5` |
| 113 | `gen_bcc_batch1_9` (`gemini-canonical`) | B-2R reference rewrite | Opus `70ae5041…` / Astra `01a222c4-20ed…` | 2 | strict parity, no warnings | ACCEPT_WITH_NOTES | `8f58fb11…d1bc` |
| 114 | `gen_bcc_batch2_8` (`gemini-canonical`) | B-2R reference rewrite | Opus `70ae5041…` / Astra `01a222c4-20ed…` | 2 | strict parity, no warnings | ACCEPT_WITH_NOTES | `cdb79c3e…dafc` |
| 115 | `gen_hpm_batch1_2` (`gemini-canonical`) | B-2R reference rewrite | Opus `70ae5041…` / Astra `01a222c4-20ed…` | 2 | strict parity, no warnings | ACCEPT | `77d62fcd…b3d4` |
| 116 | `gen_rrp_batch1_08` (`gemini-canonical`) | B-2R reference rewrite | Opus `70ae5041…` / Astra `01a222c4-20ed…` | 2 | strict parity, no warnings | ACCEPT_WITH_NOTES | `bc6fab2c…c770` |
| 117 | `trad_batchB_08` (`gemini-canonical`) | B-2R reference rewrite | Opus `70ae5041…` / Astra `01a222c4-20ed…` | 2 | strict parity, no warnings | ACCEPT | `770911e0…698f` |
| 118 | `trad_batchB_21` (`gemini-canonical`) | B-2R reference rewrite | Opus `70ae5041…` / Astra `01a222c4-20ed…` | 2 | strict parity, no warnings | ACCEPT | `2d0777c5…8cde` |
| 119 | `trad_batchC_08` (`gemini-canonical`) | B-2R reference rewrite | Opus `70ae5041…` / Astra `01a222c4-20ed…` | 2 | strict parity, no warnings | ACCEPT | `60067e19…d7c6` |
| 120 | `trad_batchC_11` (`gemini-canonical`) | B-2R reference rewrite | Opus `70ae5041…` / Astra `01a222c4-20ed…` | 2 | strict parity, no warnings | ACCEPT | `d8f82abb…9003` |
| 121 | `trad_batchC_12` (`gemini-canonical`) | B-2R reference rewrite | Opus `70ae5041…` / Astra `01a222c4-20ed…` | 2 | strict parity, no warnings | ACCEPT | `fd032aca…bae3` |
| 122 | `trad_batchC_21` (`gemini-canonical`) | B-2R reference rewrite | Opus `70ae5041…` / Astra `01a222c4-20ed…` | 2 | strict parity, no warnings | ACCEPT | `22ddff5c…9c56` |
| 123 | `trad_batchC_22` (`gemini-canonical`) | B-2R reference rewrite | Opus `70ae5041…` / Astra `01a222c4-20ed…` | 2 | strict parity, no warnings | ACCEPT | `e9a9f98f…6ac6` |
| 124 | `trad_batchC_24` (`gemini-canonical`) | B-2R reference rewrite | Opus `70ae5041…` / Astra `01a222c4-20ed…` | 1 | en-only, 1 expected warning | ACCEPT | `4033a912…194f` |
| 125 | `trad_pa_13` (`gemini-canonical`) | B-2R reference rewrite | Opus `70ae5041…` / Astra `01a222c4-20ed…` | 2 | strict parity, no warnings | ACCEPT | `fe15d63a…e2c1` |

*B-2 C4 (P4 positional-reference rewrites, B-2R; Claude route).* Patch commit `c69b3d0ba76d350c6f2d80389520ab5b367db51b`; producer Claude Code / Claude Opus 5.5 `70ae5041-56ca-4301-8718-4ebe45563cc4`; checker Codex `gpt-6.2-astra` high `01a222c4-20ed-7942-aacc-8b9cedf83615`; checker terminal `B2_C4_CHECK_COMPLETE_ACCEPT_1_HOLD_1`.

| # | ID (bank) | Finding class | Producer / checker | Ops | Parity | Disposition | Bank sha256 after unit |
|---:|---|---|---|---:|---|---|---|
| 126 | `trad_pa_25` (`gemini-canonical`) | B-2R reference rewrite | Opus `70ae5041…` / Astra `01a222c4-20ed…` | 1 | en-only, 1 expected warning | ACCEPT_WITH_NOTES | `7557f62b…1f25` |

*B-2 C2 return 1 under owner exception EX-KRC-1.* Source commit `793cba8e6757c3661100e8730ffbcf8c7393f99c` (parent `28bead0ed96a0dca896de4c26b3782a473947ab7`); producer Claude Code / Claude Opus 5.5 `469e3bbe-48a9-4ee1-b220-8154da9ee5fb` (`B-2/C2/return-1/RETURN-MANIFEST.json` .producer); no CT-5(b) checker; disposition `OWNER_EXCEPTION_ACCEPT (EX-KRC-1)` (the four K-RC dispositions close `SUPERSEDED_BY_EX-KRC-1`).

| # | ID (bank) | Finding class | Producer / checker | Ops | Parity | Disposition | Bank sha256 after unit |
|---:|---|---|---|---:|---|---|---|
| 127 | `gemini_d9_04` (`gemini-canonical`) | B-2R reference rewrite, return 1 | Opus `469e3bbe…` / none (EX-KRC-1) | 2 | strict parity, no warnings | OWNER_EXCEPTION_ACCEPT (EX-KRC-1) | `66cf8011…e79f` |
| 128 | `gemini_jun05_a_matrix_cardiac_cath_18` (`gemini-canonical`) | B-2R reference rewrite, return 1 | Opus `469e3bbe…` / none (EX-KRC-1) | 2 | strict parity, no warnings | OWNER_EXCEPTION_ACCEPT (EX-KRC-1) | `7cf36c05…83e6` |
| 129 | `gemini_jun05_a_mc_ibd_diet_46` (`gemini-canonical`) | B-2R reference rewrite, return 1 | Opus `469e3bbe…` / none (EX-KRC-1) | 1 | zh-only, 1 expected warning | OWNER_EXCEPTION_ACCEPT (EX-KRC-1) | `e6936080…d269` |
| 130 | `gemini_jun05_a_or_thyroid_storm_40` (`gemini-canonical`) | B-2R reference rewrite, return 1 | Opus `469e3bbe…` / none (EX-KRC-1) | 1 | zh-only, 1 expected warning | OWNER_EXCEPTION_ACCEPT (EX-KRC-1) | `8bd3cb1e…9579` |

- `gemini_d9_04`: Accepted by owner exception EX-KRC-1. No CT-5(b) independent checker. Producer: Claude Opus 5.5 (R-C return-1, 793cba8). Non-certifying advisory: Gemini Neon 53c9e492 (original-author family). Architect native verification: NATIVE-PROOFS.txt 29acb5eb….
- `gemini_jun05_a_matrix_cardiac_cath_18`: Accepted by owner exception EX-KRC-1. No CT-5(b) independent checker. Producer: Claude Opus 5.5 (R-C return-1, 793cba8). Non-certifying advisory: Gemini Neon 53c9e492 (original-author family). Architect native verification: NATIVE-PROOFS.txt 29acb5eb….
- `gemini_jun05_a_mc_ibd_diet_46`: Accepted by owner exception EX-KRC-1. No CT-5(b) independent checker. Producer: Claude Opus 5.5 (R-C return-1, 793cba8). Non-certifying advisory: Gemini Neon 53c9e492 (original-author family). Architect native verification: NATIVE-PROOFS.txt 29acb5eb….
- `gemini_jun05_a_or_thyroid_storm_40`: Accepted by owner exception EX-KRC-1. No CT-5(b) independent checker. Producer: Claude Opus 5.5 (R-C return-1, 793cba8). Non-certifying advisory: Gemini Neon 53c9e492 (original-author family). Architect native verification: NATIVE-PROOFS.txt 29acb5eb….
- Rider `gemini_jun05_a_mc_ibd_diet_46` (NF-C2-1, EX-KRC-1 §5): `scripts/patches/2026-11-26-r2b-c2-gemini_jun05_a_mc_ibd_diet_46-nfc21-rider.ts` (sha256 `160e4879b1c7098100a0bd31207915ba949445c5c443c9c746c5b23ea9ed6726`) was generated by `INT-R2-5-GEN-NFC21-RIDER.mts` (`39da904b…3e15`) from the 793cba8 blob (`2010d9347d5f1abb288881ed5cbbb5e67842d1eb8435054f9b24b84303759840`); it applies **op 2 of the 793cba8 blob only**. Op 1 landed in INT-R2-4 (the 28bead0 file, on `main`, byte-unchanged). The two-op 793cba8 blob was never run or materialized.

**Not integrated (by ID):**
- Held/excluded B-2 C3/C4 units, `EXCLUDED_INFRA_MANAGED_WORKTREE_AND_FETCH` for this wave (K-RD): `gemini_jun05_a_sata_diabetes_sick_day_24`, `gen_psi_batch2_04`, `trad_batchC_13`, `trad_pa_17`. Their round-1 patch files in `1affa6b`/`c69b3d0` and their return-1 commits `9ef2e86ba5c8b5c75d0eb111aa79c2f75352c999` (C3) and `a0713e7648fa3d1d85aaac4c96076b8df6837c9e` (C4) were not materialized.
- NO_CHANGE / NO_CHANGE_CONFIRMED parents (no patch), 48 in total: T09: `gpt_balance6a_2026_07_16_dc_abg_acid_base_12`; T10: `gpt_case_gap_2026_06_11_case_anticoag_bleeding_06`; T12: `gpt_casepilot_2026_07_19_d_case`, `gpt_deepen_2026_06_22_b_pharm_07`, `gpt_format15_aa_gradient_fib`, `gpt_format9a_pretransfusion_discrepancies`, `gpt_gap_jun11_or_sbar_handoff_01`; T13: `gemini_jun05_a_mc_dysphagia_29`; T17: `gpt_2026_06_13_case_delirium_uti_01`, `gpt_2026_07_03_2114_t2_03_ect_recovery_dropdown`, `gpt_2026_08_30_1642_t1_01_two_challenge`, `gpt_2026_08_30_1642_t1_02_caregiver_willingness`, `gpt_2026_08_30_1642_t1_06_opioid_constipation_prevention`, `gpt_2026_09_12_0609_t1_04`, `gpt_2026_09_12_0609_t2_02`, `gpt_2026_09_12_0609_t3_03`, `gpt_2026_09_12_0609_t3_05`, `gpt_balance2_2026_07_15_bt_abg_acid_base_interpretation_18`, `gpt_balance2_2026_07_15_dc_client_advocacy_02_r2`; T18: `gpt_balance2_2026_07_15_dc_standard_precautions_hygiene_15`, `gpt_balance5_2026_07_16_dc_abg_acid_base_16`, `gpt_balance6a_2026_07_16_dc_client_advocacy_01`, `gpt_balance6a_2026_07_16_dc_confidentiality_hipaa_05`, `gpt_balance6b_2026_07_16_mx_conflict_resolution_03`, `gpt_case_aki_2026_06_16_case_prerenal_aki_hyperkalemia_01_bowtie`; T19: `gpt_case_hipaa_disclosure_breach_01_bowtie`; T20: `gpt_case_opus5_cdi_immunocompromised_01`; T21: `gpt_deepen_2026_06_22_b_pharm_04`; T22: `gpt_deepen_2026_06_22_b_pharm_06`, `gpt_deepen_2026_06_22_bow_09`, `gpt_deepen_2026_06_22_bow_10`, `gpt_deepen_2026_06_22_bow_11`, `gpt_deepen_2026_06_22_bow_12`, `gpt_fmtgap_2026_07_14_fib_siadh_12`, `gpt_fmtgap_2026_07_14_fib_suicide_direct_13`; T23: `gpt_format11a_immune_ttp`, `gpt_format11b_cockcroft_gault_crcl`, `gpt_format14_pack_years_fib`, `gpt_format8a_car_t_ice_score`, `gpt_format8a_haloperidol_qtcf`, `gpt_format8c_salicylate_mixed_disorder`, `gpt_format9b_pn_glucose_infusion_rate`, `gpt_fresh_2026_06_22_pharm_01`, `gpt_fresh_2026_06_22_pharm_04`; T24: `gpt_u6_matrix_cloze_2026_06_09_cloze_hhs_18`, `opus12_case_inpatient_suicide_risk_01`, `trad_batchC_25`; T25: `trad_ppt_22`.
- ROUTE_HELD parents, NF-* findings other than the NF-C2-1 rider, and B-3 / F-1: not commissioned. B-2 A1 is already live (INT-R2-2 / PUB-R2-3).

**Bank sha256** (before at base → after integration):
- `banks/gemini-canonical.json`: `61e1ae3229ca8d8ec36267a976d82e7fbe534a2c9707802e0795ca9cb3f5666b` → `8bd3cb1e96a86f28b2797b2fde972547014160f04dd087d3bd40041d359e9579` (35 units; equals the scope record's predicted value: yes).
- `banks/gpt-canonical.json`: `18f063a5de202dbeb0ee7e0e080dbce140c8931dc4f41abc87c0982a42ab4845` → `27f109f07ccd5ec35094faa1f3e3049605aaa1cbb4b3241e7cce09b81c763dc4` (79 units; equals the scope record's predicted value: yes).
- `banks/hard-cases-canonical.json`: `ab1ec1f9aa7f74a1b56bbe551b000ba6005984c7c79ae8d5c5a31869e4922b96` → `4b4dbd2abac5c9be48767ee67d8b219a849e1e4391d07a757530c8c563bc1b6e` (13 units; equals the scope record's predicted value: yes).
- `banks/visual-canonical.json`: `32a4704447fdca6bc27e561751b7faefb0f2c73d6ea08542fa6c567ed89891c4` → `91a24ed112655a24e6ccdb9e6fc072f59e95fe1353ce7bbd89f528f42ea78934` (3 units; equals the scope record's predicted value: yes).

**Gates** (baseline at base → integrated; exit codes):

| Gate | Baseline | Integrated |
|---|---:|---:|
| `validate-bank` | 0 | 0 |
| `audit` | 0 | 0 |
| `audit-references` | 0 | 0 |
| `audit-references-widened` | 1 | 1 |
| `test-visuals` | 0 | 0 |
| `test-grading` | 0 | 0 |
| `test-audit-references` | 0 | 0 |
| `test-schema-bank` | 0 | 0 |
| `test-bank-provenance` | 0 | 0 |
| `tsc` | 0 | 0 |
| `build` | 0 | 0 |
| `census-check` | 0 | 0 |

`audit:references:widened` exits 1 at base and after (pre-existing). Text-only proof: 370 changed leaves = 370 applied ops, all `.en`/`.zh` strings; leaf structure unchanged; D-2 and D-2 return units changed `.zh` only; only landed records differ; record order, envelope and `meta` unchanged; no other bank changed.
Widened scan (13 banks, per-occurrence identity comparison): 143 occurrences in 36 items → 49 in 10; every occurrence of a landed row gone (94 → 0); 0 new; all others identical, including the four held C3/C4 items (14 → 14). EX-KRC-1 §7.5: each integrated EX-KRC-1 unit scans 0 (pre-integration 12).
`census:check` exits 0 without regeneration. `provenance:banks`: exit 0, 1967 dated and 0 undated entries; only `generatedAt` and `inputGitSha` changed (2+/2−); restored to the HEAD blob (`cmp` 0, porcelain empty) and not committed.

**Learner history:** every unit is a text-only change to existing `.en`/`.zh` strings. No key changed, no ID moved, no option or record was added, removed or reordered, so no learner history is affected.

## INT-R2-6 — R2 later wave 2: B-2 C3/C4 return-1 positional-reference repairs (R-D), canonical integration (2026-12-01)

Executes the frozen INT-R2-6 work order (`AgentCommons/shrimp-dogfooding-reconciliation-2026-11-20-r1/r2-orders/INT-R2-6-R-D-RETURNS-CANONICAL-INTEGRATION.md`,
sha256 `1bcb789b51bf6bf1cc244fcffb5882daee03f6d5e44d704d05a45bd15dab0c2d`) on owner launch (launch text `r2-orders/R2-ARCHITECT-LAUNCH-INT-R2-6-PUB-R2-7-REV2-2026-12-01.md`,
sha256 `27d09d118951a4e299dbb662896d0c3697e2f4643e306010796df3b88c76e51c`).
Governing: `REPAIR_DISPATCH_R2.md` (`2e517450…504d`) CT-1 to CT-12 and §5; the B-2 order (`3c890d4a…05f2`); AM-7 to AM-12 (`348e4355…9ce8`, `e1b315c7…268d`, `6a669523…7966`);
the B-2 C3/C4 returns order `R2-ARCHITECT-RETURNS-1-B2-C3-C4-2026-12-01.md` (`03787845…d1a7`; §1 is the owner-authorized counterpart scope); procedural precedent INT-R2-5 REV1 and its acceptance (`9d4ff30f…ed00`).
P2 spec conformance and scope: architect seat (Claude Opus 5.5, claude.ai), `R2-ARCHITECT-K-RD-P2-AND-INT-R2-6-SCOPE-2026-12-01.md` (`ec70079f…2426`); architect terminals `B2_C3_C4_RETURN_1_P2_ELIGIBLE_4_HELD_0`, `INT_R2_6_SCOPE_4_UNITS_STACKED_ON_4423D27`.
Integrator: Claude Code / Claude Opus 5.5 (`claude-opus-5-5`), high effort, session `66b22244-8bdb-4f53-be22-ab207c264236` (fresh, no prior R2 role; pre-evidence
literal search for its own ID across the R2 evidence, reconciliation and scratch trees: zero matches; no delegation) — mechanical integration only. This seat
discharges no content review: content rests on the K-RD checker (CT-5(c): delta-scoped to the declared surface); conformance rests on the architect.
**Base (stacked, scope record §3):** `claude/r2-int-r2-5` = `4423d27da088f4231e800572935c76853f53df02` (INT-R2-5, accepted, not yet published), whose single parent is `origin/main` = `a622da547a4bfeaa909634e6fb36f414f6098151` (PUB-R2-6) at launch.
This entry's commit has the single parent `4423d27`; PUB-R2-7 REV2 publishes both integrations together.
Worktree `Project Shrimp R2-INT-R2-6 worktree`, branch `claude/r2-int-r2-6`. Evidence: `scratch/dogfood-r2-2026-11-20/INT-R2-6/`. Unit table `INT-R2-6-UNITS.json` `9e0f9e94…4574`, verified by script before any write into `UNITS-VERIFIED.json` `00de14e0…78a8`.

**Bound records** (`scratch/dogfood-r2-2026-11-20/`; native `shasum -a 256`; every freeze verified with `shasum -c` from its own directory, all lines OK at the order's entry counts): `B-2/FREEZE-B2.sha256` `4bca2e70…66a4` (24/24), `B-2/C3/producer/PRODUCER-FREEZE.sha256` `864f044b…12da` (84/84), `B-2/C3/checker/CHECKER-FREEZE.sha256` `7084837b…58db` (72/72), `B-2/C4/producer/PRODUCER-FREEZE.sha256` `08622621…684b` (52/52), `B-2/C4/checker/CHECKER-FREEZE.sha256` `4b8625b3…01d2` (39/39), `B-2/C3/return-1/RETURN-FREEZE.sha256` `38cb2cd6…d8b7` (110/110), `B-2/C4/return-1/RETURN-FREEZE.sha256` `0b04ba50…3581` (82/82), `B-2/C3/checker/return-1/CHECKER-RETURN-FREEZE.sha256` `111f1665…f9e8` (92/92), `B-2/C4/checker/return-1/CHECKER-RETURN-FREEZE.sha256` `3ebafe16…e05c` (86/86), `INT-R2-5/RECEIPT-EVIDENCE.sha256` `d8eb0839…d429` (934/934).
Return commits (each with its single listed parent, only its tranche's held-unit patch files modified, and an empty `banks/` diff): C3 `9ef2e86` ← `c69b3d0`, C4 `a0713e7` ← `9ef2e86`.

**Integrated units** — 4 of 4 same-ID, same-position, text-only repairs in `banks/gemini-canonical.json`; no ID added or retired; applied serially in unit-table `order` (1–4); no unit skipped.
Every unit's patch file is committed under `scripts/patches/` as a byte-copy of its return-1 source blob. The round-1 versions of these four files were never materialized.

*B-2 C3 return 1 (R-D; P4 positional-reference rewrites, B-2R, with owner-authorized counterpart edits; Claude route).* Return commit `9ef2e86ba5c8b5c75d0eb111aa79c2f75352c999` (parent `c69b3d0ba76d350c6f2d80389520ab5b367db51b`); producer Claude Code / Claude Opus 5.5 `266d9ca2-adfd-4530-a1e6-b19cf0635c0c` (R-D, authorized fresh fallback); checker Codex `gpt-6.2-astra` high `01a222c4-20ed-7942-aacc-8b9cedf83615` (K-RD, resumed); checker terminal `B2_C3_RETURN_1_CHECK_COMPLETE_ACCEPT_3_HOLD_0`.

| # | ID (bank) | Finding class | Producer / checker | Ops | Parity | Disposition | Held field | Authorized counterpart | Bank sha256 after unit |
|---:|---|---|---|---:|---|---|---|---|---|
| 1 | `gemini_jun05_a_sata_diabetes_sick_day_24` (`gemini-canonical`) | B-2R reference rewrite, return 1 | Opus `266d9ca2…` / Astra `01a222c4-20ed…` | 2 | strict parity, no warnings | ACCEPT | `rationale.correct.zh` (replaced) | `rationale.correct.en` | `7d4d14ae…3831` |
| 2 | `gen_psi_batch2_04` (`gemini-canonical`) | B-2R reference rewrite, return 1 | Opus `266d9ca2…` / Astra `01a222c4-20ed…` | 2 | strict parity, no warnings | ACCEPT | `rationale.correct.zh` (replaced) | `rationale.correct.en` | `21df0a04…b0c5` |
| 3 | `trad_batchC_13` (`gemini-canonical`) | B-2R reference rewrite, return 1 | Opus `266d9ca2…` / Astra `01a222c4-20ed…` | 2 | strict parity, no warnings | ACCEPT_WITH_NOTES | `rationale.correct.en` (carried) | `rationale.correct.zh` | `7b9d6f69…d334` |

- `gemini_jun05_a_sata_diabetes_sick_day_24`: authorized counterpart clause (returns order §1, `OWNER_AUTHORIZED_COUNTERPART`): `rationale.correct.en`, the hydration clause only (restates the stored hydration option's content: what the client drinks); the accepted notification edit is byte-unchanged.
- `gen_psi_batch2_04`: authorized counterpart clause (returns order §1, `OWNER_AUTHORIZED_COUNTERPART`): `rationale.correct.en`, the first-action clause only (names the stored action: moving the other patients to a safe area away from the agitated patient); the other accepted label edits are byte-unchanged.
- `trad_batchC_13`: authorized counterpart clause (returns order §1, `OWNER_AUTHORIZED_COUNTERPART`): `rationale.correct.zh`, the deferred-procedures clause only (the parenthesized deictic and letter replaced by the two deferred procedures as stored-option content); resolves OOS-C3-3.

*B-2 C4 return 1 (R-D; P4 positional-reference rewrites, B-2R, with owner-authorized counterpart edits; Claude route).* Return commit `a0713e7648fa3d1d85aaac4c96076b8df6837c9e` (parent `9ef2e86ba5c8b5c75d0eb111aa79c2f75352c999`); producer Claude Code / Claude Opus 5.5 `266d9ca2-adfd-4530-a1e6-b19cf0635c0c` (R-D, authorized fresh fallback); checker Codex `gpt-6.2-astra` high `01a222c4-20ed-7942-aacc-8b9cedf83615` (K-RD, resumed); checker terminal `B2_C4_RETURN_1_CHECK_COMPLETE_ACCEPT_1_HOLD_0`.

| # | ID (bank) | Finding class | Producer / checker | Ops | Parity | Disposition | Held field | Authorized counterpart | Bank sha256 after unit |
|---:|---|---|---|---:|---|---|---|---|---|
| 4 | `trad_pa_17` (`gemini-canonical`) | B-2R reference rewrite, return 1 | Opus `266d9ca2…` / Astra `01a222c4-20ed…` | 2 | strict parity, no warnings | ACCEPT | `rationale.correct.en` (carried) | `rationale.correct.zh` | `cac0cff2…4e28` |

- `trad_pa_17`: authorized counterpart clause (returns order §1, `OWNER_AUTHORIZED_COUNTERPART`): `rationale.correct.zh`, the clause naming dry skin and constipation only (the parenthesized deictic and letter removed); resolves OOS-C4-1.

**Out-of-scope findings:**
- Resolved by this integration: OOS-C3-3 (`trad_batchC_13`, `rationale.correct.zh` deferred-procedures clause) and OOS-C4-1 (`trad_pa_17`, `rationale.correct.zh` dry-skin/constipation clause).
- Retained, open and not repaired here: RD-OOS-1 (`trad_batchC_13`, the zh twin of OOS-C3-4 after the auscultation clause), OOS-C3-4 (`trad_batchC_13`, the English "(this option)" after the auscultation clause; the reason for the `ACCEPT_WITH_NOTES`), OOS-C4-2 (`trad_pa_17`, terminology), and OOS-C3-5 (stray spaces).
- Not commissioned: ROUTE_HELD B-2 items, the B-3 population, F-1, and every other NF-*/OOS finding.

**Bank sha256** (before at `4423d27` → after integration):
- `banks/gemini-canonical.json`: `8bd3cb1e96a86f28b2797b2fde972547014160f04dd087d3bd40041d359e9579` → `cac0cff250b1e421f756884f9a0b7add0a59dff6d054420502e04bd1b03e4e28` (4 units; equals the scope record's predicted value: yes). The other twelve banks are byte-identical to `4423d27`.

**Gates** (baseline at `4423d27` → integrated; exit codes):

| Gate | Baseline | Integrated |
|---|---:|---:|
| `validate-bank` | 0 | 0 |
| `audit` | 0 | 0 |
| `audit-references` | 0 | 0 |
| `audit-references-widened` | 1 | 1 |
| `test-visuals` | 0 | 0 |
| `test-grading` | 0 | 0 |
| `test-audit-references` | 0 | 0 |
| `test-schema-bank` | 0 | 0 |
| `test-bank-provenance` | 0 | 0 |
| `tsc` | 0 | 0 |
| `build` | 0 | 0 |
| `census-check` | 0 | 0 |

`audit:references:widened` exits 1 at base and after (pre-existing). Text-only proof: 8 changed leaves = 8 applied ops, all `rationale.correct.en`/`.zh` strings; leaf structure unchanged; only landed records differ; record order, envelope and `meta` unchanged; no other bank changed.
Widened scan (13 banks, per-occurrence identity comparison): 49 occurrences in 10 items → 35 in 6; every occurrence of a landed row gone (14 → 0); 0 new; all others identical. The remaining occurrences are residual known references outside these repairs (the B-3 population and the like), not repaired here.
`census:check` exits 0 without regeneration. `provenance:banks`: exit 0, 1967 dated and 0 undated entries; only `generatedAt` and `inputGitSha` changed (2+/2−); restored to the HEAD blob (`cmp` 0, porcelain empty) and not committed.

**Learner history:** every unit is a text-only change to existing `rationale.correct.en`/`.zh` strings. No key changed, no ID moved, no option or record was added, removed or reordered, so no learner history is affected.

## INT-R3-W1-1 — R3 wave 1: targeted learner-harm repairs, canonical integration (2026-12-03)

Executes the INT-R3-W1-1 work order (`scratch/repair-r3-2026-12-02/R3-ORDERS-2026-12-03/INT-R3-W1-1-CANONICAL-INTEGRATION.md`,
sha256 `b4ac0ee98fa98013ac2857dcb3a98cd1d21960a1b20caa164ddef56f8cb796d0`) under AM-R3-6 §1 and §2.5 (architect-authorized; `R3-AMENDMENT-AM-R3-6.md`,
sha256 `8890b72b2c15e7bd004c069eafa8873ac0e87b8eda26b4f6b77ac02c5f8ca6c0`), with the AM-R3-5 §5 CT-2a execution clarification bound (`R3-AMENDMENT-AM-R3-5.md`, `219ab804…fd86`).
Governing: R3-DISPATCH §5 (`177f9ac9…e275`), through which `REPAIR_DISPATCH_R2.md` §5 (`2e517450…504d`), AM-8 and AM-12(c)–(g) (`348e4355…9ce8`, `6a669523…7966`) apply;
R3-R §0 (`R3-R-ITEM-REPAIR.md` `2da11be2…cd35`; only INT writes the ledger, census and provenance); AM-R3-1 §1 and §3 (`42aaddd8…08a3`), AM-R3-5 and AM-R3-6; procedural precedent INT-R2-6.
P2 spec conformance and eligibility: architect seat (Claude Opus 5.5, claude.ai), `R3-R/W1-P2-2026-12-03/R3-ARCHITECT-W1-P2-2026-12-03.md` (`67f690b2…5ea5`): 33 units `ELIGIBLE_FOR_INT_R3`;
returns record `R3-R/W1-RETURNS-2026-12-03/R3-ARCHITECT-W1-RETURNS-2026-12-03.md` (`ee55e9f7…6bf5`; tranche commits and parent chains).
Integrator: Claude Code / Claude Opus 5.5 (`claude-opus-5-5`), high effort, session `c3e5ee64-2ab5-4942-b964-dde115f28550` (fresh, no prior R2, R3 or NEON role; pre-evidence
literal search for its own ID across `Project Shrimp/scratch` and `AgentCommons`: zero matches; no delegation) — mechanical integration only. This seat
discharges no content review: content rests on each tranche's independent checker (CT-5); conformance rests on the architect.
**Base:** H3 = `origin/main` = `ff2ffffc1ca0eaf0ef00605f6987dcc18082e002` (PUB-R2-7 history record) at launch. This entry's commit has the single parent H3.
Worktree `Project Shrimp INT-R3-W1-1 worktree`, branch `claude/int-r3-w1-1`. Evidence: `scratch/repair-r3-2026-12-02/INT-R3-W1-1/`. Unit table `INT-R3-W1-1-UNITS.json` `902eafb7…66bb`, verified by script before any write into `UNITS-VERIFIED.json` `8fcf0b98…fa9f`.

**Bound records** (`scratch/repair-r3-2026-12-02/R3-R/`; native `shasum -a 256`; every freeze verified with `shasum -c` from its own directory, all lines OK, and its sha256 equal to the unit table's): `T01/producer/PRODUCER-FREEZE.sha256` `d8b882e6…2075` (166/166), `T01/checker/CHECKER-FREEZE.sha256` `3ad8de26…226e` (26/26), `T02/producer/PRODUCER-FREEZE.sha256` `a86bdc3e…e491` (163/163), `T02/checker/CHECKER-FREEZE.sha256` `b7eda119…68b6` (21/21), `T03/producer/PRODUCER-FREEZE.sha256` `d6dbda2e…2c5c` (169/169), `T03/checker/CHECKER-FREEZE.sha256` `e650ef02…f45e` (21/21), `T04/producer/PRODUCER-FREEZE.sha256` `d4e254b6…ec17` (107/107), `T04/checker/CHECKER-FREEZE.sha256` `22812396…fb78` (78/78), `T05/producer/PRODUCER-FREEZE.sha256` `c58a61a5…2c20` (211/211), `T05/checker/CHECKER-FREEZE.sha256` `baeb1456…d428` (68/68), `T06/producer/PRODUCER-FREEZE.sha256` `9c2f2fe7…5632` (116/116), `T06/checker/CHECKER-FREEZE.sha256` `e1c6e378…ec48` (52/52), `T07/producer/PRODUCER-FREEZE.sha256` `f5171496…17e8` (42/42), `T07/checker/CHECKER-FREEZE.sha256` `f34e4b28…8f84` (14/14). Architect dry run `R3-ORDERS-2026-12-03/int-r3-w1-1-dryrun/DRYRUN.sha256` `ebcb7f2a…908e` (66/66).
Tranche commits (each with its single recorded parent; each unit's patch blob at its commit hashes to the unit table's `sourceBlobSha256`): T01 `e47f016` ← `ff2ffff`, T02 `fd3a4e0` ← `e47f016`, T03 `8c0e48c` ← `fd3a4e0`, T04 `058a47f` ← `ff2ffff`, T06 `00f58e7` ← `058a47f`, T07 `73235ec` ← `ff2ffff`, T05 `484f6a4` ← `ff2ffff`.

**Integrated units** — 33 of 33 same-ID, in-place repairs: 26 in `banks/gpt-canonical.json`, 5 in `banks/gemini-canonical.json`, 2 in `banks/hard-cases-canonical.json`; no ID added or retired; applied serially in unit-table `order` (1–33: T01, T02, T03, T04, T06, T07, T05); no unit skipped.
Every landed unit's patch file is committed under `scripts/patches/` as a byte-copy of its tranche source blob. Each run used `--allow-canonical` (and `--strict-parity` where the row requires it) with the reason `INT-R3-W1-1: R3-R <tranche> <unit> <disposition> + architect P2 (W1-P2-2026-12-03)`.

*T01 (class C; Codex produced, Claude checked).* Commit `e47f016dd5bf5a426f7a2f780f55f6d0141756de` (parent `ff2ffffc1ca0eaf0ef00605f6987dcc18082e002`); producer Codex `gpt-6.2-astra` high `01a23ab5-db3b-72b0-87c3-e2a1c86e84be`; checker Claude Opus 5.5 (`claude-opus-5-5`) `41424a3c-e137-477a-bc87-6d0c51c39270`; checker terminal `R3R_T01_CHECKER_COMPLETE_ACCEPT_7_HELD_0`.

| # | Unit | ID (bank) | Class | Ops | Parity | Disposition | Changed leaves | Learner history | Bank sha256 after unit |
|---:|---|---|---|---:|---|---|---|---|---|
| 1 | U001 | `cap_gpt_2026_07_02_t01_001` (`gpt-canonical`) | C | 2 | 2 × `zh edited, en untouched` | ACCEPT | 2 zh | ID, key unchanged | `333a89a1…4e9d` |
| 2 | U003 | `cap_gpt_2026_07_02_t01_005` (`gpt-canonical`) | C | 4 | 4 × `zh edited, en untouched` | ACCEPT | 4 zh | ID, key unchanged | `6a59104a…782a` |
| 3 | U004 | `cap_gpt_2026_07_02_t03_004` (`gpt-canonical`) | C | 3 | 1 × `zh edited, en untouched` | ACCEPT_WITH_NOTES | 1 en, 2 zh | ID, key unchanged | `f9dda4ad…0a4f` |
| 4 | U018 | `gpt_2026_07_03_2114_t2_01_cdiff_spores_bowtie` (`gpt-canonical`) | C | 1 | 1 × `zh edited, en untouched` | ACCEPT | 1 zh | ID, key unchanged | `1c9e25ff…1cb5` |
| 5 | U019 | `gpt_2026_07_03_2114_t3_clozapine_infection_highlight_02` (`gpt-canonical`) | C | 1 | 1 × `zh edited, en untouched` | ACCEPT | 1 zh | ID, key unchanged | `78f1df5a…c754` |
| 6 | U020 | `gpt_2026_07_03_2114_t3_fetal_cloze_late_deceleration_05` (`gpt-canonical`) | C | 1 | 1 × `zh edited, en untouched` | ACCEPT | 1 zh | ID, key unchanged | `ff1534c2…262a` |

*T02 (class C; Codex produced, Claude checked).* Commit `fd3a4e0c4d9426bba7608d7caf5b03b8b984c87d` (parent `e47f016dd5bf5a426f7a2f780f55f6d0141756de`); producer Codex `gpt-6.2-astra` high `01a23ab5-db3b-72b0-87c3-e2a1c86e84be`; checker Claude Opus 5.5 (`claude-opus-5-5`) `41424a3c-e137-477a-bc87-6d0c51c39270`; checker terminal `R3R_T02_CHECKER_COMPLETE_ACCEPT_7_HELD_0`.

| # | Unit | ID (bank) | Class | Ops | Parity | Disposition | Changed leaves | Learner history | Bank sha256 after unit |
|---:|---|---|---|---:|---|---|---|---|---|
| 7 | U021 | `gpt_2026_07_03_2114_t3_post_thyroidectomy_hypocalcemia_highlight_03` (`gpt-canonical`) | C | 1 | 1 × `zh edited, en untouched` | ACCEPT | 1 zh | ID, key unchanged | `dbbba5fe…13f0` |
| 8 | U022 | `gpt_2026_09_12_0609_t1_04` (`gpt-canonical`) | C | 1 | 1 × `zh edited, en untouched` | ACCEPT | 1 zh | ID, key unchanged | `009d5dfc…60bb` |
| 9 | U024 | `gpt_case_client_advocacy_refusal_01` (`gpt-canonical`) | C | 1 | 1 × `zh edited, en untouched` | ACCEPT_WITH_NOTES | 1 zh | ID, key unchanged | `11955fbf…39cd` |
| 10 | U045 | `vit_gpt_2026_07_02_t01_004` (`gpt-canonical`) | C | 1 | 1 × `zh edited, en untouched` | ACCEPT | 1 zh | ID, key unchanged | `c9c7a10f…bd47` |
| 11 | U046 | `vit_gpt_2026_07_02_t02_003` (`gpt-canonical`) | C | 2 | 2 × `zh edited, en untouched` | ACCEPT | 2 zh | ID, key unchanged | `4ef5a587…e894` |
| 12 | U047 | `vit_gpt_2026_07_02_t02_005` (`gpt-canonical`) | C | 1 | 1 × `zh edited, en untouched` | ACCEPT | 1 zh | ID, key unchanged | `2244384b…47a4` |
| 13 | U048 | `vit_gpt_2026_07_02_t03_002` (`gpt-canonical`) | C | 2 | 2 × `zh edited, en untouched` | ACCEPT | 2 zh | ID, key unchanged | `4abf37a3…fae3` |

*T03 (class K; Codex produced, Claude checked).* Commit `8c0e48c58a33c6e2e54091bdedcab0305935afd4` (parent `fd3a4e0c4d9426bba7608d7caf5b03b8b984c87d`); producer Codex `gpt-6.2-astra` high `01a23ab5-db3b-72b0-87c3-e2a1c86e84be`; checker Claude Opus 5.5 (`claude-opus-5-5`) `41424a3c-e137-477a-bc87-6d0c51c39270`; checker terminal `R3R_T03_CHECKER_COMPLETE_ACCEPT_7_HELD_1`.

| # | Unit | ID (bank) | Class | Ops | Parity | Disposition | Changed leaves | Learner history | Bank sha256 after unit |
|---:|---|---|---|---:|---|---|---|---|---|
| 14 | U017 | `gpt_2026_06_19_case_ici_pneumonitis_01` (`gpt-canonical`) | K | 3 | 1 × `zh edited, en untouched` | ACCEPT | 1 en, 2 zh | ID, key unchanged | `b147719c…cf5f` |
| 15 | U023 | `gpt_case_caregiver_role_strain_dementia_01` (`gpt-canonical`) | K | 9 | 7 × `zh edited, en untouched` | ACCEPT_WITH_NOTES | 1 en, 8 zh | ID, key unchanged | `c8d7e89e…2d80` |
| 16 | U028 | `gpt_case_hipaa_disclosure_breach_01` (`gpt-canonical`) | K | 6 | strict parity, no warnings | ACCEPT | 3 en, 3 zh | ID, key unchanged | `3cd50672…75b6` |
| 17 | U031 | `gpt_case_nine_month_well_child_safety_01` (`gpt-canonical`) | K | 3 | 1 × `zh edited, en untouched` | ACCEPT | 1 en, 2 zh | ID, key unchanged | `275341c5…637c` |
| 18 | U035 | `gpt_deepen_2026_06_22_b_moc2_07` (`gpt-canonical`) | K | 3 | strict parity, no warnings | ACCEPT_WITH_NOTES | 3 glossary | ID, key unchanged | `9e61274c…ecdd` |
| 19 | U038 | `gpt_pph_2026_06_16_case_01` (`hard-cases-canonical`) | K | 4 | strict parity, no warnings | ACCEPT | 2 en, 2 zh | ID, key unchanged | `f78d3a51…a46c` |
| 20 | U044 | `vit_gpt_2026_07_02_t01_003` (`gpt-canonical`) | K | 2 | strict parity, no warnings | ACCEPT | 1 en, 1 zh | ID, key unchanged | `90f1e552…3afd` |

*T04 (class Z; Codex produced, Claude checked).* Commit `058a47fc42e47ecc491b85bb0982e9f68f506e0b` (parent `ff2ffffc1ca0eaf0ef00605f6987dcc18082e002`); producer Codex `gpt-6.2-astra` high `01a23add-85ed-7170-a785-0035085072e3`; checker Claude Opus 5.5 (`claude-opus-5-5`) `9687f7f0-fc13-4354-8459-7330a6cbc902`; checker terminal `R3R_T04_CHECKER_COMPLETE_ACCEPT_4_HELD_0`.

| # | Unit | ID (bank) | Class | Ops | Parity | Disposition | Changed leaves | Learner history | Bank sha256 after unit |
|---:|---|---|---|---:|---|---|---|---|---|
| 21 | U030 | `gpt_case_major_burn_inhalation_fluid_creep_01` (`hard-cases-canonical`) | Z | 3 | 3 × `zh edited, en untouched` | ACCEPT_WITH_NOTES | 3 zh | ID, key unchanged | `db608398…f311` |
| 22 | U032 | `gpt_case_opioid_recovery_relapse_risk_01` (`gpt-canonical`) | Z | 5 | 4 × `zh edited, en untouched` | ACCEPT_WITH_NOTES | 4 zh, 1 glossary | ID, key unchanged | `dae69cd1…308f` |
| 23 | U033 | `gpt_case_overdue_preventive_screening_01` (`gpt-canonical`) | Z | 4 | 4 × `zh edited, en untouched` | ACCEPT_WITH_NOTES | 4 zh | ID, key unchanged | `2988974d…6c40` |
| 24 | U034 | `gpt_case_taco_vs_trali_01` (`gpt-canonical`) | Z | 4 | 4 × `zh edited, en untouched` | ACCEPT | 4 zh | ID, key unchanged | `bb307790…bf62` |

*T06 (class C; Codex produced, Claude checked).* Commit `00f58e7a79c8160c070f32e49a6e5ef4899c0660` (parent `058a47fc42e47ecc491b85bb0982e9f68f506e0b`); producer Codex `gpt-6.2-astra` high `01a23add-85ed-7170-a785-0035085072e3`; checker Claude Opus 5.5 (`claude-opus-5-5`) `9687f7f0-fc13-4354-8459-7330a6cbc902`; checker terminal `R3R_T06_CHECKER_COMPLETE_ACCEPT_5_HELD_0`.

| # | Unit | ID (bank) | Class | Ops | Parity | Disposition | Changed leaves | Learner history | Bank sha256 after unit |
|---:|---|---|---|---:|---|---|---|---|---|
| 25 | U025 | `gpt_case_gap_2026_06_11_case_anticoag_bleeding_06` (`gpt-canonical`) | C | 1 | 1 × `zh edited, en untouched` | ACCEPT_WITH_NOTES | 1 zh | ID, key unchanged | `e58c30a3…e133` |
| 26 | U026 | `gpt_case_gap_2026_06_11_case_grief_depression_safety_10` (`gpt-canonical`) | C | 1 | 1 × `zh edited, en untouched` | ACCEPT_WITH_NOTES | 1 zh | ID, key unchanged | `ba153151…9697` |
| 27 | U036 | `gpt_format13_varicella_hcp_dropdown` (`gpt-canonical`) | C | 1 | 1 × `zh edited, en untouched` | ACCEPT_WITH_NOTES | 1 zh | ID, key unchanged | `ef351f30…62ea` |
| 28 | U037 | `gpt_format15_methemoglobinemia_cues_highlight` (`gpt-canonical`) | C | 2 | 2 × `zh edited, en untouched` | ACCEPT_WITH_NOTES | 2 zh | ID, key unchanged | `b7d0ccae…c386` |

*T07 (class C; Claude produced, Codex checked).* Commit `73235eca5ced3740e02584b1f92f55ab83c007e8` (parent `ff2ffffc1ca0eaf0ef00605f6987dcc18082e002`); producer Claude Opus 5.5 (`claude-opus-5-5`) `52be2d4c-6add-4bae-b5d3-856ee5fd1510`; checker Codex `gpt-6.2-astra` high `01a23b67-2f81-7be2-8534-215a12ecaaa9`; checker terminal `R3R_T07_CHECKER_COMPLETE_ACCEPT_1_HELD_0`.

| # | Unit | ID (bank) | Class | Ops | Parity | Disposition | Changed leaves | Learner history | Bank sha256 after unit |
|---:|---|---|---|---:|---|---|---|---|---|
| 29 | U011 | `gemini_b8_08` (`gemini-canonical`) | C | 1 | 1 × `zh edited, en untouched` | ACCEPT_WITH_NOTES | 1 zh | ID, key unchanged | `49a79959…9d72` |

*T05 (classes B, K; Claude produced, Codex checked).* Commit `484f6a4025a8ba9d401a1621390393a806c65ed1` (parent `ff2ffffc1ca0eaf0ef00605f6987dcc18082e002`); producer Claude Opus 5.5 (`claude-opus-5-5`) `425ef552-35b5-47f1-8908-55812d7940f5`; checker Codex `gpt-6.2-astra` high `01a23ab5-9429-7132-8fa7-0229b53fa2b3`; checker terminal `R3R_T05_CHECKER_COMPLETE_ACCEPT_4_HELD_4`.

| # | Unit | ID (bank) | Class | Ops | Parity | Disposition | Changed leaves | Learner history | Bank sha256 after unit |
|---:|---|---|---|---:|---|---|---|---|---|
| 30 | U012 | `gemini_d1_04_cloze_hypomagnesemia` (`gemini-canonical`) | K | 3 | 1 × `zh edited, en untouched` | ACCEPT_WITH_NOTES | 1 en, 2 zh | ID, key unchanged | `fad5d385…b4b2` |
| 31 | U015 | `gemini_jun05_a_sata_gerd_lifestyle_44` (`gemini-canonical`) | B | 2 | strict parity, no warnings | ACCEPT | 1 en, 1 zh | ID, key unchanged | `611dd511…51dc` |
| 32 | U016 | `gemini_jun05_a_sata_pacemaker_41` (`gemini-canonical`) | B | 2 | strict parity, no warnings | ACCEPT_WITH_NOTES | 1 en, 1 zh | ID, key unchanged | `3a005fe0…c036` |
| 33 | U042 | `trad_pa_25` (`gemini-canonical`) | K | 4 | strict parity, no warnings | ACCEPT_WITH_NOTES | 2 en, 2 zh | ID, key unchanged | `20d951e1…424f` |

**Not integrated** (AM-R3-1 §3):
- Returns pending: U029 (T03), U005, U013, U014, U043 (T05).
- Check pending: U006, U007, U008 (T07b).
- Production pending: U010 (T06b).
- Closed `NO_CHANGE_CONFIRMED` (no patch): U002 (T01), U027 (T06).
- Held: U009, U039, U040, U041 (W1); U076, U086, U087, U088, U089 (W2).
- Skipped by this integration: none.
Out-of-scope findings recorded by the W1 producers and checkers are held for later triage in `R3-ORDERS-2026-12-03/LATER-TRIAGE-REGISTER.json` (AM-R3-6 §3); none is repaired here.

**Bank sha256** (before at H3 → after integration):
- `banks/gemini-canonical.json`: `cac0cff250b1e421f756884f9a0b7add0a59dff6d054420502e04bd1b03e4e28` → `20d951e1147d7dd0ecdf1c8bc6e92633d18b6adfab7e11c0e68359b0ffe6424f` (5 units; equals the unit table's `expectedIfAllLand`: yes).
- `banks/gpt-canonical.json`: `27f109f07ccd5ec35094faa1f3e3049605aaa1cbb4b3241e7cce09b81c763dc4` → `b7d0ccae8542c4dc3480e5344aec428b249068ddb5c1bf64e6ae6253c20bc386` (26 units; equals the unit table's `expectedIfAllLand`: yes).
- `banks/hard-cases-canonical.json`: `4b4dbd2abac5c9be48767ee67d8b219a849e1e4391d07a757530c8c563bc1b6e` → `db608398f268bb132f95bf4297e6a5793e4b1d949f48ac89f8a9e07324c1f311` (2 units; equals the unit table's `expectedIfAllLand`: yes).
The other 10 banks are byte-identical to H3.

**Gates** (baseline at H3 → integrated; exit codes):

| Gate | Baseline | Integrated |
|---|---:|---:|
| `validate-bank` | 0 | 0 |
| `audit` | 0 | 0 |
| `audit-references` | 0 | 0 |
| `audit-references-widened` | 1 | 1 |
| `test-visuals` | 0 | 0 |
| `test-grading` | 0 | 0 |
| `test-audit-references` | 0 | 0 |
| `test-schema-bank` | 0 | 0 |
| `test-bank-provenance` | 0 | 0 |
| `test-case-completeness` | 0 | 0 |
| `test-audit-stage-refs` | 0 | 0 |
| `tsc` | 0 | 0 |
| `build` | 0 | 0 |
| `census-check` | 0 | 0 |

`audit:references:widened` exits 1 at base and after (pre-existing). `audit` output is byte-identical to the baseline (`cmp` 0).
Changed-leaf proof: 84 changed leaves across 33 units (65 zh, 15 en, 4 glossary text fields); for every unit the set equals its checker's replay record; no structural change; only landed records differ; record order, envelope and `meta` unchanged; only the three banks above changed.
English leaves changed only in U004(T01), U017(T03), U023(T03), U028(T03), U031(T03), U038(T03), U044(T03), U012(T05), U015(T05), U016(T05), U042(T05), each within its checker's replay record and accepted by that checker.
Widened scan (13 banks, per-occurrence identity comparison): 35 occurrences in 6 items → 35 in 6, identical occurrence for occurrence; no unit item carries an occurrence. The remaining occurrences are residual known references outside this order.
`census:check` exits 0 without regeneration, before and after this entry. `provenance:banks`: exit 0, 1967 dated, 0 undated entries; only `generatedAt` and `inputGitSha` changed (2+/2−); restored to the HEAD blob (`cmp` 0, porcelain empty) and not committed.

**Learner history:** every unit is a same-ID, in-place text change to existing `en`/`zh` or glossary strings. No key changed, no ID moved, no option or record was added, removed or reordered, so no learner history is affected.

## INT-R3-W1-2 — R3 wave 1 (second integration): targeted learner-harm repairs, canonical integration (2026-12-05)

Executes the INT-R3-W1-2 work order (`scratch/repair-r3-2026-12-02/R3-CLOSEOUT-2026-12-05/INT-R3-W1-2-CANONICAL-INTEGRATION.md`,
sha256 `a7dfb9d58ac5d23b8f8124e09ea85342618b4781cea2becbba385b1c5ad7ce1c`) under AM-R3-6 §1 and §2.5 (architect-authorized; `R3-AMENDMENT-AM-R3-6.md` `8890b72b…a6c0`), with the AM-R3-5 §5 CT-2a execution clarification bound (`219ab804…fd86`).
Governing: the INT-R3-W1-1 order (`b4ac0ee9…96d0`) §1–§4 except where this order differs, and its receipt (`678de59a…842d`) as procedural precedent; through them R3-DISPATCH §5, `REPAIR_DISPATCH_R2.md` §5, AM-8, AM-12(c)–(g), R3-R §0, AM-R3-1 §1 and §3.
P2 spec conformance and eligibility: architect seat (Claude Opus 5.5), closeout pass 1 §3 `R3-CLOSEOUT-2026-12-04/R3-ARCHITECT-CLOSEOUT-1-2026-12-04.md` (`865324d2…cd83`) for U029, U006 and U007;
closeout pass 3 §1 `R3-CLOSEOUT-2026-12-05/R3-ARCHITECT-CLOSEOUT-3-2026-12-05.md` (`7d1fe5f9…617c`) for U013 and U043, with its §4 final unit table (superseding pass 2's 3-unit table, `33385265…c846`).
Integrator: Claude Code / Claude Opus 5.5 (`claude-opus-5-5`), high effort, session `9948c807-9fca-46f8-8519-d7fb222ce274` (fresh, no prior R2, R3 or NEON role; pre-evidence
literal search for its own ID across `Project Shrimp/scratch` and `AgentCommons`: zero matches; not the INT-R3-W1-1 or PUB-R3-W1-1 seat, nor any producer or checker of these units; no delegation) — mechanical integration only.
This seat discharges no content review: content rests on each unit's independent checker (CT-5); conformance rests on the architect.
**Base:** `B` = `origin/main` = `46ca8040b47dbc18a7c500ffb15da8819c69ff83` (PUB-R3-W1-1 live) at launch. This entry's commit has the single parent `B`.
Worktree `Project Shrimp INT-R3-W1-2 worktree`, branch `claude/int-r3-w1-2`. Evidence: `scratch/repair-r3-2026-12-02/INT-R3-W1-2/`. Unit table `INT-R3-W1-2-UNITS-r2.json` `56f217cf…4678`, verified by script before any write into `UNITS-VERIFIED.json` `232399f0…3a7f`.
Concurrency: before the baseline, no agent or tooling process had a cwd under another worktree; storage ≥ 10 GB free before any bank write.

**Bound records** (`scratch/repair-r3-2026-12-02/R3-R/`; native `shasum -a 256`; every freeze verified with `shasum -c` from its own directory, all lines OK, and its sha256 equal to the unit table's): `T03/return-1/producer/RETURN-FREEZE.sha256` `f336c247…2812` (46/46), `T03/return-1/checker/CHECKER-FREEZE.sha256` `6b8bef5e…e5a1` (21/21), `T07b/producer/PRODUCER-FREEZE.sha256` `d51b1b9f…0cfd` (76/76), `T07b/checker/CHECKER-FREEZE.sha256` `34ba3810…ef41` (21/21), `T05/return-1/producer/RETURN-FREEZE.sha256` `da629734…4ae3` (133/133), `T05/return-1/checker/CHECKER-FREEZE.sha256` `1c33ae7e…e402` (30/30). Architect dry run r2 `R3-CLOSEOUT-2026-12-05/int-r3-w1-2-dryrun-r2/DRYRUN.sha256` `5444a2b0…e188` (30/30).
Source commits (each with its single recorded parent; each unit's patch blob at its commit hashes to the unit table's `sourceBlobSha256`): `a7391cd` ← `8c0e48c`, `0c445e4` ← `ff2ffff`, `02f3087` ← `484f6a4`, `484f6a4` ← `ff2ffff`. U029 and U013 are `M` in their return commits (round 1 never landed, so each path is new at `B`); U043's blob at `02f3087` is unchanged from `484f6a4`.

**Integrated units** — 5 of 5 same-ID, in-place repairs: 1 in `banks/gpt-canonical.json`, 2 in `banks/gemini-canonical.json`, 2 in `banks/hard-cases-canonical.json`; no ID added or retired; applied serially in unit-table `order` (1–5: U029, U006, U007, U013, U043); no unit skipped.
Every landed unit's patch file is committed under `scripts/patches/` as a byte-copy of its source blob. Each run used `--allow-canonical` (no row requires `--strict-parity`) with the reason `INT-R3-W1-2: R3-R <tranche> <unit> <disposition> + architect P2 (<p2Record>)`.

*T03 return-1 (class K; Codex produced, Claude checked; AM-R3-6 §2.3 return).* Commit `a7391cd0752b80f4178a4fb3d6825e181f1fd375` (parent `8c0e48c58a33c6e2e54091bdedcab0305935afd4`); producer Codex `gpt-6.2-astra` high `01a23d49-a734-7b50-a125-d89ae60c7873`; checker Claude Opus 5.5 (`claude-opus-5-5`) `628c341f-0396-470f-829c-e04bfd068a76`; checker terminal `R3R_T03_RETURN_1_CHECK_COMPLETE_ACCEPT_1_HELD_0`; P2 closeout pass 1 §3 (`865324d2…cd83`).

| # | Unit | ID (bank) | Class | Ops | Parity | Disposition | Changed leaves | Learner history | Bank sha256 after unit |
|---:|---|---|---|---:|---|---|---|---|---|
| 1 | U029 | `gpt_case_lateral_incivility_01` (`gpt-canonical`) | K | 12 | 2 × `zh edited, en untouched` | ACCEPT_WITH_NOTES | 5 en, 7 zh | ID, key unchanged | `3245f170…a289` |

*T07b (class C; Claude produced, Codex checked; AM-R3-5 §2 ruling C).* Commit `0c445e441b396772f8107e852105f1861ef7267a` (parent `ff2ffffc1ca0eaf0ef00605f6987dcc18082e002`); producer Claude Opus 5.5 (`claude-opus-5-5`) `a20d688a-6b41-4e16-8e7a-d4008a1f7b09`; checker Codex `gpt-6.2-astra` high `01a23d49-7411-7dd1-b1e1-5e76310ecb9e`; checker terminal `R3R_T07b_CHECKER_COMPLETE_ACCEPT_3_HELD_0`; P2 closeout pass 1 §3 (`865324d2…cd83`).

| # | Unit | ID (bank) | Class | Ops | Parity | Disposition | Changed leaves | Learner history | Bank sha256 after unit |
|---:|---|---|---|---:|---|---|---|---|---|
| 2 | U006 | `cs_ckd_01` (`hard-cases-canonical`) | C | 1 | 1 × `zh edited, en untouched` | ACCEPT | 1 zh | ID, key unchanged | `5540d956…8201` |
| 3 | U007 | `cs_copd_01` (`hard-cases-canonical`) | C | 1 | 1 × `zh edited, en untouched` | ACCEPT | 1 zh | ID, key unchanged | `5f80b5c7…6eaf` |

*T05 return-1 (classes K, Z; Claude produced, Codex checked; AM-R3-6 §2.3 return).* Commit `02f30870722310830a12ad61cba5c37e20af0633` (parent `484f6a4025a8ba9d401a1621390393a806c65ed1`); U043 materialized from `484f6a4025a8ba9d401a1621390393a806c65ed1` (parent `ff2ffffc1ca0eaf0ef00605f6987dcc18082e002`); producer Claude Opus 5.5 (`claude-opus-5-5`) `1377a7c3-a25a-44f0-8df6-a358f2b03f06`; checker Codex `gpt-6.2-astra` high `01a2461b-9541-7951-9652-a511b30d76e4`; checker terminal `R3R_T05_RETURN_1_CHECK_COMPLETE_ACCEPT_2_HELD_2`; P2 closeout pass 3 §1 (`7d1fe5f9…617c`).

| # | Unit | ID (bank) | Class | Ops | Parity | Disposition | Changed leaves | Learner history | Bank sha256 after unit |
|---:|---|---|---|---:|---|---|---|---|---|
| 4 | U013 | `gemini_d9_09` (`gemini-canonical`) | K | 3 | 1 × `zh edited, en untouched` | ACCEPT_WITH_NOTES | 1 en, 2 zh | ID, key unchanged | `d6145db4…ed8b` |
| 5 | U043 | `trad_ppt_08` (`gemini-canonical`) | Z | 2 | 2 × `zh edited, en untouched` | ACCEPT | 2 zh | ID, key unchanged | `38c22881…1a3d` |

**Not integrated** (AM-R3-1 §3):
- Owner disposition after a second HOLD: U005, U014.
- Returning: U010 (T06b; round-1 HOLD).
- Held: U009, U039, U040, U041 (W1); U076, U086, U087, U088, U089 (W2).
- W2, pending W2 integration: T09, T10, T11 and later.
- Skipped by this integration: none.
Out-of-scope findings and notes recorded by the producers and checkers stay with later triage (AM-R3-6 §3); none is repaired here.

**Bank sha256** (before at `B` → after integration):
- `banks/gemini-canonical.json`: `20d951e1147d7dd0ecdf1c8bc6e92633d18b6adfab7e11c0e68359b0ffe6424f` → `38c22881da18b470569d30f03d7201bf61f9e007ac8b6c1814f2063ce0dd1a3d` (2 units; equals the unit table's `expectedIfAllLand`: yes).
- `banks/gpt-canonical.json`: `b7d0ccae8542c4dc3480e5344aec428b249068ddb5c1bf64e6ae6253c20bc386` → `3245f170883876d14a90b6ba87d620ae135bf389f519e582494a05299adba289` (1 unit; equals the unit table's `expectedIfAllLand`: yes).
- `banks/hard-cases-canonical.json`: `db608398f268bb132f95bf4297e6a5793e4b1d949f48ac89f8a9e07324c1f311` → `5f80b5c753affd46f9c79656bf50145b58000e026ab5141b944feb90be136eaf` (2 units; equals the unit table's `expectedIfAllLand`: yes).
The other 10 banks are byte-identical to `B`.

**Gates** (baseline at `B` → integrated; exit codes):

| Gate | Baseline | Integrated |
|---|---:|---:|
| `validate-bank` | 0 | 0 |
| `audit` | 0 | 0 |
| `audit-references` | 0 | 0 |
| `audit-references-widened` | 1 | 1 |
| `test-visuals` | 0 | 0 |
| `test-grading` | 0 | 0 |
| `test-audit-references` | 0 | 0 |
| `test-schema-bank` | 0 | 0 |
| `test-bank-provenance` | 0 | 0 |
| `test-case-completeness` | 0 | 0 |
| `test-audit-stage-refs` | 0 | 0 |
| `tsc` | 0 | 0 |
| `build` | 0 | 0 |
| `census-check` | 0 | 0 |

`audit:references:widened` exits 1 at base and after (pre-existing). `audit` exits 0 at both ends; its output equals the baseline except for exactly the unit table's `expectedAuditAdvisoryDelta`: 944 advisory text-hygiene finding(s) in 114 top-level item(s) across 4 of 13 file(s) (from 942 in 113), +2 advisory TH7 `en-curly-double-quote` findings in `gpt_case_lateral_incivility_01` (TH7 352 → 354 in 56 → 57 items; `gpt-canonical` listed items 64 → 65; Related IDs gains the item). Not blocking; proven by deriving the expected log from the baseline and `cmp` 0.
Changed-leaf proof: 19 changed leaves across 5 units (13 zh, 6 en, 0 glossary text fields); for every unit the set equals its checker's replay record; no structural change; only landed records differ; record order, envelope and `meta` unchanged; only the three banks above changed.
English leaves changed only in U029(T03 return-1), U013(T05 return-1), each within its checker's replay record and accepted by that checker.
Widened scan (13 banks, per-occurrence identity comparison): 35 occurrences in 6 items → 35 in 6, identical occurrence for occurrence; no unit item carries an occurrence. The remaining occurrences are residual known references outside this order.
`census:check` exits 0 without regeneration, before and after this entry. `provenance:banks`: exit 0, 1967 dated, 0 undated entries; only `generatedAt` and `inputGitSha` changed (2+/2−); restored to the HEAD blob (`cmp` 0) and not committed.

**Learner history:** every unit is a same-ID, in-place text change to existing `en`/`zh` strings. No key changed, no ID moved, no option or record was added, removed or reordered, so no learner history is affected.

## INT-R3-W2-1 — R3 wave 2 (first integration): targeted learner-harm repairs, canonical integration (2026-12-06)

Executes the INT-R3-W2-1 work order (`scratch/repair-r3-2026-12-02/R3-CLOSEOUT-2026-12-06/INT-R3-W2-1-CANONICAL-INTEGRATION.md`,
sha256 `5f5217383a7bb2057171a44ec18b09fa1ebbdc9b4f475a29b4a3b40c37190a3d`) under AM-R3-6 §1 and §2.5 (architect-authorized; `R3-AMENDMENT-AM-R3-6.md` `8890b72b…a6c0`), with the AM-R3-5 §5 CT-2a execution clarification bound (`219ab804…fd86`). AM-R3-1 §1 is satisfied: both W1 integrations are published (PUB-R3-W1-1 at `46ca804`, PUB-R3-W1-2 at `588be5e`).
Governing: the INT-R3-W1-1 order (`b4ac0ee9…96d0`) §1–§4 except where this order or INT-R3-W1-2 differs; the INT-R3-W1-2 order (`a7dfb9d5…ce1c`) for its differences (seat, concurrency, storage, CT-2a), and its receipt (`5b756ab4…44fb`) as procedural precedent; through them R3-DISPATCH §5, `REPAIR_DISPATCH_R2.md` §5, AM-8, AM-12(c)–(g), R3-R §0, AM-R3-1 §1 and §3.
P2 spec conformance and eligibility: architect seat (Claude Opus 5.5), closeout pass 4 §1 `R3-CLOSEOUT-2026-12-05/R3-ARCHITECT-CLOSEOUT-4-T10-P2-2026-12-05.md` (`c9e48c0a…ba6c`) for U049, U050, U052, U061 and U062 (T10);
closeout pass 5 §1 `R3-CLOSEOUT-2026-12-05/R3-ARCHITECT-CLOSEOUT-5-T09-P2-2026-12-05.md` (`7278c4ba…bc78`) for U085 (T09).
Integrator: Claude Code / Claude Opus 5.5 (`claude-opus-5-5`), high effort, session `b7fba1ba-c8a5-4490-bc00-194450e60558` (fresh, no prior R2, R3 or NEON role; pre-evidence
literal search for its own ID across `Project Shrimp/scratch` and `AgentCommons`: zero matches; not the INT-R3-W1-1, INT-R3-W1-2, PUB-R3-W1-1 or PUB-R3-W1-2 seat, nor any producer or checker of these units; no delegation) — mechanical integration only.
This seat discharges no content review: content rests on each unit's independent checker (CT-5); conformance rests on the architect.
**Base:** `B` = `origin/main` = `588be5e2d3397beea3c6867000cf6525902bdcdb` (PUB-R3-W1-2 live) at launch. This entry's commit has the single parent `B`.
Worktree `Project Shrimp INT-R3-W2-1 worktree`, branch `claude/int-r3-w2-1`. Evidence: `scratch/repair-r3-2026-12-02/INT-R3-W2-1/`. Unit table `INT-R3-W2-1-UNITS.json` `ed5dfdab…c3e7`, verified by script before any write into `UNITS-VERIFIED.json` `29433686…34ab`; per-item STALE test at `B`: 0 stale.
Concurrency: before the baseline, no agent or tooling process had a cwd under another worktree; MINI-STORAGE-04 had returned (`MINI_STORAGE_04_PARTIAL_SAFE_RECOVERY`, `4e460eb1…25c3`) with every list-H worktree intact; storage ≥ 10 GB free before any bank write.

**Bound records** (`scratch/repair-r3-2026-12-02/R3-R/`; native `shasum -a 256`; every freeze verified with `shasum -c` from its own directory, all lines OK, and its sha256 equal to the unit table's): `T10/producer/PRODUCER-FREEZE.sha256` `0465fe9d…fb21` (3936/3936), `T10/checker/CHECKER-FREEZE.sha256` `17a25c91…7545` (97/97), `T09/producer/PRODUCER-FREEZE.sha256` `e714654c…d234` (78/78), `T09/checker/CHECKER-FREEZE.sha256` `21e651a2…aecb` (44/44). Architect dry run `R3-CLOSEOUT-2026-12-06/int-r3-w2-1-dryrun/DRYRUN.sha256` `1e2d53c4…0959` (39/39).
Source commits (each with its single recorded parent; each unit's patch blob at its commit hashes to the unit table's `sourceBlobSha256`; each patch path is `A` in its commit and absent at `B`): `f165034` ← `ff2ffff`, `cae993b` ← `ff2ffff`.

**Integrated units** — 6 of 6 same-ID, in-place repairs: 1 in `banks/device-canonical.json`, 2 in `banks/gemini-canonical.json`, 2 in `banks/hard-cases-canonical.json`, 1 in `banks/visual-canonical.json`; no ID added or retired; applied serially in unit-table `order` (1–6: U049, U050, U052, U061, U062, U085); no unit skipped.
Every landed unit's patch file is committed under `scripts/patches/` as a byte-copy of its source blob. Each run used `--allow-canonical` (no row requires `--strict-parity`) with the reason `INT-R3-W2-1: R3-R <tranche> <unit> <disposition> + architect P2 (<p2Record>)`.

*T10 (class K; Claude produced, Codex checked; W2).* Commit `f165034630f2462552bfdfff8b606d836cdf41c5` (parent `ff2ffffc1ca0eaf0ef00605f6987dcc18082e002`; the commit adds nine patches; only these five are integrated); producer Claude Opus 5.5 (`claude-opus-5-5`) `47d8af05-ae41-4115-8cb2-b471acdb6c5e`; checker Codex `gpt-6.2-astra` high `01a24624-17fd-7213-a636-9a4822426b57`; checker terminal `R3R_T10_CHECKER_COMPLETE_ACCEPT_6_HELD_4`; P2 closeout pass 4 §1 (`c9e48c0a…ba6c`).

| # | Unit | ID (bank) | Class | Ops | Parity | Disposition | Changed leaves | Learner history | Bank sha256 after unit |
|---:|---|---|---|---:|---|---|---|---|---|
| 1 | U049 | `cs_sepsis_shock_01` (`hard-cases-canonical`) | K | 5 | 1 × `caseStudy.exhibits[0].content: en edited, zh untouched` | ACCEPT_WITH_NOTES | 3 en, 2 zh | ID, key unchanged | `b56ab327…5734` |
| 2 | U050 | `dev_pca_lockout_max_demands_01` (`device-canonical`) | K | 7 | none | ACCEPT_WITH_NOTES | 3 en, 3 zh, 1 other (`/meta/visual_justification`) | ID, key unchanged | `45c0eed3…c7da` |
| 3 | U052 | `ekg_b2_mc_07` (`visual-canonical`) | K | 4 | none | ACCEPT_WITH_NOTES | 2 en, 2 zh | ID, key unchanged | `b659eaef…b9f9` |
| 4 | U061 | `gemini_b8_02` (`gemini-canonical`) | K | 2 | none | ACCEPT_WITH_NOTES | 1 en, 1 zh | ID, key unchanged | `a15b07df…a176` |
| 5 | U062 | `gemini_c10_04` (`gemini-canonical`) | K | 2 | none | ACCEPT | 1 en, 1 zh | ID, key unchanged | `924c4473…9b6a` |

*T09 (class G; Codex produced, Claude checked; W2).* Commit `cae993b880c0d2d1219686746d1d328be87a3992` (parent `ff2ffffc1ca0eaf0ef00605f6987dcc18082e002`; the commit adds only the U085 patch); producer Codex `gpt-6.2-astra` high `01a24021-f669-74f2-9caa-b21c5bcd7be9`; checker Claude Opus 5.5 (`claude-opus-5-5`) `a9bfd09b-9db9-4414-a47f-5f5a02fc1bb7`; checker terminal `R3R_T09_CHECKER_COMPLETE_ACCEPT_2_HELD_0`; P2 closeout pass 5 §1 (`7278c4ba…bc78`).

| # | Unit | ID (bank) | Class | Ops | Parity | Disposition | Changed leaves | Learner history | Bank sha256 after unit |
|---:|---|---|---|---:|---|---|---|---|---|
| 6 | U085 | `opus12_case_inpatient_suicide_risk_01` (`hard-cases-canonical`) | G | 4 | none | ACCEPT_WITH_NOTES | 2 en, 2 zh | ID, key unchanged | `1b218b4c…7cfd` |

**Not integrated** (AM-R3-1 §3):
- Returning (production paused by the owner): U005 (narrow second return), U010 (T06b return-1), U051, U059, U066, U067 (T10 return-1).
- Retiring (owner-approved, pending its order): U014.
- Held: U009, U039, U040, U041 (W1); U076, U086, U087, U088, U089 (W2).
- Closed, no change: U064 (T10), U077 (T09).
- Paused tranches: T08, T11, T12, T14.
- Skipped by this integration: none.
Out-of-scope findings and notes recorded by the producers and checkers stay with later triage (AM-R3-6 §3); none is repaired here.

**Bank sha256** (before at `B` → after integration):
- `banks/device-canonical.json`: `b9a8ab194fe1f06ee32f88a4367ffe365a6ecdd33ef534756d164b5f5db08b8b` → `45c0eed3b759fe1773a0f1f3bf0213b873c1df152f1353f9cf145e679e90c7da` (1 unit; equals the unit table's `expectedIfAllLand`: yes).
- `banks/gemini-canonical.json`: `38c22881da18b470569d30f03d7201bf61f9e007ac8b6c1814f2063ce0dd1a3d` → `924c4473c33d8b82046c4e438e4d7f4abc25b7309eccc5405d1d2ca0b4ef9b6a` (2 units; equals the unit table's `expectedIfAllLand`: yes).
- `banks/hard-cases-canonical.json`: `5f80b5c753affd46f9c79656bf50145b58000e026ab5141b944feb90be136eaf` → `1b218b4c371e7dc6d5ab12fd96466ed1009f90d8615c4f593a1e085dfe827cfd` (2 units; equals the unit table's `expectedIfAllLand`: yes).
- `banks/visual-canonical.json`: `91a24ed112655a24e6ccdb9e6fc072f59e95fe1353ce7bbd89f528f42ea78934` → `b659eaefebee95f1917b7f81ee988d8d6ed650a7d5c12faecd732593740fb9f9` (1 unit; equals the unit table's `expectedIfAllLand`: yes).
The other 9 banks are byte-identical to `B`.

**Gates** (baseline at `B` → integrated; exit codes):

| Gate | Baseline | Integrated |
|---|---:|---:|
| `validate-bank` | 0 | 0 |
| `audit` | 0 | 0 |
| `audit-references` | 0 | 0 |
| `audit-references-widened` | 1 | 1 |
| `test-visuals` | 0 | 0 |
| `test-grading` | 0 | 0 |
| `test-audit-references` | 0 | 0 |
| `test-schema-bank` | 0 | 0 |
| `test-bank-provenance` | 0 | 0 |
| `test-case-completeness` | 0 | 0 |
| `test-audit-stage-refs` | 0 | 0 |
| `tsc` | 0 | 0 |
| `build` | 0 | 0 |
| `census-check` | 0 | 0 |

`audit:references:widened` exits 1 at base and after (pre-existing). `audit` exits 0 at both ends, and its output is byte-identical to the baseline (`cmp` 0; the unit table's `expectedAuditAdvisoryDelta` is null).
Changed-leaf proof: 24 changed leaves across 6 units (11 zh, 12 en, 1 other); for every unit the set equals its checker's record and lies inside its declared surface; no structural change; only landed records differ; record order, envelope and bank-level `meta` unchanged; only the four banks above changed.
English leaves changed in U049(T10), U050(T10), U052(T10), U061(T10), U062(T10), U085(T09), each within its checker's record and accepted by that checker. U049's exhibit edit is English-only by declaration (`/caseStudy/exhibits/0/content/en`), the order's one expected parity warning.
Widened scan (13 banks, per-occurrence identity comparison): 35 occurrences in 6 items → 35 in 6, identical occurrence for occurrence; no unit item carries an occurrence. The remaining occurrences are residual known references outside this order.
`census:check` exits 0 without regeneration, before and after this entry. `provenance:banks`: exit 0, 1967 dated, 0 undated entries; only `generatedAt` and `inputGitSha` changed (2+/2−); restored to the HEAD blob (`cmp` 0) and not committed.

**Learner history:** every unit is a same-ID, in-place change to existing string leaves (`en`/`zh` text, and in U050 the item-level `meta.visual_justification` string). No key changed, no ID moved, no option or record was added, removed or reordered, so no learner history is affected.

## MAINT-2026-12-08 — Case-study stage gating repair, structural (2026-12-08)

**Why:** the Clanker P1 pilot hit case parts whose stems say "At Stage N" or "Use the 1000 update" while the part was typed `answerableAfterStageId: {kind: "baseline"}`, so the stage data never rendered (e.g. `case_sepsis_pneumonia_01` P4). At `6ec18ed`: 104 staged cases, 548 parts, 372 baseline; 35 cases all-baseline; 59 cases with a stage no part reveals. The baselines trace to Campaign 16 R4's earliest-boundary rule.

**Bank change:** 115 parts in 40 cases across 4 banks (claude 20, gemini 5, gpt 67, hard-cases 23), via `scripts/patches/2026-12-08-case-stage-gating-*.ts`. Only `answerableAfterStageId` changed; IDs, keys, stems, options, rationales and stage content are unchanged. After: 258 baseline parts, 23 all-baseline cases, 53 cases with an unrevealed stage.

**Method:** before Submit a learner can move between parts, so every stage up to a case's highest gate is reachable while any part is open. Revision 1 (214 parts, 73 cases) judged parts one at a time and was returned by the independent reviewer for sibling-answer exposure (CDI P4→P5, GVHD P3→P4, SCC P6). Revision 2 judged each case as a whole. Of the 73 first-pass cases, 22 are reverted as needing authoring (a needed stage also narrates an answer), 3 for R3 overlap alone, 2 because they were taken for R3 overlaps by topic (they are not R3 items; not re-added), and 4 for exposure found in the revision 2 pass; 2 end with no net change.

**Review:** producer Claude; independent reviewer GPT (whole-case re-review of all 40 kept cases and their 215 parts, English and Chinese, at `d1ef991`). All 40 cases received independent whole-case exposure and answerability review. The retained gate changes introduce no identified material narrated-answer regression or missing-input regression; incidental cues and earlier presentation of inherited cues are explicitly recorded. Recorded qualifications:
- `gpt_2026_06_19_case_ici_pneumonitis_01`: newly reachable stage 2 lists the orders in P5's keyed sequence (both languages); accepted as a low-severity presentation cue, with a neutral presentation of the list left as later content work.
- `gemini_gap_case_hypertension_lifestyle_02`: the newly reachable follow-up's "adheres to dietary sodium restriction" supports one component of P1's key.
- `opus2_case_code_status_01`, `opus1_case_tha_discharge_lep_01`: previously reachable material now appears earlier in forward order.
- `opus3_iv_potassium_safety_case_01`: telemetry and repeat-lab orders now appear earlier and partly support later choices.
- `cs_sepsis_shock_01` (prior fluid bolus) and `gpt_case_aki_2026_06_16_case_prerenal_aki_hyperkalemia_01` (order context): producer judgment points, accepted with their limits recorded.

**R3 mapping:** of the 73 first-pass cases, ten match unfinished R3 units: U039, U040, U041, U067, U080, U081, U082, U086, U087, U089. Nine are reverted here. U067 (`gemini_gap_case_hypertension_lifestyle_02`) is retained with only its P4 gate changed; its R3 rationale/translation repair is still pending. The kept cases have no exact-ID overlap with `ROLLING-QUEUE.json`'s repair, defect, referral or routing-hold entries.

**Learner history:** IDs, keys, recorded outcomes and saved work are preserved. Stage-gate changes alter case fingerprints, so existing active sets containing affected cases may require recovery, and Last set will mark those cases as changed.

**Records:** `audit/case-stage-gating-2026-12-08/` holds `case-review.jsonl` (one decision per first-pass case), `manifest.json` (per-part changes) and `REVIEW-LIST.md` (qualifications, R3 mapping, remaining authoring work, pre-existing leaks).

**Gates:** `validate-bank`, `audit`, `audit:stage-refs`, `census:check`, `test-visuals`, `test:case-completeness`, `test:review-memory`, `test:clanker-mode`, `test:schema-bank`, `test:validate-sweep`, `test:non-mcq-bias`, `test:coverage-report`, topic tests, `test:grading`, `test:decisions-format`, `conform:decisions`, `build`: all exit 0.

## MAINT-2026-12-08-R3C — R3 backlog consolidation: 26 accepted units from both teams (2026-12-08)

**What:** one PR carrying every unit accepted in the 2026-12-08 Team A / Team B cross-review: 25 field-patched records and one retirement. Luke directed the consolidation. The handoff is on [#120](https://github.com/cai-Luke/nclex-bilingual-prep/pull/120#issuecomment-7536370554). The source PRs stay as the evidence trail. Their per-unit entries follow below, carried from the pinned source heads, with the reconciliation noted in each.

**Base:** `ab89009a5485f4365453ed2176d62b42f0cd6ead` (fetched `origin/main` at assembly; unchanged since the orders were written, so every target record matched its reviewed input).

| Source | Pinned head | Units included | Final review |
|---|---|---|---|
| [#114](https://github.com/cai-Luke/nclex-bilingual-prep/pull/114) BL-08 (Team B) | `51caa1857b4a47f6d05da6d0e336ac5f299da993` | U074, U075, U079, U084 | Team A ACCEPT ([final](https://github.com/cai-Luke/nclex-bilingual-prep/pull/114#issuecomment-7534245939)) |
| [#115](https://github.com/cai-Luke/nclex-bilingual-prep/pull/115) BL-10 (Team B) | `9882939beaac58581cd17bd7bd4b9a35c91e8bde` | U053, U055, U056, U057, U069, U091 | Team A ACCEPT ([final](https://github.com/cai-Luke/nclex-bilingual-prep/pull/115#issuecomment-7534250473)) |
| [#116](https://github.com/cai-Luke/nclex-bilingual-prep/pull/116) BL-09 (Team B) | `28a922a1c3b473cdc4289d4e16db25a958e3d77a` | U058, U063, U065, U068, U070, U071, U072, U073, U090 | Team A ACCEPT ([final](https://github.com/cai-Luke/nclex-bilingual-prep/pull/116#issuecomment-7533748444)) |
| [#117](https://github.com/cai-Luke/nclex-bilingual-prep/pull/117) BL-07 (Team B) | `5e837ff475f40586134c94176ca4e707ba6283fa` | U009, U076, U088 | Team A ACCEPT ([final](https://github.com/cai-Luke/nclex-bilingual-prep/pull/117#issuecomment-7529190868)) |
| [#119](https://github.com/cai-Luke/nclex-bilingual-prep/pull/119) BL-02 (Team A) | `dbb5d1a68f0a158e9a2858960872de8fdafb115c` | U010 | Team B ACCEPT ([re-review](https://github.com/cai-Luke/nclex-bilingual-prep/pull/119#issuecomment-7536270998)) |
| [#120](https://github.com/cai-Luke/nclex-bilingual-prep/pull/120) BL-04 (Team A) | `9fe1758dd78b67c0798faec85a2eff068fb92925` | U014 retirement | Team B ACCEPT ([review](https://github.com/cai-Luke/nclex-bilingual-prep/pull/120#issuecomment-7533739934)) |
| [#121](https://github.com/cai-Luke/nclex-bilingual-prep/pull/121) BL-03 (Team A) | `588da70a3e3d3e1e7023db15cd722a0d49e94524` | U051, U067 only | Team B ACCEPT U051, ACCEPT carried forward U067 ([re-review](https://github.com/cai-Luke/nclex-bilingual-prep/pull/121#issuecomment-7536278879)) |

**Assembly:** the 25 accepted declarative patch files and the U014 removal patch were copied byte-for-byte from their pinned heads and applied in place to the base banks (`--allow-canonical`). The removal ran with `--strict-parity` as in #120. The Chinese-only translation patches ran without it, as in their sources: the parity check treats a zh-only edit as a warning. Every `before` precondition passed, and every post-write validation passed. #121's U066 patch (`2026-12-08-bl03-t10-returns-gemini_d2_insulin_04.ts`) was not copied. U051 and U067 were applied as their two individual patches (12 field changes). No bank text was hand-edited.

**Proof** (`evidence-A/CONSOLIDATION/consolidation-proof.mjs`, result PASS):
- **Records changed:** exactly 25 records changed and one was removed (`gemini_jun05_a_or_thyroid_storm_40`). No record was added. Record order is preserved. The only envelope change is gemini `meta.count` 872 → 871. Nine of the 13 banks are byte-identical to base.
- **Match to source:** each changed record is deep-equal to its record at the pinned source head. Each source head changes exactly its included records, except #121, which also changes the held `gemini_d2_insulin_04`. That record is byte-identical to base in the candidate.
- **Scoring and keys:** every scoring/key leaf (keys, option and row IDs, `answerableAfterStageId`, item type) in the 25 records matches base.
- **Stage gates:** all 731 case-part gates match base. U067 P4 is `stage_htn_followup`, as at base and after PR 112.

**Census:** `census:check` 1 (drift) → `census` 0 → `census:check` 0. Apart from `generatedAt`, `census.json` and `BANK-CENSUS.md` are identical to #120's reviewed census, so U014 is the sole inventory/census movement (session units 1967 → 1966, scored leaves 2553 → 2552, ordered_response 187 → 186 and 240 → 239).

**Combined verification:** all exit 0: `validate-bank -- banks/*.json`, `audit`, `npx tsc -b --pretty false`, `build`, `test-visuals`, `test:case-completeness`, `audit:stage-refs`, `test:grading`, `test:review-memory`. `audit` output equals base except the population counts that U014's removal moves. The advisory `audit:references:widened` scan falls from 35 occurrences in 6 items to 10 in 3. The 25 removed occurrences equal the per-source counts for U084 (3), U076 (2) and U088 (20).

**U014 learner history:** `scripts/tests/retired-item-learner-history-browser.mjs` was carried from #120. Its default `RETIRED_BASE_REF` is pinned to `ab89009a5485f4365453ed2176d62b42f0cd6ead` instead of `origin/main`, which will stop containing the item after merge. This is the only change from the reviewed script. It was rerun with `RETIRED_BEFORE_DIST` built from that commit and `RETIRED_AFTER_DIST` built from the combined candidate: 16/16 PASS, zero page or console errors, identical check lines to the reviewed #120 run. The historical `banks-provenance.json` treatment accepted in the U014 review is kept (not regenerated).

**Per-unit evidence:** each source's rendered, scope and scan evidence is carried forward unchanged. Each included record is identical to the reviewed record, and base is the same commit. The per-source scan counts below are each measured against base for that source alone. Each source's learner-history and fingerprint statements apply unchanged, because the records are identical.

**Holds (16), excluded and unchanged in this PR:**
- **U005** ([#118](https://github.com/cai-Luke/nclex-bilingual-prep/pull/118#issuecomment-7533800856)): the pregnancy clause passes, but the P3 Tdap distractor allows a timing/deferral reading during chemotherapy. Fixing it needs an owner scope decision; `needs-human-clinical-review`.
- **U059** (#121): whether wrist/finger flexion is keyed for decerebrate posturing; `needs-human-clinical-review`.
- **U066** (#121): the round-2 rationale generalises an 86 °F (30 °C) room-temperature cap that conflicts with lower product-label limits (APIDRA, Novolin N), and its Chinese can read as "use up the vial". A separate independently reviewed return is needed.
- **U039, U040, U041, U086** ([#122](https://github.com/cai-Luke/nclex-bilingual-prep/pull/122#issuecomment-7536308527)): held as whole cases (stage exposure and cross-part cues).
- **U080, U081, U082, U087, U089** ([#123](https://github.com/cai-Luke/nclex-bilingual-prep/pull/123#issuecomment-7536354076)): held as whole cases (stage exposure and cross-part cues).
- **U054** (#115): renderer drops the Mobitz II non-conducted P wave; `needs-human-clinical-review`.
- **U060** (#116): the keyed rectal exam during autonomic dysreflexia omits guideline prerequisites; `needs-human-clinical-review`.
- **U078, U083** (#114): pre-Submit stage exposure needs case-stage authoring.

**Producer / reviewer:** the source entries below record each unit's producer, independent reviewer, sources and review limits unchanged. The consolidation itself writes no learner-facing text. It was assembled by Claude Code (Opus 5.5), Team A lead, who adjudicated no unit. Each unit's acceptance is the cross-team review linked above. `PROJECT-HISTORY.md` is not edited; it is updated when this PR merges.

## BL-08 — R3 T08 standalone item repairs (2026-12-08)

**Producer:** Codex Team B, BL-08. **Independent reviewer:** Claude Code (Opus 5.5), Team A. On `cab2341`, the reviewer accepted U074, U075 and U084, confirmed the holds on U078 and U083, and returned U079 for a trailing Chinese full stop that singled out one keyed action before Submit. Team A re-reviewed the one-character correction at `4690aff` and accepted U079. Final dispositions are ACCEPT for U074, U075, U079 and U084, and HOLD for U078 and U083. [Team A final re-review](https://github.com/cai-Luke/nclex-bilingual-prep/pull/114#issuecomment-7534245939). [Team A review with bilingual comparisons and sources](https://github.com/cai-Luke/nclex-bilingual-prep/pull/114#issuecomment-7529243422)

| Unit | Item | Change and evidence |
|---|---|---|
| U074 | `gpt_2026_06_19_case_ici_pneumonitis_01_bowtie` | Removed an unreported normal platelet result from the English and Chinese distractor rationale. The item assesses which respiratory parameters show the response to treatment, and its stem supplies no platelet result. [ASCO immune-related toxicity guideline, Table 3](https://ascopubs.org/doi/pdfdirect/10.1200/JCO.21.01440?role=tab#page=13) and [MedlinePlus platelet tests](https://medlineplus.gov/lab-tests/platelet-tests/) (accessed 2026-12-08). |
| U075 | `gpt_2026_07_03_2114_t3_dka_highlight_acid_base_01` | Used the item glossary's 碳酸氢盐 in the Chinese highlight and feedback. The English pair, measurements and key retain their original values. The isolated form-cue run was byte-identical to the current-base report, with 10 existing flags and no flag on this item. |
| U079 | `gpt_case_opioid_recovery_relapse_risk_01_bowtie` | Used the stem's 康复互助导师 for recovery sponsor and translated meeting and follow-up logistics in the Chinese choice and feedback. [Narcotics Anonymous World Services](https://na.org/e-lit/ip-17-for-those-in-treatment/) (accessed 2026-12-08). |
| U084 | `gpt_format9c_pn_peripheral_central_access` | Replaced three dropdown-position references in both languages with the corresponding choice content. The item states its own access criteria. The widened scan fell from 35 to 32 occurrences, with only this item's three references removed. [ASPEN adult parenteral nutrition guidance, recommendation 6 and Table 6.1](https://aspenjournals.onlinelibrary.wiley.com/doi/full/10.1177/0148607117695251) (accessed 2026-12-08). |

**Held:** U078 and U083 were left out of the patch because BL-08 requires a stage-text repair to pass the pre-Submit exposure check. U078's Stage 2 chart states the urgent ERCP that P4 asks learners to prepare for. Its Stage 3 chart orders the low-fat solid food that P5 asks learners to choose. U083's Stage 2 chart confirms the variceal source that P3 asks learners to identify before endoscopy. Its Stage 3 chart gives lactulose/rifaximin orders and SBP reassessment that support keyed P6 responses. A scoped diagnosis-label removal or acronym expansion would leave these exposures. Both cases need separate stage authoring.

**Verification:** All six items matched their packets on `ab89009`. The bundled validations, aggregate audit, census check, TypeScript build check and production build passed. Audit output matched the base. The cases' pre-Submit charts and all four candidate items were checked in the app in English and Chinese. The bank diff contains 12 declared text leaves. Every other byte in the 13 bundled banks matches the base, including IDs, answer keys, scoring fields and stage gates. Past attempts retain their recorded scores. The four edited items can be marked changed by the app's content fingerprint.

## BL-10 — Rhythm-strip answer cues and bilingual wording (2026-12-08)

**Producer:** Team B, Codex. **Independent reviewer:** Team A, Claude Code (Opus 5.5), reviewer subagent. **Result at `d064506`:** U053, U055, U056, U057, U069 and U091 accepted after Team A's clarification. U054 remains held as `needs-human-clinical-review`. Canonical field patches were applied in-place with exact preconditions against `ab89009`. [Per-unit review](https://github.com/cai-Luke/nclex-bilingual-prep/pull/115#issuecomment-7529252792).

**Prior authorship:** A Claude producer wrote the U055 strategy in R2 A-1. That same item used the neutral caption string now present in U056 and U057. A Claude R2 B-2/C2 handoff suggested the conjunction replacement in U069. Team A independently checked the cue and parity judgments for the captions and conjunction. For U055 the final verdict covers this PR's strategy pointer change, which the reviewer checked against the rendered strip. The earlier strategy claims remain historical provenance. [Team A final clarification](https://github.com/cai-Luke/nclex-bilingual-prep/pull/115#issuecomment-7534250473).

- **U053** `ekg_b3_mc_01`. The bilingual stem asks the learner to read the conduction pattern from the strip. The trace shows a consistently prolonged PR interval and one QRS for each P wave in the complete cycles. [Merck Manual, AV block](https://www.merckmanuals.com/professional/cardiovascular-disorders/specific-cardiac-arrhythmias/atrioventricular-block), [MSD Manual, 房室传导阻滞](https://www.msdmanuals.cn/professional/cardiovascular-disorders/specific-cardiac-arrhythmias/atrioventricular-block).
- **U054** `ekg_b3_mc_05` is held. The renderer omits the blocked atrial events, leaving visually flat gaps where the diagnostic nonconducted P waves belong. Removing the stem and caption cues would take away the evidence needed to distinguish the keyed rhythm. A waveform correction falls outside BL-10. [Merck Manual, Mobitz II](https://www.merckmanuals.com/professional/cardiovascular-disorders/specific-cardiac-arrhythmias/atrioventricular-block), [MSD Manual, 房室传导阻滞](https://www.msdmanuals.cn/professional/cardiovascular-disorders/specific-cardiac-arrhythmias/atrioventricular-block).
- **U055** `ekg_b3_mc_07`. The stem leaves the independent atrial and slower ventricular rhythms for the learner to read. The keyed rationale and strategy now describe the strip and use the relative rates, since the old atrial-rate figure was supplied by the stem and the plotted rate is slightly different. [ACC/AHA/HRS bradycardia guideline](https://www.ahajournals.org/doi/pdf/10.1161/CIR.0000000000000628#page=37), [MSD Manual, 三度房室传导阻滞](https://www.msdmanuals.cn/professional/cardiovascular-disorders/specific-cardiac-arrhythmias/atrioventricular-block).
- **U056** `ekg_b4_mc_06`. A neutral stem and caption leave the irregular baseline and absence of recognizable complexes on the strip. The glossary heading includes “(VF)” so pre-submit glossary styling does not identify the keyed option. [NHLBI BioLINCC, cardiac arrest rhythm criteria](https://biolincc.nhlbi.nih.gov/media/studies/roc_cardiac_epistry_3/Manual_of_Operations.pdf#page=59), [MSD Manual, 心室颤动](https://www.msdmanuals.cn/professional/cardiovascular-disorders/specific-cardiac-arrhythmias/ventricular-fibrillation-vf).
- **U057** `ekg_b4_mc_08`. The stem keeps arrest, lead connection, pulse and responsiveness context, and the near-flat trace supplies the rhythm. A neutral caption and the glossary heading “Asystole (flatline)” avoid a pre-submit cue. [NHLBI BioLINCC, cardiac arrest rhythm criteria](https://biolincc.nhlbi.nih.gov/media/studies/roc_cardiac_epistry_3/Manual_of_Operations.pdf#page=59), [Stanford Emergency Manual, 心搏停止](https://web.stanford.edu/dept/anesthesia/em/sem-chinese-V4.4-final.pdf#page=3).
- **U069** `gemini_jun05_a_mc_cushings_addisons_39`. Replaced the lone English conjunction with 和 in a Chinese option, matching its English text and the other Chinese options. [NIDDK, Addison’s disease](https://www.niddk.nih.gov/health-information/endocrine-diseases/adrenal-insufficiency-addisons-disease/definition-facts), [MSD Manual, 艾迪生病](https://www.msdmanuals.cn/professional/endocrine-and-metabolic-disorders/adrenal-disorders/primary-adrenal-insufficiency-addison-disease).
- **U091** `trad_ppt_22`. The strategy names the three reportable effects by content and distinguishes elevated potassium as a lab finding. [DailyMed, lisinopril prescribing information](https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=9470b102-3c81-469a-a4c5-6816d9d39b07), [NHS, effects of lisinopril](https://www.nhs.uk/medicines/lisinopril/), [MSD Manual, 治疗高血压的药物](https://www.msdmanuals.cn/home/heart-and-blood-vessel-disorders/high-blood-pressure/drug-treatment-of-high-blood-pressure).

**Learner history:** all IDs, keys, scoring and saved outcomes are preserved. The edited stems, captions and option text change the content fingerprints of U053, U055–U057 and U069. An active set containing one of those items can enter recovery, and Last set can flag the item as changed. The U091 strategy edit leaves its fingerprint intact.

**Verification:** `validate-bank`, `audit`, `census:check`, `npx tsc -b --pretty false`, `test-visuals` and `build` passed. All six candidates were rendered in English-only and bilingual mode using the production question card. The four edited strips render byte-identical SVGs and have unchanged non-pacer `selfCheck` output. Restoring the 21 declared string leaves reproduces the exact base bytes across all 13 canonical banks. The Chinese form-cue report is byte-identical to the base (10 existing flags, zero for U069). The optional widened references scan reports the same 35 existing occurrences in six other items and zero for U091.

## MAINT-2026-12-08 — BL-09 / R3 T11 bilingual repairs

**Producer:** Codex Team B, BL-09 GPT-6 subagent. **Independent reviewer:** Team A, Claude Code (Opus 5.5), through its reviewer and lead. **Result:** U058, U063, U065, U068, U070, U071, U072, U073 and U090 accepted at `d33e7ed`. U070 acceptance applies to this PR's changes. U060 remains held as `needs-human-clinical-review`. [Per-unit review](https://github.com/cai-Luke/nclex-bilingual-prep/pull/116#issuecomment-7529199129) · [Final verdict](https://github.com/cai-Luke/nclex-bilingual-prep/pull/116#issuecomment-7533748444).

**Provenance attestation:** The producer independently drafted U065, U068 and U071 from the current bank, intake findings and contemporary sources. It read the previous producer's `RESUME-STATE.md` and directory listing. It did not open the previous T11 candidate patches, draft files or exact after-values. Team A confirmed that the matching leaves do not affect the independence of its review. [Attestation](https://github.com/cai-Luke/nclex-bilingual-prep/pull/116#issuecomment-7533739596).

| Unit | Candidate scope | Source for the changed wording |
|---|---|---|
| U058 | Restore the provider as the subject of the distractor about explaining the nursing care plan. | The English cloze and option. [CMS informed consent interpretive guidance](https://www.cms.gov/files/document/qso-24-10-hospitals.pdf#page=2) for the procedural consent context. |
| U063 | Distinguish agitation from anxiety in the matrix and rationale. Use the existing glossary forms for the two named signs in the rationale. | The English row and rationale, the item glossary, and [hypernatremia signs and symptoms, Table 1](https://doi.org/10.3904/kjim.2022.346). |
| U065 | Describe NPH as lasting longer than regular insulin, preserving the distinction between intermediate- and long-acting formulations. | The English rationale and [MedlinePlus insulin therapy](https://medlineplus.gov/ency/patientinstructions/000965.htm). |
| U068 | Translate left-sided weakness in the stem and rationale without implying paralysis. | The English stem and rationale, and [MedlinePlus cane guidance](https://medlineplus.gov/ency/patientinstructions/000343.htm). |
| U070 | Distinguish uncooked fruit from fresh fruit across the option and both explanations. Use avoidance wording for the high-fiber foods named in the explanation. | The English option and rationale, and [Crohn’s & Colitis Foundation flare dietary guidance](https://www.crohnscolitisfoundation.org/eating-well-over-the-holidays-with-ibd). |
| U071 | Match the English option’s sterile-water wording in Chinese. | The English option and rationale, and [Nursing Advanced Skills, Table 6.4](https://www.ncbi.nlm.nih.gov/sites/books/NBK594490/table/ch6chesttube.T.potential_problems_compli/?report=objectonly). |
| U072 | Identify the shift-leading nurse in the option, overall rationale and linked choice feedback. Spell out the unit name in Chinese in the option. | The English action and explanations, and [charge-nurse role and competencies](https://pubmed.ncbi.nlm.nih.gov/38573297/). |
| U073 | Translate partial-thickness burns in the stem and glossary without adding a subtype. Preserve the prescribed formula and numerical key. | [MSD Manual English](https://www.merckmanuals.com/home/injuries-and-poisoning/burns/burns) and [Chinese](https://www.msdmanuals.cn/home/injuries-and-poisoning/burns/burns) burn-depth descriptions. |
| U090 | Apply the first-time qualifier to post-stroke feeding in Chinese. Identify each distractor by its content in both rationales. | The bilingual options, [NCSBN delegation guidelines](https://www.ncsbn.org/public-files/NGND-PosPaper_06.pdf#page=7), and [American Stroke Association dysphagia guidance](https://www.stroke.org/en/help-and-support/resource-library/lets-talk-about-stroke/dysphagia). |

**U060 hold:** The keyed English digital rectal examination and the general rationale omit precautions for an acute autonomic dysreflexia episode. A faithful translation of the option alone would make that incomplete instruction actionable in Chinese. The unit needs bilingual clinical repair before reconsideration. [Consortium for Spinal Cord Medicine, recommendations 2.24–2.26](https://pva.org/wp-content/uploads/2021/10/cpg_autonomic-dysreflexia-recommendations-final_single.pdf#page=35)

**Scope and verification:** Eighteen preconditioned string changes in the Gemini bank. Reverting the declared leaves reproduces the baseline bytes, and the other twelve banks compare byte-for-byte. Validation, aggregate audit, census check, typecheck, build and English/bilingual app rendering passed. The Chinese form-cue report is identical to baseline. IDs, keys, saved outcomes and scoring are preserved. The eight candidates with stem or response-surface edits have changed attempt fingerprints, so older completed sets can mark those items as changed and active sets can require recovery. The rationale-only U065 keeps its fingerprint.

## BL-07 — Chinese script cue and positional references (2026-12-08)

**Status:** Accepted in independent review at `3f050dc`. Producer Codex Team B BL-07. Reviewer Team A, Claude Code (Opus 5.5) reviewer subagent. U009, U076 and U088 accepted. The [per-unit review](https://github.com/cai-Luke/nclex-bilingual-prep/pull/117#issuecomment-7529190868) records the exact bilingual comparisons and sources.

| Unit | Canonical item | Bounded repair and producer evidence |
|---|---|---|
| U009 · X2C-06 | `easy_dka_01` | Use 中性鱼精蛋白锌胰岛素 for NPH insulin and 常规胰岛素 for regular insulin. All four Chinese options use Han script. The English option labels and insulin identities are preserved. [Chinese Medical Association insulin terminology, Table 2](https://gpedu.yiigle.com/uploads/guide_html/%E4%B8%AD%E5%9B%BD%E5%84%BF%E7%AB%A51%E5%9E%8B%E7%B3%96%E5%B0%BF%E7%97%85%E6%A0%87%E5%87%86%E5%8C%96%E8%AF%8A%E6%96%AD%E4%B8%8E%E6%B2%BB%E7%96%97%E4%B8%93%E5%AE%B6%E5%85%B1%E8%AF%86%EF%BC%882020%E7%89%88%EF%BC%89.html), [DailyMed insulin formulation terminology](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=f6edd793-440b-40c2-96b5-c16133b7a921). |
| U076 · X2B-04 | `gpt_canonical_or_ppe_doffing_104` | Remove the stored marker from “Hand hygiene” and “手卫生” in the paired correct rationale. Each PPE action keeps its keyed place. [CDC example of safe PPE removal](https://www.cdc.gov/infection-control/hcp/isolation-precautions/appendix-a-figure.html). |
| U088 · X2B-05 | `opus_psi_caregiver_2026_06_10_01` P4 | Name the responses in the overall and per-blank feedback in both languages. The two keyed responses still acknowledge the caregiver's feelings before framing acceptance of help as a strength. Compare all eight P4 response texts and the therapeutic communication techniques in [Open RN, Nursing Fundamentals 2e](https://www.ncbi.nlm.nih.gov/books/NBK610828/table/ptii.tab1/) and [barriers to therapeutic communication](https://www.ncbi.nlm.nih.gov/sites/books/NBK610815/pdf/Bookshelf_NBK610815.pdf#page=149). |

**Evidence:** The three preconditioned canonical patches change ten text leaves. Reversing those leaves recovers all thirteen bank files byte-for-byte at `ab89009`. The Chinese form scan drops U009's only flag, from 10 to 9 findings overall. The widened reference scan drops U076's two hits and U088's twenty hits, from 35 to 13 findings overall. All other findings in each scan match their baseline records. Bank validation, standing audit, census check, typecheck, build and Chrome English and bilingual rendered smoke passed.

**Learner history:** Item IDs, keys and recorded outcomes are preserved. U009's Chinese option edits change its presentation fingerprint, so an active set can request recovery and Last set can indicate changed content. The U076 and U088 explanation-only edits preserve their fingerprints.

## MAINT-2026-12-08-BL02 — U010 answer cues on the keyed option: Chinese word match and English glossary buttons (2026-12-08)

**Unit / item:** BL-02 (R3 U010), `ekg_pacer_failure_to_sense_2026_07_01` (`banks/visual-canonical.json`, rhythm strip, multiple choice, key `[A]`).

**Why:**
- Chinese (the BL-02 order): at base only the key kept "R-on-T" in Latin script (form cue). The round-1 candidate (commit `d5aa02e`, Codex-authored, never merged) fixed that but added `诱发`, the stem's question verb, in the key alone; the R3-R T06b checker held it. The candidate patch is not reused; only its meaning target is kept.
- English (Team B hold on revision 1, `cf335e1`): the renderer turns every case-insensitive substring match of a glossary `termEn` in option English into a glossary button. At base only the key matched ("Failure to sense", "R-on-T phenomenon"), so before Submit the key alone carried two buttons, in EN and EN/ZH.

**Bank change** (11 leaves, via `scripts/patches/2026-12-08-bl02-u010-zh-word-cue-ekg_pacer_failure_to_sense_2026_07_01.ts`, canonical in-place mode, `before` values from `ab89009`):
- `/options[id=A]/en`: "Failure to sense, causing R-on-T phenomenon and ventricular fibrillation" → "Failure to sense, causing pacing on the T wave and ventricular fibrillation".
- `/options[id=A]/zh`: `未感知（感知失效），导致R-on-T现象和心室颤动` → `未感知（感知失效），导致复极期起搏和心室颤动`.
- `/glossary`: the two existing entries unchanged; appended `failure to pace` / `起搏失效`, `oversensing` / `感知过度`, `failure to capture` / `夺获失效`, each with a `defZh`.
- Key, option ids and order, stem, rationale, strategy and visual unchanged. No distractor text changed.
- Claude-authored text: the new English and Chinese consequence clauses of option A and the three new glossary entries.

**Why this fix:** each option names a pacemaker malfunction, and the glossary now defines all four, so each option renders exactly one glossary button on its own malfunction name (balanced by construction, not by near-miss wording). The key's consequence describes the event in the source's words ("pacing on a T wave") instead of naming the glossary term. Rewording "Failure to sense" away was rejected: "Undersensing" would pair with "Oversensing" as an opposite-pair cue, and "Sensing failure" only dodges the substring match.

**Cue check (after):**
- Glossary buttons before Submit, per option (matcher replica and live render): 1 / 1 / 1 / 1 (C "Failure to pace", A "Failure to sense", B "Oversensing", D "Failure to capture"); stem 0.
- English lengths C 58, A 75, B 55, D 43 (base A 72). Stem words in the key: "the", "ventricular" (both at base too; B has "supraventricular").
- Chinese: all four options Han-only, one `导致` each, none uses `诱发`; lengths C 22, A 22, B 16, D 18 (base A 25). Stem bigrams in the key: `起搏` (also in C) and `心室` (also in D).

**Producer:** Claude Code (Opus 5.5) Team A producer subagent. **Reviewer:** Team B (Codex), independent of the producer. Round 1 at `cf335e1`: accepted the Chinese repair (parity, no Latin script, no stem echo) and held on the English glossary-button cue. **Round 2 at `dbb5d1a`: U010 ACCEPT.** The re-review compared all 13 banks, checked the glossary matcher on the exact record and the learner renders: one help button per option in EN and EN/ZH, zero in the stem. It also checked the keyed wording and the three new definitions against the temporary-pacing reference and the Chinese CIED follow-up consensus. Strip, key and distractor wording are preserved. [Re-review](https://github.com/cai-Luke/nclex-bilingual-prep/pull/119#issuecomment-7536270998). The bank-wide glossary-button finding stays separate (below).

**Sources:**
- Waqanivavalagi SWFR. Temporary pacing following cardiac surgery: a reference guide for surgical teams. J Cardiothorac Surg. 2024;19:115. https://pmc.ncbi.nlm.nih.gov/articles/PMC10929124/ — "pacing on a T wave in a so-called R on T phenomenon, which can lead to ventricular fibrillation"; "Failure to pace occurs when the pacemaker is set to deliver electrical impulses but no corresponding pacing spikes are seen"; "Failure to capture occurs when the pacemaker delivers electrical impulses that generate corresponding pacing spikes. However, the impulses do not reliably induce action potentials in the myocardium of the chamber being paced"; oversensing: low-voltage deflections "are interpreted by the device as P waves or QRS complexes when they are not", and "The pacemaker will not discharge a pacing spike when in fact it should."
- Nakamori Y, Maeda T, Ohnishi Y. JA Clin Rep. 2016;2(1):3. https://pmc.ncbi.nlm.nih.gov/articles/PMC5818722/ — "undersensing of pacing wires may cause the R-on-T phenomenon, which induces ventricular fibrillation."

**Recorded, not fixed (out of scope):**
- `R-on-T` stays in Latin script in `/glossary/1/termZh`, `/rationale/correct/zh`, `/rationale/byChoice[refId=A]/zh` and `/testTakingStrategy/zh` (cross-field naming split).
- The `R-on-T phenomenon` glossary definition is now reachable nowhere: no pre-Submit text contains the term, and the post-Submit glossary strip shows terms only, not `defZh`.
- Before Submit, learners can now open definitions of all four malfunctions (balanced; at base only the key's was available).
- Bank-wide at base, 134 items or case parts with options (this one included) render glossary buttons only on keyed options (replica of the matcher over all 13 banks); a renderer-level decision is an owner question, not part of this unit.

**Gates:** `validate-bank`, `audit` (output byte-identical to base), `census:check` (no movement), `tsc -b`, `build`, `test-visuals`: all exit 0. Leaf diff against `origin/main`: 11 changed leaves, all inside the declared paths; record order unchanged.

**Learner history:** ID and key unchanged; no option added, removed or reordered, so recorded outcomes stand. Option text is part of the question fingerprint (`fnv1a64-v1:98f2bea4aa740565` → `fnv1a64-v1:56702a26be67d797`; glossary is excluded from it), so active sets and Last set will treat this item as changed.

## BL-04 — U014 retirement: `gemini_jun05_a_or_thyroid_storm_40` (2026-12-08)

**Order:** BL-04 (`AgentCommons/shrimp-repair-r3-2026-12-02/backlog-refresh-2026-12-08/BL-04-U014-retire.md`), AGENTS.md *Retiring an item*. Luke approved retirement on 2026-12-05. No replacement is commissioned. Precedent: the INT-03 retirements of `gemini_p8_04` and `gap_50_bcc_10` (`e27ffc5`).

**Why:** the key ranks antithyroid drugs before cooling, and the guideline gives no such order. Two producers found no supportable fix (R3 U014). PR 113 changes only how ordered_response options start on screen, so it does not affect this decision.

**Bank change:** `banks/gemini-canonical.json` only. Removed `gemini_jun05_a_or_thyroid_storm_40` (`ordered_response`; Physiological Adaptation / Endocrine & Neurological Disorders / hard / `take_action`; `questions[38]` at base `ab89009`). Patch `scripts/patches/2026-12-08-bl04-u014-retire-gemini_jun05_a_or_thyroid_storm_40.ts`: one `removeQuestion` op behind the INT-03 precondition guard (exactly one record, payload sha256 `004fd11fa157301dbd4f12dbf41075b7efc1bc7c6c6b7a4f9940cc566ef3ff3b` read from `origin/main`). Run in place with `--allow-canonical --strict-parity`: `PRECONDITION GUARD PASS`, one `DROP`, no parity warnings, post-write validation PASS (871). A rerun on the result is refused (`target record missing`). At the #120 source head (`471a2d9`/`9fe1758`), bank sha256 `beecf629…8cd34c` (872) → `f4b6230c0ed3cbb803e2ec5c90064f92fb51aebb00f1ff5de85e0cfcd7a61390` (871). The other 871 records are deep-equal and in their original order; the only envelope change is `meta.count` 872 → 871; the other 12 banks were byte-identical to base at that head (in the R3 consolidation the other records carry the accepted patches listed in MAINT-2026-12-08-R3C). As in INT-03, the retired payload stays in git history (`ab89009:banks/gemini-canonical.json`) and is pinned by the guard hash.

**Reference sweep** (`git grep` for the ID): no live reference outside the bank. Left as historical records: this ledger's earlier entries (INT-R2-4 / INT-R2-5 rows), `scripts/patches/2026-11-26-r2b-c2-gemini_jun05_a_or_thyroid_storm_40.ts`, and dated `audit/` artifacts (content-demand, early-bank-semantic, temperature-prose, terminal-sentence, text-hygiene baseline, ux-0b, campaign-16). `banks-provenance.json` keeps its generated entry for the ID until the next `npm run provenance:banks` refresh, as after INT-03; the Preview Lab's newest-question list skips manifest IDs with no bundled record.

**Census:** `census:check` 1 (drift, as expected) → `census` 0 → `census:check` 0. Movement is one hard ordered_response item: session units 1967 → 1966 (standalone 1822 → 1821; gemini 872 → 871); scored leaves 2553 → 2552; ordered_response 187 → 186 top-level and 240 → 239 scored-leaf; Physiological Adaptation 337 → 336 and 447 → 446; Endocrine & Neurological Disorders 52 → 51 and 67 → 66; hard 653 → 652 and 992 → 991. Category targets and the item-type average move with the denominator (319.1 → 319.0).

**Learner history:** the ID is retired with no replacement; stored rows are not migrated or deleted. Learner-facing counts are computed from current bank records, so the retired item drops out of Available, Seen, Attempts, Correct, Saved and Needs review. Its progress, answer-event and flag rows stay in IndexedDB unchanged. Last set keeps the entry with "No longer in the current question bank" and no actions; "Practice these" excludes it. An unfinished set that contains it opens "This set needs recovery" naming the ID, and "End this set" clears it without error. Proved by `scripts/tests/retired-item-learner-history-browser.mjs` (16/16 PASS, base build vs this branch, system Chrome). Rerun on the R3 consolidation candidate, with `RETIRED_BASE_REF` pinned to `ab89009`: 16/16 PASS (see MAINT-2026-12-08-R3C).

**Review:** no clinical review needed (retirement, no content written). Producer: Claude Code (Opus 5.5) Team A producer subagent; no delegation. Reviewer: Team B (Codex), independent of the producer. Review posted on PR #120 at `471a2d9`: **U014 ACCEPT**. The reviewer confirmed the removal diff (only this record removed, Gemini `meta.count` 872 → 871, other banks byte-identical), the census movement and `census:check`, and the reference sweep, and agreed with following the precedent for `banks-provenance.json`. It rebuilt base and candidate and reran the learner-history browser regression in disposable profiles: 16/16 PASS, with zero page or console errors. Sources: none (no clinical claim made).

**Gates:** `validate-bank`, `audit` (output identical to base except its population counts), `audit:references`, `tsc -b`, `build`, `census:check`, `test-visuals`, `test:schema-bank`, `test:grading`, `test:audit-ids`, `test:audit-references`, `test:audit-stage-refs`, `test:shuffle`, `test:case-completeness`, `test:bank-provenance`, `test:build-batch`, `test:early-bank-semantic`, `test:session-navigation`, `test:session-start-guard`, `test:storage-category-migration`, `test:review-memory`, `test:clanker-mode`, `test:validate-sweep`, `test:topic-population`, `test:coverage-report`, `test:non-mcq-bias`: all exit 0.

## MAINT-2026-12-08-BL03 — T10 returns: U051 and U067 accepted; U059 and U066 held (2026-12-08)

**Units / items:** BL-03 (R3 T10 return-1), source PR [#121](https://github.com/cai-Luke/nclex-bilingual-prep/pull/121) at `588da70`. **Accepted and included:** U051 `ekg_b1_sata_07` (`banks/visual-canonical.json`, rhythm strip, SATA) and U067 `gemini_gap_case_hypertension_lifestyle_02` (case, `banks/gemini-canonical.json`). **Held and excluded, records byte-identical to `main`:** U059 `gemini_b10_06` (`needs-human-clinical-review`) and U066 `gemini_d2_insulin_04` (see below).

**Why:** the R3-R T10 checker (Codex, `scratch/repair-r3-2026-12-02/R3-R/T10/checker/CHECK.md`) held these round-1 candidates. U051 used a universal absolute oliguria cutoff, called 45 mL/hr adequate without weight, and treated a fall in output at 140 bpm as inevitable. U066 taught a universal 28-day in-use period. U067's Chinese 重度屏气 narrows "heavy straining" to breath-holding.

**Reused candidate:** commit `f165034` (local branch `claude/r3-r-t10-producer`, round-1 producer Claude Opus 5.5, checked by a Codex `gpt-6.2-astra` checker in R3-R T10). Carried unchanged: U067 `/rationale/correct/en`. Carried and then extended: U051's formula fix in `/testTakingStrategy/en` (the leaf now also carries the round-2 qualification). Every `before` value was read from `main` (`ab89009`) and matches the round-1 `before`. Patch files are `scripts/patches/2026-12-08-bl03-t10-returns-<itemId>.ts`, one per item, in canonical in-place mode. The R3 consolidation carries only the U051 and U067 files; the U066 file stays on #121.

**Bank change carried into the R3 consolidation (12 leaves, two patches, all declared):**
- **U051 (6):** `/rationale/correct/en|zh`, `/rationale/byChoice/5/en|zh` (F), and sibling `/testTakingStrategy/en|zh`.
  - Oliguria is judged against weight (<0.5 mL/kg/hr). The weight is not given (45 mL/hr = 0.45 mL/kg/hr at 100 kg).
  - The KDIGO urine-output criterion needs ≥6 hours; the observation is 4 hours.
  - Output can stay stable at 140 bpm, so the urine finding alone does not establish compromise.
  - The strategy carried the same inevitability claim ("lowering SV and CO" / 降低了搏出量和心输出量). It now says SV can fall and CO may stay stable until the rate can no longer compensate (OpenStax §19.4). Its "eliminate normal peripheral parameters" became "eliminate findings that do not by themselves show reduced perfusion", so it no longer calls the urine output normal.
  - Key unchanged.
- **U067 (6):**
  - `/rationale/correct/en` (reused) and `/zh` (避免剧烈用力).
  - `/caseStudy/questions/2/dropdowns/1/options/1/zh` (keyed o1, 重度屏气 → 剧烈用力, same 21-character length).
  - Siblings `/caseStudy/questions/2/rationale/correct/zh`, `/rationale/byChoice/1/zh` and `/testTakingStrategy/zh` carried the same mistranslation of the same English phrase. They are changed the same way (重度屏气 → 剧烈用力 only).
  - `/caseStudy/questions/3/answerableAfterStageId` is still `stage_htn_followup` (PR 112 gate untouched).

**Producer:** Claude Code (Opus 5.5) Team A producer subagent; no helper produced content. **Reviewer:** Team B (Codex), independent of the producer, on PR 121.
- Round 1 at `ec776dd`: U067 ACCEPT; U051 HOLD (strategy inevitability); U066 HOLD (room-temperature-only reading, circular key wording); U059 HOLD `needs-human-clinical-review`. [Round 1](https://github.com/cai-Luke/nclex-bilingual-prep/pull/121#issuecomment-7533890812)
- Round 2 at `588da70` ([re-review](https://github.com/cai-Luke/nclex-bilingual-prep/pull/121#issuecomment-7536278879)):
  - **U051 ACCEPT.** The qualified strategy matches the rationale and OpenStax §19.4. The key, fingerprint and waveform are unchanged. The rhythm disclosure in the stem and caption remains a separate issue.
  - **U067 ACCEPT carried forward.** The case and patch are byte-identical to the accepted `ec776dd` revision, and P1–P3 baseline / P4 `stage_htn_followup` are re-checked before Submit. The round-1 qualifications stand: the inherited partial cue to P1 from the reachable follow-up ("Adheres to dietary sodium restriction"), and the P4 BP-category/target and walking-duration notes are out of scope.
  - **U066 HOLD.** See below.
  - **U059** remains held.

**U059 hold (`needs-human-clinical-review`):** the order asked whether option C ("Flexion of the wrists and fingers" / 腕部和手指屈曲) should be keyed for "Which findings are characteristic of decerebrate posturing?"
- Team B answered no under the present stem. Its reason is that the sources vary on the distal findings and a fixed key would penalise a learner who follows the adult nursing description. Its sources:
  - *Critical Care Nurse* (https://pmc.ncbi.nlm.nih.gov/articles/PMC10403291/): "rigidly extended at the elbows and wrists with fisted hands rotated inward".
  - Royal Children's Hospital motor-response table (https://www.rch.org.au/rchcpg/hospital_clinical_guideline_index/Neurological_Observations/#Motor_response): "either making a fist or extended fingers".
  - Glasgow Coma Scale assessment aid (https://www.glasgowcomascale.org/downloads/GCS-Assessment-Aid-English.pdf): "Extends arm at elbow".
- Team A's producer read the sources the other way:
  - Cleveland Clinic (https://my.clevelandclinic.org/health/symptoms/24968-decerebrate-posturing): "Wrists flexed away from your body." "Fingers curled."
  - StatPearls NBK547687 Figure 1 (https://www.ncbi.nlm.nih.gov/books/NBK547687/): "flexed wrists and fingers".
- Under the BL-03 order, U059 was removed from #121 (and is not in the R3 consolidation). `gemini_b10_06` is byte-identical to `main` (key `[B,D,E]`, fingerprint `fnv1a64-v1:09fc5aa1c2167de5` unchanged), and its patch file is deleted.
- Open for human clinical review: whether to key C, or to reword the stem or option C so the key is settled. The round-1 A explanation (shoulder adduction and internal rotation) was supported by Team B (StatPearls Figure 1; MSD Manual) and can be reused when U059 is reopened.

**U066 hold (excluded from the R3 consolidation; `gemini_d2_insulin_04` unchanged from `main`):** the round-2 candidate on #121 (6 leaves: `/options/1/en|zh` keyed C, `/rationale/correct/en|zh`, `/rationale/byChoice/2/en|zh`) fixed the round-1 issues. Room temperature became a condition, the label-dependent 28/31-day totals count unopened room-temperature time, and keyed C became "How long I can keep an opened vial at room temperature depends on the insulin." / 开封的药瓶我能在室温下保存多久，取决于是哪种胰岛素。 Team B found no new length, language or stem-echo cue in the options. It held the unit because the overall and per-choice explanations open with a generic "may be kept at a room temperature of up to 86 °F (30 °C)". That limit fits the two named vials only: the APIDRA label gives "28 days at room temperature up to 77°F (25°C)", and the Novolin N instructions give "room temperature up to 77°F (25°C)". The Chinese "必须在其产品标签规定的期限内用完" can also read as "use the vial up". A return should make both maximum temperature and time label-dependent and keep 86 °F (30 °C) only with the named vials ([APIDRA USPI §16.2](https://www.dailymed.nlm.nih.gov/dailymed/fda/fdaDrugXsl.cfm?setid=e7af6a7a-8046-4fb4-9979-4ec4230b23aa&type=display), [Novolin N USPI](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=82f1445c-b2c6-445a-82cf-ba8825fac776)). The held candidate's round-2 content, for that return:

- Held candidate content (not applied): `/options/1/en|zh` (keyed C), `/rationale/correct/en|zh`, `/rationale/byChoice/2/en|zh` (C).
  - Room-temperature storage, up to 86 °F (30 °C), is stated as a condition, and only the duration is restricted. No 只能 precedes 在室温下.
  - The duration depends on the product label. Humalog U-100 vial: 28 days in total. Humulin N vial: 31 days in total. Both totals count unopened room-temperature time.
  - Option C is now a substantive product-dependent statement: "How long I can keep an opened vial at room temperature depends on the insulin." / 开封的药瓶我能在室温下保存多久，取决于是哪种胰岛素。 The key ID set is unchanged.
  - Stray space in 注射 会导致 removed.

Held candidate option comparison (not applied):

| ID | Key | EN chars | ZH chars | Stem words shared (EN) | ZH stem bigrams |
|---|---|---:|---:|---|---|
| D | yes | 66 | 18 | none | none |
| C | yes | 78 | 26 | insulin | 胰岛, 岛素 |
| E | yes | 84 | 29 | insulin | 胰岛, 岛素 |
| B | no | 77 | 22 | insulin | 胰岛, 岛素 |
| A | yes | 61 | 19 | insulin | 胰岛, 岛素 |

C is neither longest nor shortest in either language. Its only stem overlap (insulin / 胰岛素) is shared by every other option except D. It is first-person like the others. Its distinctive words (room temperature, opened vial, depends) describe its own content and do not echo the stem. `audit` and `test:non-mcq-bias` output is byte-identical to base.

**Sources:**
- KDIGO 2012 AKI guideline, rec. 2.1.1: "Urine volume <0.5 ml/kg/h for 6 hours." https://kdigo.org/wp-content/uploads/2016/10/KDIGO-2012-AKI-Guideline-English.pdf. KDIGO AKI update slides (Ostermann), p. 20: "Mean urine volume of <0.5 ml/kg/h (based on ideal body weight) for ≥6 hours." https://kdigo.org/wp-content/uploads/2026/09/AKI-and-challenges-Final.pdf#page=20
- OpenStax Anatomy and Physiology 2e §19.4: "CO will initially stabilize as the increasing HR compensates for the decreasing SV, but at very high rates, CO will eventually decrease as increasing rates are no longer able to compensate for the decreasing SV." And: "As HR increases from 120 to 160 bpm, CO remains stable, since the increase in rate is offset by decreasing ventricular filling time and, consequently, SV." https://openstax.org/books/anatomy-and-physiology/pages/19-4-cardiac-physiology
- (U066 held candidate) HUMALOG USPI §16.2 (DailyMed, revised 1/2026): "When stored at room temperature, HUMALOG U-100 and U-200 can only be used for a total of 28 days, including both not in-use (unopened) and in-use (opened) storage time." The table header defines room temperature as "Up to 86°F [30°C]". https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=C8ECBD7A-0E22-4FC7-A503-FAA58C1B6F3F
- (U066 held candidate) HUMULIN N USPI §16.2 (DailyMed, revised 12/2025): "When stored at room temperature, HUMULIN N vial can only be used for a total of 31 days including both not in-use (unopened) and in-use (opened) storage time." The table header gives "Room Temperature (up to 86°F [30°C])". https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=f6edd793-440b-40c2-96b5-c16133b7a921
- (U066 held candidate) ADA insulin storage (cited by Team B for the comfort point): cold insulin "can sometimes make the injection more painful". https://diabetes.org/health-wellness/medication/insulin-storage-and-syringe-safety
- AHA, Getting Active to Control High Blood Pressure: "Holding your breath can raise blood pressure and cause muscle cramping." https://www.heart.org/en/health-topics/high-blood-pressure/changes-you-can-make-to-manage-high-blood-pressure/getting-active-to-control-high-blood-pressure. The U067 English is unchanged from the checker-accepted round 1; the Chinese now matches its scope.

**Recorded, not fixed (out of scope):**
- U067 `/caseStudy/questions/3/rationale/correct` conflates a normal BP category (<120/<80) with a treatment target and infers weekly activity duration from frequency alone (T10 checker note).
- U051 `/stem` and `/visual/caption` name the rhythm (T10 checker note).
- U067 uses both 瓦萨瓦 and 瓦氏 for Valsalva within P3.

**Gates at the #121 source head `588da70`** (three patches, including the held U066): all exit 0: `validate-bank -- banks/*.json`, `audit` (output byte-identical to base), `census:check` (no movement), `tsc -b`, `build`, `test-visuals`, `test:grading`, `test:case-completeness`, `audit:stage-refs`, `test:review-memory`, `test:non-mcq-bias` (output identical to base) and `test:decisions-format`. That head changed 18 leaves. **In the R3 consolidation** only the U051 and U067 patches are applied: 12 leaves, 6 each, each record deep-equal to its `588da70` record. The combined gates are in MAINT-2026-12-08-R3C.

**Learner history / saved attempts (included units):** no key changes.
- U067's case option text changes its fingerprint (`fnv1a64-v1:bbdaf417c0dda8a2` → `fnv1a64-v1:cf85f3eb95922b9f`). The ID and keys are unchanged and recorded outcomes stand. Active sets containing it report "This question has changed since this set", and Last set marks it changed.
- U051 changes only rationale and strategy, so its fingerprint is unchanged (`fnv1a64-v1:9432df638f8265f7`) and there is no learner-history effect.
- U059 and U066 are unchanged in the consolidation and have no learner-history effect. (The held U066 candidate would have moved its fingerprint `fnv1a64-v1:0b8a2a438fabc09b` → `fnv1a64-v1:fb7411fd118c17cb`.)

**Evidence:** `AgentCommons/shrimp-repair-r3-2026-12-02/backlog-refresh-2026-12-08/evidence-A/BL-03/`. Round 2 files are `screens-r2/` (learner view before Submit in EN and EN/ZH, plus review views), `logs-r2/` and `scope-proof-r2.txt`. Round 1 screens and logs are kept as history.

## MAINT-2026-12-09 — U054 Mobitz tracing and bilingual disclosure candidate

**Producer:** Codex. **Independent review:** Pending Claude review of the renderer, parity cleanup, and the bilingual learner surface. U054 `ekg_b3_mc_05` (R3F-0198) remains held pending review. Luke's local file-protocol observation is also pending. The earlier BL-10 hold documents why removing the disclosure required a waveform correction.

**Provenance:** This lane recovers the October Codex renderer and tests from `a1fe1c5`, targeted temporary-worktree cleanup and tests from `66efaeb`, and the snapshot hash changes from `3dbd881`. The changes were transplanted onto `b1e3279` after comparing all affected tracked inputs with implementation base `65756ab`. The October acceptance and smoke states remain historical. The current corpus rebaseline measured four renderer-caused changes (`ekg_b3_mc_03` through `ekg_b3_mc_06`), 195 identical visuals and zero additions or removals. All 199 parity records retain their metadata, declared proof surfaces and selfCheck results. [Current rebaseline receipt](audit/visual-parity-rebaseline-2026-12-09T10-41-42-397Z/receipt.json).

**Bank scope:** The preconditioned in-place patch changes the eight declared English/Chinese string fields in the stem, caption, keyed by-choice rationale and test-taking strategy of `ekg_b3_mc_05`. The stem and caption leave rhythm identification to the strip. The review explanation uses evenly spaced P waves, occasional P waves without a QRS and fixed PR intervals on either side of the pause. Reversing the eight fields reproduces the base bank byte for byte. The other twelve banks are byte-identical. [Declarative patch](scripts/patches/2026-12-09-r3-u054-ekg_b3_mc_05.ts). [ACC/AHA/HRS guideline §2.2](https://www.jacc.org/action/doi/10.1016/j.jacc.2018.10.044), [Merck Manual](https://www.merckmanuals.com/professional/cardiovascular-disorders/specific-cardiac-arrhythmias/atrioventricular-block), [MSD 诊疗手册](https://www.msdmanuals.cn/professional/cardiovascular-disorders/specific-cardiac-arrhythmias/atrioventricular-block).

**Learner history:** All IDs, options, keys and scoring are preserved. U054's stem and caption change the fingerprint from `fnv1a64-v1:e6f271be8c366a94` to `fnv1a64-v1:331676b8c82e614b`. Existing results stand. Active sets containing U054 can enter recovery and Last set can mark the question as changed.

**Producer verification:** The original renderer fails three nonconducted-wave checks, and the candidate passes the waveform oracle. The isolation regression passes all six disposable-repository scenarios. The full visual suite, bank validation, audit, census check and TypeScript pass. No census artifacts changed. The comparison gallery and production browser observations are recorded with the current build in the PR handoff. History publication is deferred until review and merge.

**Independent review result (2026-12-09):** Claude (Opus 5.5) accepted the renderer recovery and U054 at `ffa03ba`: https://github.com/cai-Luke/nclex-bilingual-prep/pull/125#issuecomment-7548803905.

## Parked R3 bank repairs · independently reviewed

- **Producer:** Codex, including Codex clinical and reference workers. The baseline is the PR #124 merge. Historical R3 findings and prior candidate evidence informed reconciliation. The current replacement wording and whole-case authoring are from this pass.
- **Scope:** 18 preconditioned candidates on `codex/r3-parked-repairs` across the capnography, Gemini, GPT and hard-cases canonical banks. All IDs, answer keys and scoring rules are preserved. Answer-surface changes can mark a saved item as changed. Recorded scores remain historical.
- **Review:** Claude independent clinical and whole-case review is pending. The unit map, sources, producer results and holds are linked in [candidate status](audit/r3-parked-repairs-2026-12-09/STATUS.md).
- **U099 — `needs-human-clinical-review`:** `gemini_jun05_a_matrix_pancreatitis_16` is held. A separate dangling-reference deletion is staged. The scored pancreatic-enzyme trend and its rationale require a clinical decision before the item is accepted. [Source and proposed disposition](audit/r3-parked-repairs-2026-12-09/REFERENCE-REVIEW.md#u099-proposed-disposition)
- **Independent review result (2026-12-09):** Claude (Opus 5.5) accepted all 18 candidates at `fdc0dd6`, with notes on U103 and U104 for low-severity pre-Submit outcome cues. Verdicts, quotes and sources: https://github.com/cai-Luke/nclex-bilingual-prep/pull/126#issuecomment-7548804243. U099 stays held.

## MAINT-2026-12-09-CSB1 — Clinical starter batch 1: U099, U066, U060, P2 CKD P4, P2 peds diabetes P3

**Producer:** Claude (Opus 5.5). **Independent review:** Accepted at r2 head `9f1580b` (2026-12-09) by Gemini (Neon) and GPT, covering every changed clinical claim and the bilingual pairs. That includes explicit non-Claude acceptance of `gemini_b1_06` `rationale.correct.zh`. Round 1 requested changes, and r2 resolved them. Documentation-only follow-ups were applied afterward, with bank bytes unchanged. Review: AgentCommons/Project-Shrimp-PR-128-130-Re-review-2026-12-09.md.

**Bank scope:** There are 28 preconditioned `setValue` operations. 27 are in `gemini-canonical.json` and 1 is in `hard-cases-canonical.json`. The other eleven banks are byte-identical. No ID, option ID or order, key, column or stage gate changes. Patches: [gemini](scripts/patches/2026-12-09-clinical-starter-b1-gemini.ts), [hard-cases](scripts/patches/2026-12-09-clinical-starter-b1-hard-cases.ts).

- **U099 `gemini_jun05_a_matrix_pancreatitis_16` (R3F-0175).**
  - Row r1, keyed improvement, no longer uses amylase/lipase trending toward normal. It is now a fluid-resuscitation response: HR 118→92/min and urine output up to 0.8 mL/kg/hr on IV fluids. r2 states the output normalized by weight because the item gives no weight. ACG advises against following the enzymes after diagnosis because their levels do not track severity.
  - I did not adopt the held symptom-row proposal. With an NG tube on suction already in the stem, "no further vomiting" would be a weak signal.
  - Row r3 drops the bowel-rest causal clause and makes the decrease explicit. Its explanation calls it symptomatic improvement, not proof that the inflammation has resolved.
  - The overview, r1/r3/r4 explanations and strategy now teach fluid-response and symptom reassessment.
  - The rigid abdomen with fever "suggests" peritonitis, which needs urgent evaluation, instead of establishing it.
  - The Trousseau "(r2)" row reference is removed.
  - Key `r1→c1` is unchanged.
  - Sources: [ACG acute pancreatitis guideline](https://pmc.ncbi.nlm.nih.gov/articles/PMC13221274/) and [Merck pancreatitis](https://www.merckmanuals.com/professional/gastrointestinal-disorders/pancreatitis/overview-of-pancreatitis).
- **U066 `gemini_d2_insulin_04`.**
  - Carries the held #121 option C statement ("depends on the insulin").
  - Applies the #121 review fixes. The rationale no longer states a generic 86 °F (30 °C) maximum. Temperature and days are both label-specific. In revision 2, both language pairs explicitly identify 77 °F (25 °C) as the room-temperature ceiling for opened Novolin N vials, with a maximum use period of 42 days. Its label also directs that opened vials not be refrigerated. Label values:
    - Humalog U-100 and Humulin N: up to 86 °F (30 °C), 28 and 31 days in total;
    - Novolin N: up to 77 °F (25 °C), 42 days.
  - Chinese now expresses discard timing (应丢弃) instead of "use up".
  - Sources: [Humalog USPI §16.2](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=c8ecbd7a-0e22-4fc7-a503-faa58c1b6f3f), [Humulin N USPI §16.2](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=f6edd793-440b-40c2-96b5-c16133b7a921), [Novolin N USPI §16.2](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=82f1445c-b2c6-445a-82cf-ba8825fac776).
- **U060 `gemini_b1_06` (R3F-0164).**
  - Option B (keyed) now reads "Check for fecal impaction after instilling lidocaine jelly." The Chinese is 注入利多卡因凝胶后，行直肠指检排查粪便嵌塞, which replaces 数字化直肠检查.
  - The rationale teaches the Consortium sequence:
    - sit up and loosen tight items;
    - monitor BP and pulse every 1–2 minutes until stabilized (rec. 2.7). The 2–5 minute interval applies only after treatment (rec. 2.30), and r2 corrects it;
    - bladder first, then skin;
    - suspect impaction if symptoms persist;
    - if SBP ≥150 mm Hg, consider an antihypertensive before lying the client down;
    - lidocaine jelly first, because rectal stimulation can worsen AD.
  - Key `[A,B,C,D]` is unchanged.
  - The rationale's Chinese had R2 Claude authorship, so a non-Claude reviewer must sign it off.
  - Source: [Consortium for Spinal Cord Medicine AD CPG, recs. 2.24–2.26](https://pva.org/wp-content/uploads/2021/10/cpg_autonomic-dysreflexia-recommendations-final_single.pdf).
- **P2 CKD `cs_ckd_01` Part 4.** Option D Chinese changes from 静脉滴注 to 静脉快速输注 500 mL 生理盐水, matching "IV bolus" and keeping the large-volume distractor meaning. Out of scope, noted only: the overview says 100–200 mL while the by-choice explanation says 100–250 mL.
- **P2 peds diabetes `gemini_gap_case_pediatric_diabetes_03` Part 3.** The r1 Chinese explanation changes 摄入 ("intake") to 吸收 ("absorption").

**Learner history:**
- All keys and IDs are preserved. Existing results stand.
- These fingerprints change:
  - U099: `25c904cfaf0a1c06`→`3472a0dece333291`
  - U066: `0b8a2a438fabc09b`→`fb7411fd118c17cb`
  - U060: `ae72c63aa88956db`→`7084cfa1284673d2`
  - `cs_ckd_01`: `1360af95d589e99d`→`9dc15b00d80d0474`
- Active sets containing those items can enter recovery, and Last set can mark them as changed.
- The peds diabetes change is rationale-only, so its fingerprint is unchanged.

**Producer verification:** These pass: validate-bank (all canonicals), audit, census:check, test:schema-bank, test:case-completeness, test:text-hygiene, test:review-memory, and TypeScript.

## MAINT-2026-12-09-U086 — Whole-case rework: `opus2_case_postop_opioid_respiratory_depression_01`

**Producer:** Claude (Opus 5.5). **Independent review:** Accepted at r2 head `5e16d89` (2026-12-09) by Gemini (Neon) and GPT, as a whole-case clinical and bilingual read in both languages. Round 1 requested changes, and r2 resolved them. Documentation-only follow-ups were applied afterward, with bank bytes unchanged. Review: AgentCommons/Project-Shrimp-PR-128-130-Re-review-2026-12-09.md.

**Scope:** The patch (r2) makes 36 preconditioned `setValue` operations in `hard-cases-canonical.json` only. Keys, IDs, option IDs and order, and stage IDs are unchanged. [Patch](scripts/patches/2026-12-09-case-u086-postop-opioid.ts). It combines the R3 scope (BL-05 X2C-27 and the PR #122 whole-case hold) with the P2 findings on this case.

- **Gates.** Previously all six parts were at baseline, so no stage ever rendered. Now P1–P2 are at `stage_0830` and P3–P6 at `stage_0838`. `stage_0855` (naloxone doses, "may wear off") stays outside normal split Study/Clanker navigation before and after Submit. Stacked post-submit review may display it, and Preview Lab has an inspection override (see Known qualifications).
- **`stage_0838`.** The rewrite keeps the findings P3 needs: minimal response, unable to follow a deep-breath instruction, HR 62, BP 108/66, RR 7, SpO2 91%, POSS 4, snoring respirations, 6–8 s apneas. It removes everything that narrated P2's actions (HOB, oxygen, stimulation, opioids held) and P3's key (RRT activated, provider notified, naloxone available). The stage and exhibit titles are neutral.
- **Title and summary.** These no longer name the diagnosis, the dose pattern or the recurrence concern (P2 answer_cued ×3).
- **P3.**
  - The stem no longer reports "despite stimulation, repositioning, and 2 L/min oxygen".
  - Distractor A says "continue the current measures".
  - Distractor D (r2) is "Prepare naloxone and keep observing the client before deciding whether to notify the provider". Naloxone named in P4/P5 therefore no longer singles out the key; the discriminator is immediate escalation.
  - The P3 overall feedback (r2) now reasons from the displayed 0838 findings, not from the earlier "initial measures".
- **P4.** The cloze stem no longer names the diagnosis. The rationale drops "the case uses 0.04 mg IV increments" (P2 rationale_error); dose, dilution and interval follow protocol or order.
- **P5.** The stem keeps the 0855 findings (awake, follows commands, RR 14, SpO2 94%, pain 7/10). It no longer says "after two small IV naloxone doses", which confirmed the P3 and P4 keys. r2 restores the fact that naloxone was given ("after receiving naloxone" / 给予纳洛酮后) without route, dose or count. Both P3 B and D name naloxone, and P4's premise already supplies it.
- **POSS (r2).** The 0830 chart, the 0838 chart, P1 r1 and its explanation, and P2 E's explanation now give POSS 4: somnolent, minimal response to verbal and physical stimulation. That matches the described brief eye opening only to loud voice and firm touch. POSS 3 means arousable but drifting off during conversation. Keys are unchanged; r1 stays c1.
- **P6.** The stem no longer names the diagnosis.
- **P1 X2C-27.** The r4 Chinese is now 伤口引流管 without the Latin device name, so script no longer separates the c3 row from the c1 rows. The chart still names the Jackson-Pratt drain.
- **P2 rationale Chinese.** Reassessment is now continuous, and only escalation is conditional, matching the English (P2 zh_defect).

**Known qualifications:**
- P1's column label names the diagnosis. That is inherent to the item's design.
- `stage_0855` is excluded from normal split Study/Clanker part navigation, before and after Submit. The stacked renderer (saved-item inspection, Review, Last set) may show it after Submit, including its 0.04 mg dose narration. Preview Lab has an inspection override.
- P6 option F ("continue close sedation and respiratory monitoring") points toward P5's monitoring concept. That is inherited, and I judged it mild, because F is a handoff recommendation, not P5's mechanism.
- Existing clinical content is otherwise unchanged. The naloxone label supports titrated postoperative reversal and continued surveillance ([DailyMed](https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=d04ae2d7-01b9-405d-bb7a-bf2d876ce26a)).

**Learner history:** All keys and IDs are preserved and existing results stand. The fingerprint changes because stems, options and gates changed. Active sets can enter recovery.

**Producer verification:**
- These pass: validate-bank, audit, census:check, test:schema-bank, test:case-completeness, test:audit-stage-refs, test:text-hygiene, and the build.
- I opened the built app in Clanker case_study 1/8, where this case is first, and stepped through P1–P6 before Submit:
  - P1–P2 show baseline plus 0830, and P3–P6 add 0838.
  - 0855 never renders in split navigation.
  - No naloxone-dose or RRT narration appears.
  - The diagnosis appears only as P1's column label.

## MAINT-2026-12-09-CSB2 — Clinical batch 2: four P3 parents, eight findings

**Producer:** Claude (Opus 5.5). **Independent review:** GPT requested changes on r1 (`316b767`): finish the C. diff strategy wording and correct the fingerprint note. At r2 (`52ce748`), Neon (Gemini) and GPT accepted the batch, covering each changed claim and both languages. Merged as `c23ae88`.

**Scope:** The patches (r2) make 14 preconditioned `setValue` operations: 13 in `hard-cases-canonical.json` and 1 in `gpt-canonical.json`. Keys, IDs, option order and gates are unchanged. Patches: [hard-cases](scripts/patches/2026-12-09-clinical-batch-2-hard-cases.ts), [gpt](scripts/patches/2026-12-09-clinical-batch-2-gpt.ts). Selection follows GPT's after-Shard-2 handoff, section 3. These are producer proposals, not accepted remedies.

| Parent | Finding (P3) | Change |
|---|---|---|
| `cs_ngn_003_child_abuse` q3_2 | rationale_error: "High-energy trauma is required for subdural hematoma" | The rationale now says a short household fall rarely causes infant SDH and is unlikely to explain the SDH + DAI + retinal hemorrhage pattern, so abusive head trauma must be considered (r2 wording matches byChoice A). |
| `cs_ngn_003_child_abuse` q3_3 | zh_defect: 举报不需要证据 | The new text is 只要有合理怀疑就应报告，不需要确凿证据. The EN adds "reasonable suspicion is enough". The legal meaning stays suspicion-based reporting. |
| `gpt_case_gap_2026_06_11_case_pressure_injury_ltc_04` P1 | rationale_error: "not staging as an open injury" | Blanchable redness is not staged at all, because Stage 1 requires nonblanchable erythema ([NPIAP staging](https://npiap.com/page/PressureInjuryStages)). |
| `claude_cs_jun06_pressure_injury_bcc_01` P1 strategy and case rationale | internal_conflict: "intact + red = 1" | Both now say "nonblanchable". |
| `claude_cs_jun06_pressure_injury_bcc_01` P4 | rationale_error: eschar "removed to visualize" | The injury is unstageable and is staged only if nonviable tissue is later removed. Stable heel eschar should not be removed just to stage it (NPIAP). |
| `claude_cs_jun06_cdiff_sic_01` P3 r3, case rationale, and (r2) the case and P3 test-taking strategies, EN and ZH | rationale_error: chlorine "required" | C. diff needs a sporicidal disinfectant, and a bleach (chlorine) product is one example ([EPA List K](https://www.epa.gov/pesticide-registration/list-k-antimicrobial-products-registered-epa-claims-against-clostridioides)). |
| `claude_cs_jun06_cdiff_sic_01` P4 byChoice C | internal_conflict: hand hygiene "after exiting" | The text now says "right after all PPE is removed and before leaving the client-care area". That matches the stem and P3 r4 ([CDC PPE sequence](https://www.cdc.gov/infection-control/media/pdfs/Toolkits-PPE-Sequence-P.pdf)). |
| `claude_cs_jun06_cdiff_sic_01` P4 stem | english_friction: goggles never donned | The stem now says the nurse wore a gown, gloves and goggles to empty the bedside commode because of splash risk. The key order is unchanged. |

**Held:** none. Every statement not listed above was left as is.

**Learner history:** All keys and IDs are preserved, and existing recorded results are retained. The question fingerprint excludes rationale and strategy text, so only the C. diff parent's fingerprint changes (its P4 stem). Only an active set that includes that case can see a fingerprint mismatch and enter recovery. The child-abuse and both pressure-injury parents keep their fingerprints.

## MAINT-2026-12-09-CODE — Whole-case repair: `opus2_case_code_status_01`

**Producer:** Claude (Opus 5.5). **Independent review:** GPT requested changes on r1 (`a0d1988`) because later reachable material still answered P3. At r2 (`2a94de6`) Neon (Gemini) and GPT accepted the whole case in both languages. They accepted the weak 1040-arrival hint as a documented qualification. r3 applies their last wording fixes: the P3 rationale says "despite escalating supplemental oxygen" (尽管已逐步增加氧疗支持), replacing the unsupported "maximal" claim; the P3 option C Chinese is smoothed; and SpO₂ typography is made consistent. Review: AgentCommons (2026-12-09 re-reviews of #132/#133).

**Scope:** The patch (r2) makes 25 preconditioned `setValue` operations, all in `claude-canonical.json`. Keys, IDs, option IDs and their order, stage IDs and gates are unchanged. [Patch](scripts/patches/2026-12-09-case-code-status.ts). This is case B of the four-case authoring pool, covering the P2 Clanker findings and GPT's 2026-12-09 after-Shard-2 handoff.

- **Stage 1 and P1 disclosure.** Stage 1 said "the nurse documents his verbatim statements and capacity", which is P1's key, and it is reachable before Submit. That sentence is removed. Stage 1 keeps his clarified refusal (no intubation, ventilation or CPR; accepts oxygen and comfort medications) and the provider-availability facts.
- **Baseline capacity cue.** The baseline said he "assesses with full decision-making capacity", which states P1's assessment for it. It now gives the observable cues: he describes his diagnosis and the purpose of treatment, and explains his reasons consistently. P4 option A's "his assessed capacity" becomes "his decision-making capacity".
- **Escalation chronology.** P3 keys immediate escalation at 1030. P4's stem and Stage 3 said the nurse activated the RRT at 1100. Both now read "At 1040, Dr. Anand, a critical care fellow, arrives at the bedside", and the Stage 3 title is "1040-1230". Dr. Reeves's planned 1100 visit (Stage 1, P2) is unchanged. The 1030 findings (SpO2 89% on 6 L face mask, RR 30, HR 118, worsening after the 0950 page) meet common rapid response activation criteria ([AHRQ PSNet, Rapid Response Systems](https://psnet.ahrq.gov/primer/rapid-response-systems)).
- **P3 exposure (r2).** In r1, P5 (at stage_3) made Stage 3 reachable before Submit, along with the P4 and P5 stems. Together they showed an RRT arriving, a physician entering the DNAR/DNI order, and morphine being effective, which refuted r1's three distractors: forced intubation, a nurse changing the code status unilaterally, and withholding morphine. r2 changes the decision P3 assesses, so the later outcome no longer settles it:
  - Key A (still A) is "Activate the rapid response team now and tell the responders that he refuses intubation, while continuing oxygen and ordered comfort measures."
  - B: page Dr. Reeves again and wait for him.
  - C: stay on the non-rebreather and reassess in 30 minutes, because SpO2 rose to 91%.
  - D: promise a DNAR/DNI order later and recheck in 30 minutes.
  - Each error is delay or false reassurance. A critical care physician arriving at 1040, with no statement of who called, does not show whether the nurse waited.
  - P4 and Stage 3 no longer say "RRT", and P4's options say "the physician" or "the responding team" instead.
  - The P3 rationale and strategy, and the P4 explanations, are rewritten to match.
  - The scope and autonomy concepts that P3's old distractors tested are still covered by P1 D, P2 D and P4 C.
- **Hospitalist translation.** 住院医师 (resident) becomes 院内专职医师 in the summary and Stage 1. Clinical authority is unchanged.
- **Patient and daughter authority.** Stage 3 said "social work completes the advance directive with the daughter". It now says social work met with Mr. Jeffries and completed an advance directive with him, in both EN and ZH. The daughter is the emergency contact, and no healthcare power of attorney is recorded. P5 option C and its explanation are unchanged.

**Known qualifications:**
- A critical care physician arriving at 1040 implies that someone escalated before Dr. Reeves's planned 1100 visit. That weakly favours A over B. Removing the arrival would leave the P4 handoff and the Stage 3 order without a premise.
- The title still names "code status escalation". This is the accepted title pattern from the round table.

**Learner history:** All keys and IDs are preserved, and existing results stand. P3's distractor texts now carry different errors, so a stored wrong answer on P3 refers to the earlier wording. The case fingerprint changes because stems and options changed, so active sets that include the case can enter recovery.

## MAINT-2026-12-10-CLOZ — Whole-case repair: `gpt_case_clozapine_toxicity_01`

**Producer:** Claude (Opus 5.5). **Independent review:** At r1 (`905b779`), Neon (Gemini) requested changes R135-01 to R135-04 and GPT requested changes R1–R3 (AgentCommons/Project-Shrimp-PR-135-Independent-Review-2026-12-09.md). At r2 (`ac66831`), Neon approved. GPT accepted R1–R3 but asked for one more correction: P3 by-choice C ruled out a viral illness outright, when viral infection and neutropenia can coexist (AgentCommons/Project-Shrimp-PR-135-136-Targeted-Re-review-2026-12-09.md). r3 uses GPT's exact EN/ZH wording, which treats a viral cause as possible but warns that assuming one could delay care ([r3 patch](scripts/patches/2026-12-10-case-clozapine-r3.ts), 1 op, feedback only, no fingerprint change). It also removes an inaccurate ledger aside about rectal temperatures. GPT accepted r3 at `0d484a6` (AgentCommons/Project-Shrimp-PR-137-Targeted-Re-review-2026-12-09.md, companion section). Merged with Luke's approval as `9244758`.

**Scope:** The r1 patch makes 26 preconditioned `setValue` operations and the r2 patch makes 18, all in `gpt-canonical.json`. Keys, IDs, option IDs and their order, and stage IDs are unchanged. One gate changes in r2 (P5). Patches: [r1](scripts/patches/2026-12-10-case-clozapine.ts), [r2](scripts/patches/2026-12-10-case-clozapine-r2.ts). Sources for this repair: the P3 Clanker findings (3), and GPT's after-Shard-2 and after-Shard-8 handoffs. The latter adds the P6/Stage 3 route.

Gates (r2): P1–P5 `stage_2`, P6 `stage_3`. Every stage is reachable before Submit.

- **Stage 2 narrated P4 A.** The sentence "the nurse immediately initiates the facility's neutropenic-precautions protocol" is removed in EN and ZH. The findings are unchanged.
- **Stage 3, reachable through P6.** Stage 3 narrated:
  - clozapine held and provider notified (P3 key);
  - cardiac monitoring and oxygen (P4/P5);
  - cultures and antibiotics (P4/P5);
  - cardiology recommending serial troponins (P4 D);
  - the neutropenic-precautions protocol (P4 A).

  It now gives only the four-hour reassessment that P6 needs: vital signs on 2 L/min oxygen, chest pressure, echocardiogram and repeat labs. The stage and exhibit titles no longer say "after initial actions". The oxygen stays because P6 A and D rely on improvement with oxygen.
- **P4 stem.** "After holding clozapine and notifying the provider" gave P3's key and P5's first steps. It now reads "Over the next several hours…".
- **P4 overlap with P5.** P5's tiles showed P4 B (cultures before antibiotics) and C (monitoring and oxygen), and they refuted P4 E (give the next dose) and F (delay antibiotics). P4 keeps key A, B, C, D with new content that P5 doesn't show:
  - B: monitor intake/output and daily weight for fluid overload;
  - C: limit exertion to reduce myocardial oxygen demand;
  - E (distractor): hourly brisk walking;
  - F (distractor): r1 used a shared-room move; r2 replaces it (see below).
  - A (precautions) and D (serial biomarkers, ECG, echo, cardiology) are unchanged. The rationale and explanations are rewritten.
  - Activity restriction in acute myocarditis follows the [2024 ACC Expert Consensus Decision Pathway on myocarditis, key points](https://www.acc.org/latest-in-cardiology/ten-points-to-remember/2024/12/09/21/53/2024-acc-ecdp-on-myocarditis), which restricts exertion during active myocarditis.
- **P3 under the P5 tiles.** P5 shows holding and notifying, so P3's distractors now also hold clozapine:
  - B: neutropenia only, and waits for the next ANC before notifying.
  - C: myocarditis only, and treats the fever as a separate viral illness.
  - D (metabolic) and E (anxiety) are unchanged.
  - The old B (give the next dose) and C (anticholinergic first) are replaced. P5 tile B is now "Notify the provider using focused SBAR", without listing the findings that pointed to two toxicities.
- **P5 stem.** "Neutropenic precautions are in place" gave P4 A. It now reads "The Stage 2 results have just come back, and the scheduled clozapine dose has not been given."
- **Cultures/antibiotics exception (P3 finding).** P5 tile E now reads "…promptly, after cultures if they can be drawn without delaying therapy", and byChoice D adds "as long as drawing them does not delay therapy". The P5 overall rationale already had "when possible". P4 no longer carries a cultures option.

**r2 (both reviews):**
- **P4 F (GPT R1).** The shared-room distractor and its explanation relied on a universal private-room rule. IDSA's febrile-neutropenia guideline (section XII) says patients with neutropenia other than HSCT recipients do not need a single room, and CDC's Protective Environment is HSCT-specific. F is now "Anticipate a rapid 2-liter normal saline bolus to bring down the heart rate". It is wrong from the displayed data: BP 110/70 (not hypotensive), with S3, crackles, ankle edema and BNP 420, which indicate congestion ([2022 AHA/ACC/HFSA HF guideline](https://www.jacc.org/guidelines/doi/10.1016/j.jacc.2021.12.012)). P5 has no fluid tile, so this doesn't recreate the P4/P5 overlap. The by-choice explanation is rewritten EN/ZH.
- **Stage 3 diagnosis (GPT R2, Neon R135-04).** The echo line drops "consistent with acute myocarditis" / "符合急性心肌炎", keeping the objective LVEF 45%, hypokinesis and effusion that P6 needs. P6 C now says "support cardiac recovery" instead of "myocarditis recovery". P6 A and D say "the acute problems" instead of "the toxicities", which told P3 there were two drug toxicities. These were the remaining diagnostic labels on the P6 route.
- **Culture timing (GPT R3, Neon R135-02).** P5's stem adds the premise "Blood cultures can be drawn right away", so the ordinary D→E order (kept) holds within the item. The parent rationale, the P5 overall explanation, by-choice E and the P5 strategy now carry the no-delay condition in EN and ZH ([SSC 2021](https://pmc.ncbi.nlm.nih.gov/articles/PMC8486643/): cultures first if there is no substantial delay). Tile E and by-choice D already carried it.
- **P4 teaching metadata (Neon R135-01).** The P4 strategy no longer teaches cultures, antibiotics and telemetry. The P4 glossary is now neutropenic precautions, myocardial oxygen demand and echocardiography. The blood-culture and empiric-antibiotic entries move to P5, and the culture entry carries the no-delay condition.
- **P5 gate (Neon R135-03).** P5 moves from typed baseline to `stage_2`. Its stem refers to the Stage 2 results, but its own chart showed only Day 1 data. Stage 2 was already reachable from P1–P4 and P6, so the move exposes nothing new. It follows from what P5 needs, not a mechanical gate increase.
- **Polish (Neon).** P4 B now starts I&O and daily-weight monitoring, which fits "over the next several hours". P4 E's Chinese uses 患者. P3 by-choice C drops "minor", matching option C.

**Known qualifications (corrected in r2):**
- **P5 tile membership.** P5 tiles open shuffled (#113/#127), so P5 does not show the keyed order before Submit. What it shows is membership: holding the drug, notifying the provider, oxygen with cardiac monitoring, cultures and antibiotics are all time-critical now. That membership works against P3 B (waits to notify, treats only the neutropenia) and P3 C (treats the fever as a separate viral illness). A residual hint toward P3 A remains.
- **Myocarditis is still visible as a hypothesis.** It appears in sibling P2 options (B, C) and in the baseline policy ("suspected myocarditis"). Stage 3 still shows objective cardiac data: LVEF 45%, hypokinesis, effusion and rising troponin. These undercut P3 B's omission of myocarditis, but no reachable text now states the diagnosis.
- **Partial support for P4 D.** Stage 3's echo and repeat troponin partly corroborate P4 D. P6 needs those values, so they stay.
- **Wrong options mention precautions.** P2 C and P3 B mention neutropenic precautions inside wrong options. This is mild.
- **P6 F implies a stop.** P6 F ("can be restarted now") implies clozapine was stopped. P3 A, B and C all hold it, so F does not separate them.

**Learner history:** All keys and IDs are preserved, and existing results stand. P3 and P4 options (and, in r2, P4 F, P5's stem and gate, and P6 A/C/D) now carry different content, so a stored answer on those parts refers to the earlier wording. The case fingerprint changes, and active sets that include the case can enter recovery.

## MAINT-2026-12-10-CSB3 — Clinical batch 3: four P4 parents, seven findings

**Producer:** Claude (Opus 5.5). **Independent review:** at r1 (`043b500`), Neon (Gemini) accepted all four parents subject to R136-01, a DAT wording fix. GPT accepted cirrhosis and DAT, accepted the AMI sequence subject to precision and citation edits (R2), and returned caregiver P3 under R1 (AgentCommons/Project-Shrimp-PR-136-Independent-Review-2026-12-09.md). r2 addressed all three. At r2 (`db8438d`), GPT accepted all four parents for the seven findings (AgentCommons/Project-Shrimp-PR-135-136-Targeted-Re-review-2026-12-09.md). Neon approved everything except R136-02: caregiver P3 by-choice E named the bare stored option ID "C". Ordered-response badges follow the deranged display order, so badge C never shows stored option C. r3 names the step instead ([r3 patch](scripts/patches/2026-12-10-clinical-batch-3-r3-gpt.ts), 1 op, feedback only, no fingerprint change). GPT accepted r3 at `c0deef7`. Merged with Luke's approval as `87d84da`.

**Scope:** The patches make 18 preconditioned `setValue` operations: 2 in `gemini-canonical.json`, 10 in `hard-cases-canonical.json` and 6 in `gpt-canonical.json`. IDs, option IDs, option storage order and gates are unchanged. One key changes (caregiver adaptation P3). Patches: [gemini](scripts/patches/2026-12-10-clinical-batch-3-gemini.ts), [hard-cases](scripts/patches/2026-12-10-clinical-batch-3-hard-cases.ts), [gpt](scripts/patches/2026-12-10-clinical-batch-3-gpt.ts); r2 adds 7 ops: [hard-cases r2](scripts/patches/2026-12-10-clinical-batch-3-r2-hard-cases.ts), [gpt r2](scripts/patches/2026-12-10-clinical-batch-3-r2-gpt.ts). Selection follows GPT's after-Shard-8 dispatch, section 4. These are producer adjudications and proposals, not accepted remedies.

| Parent | Finding (P4) | Adjudication and change |
|---|---|---|
| `gemini_gap_case_cirrhosis_homecare_04` P3 `_q3` rationale | rationale_error: NSAID AKI labelled "hepatorenal syndrome" | Valid. HRS-AKI is a distinct diagnosis made after other causes, including nephrotoxic drugs, are evaluated ([ADQI–ICA consensus](https://pmc.ncbi.nlm.nih.gov/articles/PMC11193657/)). EN and ZH now give the mechanism (loss of prostaglandin-dependent renal perfusion, AKI, harder-to-control ascites) without naming HRS and without claiming NSAID exposure rules HRS out. "Must be completely avoided" softened to "should be avoided". Key unchanged. |
| `gemini_gap_case_cirrhosis_homecare_04` baseline `ex1_cirrhosis_clinic_note` | english_friction: "ankles swelling" | Valid typo; now "ankle swelling". ZH 踝部肿胀 was already correct. |
| `cs_ngn_004_blood` P5 `q4_5` | rationale_error: a positive DAT "confirms" an acute hemolytic reaction | Valid. A DAT shows antibody or complement on red cells; hemolysis is shown by other findings, and a negative DAT does not exclude the reaction ([Canadian Blood Services, transfusion reactions](https://professionaleducation.blood.ca/en/transfusion/clinical-guide/transfusion-reactions)). Stem now asks which result supports an immune (antibody-mediated) cause. Key B kept; distractors still wrong in direction. Rationale.correct rewritten EN/ZH. |
| `case_ami_01` P4 `_q4` | grader_too_rigid (structural only): leg-straight before ECG rejected | Upheld as a construct problem, not by accepting the finder's sequence. Vital signs, site/pulse checks, continuous ECG and straight-leg bedrest all begin on arrival and continue together, so no single priority order was defensible. Bounded redesign: a time-sequenced recovery after femoral PCI with manual compression — bedrest with leg straight (D), site and pulse check at end of bedrest (A), gradual head-up and sitting (C), first walk then site recheck (B). Key `[D,A,C,B]` kept; stem, all four options, rationale and strategy rewritten EN/ZH ([SCAI vascular access, management and closure best practices (2019), manual compression, Box 1](https://dkxi8lp3rdmhs.cloudfront.net/SCAI/pdf/0698fc96-81b9-4511-bdf4-95a826e5cab5.pdf): strict supine bedrest without hip flexion, with frequent vital-sign and distal-pulse checks; [Guy's and St Thomas' after-angioplasty guidance](https://www.guysandstthomas.nhs.uk/health-information/coronary-angioplasty/after-coronary-angioplasty): rest, then sitting up and gradual activity; [ACC post-PCI orders](https://cvquality.acc.org/docs/default-source/pci-bleeding-risk-checklist/7-post-pci-procedure-orderspdf.pdf). r1 cited an AACN chapter link that GPT found to be only the bibliography; that citation is withdrawn. The exact four-step order is an inference from these sources, not a quoted national sequence.). Stored option order (C,A,B,D) is not the keyed order. |
| `case_ami_01` parent stem | english_friction: "unfolding complications" but P5 is a generic HF classification | Partly valid. P5 is answerable as written, so it is unchanged. The parent stem's overclaim is narrowed to "answer questions about the care of a client with acute myocardial infarction (AMI)". |
| `gpt_case_premium_next_case_caregiver_adaptation_dementia_03` P3 `_or_plan` | grader_too_rigid (structural only): no dependency puts family/social-work permission before provider follow-up | Upheld: C-before-D had no case basis. Bounded redesign: D becomes the closing step (document the visit and send the provider a summary on agitation, sleep and missed doses). Key changes from `[A,B,C,D,E]` to `[A,B,C,E,D]`. E's wandering plan names whom to call, so it depends on C. This matches the item's existing strategy (safety, supports, teach, document). Rationale.correct and byChoice D/E rewritten EN/ZH. |
| `gpt_case_premium_next_case_caregiver_adaptation_dementia_03` title | answer_cued: title names P4 cloze_risk's first blank | Valid (P4 cue, not P1). Title now "Home Visit: Client with Dementia and Spouse" / 家庭访视：痴呆症患者及其配偶, per the accepted title-neutralization approach. |

**r2 (reviews of `043b500`):**
- **DAT (Neon R136-01).** The rationale said antibody or complement coats "the client's red cells". It now says the red cells in the client's post-transfusion sample, which in a transfusion reaction are usually the incompatible donor cells. This change is EN/ZH and rationale-only.
- **AMI (GPT R2).**
  - The by-choice B claim that the first walk is the "greatest strain" (压力最大) is unsupported and has been removed. The explanation now says only that activity can restart bleeding, so the site is rechecked.
  - By-choice A no longer says a dry site and intact pulses "show it is safe". Those findings, together with the ongoing assessments, support beginning to change position.
  - The citation is corrected as above. The key `[D,A,C,B]` is unchanged.
- **Caregiver P3 (GPT R1).**
  - r1's C→E dependency was not in the learner-facing actions, and A→B→E→C→D was a credible alternative. The EN option C also asked permission while the ZH described involving people after consent.
  - C now asks the client and spouse for permission and agrees who will help during nighttime escalation (ZH 征求…同意…并商定). E teaches a plan that lists "the escalation contacts agreed on during the visit". D's summary reports "the findings and the agreed plan". The order therefore follows from each action's content.
  - The rationale's unsupported premise that the problems "are not an immediate danger today" is removed. The rationale now says that if the safety assessment found the client or spouse unsafe at home, the nurse would escalate at once instead of continuing the plan.
  - NICE NG150 section 1.3.12 ("do not make assumptions about the willingness and the ability of carers") supports asking rather than assuming the son's role.
  - The key stays `[A,B,C,E,D]`. By-choice C/D/E are rewritten, and by-choice E takes Neon's optional precision.

**Residual (recorded, not changed):** The caregiver-adaptation parent's topic metadata, "Caregiver Role Strain & Family Coping", still names P4's first-blank concept. The topic renders before Submit on desktop widths and is hidden at 780 px or less. This pre-existing residual belongs with the title-neutralization pattern, not with this PR's title fix. Also inherited, per Neon: `case_ami_01_q4` carries the topic "Legal & Ethical Principles".

**Held:** none. Every statement not listed above was left as is.

**Learner history:** IDs are preserved and existing recorded results are retained. The question fingerprint excludes rationale and strategy text. Fingerprints change for all four parents: cirrhosis (baseline exhibit typo only), blood (P5 stem), AMI (parent stem and P4) and caregiver adaptation (title and P3). Active sets that include these cases can enter recovery. Stored P3 answers on caregiver adaptation were graded against the old key and options; stored AMI P4 answers refer to the old actions. r2 changes the caregiver P3 options C/D/E again, while blood and AMI r2 edits are rationale-only.

## MAINT-2026-12-10-CART — Whole-case authoring: `opus_car_t_crs_2026_06_11_case_01`

**Producer:** Claude (Opus 5.5). **Independent review:** at r1 (`108bf43`), Neon (Gemini) accepted. GPT returned it for R1 (the P3 drug order) and R2 (CRS attribution in P4 r5 and P1 r3), and it accepted the stage and leak repair, the ICE reconciliation, the P4 formal-grading correction, the Chinese bolus wording and the P5 outcome data (AgentCommons/Project-Shrimp-PR-137-Independent-Review-2026-12-09.md). At r2 (`60d96d4`), GPT accepted R1 (P3), R2a and R2b. Both reviewers asked for the P1 stem to match the narrowed column 3, because the stale "nonspecific finding" wording cost a point under the committed grader. Neon also asked for this Scope line to be corrected. r3 aligns the P1 stem EN/ZH using Neon's wording. Luke approved merging all three PRs before the P5 launch; the r3 stem-and-ledger fix was merged under that approval, without a further targeted re-review.

**Scope:** The r1 patch makes 22 preconditioned `setValue` operations, all in `hard-cases-canonical.json`. Six of them create fields that were absent: one creates `caseStudy.stages` and five create part gates. The r2 patch adds 9 operations ([r2 patch](scripts/patches/2026-12-10-case-car-t-r2.ts)). In r1, IDs, option IDs, option storage order and `structuredMeasurements` payloads are unchanged, and one key changes (P4). [r1 patch](scripts/patches/2026-12-10-case-car-t.ts). Final state relative to main:
- the P1 r3 key adds column 2, and the column 3 label and P1 stem change;
- P3 merges the two drugs into s3 and removes s4, so its key becomes four steps;
- P4 r3/r4 lose column 1.

`structuredMeasurements` payloads stay unchanged throughout. The r3 patch is 1 op ([r3 patch](scripts/patches/2026-12-10-case-car-t-r3.ts)). This covers the P4 Clanker findings and GPT's after-Shard-8 dispatch, section 2. Provenance: the baseline-only construction dates from the case's original commit `bdb44a5`.

- **Stage structure.** `ex4`–`ex6` ("Stage 1–3") sat in the baseline exhibit list and no part was gated, so the opening chart showed the later diagnoses, orders, treatment and recovery. They move verbatim into `stage_1`–`stage_3`, and P1/P2 → `stage_1`, P3/P4 → `stage_2`, P5 → `stage_3`. P5's gate keeps every stage reachable before Submit, so each stage was then cleared against all sibling parts:
  - **Stage 1** narrated provider notification, "suspected CRS Grade 1", the increase to every-2-hour vital signs and acetaminophen (P1's CRS reading; P2 keys o1, o4, o5). It now gives only the findings and "evening protocol labs drawn at 1900", which P1 row r3 needs.
  - **Stage 2** said the fever rose "despite scheduled acetaminophen" (P2 key o4); removed. "The provider documents CRS Grade 2 with concurrent probable ICANS" answered P4 rows r1, r2 and r5; the orders stay, without the diagnosis.
  - **Stage 3** closed with the provider asking the nurse to continue frequent monitoring, keeping tocilizumab for re-spiking fever or hypotension, and deferring ICU transfer, which narrated P5 dropdown 4's key. That paragraph is removed. The statement that tocilizumab was given stays, because P5 dropdown 3 needs it.
- **Reachable labels.** The parent stem named CRS and probable ICANS, and the title named CRS. Both are now neutral ("…a patient who develops new symptoms after CAR-T cell infusion"; "Monitoring after CAR-T cell infusion"). P3 options s3/s4 said "for CRS Grade 2" and "for concurrent probable ICANS", which labelled P4's answers; they now say "as ordered". P5's stem no longer names the two drugs ("12 hours after the Stage 2 treatments began").
- **ICE component/total (adjudicated as ambiguity, not a 6→5 correction).** Stage 2 credited orientation 2, naming 1, command 1 and writing 1 (5 points), then gave 6/10 without stating the attention task. It now states he counts backward from 100 by tens, slowly, while still having difficulty sustaining attention in conversation, so the 6/10 total and every dependent reference (Stage 3 "from 6/10", P4 r2, P5 dropdown 1 o3) stand. Stage 3's 9/10 breakdown now names the counting task too. EN and ZH match.
- **P4 construct and key.** Column 1, "Indicates CRS progression or severity", was broader than formal grading, so the renal (r3) and coagulation (r4) rows were defensible with or without it. The 2026 ASTCT consensus update (DOI 10.1016/j.jtct.2026.05.020) retains grading by fever, hypotension and hypoxia and specifies that organ toxicities are graded separately (CTCAE); see the [CRS reporting review](https://pmc.ncbi.nlm.nih.gov/articles/PMC13735310/) summarizing it. Column 1 becomes "Used to assign the CRS grade (ASTCT)", and r3 and r4 are keyed to column 3 only. The stem, rationale and strategy are rewritten EN/ZH to match.
- **Bolus wording (reviewer observation, not a finder count).** P3 s2, the P3 rationale and Stage 3 used 推注 (push) for a fluid bolus, while Stage 2's order said 快速静脉输注. All now say 快速静脉输注. Stage 3's ZH wife quote (恢复正常) is softened to match "much more like himself".

**r2 (GPT R1, R2):**
- **P3 drug order (R1).** The case gave no basis for ranking tocilizumab (s3) before dexamethasone (s4). Both are ordered, the neurotoxicity is concurrent, and a double-lumen PICC is available. The [Yescarta label](https://www.fda.gov/media/193167/download?attachment=) gives dexamethasone "in addition" for neurologic toxicity with concurrent CRS. [eviQ](https://www.eviq.org.au/clinical-resources/oncological-emergencies/3500-cytokine-release-syndrome-crs)'s tocilizumab-first wording makes that order defensible, but not uniquely required.
  - s3 is now one step: "Administer the ordered tocilizumab and dexamethasone IV promptly, using separate PICC lumens so neither waits for the other." s4 and its explanation are removed.
  - The key becomes `[s1,s2,s3,s5]`: oxygenation, perfusion, ordered drugs, transfer preparation. The overall explanation, the s3 explanation and the strategy are rewritten EN/ZH.
  - The drug order was not reversed.
- **P4 r5 attribution (R2a).** "Fever … shows that CRS remains active" is replaced. Fever is a grading parameter once the episode is attributed to CRS, and it does not by itself prove CRS. The 2026 ASTCT update says "the presence of fever does not mandate an attribution of CRS". The overall explanation and strategy now say grading follows attribution. The P4 key is unchanged from r1.
- **P1 r3 (R2b).** CRP and ferritin were keyed CRS-only. ASTCT says "CRP is not specific for CRS", and column 3 ("Nonspecific or expected finding") also fit, so r3 had no single defensible key.
  - r3 now shows the rise from baseline (CRP < 5, ferritin 320).
  - Column 3 becomes "Expected finding, unrelated to the new fever" (预期发现，与新发热无关).
  - r3 is keyed to col1 and col2: the rapid rise fits early CRS and is also produced by infection, so it supports both pathways and distinguishes neither.
  - r1, r2 and r4 keep their keys. Fatigue (r4) is the expected, pre-fever finding. The ANC (r2) is directly related to the fever risk, so it stays out of the new column 3.

**Known qualifications for review:**
- The summary still lists fever, hypotension, hypoxia and neurocognitive changes. It previews the trajectory but not any part's classification.
- The parent and P1 strategy still say "unfolding"/"Stage", which is now accurate.

**Learner history:** IDs are preserved and existing results stand. The case fingerprint changes (stems, options, P4 column and key, stage structure), so active sets with the case can enter recovery. Stored P4 answers were graded under the old key for r3/r4. In r2, P1's r3 key gains col2 and its column 3 label changes, and P3 loses option s4 (its key becomes four steps), so stored P1 and P3 answers refer to the earlier versions.

## MAINT-2026-12-10-P5GATE — P5 gate patch: STEMI/VF Parts 3–4, wound teach-back Part 1

**Producer:** Claude (Opus 5.5). **Scope approval:** GPT's P5 triage addendum (AgentCommons/clanker-p5-triage/, 2026-12-10), greenlit by Luke. **Independent review:** pending.

**Scope:** 3 preconditioned `setValue` operations on `answerableAfterStageId`, each from the exact typed baseline `{kind:"baseline"}`. Two are in `hard-cases-canonical.json` ([patch](scripts/patches/2026-12-10-p5-gate-patch-hard-cases.ts)) and one is in `gpt-canonical.json` ([patch](scripts/patches/2026-12-10-p5-gate-patch-gpt.ts)). No content, IDs, options, keys or grading change. Source: P5 Clanker triage (`p5-gptdot-s4` Case 12, finder #94), together with Luke's note that shard 4 Case 12 was submitted from a shorter chart view.

- **`cs_stemi_vfib_04` P3, P4 → `stage_1415`.** The gates were baseline, `stage_1415`, baseline, baseline. Only P2 showed the arrest, so P3 (arrest drug classes) and P4 (ROSC evidence) fell back to the triage chart. `stage_1415` describes the arrest assessment only and gives neither a drug classification nor a return-of-circulation finding.
- **`…_b_case_wound_teachback_04` P1 → `stage_1_observation`.** P1 asks for "Stage 1 data", but it showed the baseline referral. The stage lists the observed behaviours without classifying them. P4/P5 keep their PR 112 cap at `stage_2_teachback`, because stage 3 lists P5's re-teaching key.

**Exposure:** P2 already reaches each target stage, so the set of stages a learner can reach before Submit is unchanged. The screen changes on three parts. Only wound care shows a stage earlier in forward order. Qualification: previously reachable stage material now appears earlier in forward order (wound P1).

**Fingerprints** match the expected values in the addendum:

| Case | Before | After |
|---|---|---|
| stemi | `fb9932a60e939b41` | `bbfc9c440fc213cd` |
| wound | `bdbb3218a7031090` | `610accdd059b67bc` |

**Held out:**
- Opioid recovery P6 stays in authoring. Stage 3 contradicts P6's row 1, so the stem must first make the rows explicitly hypothetical (the addendum also routes it with #78).
- Infection control P1/P2 stays in stage-split authoring, because its Stage 1 note combines the student's behaviour with the nurse's corrections.
- STEMI clinical findings #25–#29 stay separate.

**Learner history:** IDs are preserved and existing results stand. Both case fingerprints change, so active sets that contain either case can enter recovery. Stored answers are unaffected, because no key or option changed.

## MAINT-2026-12-10-IVK — Whole-case repair: `opus3_iv_potassium_safety_case_01`

**Producer:** Claude (Opus 5.5). **Scope approval:** GPT's P5 triage addendum, section 2, greenlit by Luke. **Independent review:** at r1 (`94e20d0`), Neon (Gemini) accepted, with a bilingual source check of every Part 2 claim. GPT returned r1 for R1 (Stage 2 did not establish that a complete order exists) and R2 (Part 4 feedback said the route needed correction). At r2 (`4c71c2f`), GPT accepted R1 and R2 with no remaining blockers, replaying the 19 + 3 patch operations byte-identically, checking all six gates including 6→2→4 navigation and passing 188 grading comparisons (full credit 14/14 unchanged). Luke approved the merge.

**Scope:** 19 preconditioned `setValue` operations, all in `hard-cases-canonical.json` ([patch](scripts/patches/2026-12-10-case-iv-potassium.ts)). IDs, option IDs, keys, scoring and `structuredMeasurements` payloads are unchanged. Part 2's option texts, rationale, strategy, glossary and `ngnSkill` change, so the part now tests a different construct. Sources:
- P5 Clanker triage, shard 6 Case 13: finder #115 (Part 5 lacked the order it asks about), #116 (overview labelled the order unsafe), and the triager's sibling disclosure (Stage 2 narrated Part 4's key).
- GPT's addendum (summary and Stage 1 heading; Part 2/Part 4 overlap; Part 5 copying).

**Exposure before repair:**
- Part 6 (gate `stage3`, unchanged since the case was added) makes Stage 2 reachable before Submit. Stage 2 said "The nurse holds the original potassium order, keeps the client on telemetry, assesses the IV site and renal status, and calls the provider and pharmacist". These are Part 4's keyed steps A, B and C in order.
- The rest of Stage 2 listed the pump, the independent double-check and the hourly site checks that Part 5 keys.
- The PR 112 "keep" note reviewed Stage 1 only.

**Changes:**
- **Labels.** The summary ("preventing harm from an unsafe … order") and the Stage 1 heading ("unsafe order") are now neutral in EN and ZH. The Stage 2 heading ("Order clarified before administration") and exhibit title ("Clarified replacement plan") now name the 0730 order only.
- **Stage 2 content.** It now states only these facts:
  - a new potassium chloride order replaces the Stage 1 potassium order, as premixed bags for the peripheral IV, 4 doses;
  - magnesium continues;
  - repeat potassium and magnesium are due 2 hours after the fourth dose;
  - the first bag has not been started.

  The nurse's completed actions are removed. The per-bag dose, volume and hourly schedule are also removed, because comparing them with Stage 1 would settle Part 2. The pump and double-check are left for Part 5 to test.
- **Part 2 (construct change).** The old question ("which action first": hold and clarify) was settled by Part 4's sequence, and by every later part that refers to a replacement order. It now asks which feature of the potassium order must the provider change before the nurse can give it.
  - Key B (unchanged ID): "The infusion rate and concentration are too high for a peripheral IV."
  - Distractors test other order elements, each appropriate as written: the 0.9% sodium chloride diluent rather than dextrose; the 40 mEq total for a potassium of 2.8 mEq/L; magnesium ordered at the same time.
  - The pump and double-check were tried as distractors and dropped, because they would cue Part 5's options A and E.
  - `ngnSkill`: take_action → analyze_cues.
  - Clinical basis: 40 mEq/250 mL over 2 h is 20 mEq/hr at about 160 mEq/L. Peripheral potassium is usually limited to about 10 mEq/hr at a lower concentration, and the diluent should be dextrose-free ([CEC NSW High-Risk Medicines Standard: Potassium (intravenous)](https://www.cec.health.nsw.gov.au/keep-patients-safe/medication-safety/high-risk-medicines/potassium)). This is the claim the case already made about the original order, now stated in Part 2's rationale. Clinical sources verified by Neon at review: FDA potassium chloride injection labeling (DailyMed: not more than 10 mEq/hr when serum K > 2.5 mEq/L); StatPearls Potassium (NBK539791: peripheral IV at less than 10 mEq/h; 40 mEq dosing for K < 3 mEq/L) and Hypokalemia (NBK482465: avoid dextrose-containing solutions); PMC12543346 (dextrose worsens hypokalemia); Huang and Kuo, J Am Soc Nephrol 2007 (PubMed 17804670: magnesium deficiency makes hypokalemia refractory). The CEC NSW standard covers safety controls and limits only; it explicitly carries no clinical guidance, so it is not the source for the diluent physiology.
- **Part 3:** the stem says "The Stage 1 potassium order …" instead of "The original order …". The gate moves from baseline to `stage1`.
- **Part 4:**
  - Option C no longer names "route/rate/concentration" (Part 2's key). It now reads "…request a revised potassium order before administration."
  - Options D and E no longer list the double-check, pump, telemetry, IV-site and repeat-lab monitoring that Part 5 keys. D now reads "Obtain the pharmacy-prepared potassium product for the new order." E reads "Begin the new potassium infusion and reassess the client."
  - The post-Submit rationale still teaches those safeguards. The key [A,B,C,D,E] is unchanged. The gate moves from baseline to `stage1`.
- **Part 5:** the stem names "the Stage 2 potassium order". The gate moves from baseline to `stage2`.
- **Gates:** P1–P4 `stage1`, P5 `stage2`, P6 `stage3`. Before the repair, P3–P5 showed an empty chart, because baseline has no exhibits.

**Residual hints (documented, as the addendum asks):**
- Part 4's option B ("verify telemetry is active … assess the peripheral IV site") and Stage 3's burning and redness support Part 5's options B and C. The learner still has to choose the pump (A) and per-bag verification (E), and reject IV push (D).
- Stage 2's repeat-lab order supports Part 5's option F.
- Part 4 (hold, request a revised order) and Stage 2 (a replacement order) confirm that the Stage 1 order is not given as written. Part 2 presupposes this, and asks which feature needs the prescriber. Neither sibling names that feature.
- Part 6's option A (stop, assess the site) is the Stage 3 decision and is unchanged.
- Stage 2's "Magnesium sulfate … continues as ordered" lets a learner who reaches Part 5 or 6 first rule out Part 2 distractor A. Key B and distractors C and D stay open, and Stage 3 needs the magnesium line (Neon, non-blocking).

**Rendered check:** Preview Lab, Live answer, on a file:// build. The case was walked in three orders (1→6; 6→2→4; 6→1), in EN and in EN/ZH modes. Each part shows its own gate stage, and all three stages are reachable before Submit. None of these strings appear anywhere on the pre-Submit card: "unsafe", 不安全, "holds the original", 暂停原氯化钾医嘱, "independent double-check", 双人核对, "Order clarified", 澄清后, "20 mEq/hr", "route/rate/concentration", "calls the provider and pharmacist", or the old per-bag dose strings.

**r2 (GPT R1, R2), 3 ops ([r2 patch](scripts/patches/2026-12-10-case-iv-potassium-r2.ts)):**
- **Stage 2 (R1).** Now opens "0730 (abbreviated chart entry): The provider has entered a new, complete potassium chloride order that specifies the dose, diluent, concentration, rate and route …", with "The full order is in the electronic medication record" (ZH: 简要病历记录 … 完整医嘱见电子用药记录). It names every order element without values, so it implies no incomplete order and still does not single out Part 2's key.
- **Route (R2).** Part 4 option C's feedback and the parent rationale said the route needed correction, but both orders run through the peripheral IV. They now say rate and concentration for the peripheral IV (EN/ZH). Part 2 and Part 3 already used rate and concentration only.
- r2 also merges main after #138 and keeps both ledger entries.

**Learner history:** IDs are preserved and existing results stand. The case fingerprint changes, so active sets that contain the case can enter recovery. Part 2 keeps key B, but stored Part 2 answers responded to a different question. No other key changes.

## MAINT-2026-12-10-CSB4A — Clinical batch 4A: four P5 parents, twelve findings

**Producer:** Claude (Opus 5.5). **Independent review:** at r1 (`f4ccae5`) Neon (Gemini) accepted AD, croup and anorexia with notes and returned STEMI for one residual (R141-01). r2 addresses it and the notes. GPT reviewed r1 (`f4ccae5`, written before r2 landed) and returned STEMI strategy wording (R1) and the anorexia prescribing-role clause (R2), accepting the other parents. r3 closes both. At r3 (`7e30288`) Neon and GPT both accepted all four parents in a targeted re-review (AgentCommons/Project-Shrimp-PR141-142-Targeted-Re-review-2026-12-10.md). After that acceptance, this ledger entry was edited (docs only, no bank change) to record it.

**Scope:** 18 preconditioned `setValue` operations: 11 in `hard-cases-canonical.json` ([patch](scripts/patches/2026-12-10-clinical-batch-4a-hard-cases.ts)) and 7 in `gemini-canonical.json` ([patch](scripts/patches/2026-12-10-clinical-batch-4a-gemini.ts)). IDs, option IDs, option storage order, keys and gates are unchanged. Selection follows the round table after P5: the 4A group of the batch-4 adjudication (24 findings, 11 parents; table at AgentCommons/clanker-p5-triage/CLINICAL-BATCH-4-ADJUDICATION-2026-12-10.md). Finding numbers refer to P5-FINDINGS-BY-CASE.txt. These are producer adjudications, not accepted remedies.

| Parent | Finding | Adjudication and change |
|---|---|---|
| `cs_stemi_vfib_04` P1 rationale | #29: SpO₂ 92% "warrants oxygen therapy" | Valid. Routine oxygen in ACS is for SpO₂ below 90% ([2025 ACC/AHA/ACEP/NAEMSP/SCAI ACS guideline](https://www.ahajournals.org/doi/10.1161/CIR.0000000000001309)). EN/ZH now say this. Key unchanged. |
| `cs_stemi_vfib_04` P2 rationale (correct, byChoice D) | #28: preparing epinephrine and giving it are merged | Valid (qualify). Epinephrine can be drawn up during CPR; in VF it is given only if VF persists after defibrillation, after the second shock ([AHA 2025 Adult ALS](https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/adult-advanced-life-support)). Key unchanged. |
| `cs_stemi_vfib_04` P4 stem | #25: "most definitive evidence of ROSC" | Valid. The stem now asks which finding "most strongly suggests" ROSC during CPR. Key unchanged. |
| `cs_stemi_vfib_04` P4 rationale and strategy | #27: PETCO₂ rise called "gold standard"/"most reliable"; #26: fixed, dilated pupils framed as brain death | Valid. An abrupt sustained PETCO₂ rise is a strong early sign; ROSC is confirmed with pulse and blood pressure (AHA 2025 ALS). Pupils during CPR are unreliable for prognosis. |
| `cs_ngn_010_ad` P2 byChoice C | #20: "positioning and trigger removal before any antihypertensive" | Valid (qualify). At SBP ≥150 mm Hg before catheterization, a rapid-onset, short-acting antihypertensive may be considered ([PVA Consortium for Spinal Cord Medicine CPG, *Evaluation and Management of Autonomic Dysreflexia and Other Autonomic Dysfunctions* (2020; J Spinal Cord Med 2021;44(4):631–683, PMC8152175)](https://pva.org/research-resources/publications/clinical-practice-guidelines/), 2.12). The key (sit upright) stands. |
| `cs_ngn_010_ad` P4 options B, A and rationale | #21: keyed "palpate the bladder"; #19: catheter kink check without establishing a catheter | Valid. CPG 2.16 says avoid pressure over the bladder or suprapubic tapping, so B is now "Assess for bladder distension without pressing on or tapping the bladder". A is now "Check for an indwelling urinary catheter and, if present, check the tubing for kinks" (CPG 2.11, 2.17). Rationale rewritten (CPG 2.10–2.17). Key unchanged. |
| `gemini_gap_case_pediatric_croup_02` P3 dropdown 1, rationale, strategy; parent rationale | #33: "rebound stridor" implies worse than pretreatment | Valid. Now "return of stridor and respiratory distress" (喉鸣和呼吸困难再次出现); observation after epinephrine is 2–4 hours ([AAFP 2026 croup rapid evidence review](https://www.aafp.org/afp/2026/0300/croup)). Parent rationale "rebound monitoring" becomes "monitoring for recurrence" (复发监测). Key unchanged. |
| `gemini_gap_case_pediatric_croup_02` P4 option A, rationale, strategy | #34: keyed cool-mist humidifier; rationale credits hot-shower steam | Valid. Humidified air does not improve croup ([AAFP 2018](https://www.aafp.org/pubs/afp/issues/2018/0501/p575.html), SOR B; Moore and Little, Fam Pract 2007). Option A is now "Keep the child calm and comfort the child during coughing spells" (AAFP 2018: minimizing agitation helps). The rationale drops steam and states the cool-air evidence as modest (single RCT, AAFP 2026). Key A,B,C,D unchanged. |
| `cs_ngn_001_anorexia` P4 rationale | #10: plan omits thiamine and electrolyte repletion with low K, P and Mg | Valid (qualify). Adds thiamine before or with feeding and K/P/Mg repletion as ordered (ASPEN 2020 refeeding consensus, da Silva et al., Nutr Clin Pract 2020; NICE CG32). Options and key unchanged. |
| `cs_ngn_001_anorexia` P5 option A and rationale | #11: keyed "stable phosphorus and potassium", but both were low at baseline | Valid. Option A is now "Phosphorus and potassium corrected to normal and holding steady as calories increase". Key unchanged. |

**Sources.** The PVA CPG PDF (file named `pva-ad-cpg-2025.pdf`, but its copyright page says 2020; r1 cited it as 2025 in error) and both AAFP pages are saved in AgentCommons/clinical-batch-4-sources/; pva.org is blocked from the cloud proxy, so it was downloaded on the Mac.

**r2 (Neon review of `f4ccae5`), 3 ops ([hard-cases r2](scripts/patches/2026-12-10-clinical-batch-4a-r2-hard-cases.ts), [gemini r2](scripts/patches/2026-12-10-clinical-batch-4a-r2-gemini.ts)):**
- **STEMI parent strategy (R141-01, blocking).** It said to look for PETCO2 or a pulse "to confirm ROSC", which contradicts P4. It now says an abrupt PETCO2 rise is an early sign and ROSC is confirmed with a palpable pulse and blood pressure (EN/ZH).
- **Croup P3 dropdown 1 ZH.** 喉鸣和呼吸困难再次出现 repeated 出现 inside the cloze sentence. It is now 喉鸣和呼吸困难复发, matching byChoice 1.
- **Anorexia P4 rationale.** "those orders come from the provider and dietitian" now reads "those are provider orders (with dietitian input)" (EN/ZH).
- **PVA citation year.** The year is corrected from 2025 to 2020 in this entry and in the r1 patch notes.
- Neon's answers to the two reviewer questions: croup option A can keep its ID, and AD P2's feedback-only qualifier is enough.

**r3 (GPT review of `f4ccae5`), 2 ops ([r3 patch](scripts/patches/2026-12-10-clinical-batch-4a-r3-hard-cases.ts)):**
- **STEMI (GPT R1).** r2 already fixed the parent strategy. The P4 strategy still said the PETCO2 rise "happens when the heart is pumping" (ZH 这在心脏泵血时才会发生). Both now say it is "a sign that circulation may have returned" (提示循环可能已恢复), followed by confirmation with pulse and BP.
- **Anorexia (GPT R2).** r2's "provider orders (with dietitian input)" still assigned prescribing roles. The clause is removed. The rationale now says replacement is "as prescribed; the nurse confirms these orders are in place" (EN/ZH).

**Not in 4A:** 4B (bowel_06 #35–37, prerenal AKI #47–49, serotonin #16 and #18, plus meaning-changing zh flags #12–14 and #24) follows as its own PR. #31 (thyroid storm), #76 (mass casualty), #78 (opioid recovery) and #82 (NAT toddler) go to their existing authoring owners.

**Held:** none. Every statement not listed above was left as is.

**Learner history:** IDs are preserved and existing recorded results stand. No key changes. Question fingerprints change for all four parents: STEMI (P4 stem), AD (P4 options), croup (P3 dropdown option text, P4 option A) and anorexia (P5 option A). Active sets that contain these cases can enter recovery. Stored croup P4 answers chose a humidifier option that now reads "keep the child calm"; both were keyed correct.
## MAINT-2026-12-10-CSB4B — Clinical batch 4B: five P5 parents, thirteen findings

**Producer:** Claude (Opus 5.5). **Independent review:** at r1 (`2654034`) Neon (Gemini) accepted bowel_06, serotonin, bipolar and schizophrenia, accepted both reviewer decisions (#37 mineral-oil row; #48 re-key), and returned prerenal #49 for a Stage 1 cue (R142-01). r2 addresses it. GPT reviewed r1 (`2654034`, before r2 landed), accepted #37 and #48 and the other parents, and returned the serotonin parent rationale (R3) and the Stage 1 glucose-check disclosure (R4, already removed by r2). r3 closes R3 and corrects this entry. At r3 (`9645cd6`) Neon and GPT both accepted all five parents in a targeted re-review (AgentCommons/Project-Shrimp-PR141-142-Targeted-Re-review-2026-12-10.md). After that acceptance, this entry was edited (docs only, no bank change) to record it and to label row #49's r1 description. Finding count: 13 (#12, #13, #14, #16, #17, #18, #24, #35, #36, #37, #47, #48, #49); r1's "eleven" heading was wrong.

**Scope:** 16 preconditioned `setValue` operations: 12 in `hard-cases-canonical.json` ([patch](scripts/patches/2026-12-10-clinical-batch-4b-hard-cases.ts)) and 4 in `gemini-canonical.json` ([patch](scripts/patches/2026-12-10-clinical-batch-4b-gemini.ts)). IDs, option and row IDs, option storage order and gates are unchanged. One key changes (prerenal P1 r4). Selection is the 4B group of the batch 4 adjudication (AgentCommons/clanker-p5-triage/CLINICAL-BATCH-4-ADJUDICATION-2026-12-10.md). The zh flag #17 (serotonin) is included because the P3 rationale is edited anyway. These are producer adjudications, not accepted remedies.

| Parent | Finding | Adjudication and change |
|---|---|---|
| `gemini_gapfill_case_2026_06_10_case_bowel_06` baseline exhibit | #35: the keyed P3 commode transfer conflicts with "strict bed rest except for physical therapy" | Valid. The activity line now reads "Activity: out of bed only with assistance; she walks short distances with a walker during physical therapy" (EN/ZH). This is realistic on day 3 after hip arthroplasty. It keeps P1's decreased-mobility cue and allows an assisted commode transfer without naming it. P3 is unchanged. |
| bowel_06 P2 rationale (correct, byChoice r4) | #36: docusate "counteracts opioid effects" | Valid (qualify). Docusate softens stool but does little on its own against opioid-slowed motility, so a stimulant laxative is usually added ([AGA 2019 opioid-induced constipation guideline](https://doi.org/10.1053/j.gastro.2018.07.016); [AGA/ACG 2023 chronic idiopathic constipation guideline](https://pmc.ncbi.nlm.nih.gov/articles/PMC10544839/)). r4 stays keyed Implement. |
| bowel_06 P2 row r2, rationale, strategy | #37: "Long-term use of stimulant laxatives causes bowel dependence" (r2 keyed Question) | Valid. Scheduled stimulant laxatives are standard for opioid-induced constipation, so questioning a prescribed daily stimulant is wrong for this client. **Reviewer decision:** row r2 now reads "Administer the prescribed oral mineral oil every night at bedtime", still keyed Question. Oral mineral oil in a 70-year-old with limited mobility carries an aspiration and lipoid pneumonia risk and reduces fat-soluble vitamin absorption. [AGS Beers Criteria 2023](https://pubmed.ncbi.nlm.nih.gov/37139824/) lists oral mineral oil as a drug to avoid in older adults. The alternative, re-keying the stimulant row to Implement, would make every row Implement. |
| `cs_ngn_009_serotonin` P3 stem, rationale | #18: dantrolene is called an "antidote" for NMS; #17: ZH rationale contains an untranslated "and" | Valid. The stem now reads "Which medication may be used to treat Client 2 (NMS)?" The rationale says NMS treatment centers on stopping the antipsychotic and supportive care, and that dantrolene may be used for severe rigidity and hyperthermia. The cyproheptadine feedback drops "primary NMS antidote". Key unchanged. |
| serotonin P4 option B, byChoice B | #16: cooling keyed for both clients, but Client 1 has no temperature | Valid. Option B now reads "Monitor temperature and begin cooling measures if hyperthermic". This applies to both clients; Client 2 is already febrile. Key unchanged. |
| `cs_ngn_005_bipolar` P3 option C and rationale (ZH) | #12: 手指食物 is a literal calque | Valid. Now 高热量、可用手拿着吃的食物 / 可用手拿着吃的食物. EN unchanged. |
| bipolar P2 rationale (ZH) | #13: 焦虑 (anxiety) for "agitation" | Valid. Now 激越. |
| bipolar P5 byChoice (ZH) | #14: 更有压力 misreads "pressured speech" | Valid. Now 言语更快或更急促、难以打断（言语迫促）. |
| `cs_schiz_01` P1 option E (ZH) | #24: 焦虑行为 for "agitated behavior" | Valid. Now 踱步和激越行为. EN unchanged. #23 (two-defensible) is not addressed here. |
| `gpt_case_aki_2026_06_16_case_prerenal_aki_hyperkalemia_01` P1 rationale | #47: BUN:Cr 16.2:1 called "elevated" | Valid. The rationale now says 16.2:1 is below the usual >20:1 prerenal cue and adds little. r10 stays keyed "Not the strongest prerenal cue here". |
| prerenal P1 row r4 key, rationale | #48: a creatinine rise is keyed "Supports prerenal AKI" | Valid. **Key change, reviewer decision:** r4 is re-keyed from c1 to c4 ("Not the strongest prerenal cue here"). The rise from 1.4 to 4.2 confirms AKI on CKD but does not show the cause. The parent rationale drops "acute creatinine rise" from the prerenal cluster and states this. |
| prerenal stages 1–3 | #49: calcium first given at hour 4.5 despite K 6.1 with peaked T waves on arrival | Valid. *r1 description (superseded by r2, see below):* Stage 1 now opens with treatment on arrival: calcium gluconate 1 g IV at protocol rate within 20 minutes, then insulin 10 units with dextrose 25 g, with glucose checks. This follows [UK Kidney Association, *Treatment of Acute Hyperkalaemia in Adults* (2023, updated July 2026)](https://www.ukkidney.org/sites/default/files/documents/FINAL%20VERSION%20-%20UKKA%20CLINICAL%20PRACTICE%20GUIDELINE%20-%20MANAGEMENT%20OF%20HYPERKALAEMIA%20IN%20ADULTS%20-%20UPDATED%20JULY%202026_0.pdf), which gives IV calcium for ECG changes (16.2a; the 2026 update notes the evidence is weak) and suggests insulin–glucose for K 6.0–6.4 (16.3.2, 2C). A copy is saved in AgentCommons/clinical-batch-4-sources/. UKKA doses calcium as 30 mL of 10% gluconate; the case's "1 g at protocol rate" follows common US protocols and is unchanged. Stage 2 becomes a repeat protocol ("Despite the arrival treatment …") for persistent hyperkalemia (6.1 on arrival, 6.4 at hour 4) with worsening conduction; the chart shows no interim fall, so this is persistent or recurrent hyperkalemia, not a demonstrated rebound. Stage 3 gives the repeat doses within 10 and 20 minutes of the hour-4 order (r2 wording; r1 named the drugs and sequence on arrival, see r2). Parts and keys are unchanged. P3, P4 and P5 read correctly as a repeat dose, and P6's rebound row (r7) stays a valid ongoing risk after insulin shifting; the case does not demonstrate a rebound (r1 said it did; corrected in r3). The retained 1 g calcium gluconate dose follows US emergency practice ([Rafique et al., *Hyperkalemia management in the emergency department: an expert panel consensus*, JACEP Open 2021;2(5):e12572, ACEP-sponsored](https://pmc.ncbi.nlm.nih.gov/articles/PMC8485984/): calcium gluconate 1 g IV, repeat as needed). |

**r2 (Neon R142-01), 1 op ([r2 patch](scripts/patches/2026-12-10-clinical-batch-4b-r2-hard-cases.ts)):**
- At r1, Stage 1 opened by narrating calcium "at the protocol rate", "followed by" insulin with dextrose, "with glucose checks per protocol". Stage 1 is P2's gate, so in forward order it showed P4 blanks 1, 2 and 5 and P5's calcium-rate and glucose-check rows before those parts opened.
- Stage 1 now says only "Initial emergency treatment for the admission potassium and ECG findings is given on arrival" (ZH 入院时已针对入院血钾和 ECG 结果给予初始紧急治疗). It names no drugs, order, rate or monitoring.
- Stage 3's "at hour 4.1 / 4.3" now reads "after the hour-4 order, … within 10 minutes, … within 20 minutes" (Neon polish).

**r3 (GPT review of `2654034`), 1 op ([r3 patch](scripts/patches/2026-12-10-clinical-batch-4b-r3-hard-cases.ts)):**
- **Serotonin parent rationale (GPT R3).** It said differentiation is "vital for correct antidote selection" (正确选择解毒剂). It now says both syndromes start with stopping the causative drug and supportive care, including cooling, and that syndrome-specific agents (cyproheptadine; dantrolene for severe NMS rigidity and hyperthermia) may be considered by severity (EN/ZH).
- **Stage 1 glucose checks (GPT R4).** These were already removed in r2: Stage 1 names no drugs, sequence, rate or monitoring.
- **Ledger.** Heading count, rebound wording and the US calcium-dose source are corrected as above.

**Residual hints (recorded):**
- Stage 2's order list (pre-existing) names calcium before insulin, which matches P4 blanks 1–2. Stage 2 is P3's gate.
- Stage 1's "emergency treatment for the admission potassium and ECG findings" supports P1 r7 (keyed "dangerous hyperkalemia"), a row the baseline already settles.

**Not in 4B:** schizophrenia #22 and #23, intussusception #15, and the rest of the P5 advisory list. #31, #76, #78 and #82 stay with their authoring owners.

**Rendered check:** Preview Lab, Live answer, file:// build.
- The new EN text shows before Submit: bowel P2 and P3, serotonin P3 and P4, prerenal P6 with all three stages.
- The ZH edits show after inline reveal in EN/ZH mode: schiz P1, bipolar P3, serotonin P4, bowel P2.
- None of these show before Submit: "strict bed rest", "stimulant laxative long-term", "antidote", "hour 4.5", 焦虑行为, 手指食物.

**Learner history:** IDs are preserved and existing results stand. Question fingerprints change for:
- bowel_06: baseline exhibit and P2 row r2.
- serotonin: P3 stem and P4 option B.
- schizophrenia: P1 option E, ZH.
- bipolar: P3 option C, ZH.
- prerenal: P1 key and stages.

Active sets that contain these cases can enter recovery. Stored prerenal P1 answers were graded with r4 = c1, and stored bowel P2 answers responded to the old stimulant row.

## MAINT-2026-12-10-PPE — Whole-case repair: `gpt_2026_06_16_case_postpartum_preeclampsia_severe_01`

**Producer:** Claude (Opus 5.5). **Independent review:** GPT Pro returned r1 at `77ebc67` (P6 only; see r2). GPT Pro and Gemini Neon returned r2 at `8154da5` (P6 only; see r3). **Both GPT Pro and Gemini Neon High accepted r3 at `eab8e3b` (2026-12-10). Neither requested a further revision.** Gemini noted two nonblocking nits that were left as they are: the placement of "rather than" in the parent rationale, and the historical r1 c3 bullet, which keeps its r1 wording. Luke approved the merge. Brief: GPT's postpartum preeclampsia authoring brief (2026-12-10), relayed by Luke. Findings: Neon's P5 findings #42–#45 and the P5 triage addendum (`AgentCommons/clanker-p5-triage/`).

**Scope:** 29 preconditioned `setValue` operations on this one parent in `gpt-canonical.json` ([patch](scripts/patches/2026-12-10-case-postpartum-preeclampsia.ts)). Base `main` is `9f7f379`, bank blob `988216a`. Each op's `note` gives the problem and source.
- Unchanged: IDs, option/row/column IDs, storage orders (P4 `A,D,C,B`; P5 `C,D,F,A,E,B`), numerical clinical facts, and all three structured panels (baseline labs, 10:15 vitals, 12:15 labs).
- No other question in any bank changes. This was checked by comparing every other record to `main`.

**Chart changes:**
- **Title and summary.** These named exactly P1's keyed findings and none of its distractors. Both are now neutral.
- **Stage 2.** The heading changes from "Acute treatment initiation" to "Orders and laboratory results". The orders exhibit, previously titled "… and early response", is now "Provider orders at 11:30 AM".
  - It keeps the drug, formulation, dose, route, loading duration and maintenance rate: magnesium sulfate 4 g IV over 20 min, then 2 g/hr; nifedipine IR 10 mg PO, one dose. This matches [ACOG PB 222](https://s3.amazonaws.com/cdn.smfm.org/media/4542/ACOG_Gestational_Hypertension_and_Preeclampsia.pdf), which gives a 4–6 g load and 1–2 g/hr.
  - It adds strict I&O with hourly Foley output from 11:30.
  - Removed:
    - the medication purposes, which answered P4;
    - "by pump" and the 11:40/11:45 administration, which answered P5 A and B;
    - the precaution list and the every-5-minutes BP schedule, which answered P5 C and D;
    - the early-response block.
  - The breastfeeding exhibit keeps only the patient's question. The nurse's answer, which eliminated P4 distractor D, now sits in P4's feedback.
- **Stage 3.** The heading "Reassessment and stabilization" is now "1:30 PM reassessment".
  - The record is now neutral and ends at 1:30 PM: BP 142/90 at 1:00; and at 1:30, BP 138/88, headache 4/10, no visual spots, edema unchanged, DTRs 2+ with no clonus, RR 16, alert and oriented.
  - Hourly urine output is 60 mL for 11:30–12:30 and 45 mL for 12:30–1:30. The 150 mL initial Foley drainage stays separate in Stage 1, and the intervals start before magnesium (11:40), so no two post-magnesium hours are implied.
  - Removed: "magnesium continues", the 2:00 and 2:30 PM BPs, and the provider plan (24-h magnesium, nifedipine ER for maintenance, repeat HELLP panel).
  - The teaching-needs exhibit (questions only) is kept. No part tests it, and it answers nothing.
- **Small fixes.** The baseline ZH for docusate is now 多库酯钠 (it was 十二烷基磺基琥珀酸钠, a different compound). The Stage 1 temperature now reads 98.8 °F (37.1 °C).

**Item changes:**
- **P1.** The stem no longer names "preeclampsia-with-severe-features", which presupposed P3. It now asks which findings together require immediate evaluation. The rationale states that edema is a supporting warning sign, not an ACOG criterion. The key s1–s4 is unchanged.
- **P2.**
  - byChoice r1 defines severe range as SBP ≥160 **or** DBP ≥110 (ACOG PB 222), with no four-hour wait.
  - The r3 feedback and the rationale say hyperreflexia with clonus is not a formal criterion but is an immediate-treatment cue, which matches column c1's label. The key is unchanged.
- **P3.** The stem and rationale now cite "the ED assessment and the 12:15 PM laboratory results" instead of the now-removed "Stage 2 assessment". The key is unchanged.
- **P4.**
  - Breastfeeding counseling now appears in the rationale and in D's feedback. Nifedipine and magnesium sulfate are generally compatible with breastfeeding ([LactMed nifedipine](https://www.ncbi.nlm.nih.gov/books/NBK501047/), [LactMed magnesium sulfate](https://www.ncbi.nlm.nih.gov/books/NBK501339/)), and lactation support may still be needed.
  - The gate moves from baseline to `stage2`. The key A is unchanged.
- **P5.**
  - The stem now reads "At 11:40 AM, the nurse begins carrying out the 11:30 AM orders". It no longer asserts "confirmed severe-range BP and seizure risk".
  - Option `D` now reads "Recheck BP 20 minutes after the nifedipine dose and continue frequent BP checks per protocol". Its old exact every-5-minutes schedule lost its source once the order detail was removed. ACOG PB 222 Table 3 says to repeat immediate-release nifedipine in 20 minutes if needed.
  - The rationale adds ACOG's concurrent-treatment teaching: give the antihypertensive first if both drugs cannot be started together.
  - The gate moves from baseline to `stage2`. The key A,B,C,D is unchanged.
- **P6 (key change).**
  - The old columns overlapped: "Improvement or no magnesium toxicity" and "Continue close monitoring" (every parameter needs monitoring, and adequate output is also reassuring). The new columns classify each finding's role:
    - `c1` "Shows how the preeclampsia is responding (BP or neurologic)";
    - `c2` "Magnesium sulfate safety check" (narrowed in r2, then bounded in r3 to "Magnesium check: neuromuscular, respiratory, or renal clearance");
    - `c3` "Not an acute response or safety marker".
  - The selection mode changes from `single_per_row` to `multiple_per_row`.
  - New key: r1 c1; r2 c1; r3 c1+c2 (clonus resolution shows less CNS irritability, and present DTRs are the bedside toxicity check, which PB 222 places at about 9 mg/dL for reflex loss); r4 c2 (was c1); r5 c2; r6 c3.
  - Rows r2, r4 and r5 now match the 1:30 record. 45 mL/hr stays framed as adequate now. *Correction (r2):* the r1 ledger said the feedback made no categorical "no toxicity" claim. That was wrong: the r1 ZH rationale said preserved reflexes 排除镁中毒 (rule out magnesium toxicity) and made accumulation unconditional. r2 fixes both.
  - The gate moves from `stage2` to `stage3`. PR #112 had capped it at stage2 because Stage 3 disclosed P4/P5. That disclosure is now removed.
- **Parent rationale.** Edema and clonus are now described as supporting signs, and the reassessment wording matches P6.

**Gate map:** P1 typed baseline, P2 `stage1`, P3 `stage2`, P4 `stage2`, P5 `stage2`, P6 `stage3`. Staged updates visible: 0/1/2/2/2/3.

**Residual hints (adjudicated, not changed):**
- P3's cloze says "postpartum hypertension without severe features is less likely because …". It presupposes severe features, which supports P1 and P2 rows r1–r3. This is inherent to P3's diagnostic construct. P2 still asks for each cue's role (proteinuria supportive, pending labs not delaying), which P3 does not settle.
- P4 distractor B and P5 distractor E test the same misconception, delaying nifedipine until the magnesium load ends. This is redundancy between unmarked alternatives; neither asserts the answer. P4's options name medication purposes only as alternatives.
- The chart chronology (orders at 11:30, labs at 12:15) shows orders entered before results return; an order is not administration, and P5's stem places initiation at 11:40. This matches P2 r5 and is the clinically correct timeline, which the brief requires.
- P6's column labels mention preeclampsia response and magnesium safety checks, but they do not say which drug lowers BP (P4) or how to give it (P5).

**Rendered check:** file:// build of `4f87bfd`, with a clean tree; build-info `4f87bfdae288…`. Preview Lab, Live answer, unsubmitted, with Show all stages unchecked.
- Paths walked, in EN and in EN/ZH with every inline Chinese reveal opened: 1→2→3→4→5→6, 6→4→5, 6→1, 3→2→1.
- Each part showed its gate stage, and visible-stage counts matched 0/1/2/2/2/3.
- None of these appeared on any pre-Submit chart: medication-purpose text, "by pump", 11:45, padded side rails, every 5 minutes, early response, stabilization, 2:00 PM, maintenance BP, or the breastfeeding answer (EN and ZH strings). One "2:30 PM" hit was a false positive from "12:30 PM".
- None of these appeared on any pre-Submit card: the old title/summary, P1's "preeclampsia-with-severe-features", P5's "confirmed severe-range BP", or "second hour".
- After answering with the key and submitting: 23/23. P2's threshold feedback (EN/ZH), P4's lactation feedback, P5's 20-minute recheck feedback and P6's new columns and feedback (EN/ZH) all render.

**Checks:** validate-bank (gpt, 797 OK), audit GATE PASSED, census:check up to date (no movement), schema-bank, case-completeness, audit-stage-refs, text-hygiene, exam-layout, grading and review-memory all pass. The build passed.

**Learner history:** IDs are preserved, and existing results stand.
- The parent fingerprint changes from `fnv1a64-v1:723821ab8b41a8b1` to `dd4a13ac6a69eba3` at r1, `c9b274835f7d1cb9` at r2 and `5a778e562f778e44` at r3, so active sets that contain the case can enter recovery.
- Stored P6 answers were graded single-per-row against the old column meanings. Under the new key they would mean something different, and P6's possible points rise from 6 to 7 cells under plus/minus row scoring.
- Stored P5 answers that selected option D chose the old every-5-minutes wording; D is still keyed correct.

### MAINT-2026-12-10-PPE r2 — GPT Pro RETURN on P6 (at `77ebc67`)

GPT Pro returned r1 with two P6 blockers and accepted everything else: patch scope, panels, stage repair, urine chronology, gates, mechanical scoring, P5 D (confirmed against ACOG algorithm Box 3), the teaching-needs exhibit (keep), and all four residual hints. r2 is 5 preconditioned `setValue` ops on top of r1 ([patch](scripts/patches/2026-12-10-case-postpartum-preeclampsia-r2.ts)). The stage text, gates, P1–P5, P6 row and column IDs, storage order, selection mode and key are unchanged.

- **Blocker 1, feedback overstated safety.**
  - The ZH rationale no longer says reflexes 排除镁中毒. Both languages now say the checks are reassuring but do not rule out toxicity on their own (ZH: 仅凭这些检查不能断定没有镁中毒).
  - Accumulation is conditional in both languages: "if output fell substantially" / 如果尿量明显减少. r5's feedback says 45 mL/hr does not by itself mean magnesium is accumulating.
  - r1's feedback no longer says BP "is not a magnesium safety marker". It says BP here mainly shows response and is still checked often because nifedipine and magnesium together can lower it, which matches the magnesium sulfate label's vital-sign monitoring. BP is not one of the bedside accumulation checks.
  - r6's feedback and the rationale's closing sentence now anchor edema to the pre-treatment, unchanged finding. They add that new or worsening edema needs prompt evaluation.
- **Blocker 2, category boundary under select-all.**
  - c2 is narrowed from "Magnesium sulfate safety check" to "Bedside check for magnesium accumulation" (床旁监测镁蓄积的指标). This is the reflex, respiration, mentation and urine-output surveillance that ACOG PB 222 lists during magnesium infusion. BP and edema are not in that set, so r1 c1 and r6 c3 stay consistent under select-all.
  - c3 is now "Neither of these at this time" (此时两者都不是).
  - The stem drops "mainly" and says a finding can fit more than one column.
  - r6 is now "Facial edema is unchanged from admission".
  - The strategy and parent rationale use the same c2 wording.
- **Key unchanged.** Per GPT Pro, there is no automatic r1/r6 rekey.
- **Fingerprint:** `dd4a13ac6a69eba3` → `fnv1a64-v1:c9b274835f7d1cb9`, against base `723821ab8b41a8b1`.
- **Scoring (pinned `scoreStandaloneQuestion`):**

  | Answer | Score |
  |---|---|
  | Key | P6 7/7; whole case 23/23 |
  | r3 with c1 only | 6/7 |
  | r3 with c3 added | 6/7 |
  | r1 with c2 added | 6/7 |
  | r6 as c2 | 6/7 |
  | Old key | 5/7 |
  | Every column selected | 1/7 |

- **Rendered check:** file:// build of `96d985b`, Preview Lab Live answer, EN/ZH, every inline reveal opened.
  - After submitting with the key, every new P6 EN and ZH string renders, and none of the returned strings do (排除镁中毒, 会导致镁蓄积, "it is not a magnesium safety marker", the old c2 label).
  - **P4 stable-ID D:** the full EN and ZH feedback both render after reveal. This closes the r1 observation gap; r1's timeout was a script issue with hidden reveal buttons.
  - The pre-Submit path walk (1→6, 6→4→5, 6→1, 3→2→1) is unchanged: 0/1/2/2/2/3. The only forbidden hit is the known "2:30 PM" false positive from "12:30 PM".
- **Checks:** validate-bank (797 OK), audit GATE PASSED, census:check up to date, schema-bank, case-completeness, audit-stage-refs, text-hygiene, exam-layout, grading and review-memory all pass, and the build passes.

### MAINT-2026-12-10-PPE r3 — GPT Pro and Gemini Neon r2 returns on P6 (at `8154da5`)

Both reviewers closed every other r2 item. r3 is 4 preconditioned `setValue` ops on top of r2 ([patch](scripts/patches/2026-12-10-case-postpartum-preeclampsia-r3.ts)). The stages, gates, P1–P5, P6 rows, IDs, storage order, selection mode and key are unchanged. Where the reviewers disagreed on c2, GPT Pro was followed.

- **GPT Pro: categorical BP exclusion and an unbounded c2.**
  - r2's r1 feedback said BP "is not one of the bedside checks for magnesium accumulation" (EN/ZH). That is unsupported: the magnesium sulfate label's Overdosage section lists a drop in BP among toxicity manifestations, and PB 222's monitoring list is not exhaustive. The sentence is removed.
  - r1 feedback now says 138/88 is out of the severe range and mainly shows response. BP is still checked often because a drop in BP can occur with magnesium toxicity and when nifedipine is given with magnesium. This BP is not low.
  - c2 now names its bounded domains before Submit: "Magnesium check: neuromuscular, respiratory, or renal clearance" (镁监测：神经肌肉、呼吸或肾脏清除). r1's c1-only key therefore rests on the item's stated definition, not on excluding BP from safety monitoring. The same applies to r6.
  - The rationale, byChoice r2–r6, the strategy and the parent rationale all use the domain names. The parent rationale adds "while BP stays under close watch".
- **Gemini: c3 renders first** (`src/App.tsx` renders storage order c3/c2/c1), so "Neither of these at this time" had no antecedent. c3 is now self-contained: "Neither a response marker nor a magnesium check" (既不是治疗反应指标，也不是镁监测指标). The rendered header order on the r3 build is confirmed as c3, c2, c1.
- **Fingerprint:** `c9b274835f7d1cb9` → `fnv1a64-v1:5a778e562f778e44`.
- **Scoring (pinned scorer):** key P6 7/7 and whole case 23/23. r3 with c1 only, r3 with c3 added, r1 with c2 added and r6 as c2 each score 6/7. The old key scores 5/7, and every column scores 1/7.
- **Rendered check:** file:// build of `645795e`, Live answer, EN/ZH, every reveal opened.
  - After Submit, all r3 P6 strings render, and none of the r2 strings do ("not one of the bedside checks", BP 不属于, the old c2/c3 labels).
  - P4 stable-ID D's full EN and ZH render after reveal.
  - The pre-Submit path walk (EN and EN/ZH: 1→6, 6→4→5, 6→1, 3→2→1) is unchanged at 0/1/2/2/2/3, with only the known "2:30 PM" false positive from "12:30 PM".
- **Checks:** validate-bank (797 OK), audit GATE PASSED, census:check up to date, schema-bank, case-completeness, audit-stage-refs, text-hygiene, exam-layout, grading and review-memory all pass. The build passes.


## MAINT-2026-12-11-CELIAC — Whole-case repair: `gpt_r1_regen_case_celiac_01`

**Producer:** Codex. **Independent review:** GPT Pro and Gemini Neon High both accepted head `d34dc16` (2026-12-11) with zero blockers. Their optional nits were left for later: "B12 may remain normal", the fingerprinted-recovery note, the P6 DEXA wording, stray spaces after 。, and B12 being the only row with a numeric range. Luke merged it as `4a15d4e`. *(Status line updated after merge in the history PR; the entry was otherwise unchanged.)* Findings: Clanker P5 #100–#104 and GPT's 2026-12-10 whole-case addendum. Maintenance Charter; Luke merges and publishes. No change to `PROJECT-HISTORY.md`.

**Scope:** 23 preconditioned `setValue` fields on this parent only in `banks/hard-cases-canonical.json`, applied with [the canonical patch](scripts/patches/2026-12-11-case-celiac.ts), `--allow-canonical --reason MAINT-2026-12-11-CELIAC`. Base `origin/main`: `70488b8e9533351a8c38a9d0c8593a27bfb692c1`. [Bilingual field manifest](docs/evidence/MAINT-2026-12-11-CELIAC/field-manifest.md); [machine manifest](docs/evidence/MAINT-2026-12-11-CELIAC/field-manifest.json); [executable scope/fingerprint/scoring proof](docs/evidence/MAINT-2026-12-11-CELIAC/verify.ts).
- Only this parent changes in any bank. Top-level and nested object keys, bank ID list/order, part/option/row/column IDs and storage orders, and both structured panels remain identical. Restoring precisely the manifest paths reproduces the original parent; every other parent is identical. [Proof and panel SHA-256 hashes](docs/evidence/MAINT-2026-12-11-CELIAC/scope-scoring.json).
- No answer key, selection mode, gate, grader, app, census artifact, or other parent changes. Keep the separate opioid-recovery ledger entry if PR #144 merges first; rebase immediately before the review handoff.

**Chart changes:**
- Neutral EN/ZH title and summary identify age, outpatient setting and visit timeline; they no longer name the diagnosis, list keyed cues, or preview the plot.
- Stage 1 and exhibit titles become “Test results.” Retains tTG-IgA, total IgA, duodenal histology, iron/ferritin, folate, vitamin D and PTH. Removes diagnostic confirmation and the named suspected skin diagnosis. The dietary prescription is recorded as Stage 2's time anchor, without a stated diagnosis or lifelong-treatment teaching.
- **#103, option (b):** B12 changes **280 → 480 pg/mL**, with a displayed laboratory reference **180–914 pg/mL**, also shown in P2 r5. [Mayo B12](https://www.mayocliniclabs.com/test-catalog/overview/9154) lists 180–914 ng/L and treats 150–400 as borderline; ng/L and pg/mL are numerically equivalent. Keeping 280 merely by adding a range would leave the “sparing” classification ambiguous. **No key change:** r5 remains c3.
- Stage 2 and exhibit titles become “Four-week follow-up.” The patient neutrally reports regular soy sauce and standard communion wafers; the chart no longer labels them as gluten exposure. Retains stool/rash course, unstarted folate, perilesional biopsy's granular IgA finding, dapsone prescription and baseline safety labs. Removes the named DH confirmation too, because learners can reach Stage 2 while answering P3. Removes nurse teaching on warning symptoms and frequent serial bloodwork.
- Stage 3 and exhibit titles become “Three-month follow-up.” Retains the patient's report of diet adherence, current drugs, observations and lab trends. Removes the response interpretation, DEXA order and rationale, replacement-food teaching that answered P4, and the future dapsone taper plan. There is no bare DEXA order left to cue P6.

**Item changes:**
- P1 asks for initial findings forming a related pattern needing evaluation; it no longer names the diagnosis. Key s1–s7 unchanged.
- P2 ZH uses **临床表现**, not 临床图像. Its r5 and feedback match 480 and the displayed range. B12 is often relatively spared because distal ileal absorption differs from predominantly proximal celiac injury; feedback also states deficiency remains possible and low-normal/borderline values need assessment, especially with symptoms, with MMA available to clarify status. Sources: [Mayo B12](https://www.mayocliniclabs.com/test-catalog/overview/9154), [NIH ODS B12](https://ods.od.nih.gov/factsheets/VitaminB12-HealthProfessional/). All six row keys unchanged.
- **P3 option A retained verbatim** (“Celiac disease with dermatitis herpetiformis”). The stem asks which diagnosis best explains the findings, rather than which skin diagnosis is biopsy-confirmed. It is a defensible best-fitting clinical working hypothesis given confirmed intestinal disease and the classic symmetric itchy extensor papulovesicular rash. Feedback now explicitly distinguishes a Stage 1 working skin diagnosis from biopsy confirmation. Adding “probable” only to A could single it out from B–D, so options and their parallel structure stay unchanged. [NIDDK DH diagnosis/treatment](https://www.niddk.nih.gov/health-information/professionals/clinical-tools-patient-management/digestive-diseases/dermatitis-herpetiformis) supports clinical suspicion and perilesional direct immunofluorescence confirmation. Reviewer adjudication requested.
- P4 feedback no longer asserts that persistent rash at four weeks is explained by exposure alone. It recognizes the sources and unstarted folate while explaining that skin improvement can lag behind GI improvement. [ACG 2023](https://pubmed.ncbi.nlm.nih.gov/36602836/) supports strict GFD and evaluating unintentional contamination; NIDDK supports dapsone symptom relief while GFD treats the underlying disease. Key A/B/C/E unchanged.
- P5 r5 already contains the warning symptoms and toxicity explanation, so that teaching stays in feedback. r6 feedback adds the prescribing-information monitoring schedule: when feasible weekly CBCs in the first month, monthly for six months, then every six months, following the prescribed plan, with liver testing as indicated. [Dapsone prescribing information, WARNINGS/PRECAUTIONS](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=58e7b363-99fb-4225-8df1-db2114d74928). No key changes.
- P6 cloze no longer assumes a removed DEXA order or supplies the symptom-improvement interpretation. It asks learners to interpret the clinical course, tTG trend and risk from earlier vitamin D/calcium/PTH results. DEXA remains in feedback. Feedback now uses Stage 3's three-month diet timeline and removes an unsupported weight-gain claim (no initial numerical weight is charted). Three o1 keys unchanged.
- Parent rationale carries the Stage 1 skin-confirmation distinction and B12 caveat. Parent strategy focuses on the time named by each item, rather than suggesting reachable later stages cannot be seen. Every stem, option, row, rationale and strategy was read against the revised chart in EN/ZH; no stem relies on a removed assessment or order.

**Gate map:** unchanged P1 `initial`, P2/P3 `stage1`, P4/P5 `stage2`, P6 `stage3`. Including the initial stage, chart-stage counts are **1/2/2/3/3/4** (updates after initial: **0/1/1/2/2/3**). All stages through stage3 remain reachable pre-Submit by navigating parts, so each was reviewed for leaks into every part.

**Residual hints (considered and retained):**
- P2's diagnostic column names celiac, as do unmarked alternatives in other parts. These are response alternatives, not a chart confirmation; the learner must still classify each cue and distinguish P3's competing explanations. Removing all diagnostic alternatives would redesign the case.
- The gluten-free prescription/time anchor and dapsone order are clinically informative. The brief requires the diet before Stage 2 and dapsone with baseline safety data. Neither tells the learner the tested exposure sources, the distinction between gut treatment and skin symptom relief, or the serial monitoring/warning-symptom answers.
- Stage 2's granular IgA biopsy result strongly supports P3's skin diagnosis; this is time-unfolding result data explicitly retained by the brief, not named diagnostic interpretation. The all-stage reachability means P3 can still be easier after viewing this result.
- Stool/rash course and later medication adherence can support P4/P5. They are observations/patient reports required to evaluate the unfolding course. The chart no longer states the teaching conclusions or attributes persistence exclusively to exposure.
- P4 and P5 share dapsone, folate and diet concepts in unmarked choices. Neither marks the other's alternatives correct. Broad option/key redesign is outside this repair.
- P3 A stays unqualified while feedback explains its working status. Reviewers should decide whether the diagnostic best-fit construct justifies that wording at the Stage 1 gate.

**Rendered check:** file:// `dist/index.html?dev=1`, through EN or EN/ZH toggle → Settings → Open Preview Lab → Newest → celiac → Live answer. “Show all stages” stays unchecked. First selected part is selected twice; Chinese reveals are opened with `card.evaluate`.
- Walked **1→2→3→4→5→6**, **6→5→4→3→2→1**, and **3→2→1**, separately in EN and EN/ZH. All 30 visits show the correct gate and stage counts above. No removed title/summary, diagnosis confirmation, exposure/teaching labels, response interpretation, DEXA order or replacement-food teaching appears on the pre-Submit chart/card. Removed-string checks use specific phrases to avoid substring false positives.
- Answered every part with its key and submitted in both modes: **27 of 27 points**. Every part's full correct feedback and every per-choice feedback passage render in EN, and in ZH after reveals. Screenshots were inspected, including P2's bilingual range/feedback. [Render procedure](docs/evidence/MAINT-2026-12-11-CELIAC/render-check.mjs) and [results/build identity](docs/evidence/MAINT-2026-12-11-CELIAC/render-results.json).

**Checks:** validate-bank (66 OK), audit **GATE PASSED (warnings present)**, census:check up to date (no movement), schema-bank, case-completeness, audit-stage-refs, text-hygiene, exam-layout, grading and review-memory pass; build passes. The audit retains pre-existing advisory distribution/text-hygiene warnings and reports draft integrity insufficient because `banks/banks-raw` is absent; neither blocks the gate. [Command results](docs/evidence/MAINT-2026-12-11-CELIAC/checks.json) and command output (`*.txt`) are alongside the evidence.
- An initial audit caught a bare “option A” in the new feedback; the final wording describes the combined diagnosis and passes the shuffle-reference check. The first build under the app-bundled Node failed Rollup native-module loading; rerunning with `PATH=/opt/homebrew/bin:$PATH` passes. No dependency or lockfile changes.
- `scoreQuestion` with `getCorrectAnswer`: P1 7/7, P2 6/6, P3 1/1, P4 4/4, P5 6/6, P6 3/3, parent **27/27**. No changed-key parts need controls; additionally P2 r5 changed to c2 scores **5/6**.

**Learner history:** parent/part/choice IDs are preserved; submitted historical results remain recorded. The parent fingerprint changes from `fnv1a64-v1:43d9752899def7ed` to `fnv1a64-v1:c8c94a46a0dac9e8`; a changed fingerprint sends active sets containing the case to recovery. All stored key mappings/answer-category meanings remain unchanged. P2 r5 now presents different numerical evidence (480 instead of borderline 280); an old r5 response should not be read as a new attempt at that revised evidence. P6's choices retain their meanings with the DEXA/order scaffold removed. No silent regrading is requested.

## MAINT-2026-12-11-OUD: case repair of `gpt_case_opioid_recovery_relapse_risk_01`

**Producer:** Claude (Opus 5.5). **Independent review:** GPT Pro accepted `19b3ec6`, as recorded at the end of this entry. Luke merged it as `c09f8a3`.

**Source of the work:** Clanker P5 finding #78; the GPT P5 triage addendum (`AgentCommons/clanker-p5-triage/GPT-P5-TRIAGE-ADDENDUM-2026-12-10.md`), which held P6 out of #138; and P5 triage §2 (title/summary cue pattern). Luke routed this case to this thread on 2026-12-11.

**Scope:** 7 preconditioned `setValue` ops on this one parent in `gpt-canonical.json` ([patch](scripts/patches/2026-12-11-case-opioid-recovery.ts)). Base `main` is `70488b8`.
- Unchanged: all stage text, IDs, option/row/column IDs and storage order, every key, and P2–P4.
- No other record in any bank changed. This was checked record by record against `main`.

**Changes**
- **Title and summary.**
  - The title named "relapse risk", which is P2's keyed interpretation, and "safety planning", which is P5's subject. It now reads "Wrist fracture during early recovery from opioid use disorder: ED arrival to discharge".
  - The summary named "anxiety about opioid exposure" and "progressive emotional isolation". These were P1 cues h7–h9 and P3's keyed concern. The summary is now neutral: who, where and the time course.
- **P1 stem.** "significant psychosocial relapse-risk cues" named P2's keyed option a at the same gate. It is now "significant psychosocial cues requiring nursing attention". The key is unchanged.
- **P5, #78.**
  - The patient asks what to do if pain becomes severe overnight. The rationale required "a supervised escalation pathway", but no keyed option gave one, and the only pain-escalation option (f) told him to avoid care.
  - The schema allows at most 6 options for select_all, so a new option couldn't be added. Instead, keyed option `b` (the pain plan) now ends "and whom to call or where to return if pain is not controlled". `b` stays correct.
  - The rationale and `b` feedback now teach the pathway:
    - he tells staff he takes buprenorphine and is in recovery, and uncontrolled pain gets supervised reassessment rather than self-treatment or avoiding care (CDC 2022 Clinical Practice Guideline for Prescribing Opioids for Pain, Dowell et al., MMWR Recomm Rep 2022;71(3): continue MOUD during acute pain). *Record correction (GPT Pro review):* the learner-facing text teaches disclosure, supervised reassessment and the cast check; it does not explicitly teach coordinating with the MOUD prescriber. That coordination is documented in Stage 2 (the ED provider spoke with the MAT prescriber), and MAT follow-up is keyed in P5 option d. The patch note's "coordinate pain care with the MOUD prescriber" wording overstates the bank text in the same way;
    - worsening pain under a new cast is also checked for cast complications.
  - The key (a, b, c, d, e) and option IDs are unchanged.
- **P6 (GPT addendum).**
  - The stem called the rows "Stage 3 findings". But Stage 3 says Marcus has not called his sponsor or confirmed MAT follow-up, while row r1 says he has done both. The rows are possible outcomes after teaching.
  - GPT's suggested EN/ZH stem is adopted verbatim: "Consider each possible reassessment finding independently after Stage 3 teaching. Does it support discharge with the current plan or require escalation before discharge?"
  - The gate moves from typed baseline to `stage_3`. P5 already gates at `stage_3`, so no stage becomes newly reachable before Submit.

**Gate map:** P1 `stage_1`, P2 `stage_1`, P3 `stage_2`, P4 `stage_2`, P5 `stage_3`, P6 `stage_3`. Visible stages: 1/1/2/2/3/3.

**Residual hints (adjudicated, not changed)**
- P6 rows r1–r3 describe a successful discharge plan: sponsor and MAT follow-up, a pain plan with whom to call, and naloxone teaching. They are reachable from P5 before Submit. The direct overlap is r1→d, r2→b and r3→e; none of them overlaps option a (corrected per GPT Pro review).
  - This is inherent to an evaluate-outcomes part that follows a planning part.
  - The exposure predates this PR: P6's card was always reachable.
  - P6's escalate rows (r5–r8) do not map to P5's distractor f.
  - Flagged for the reviewers.
- `b` (now ending with the escalation plan) and distractor `f` ("avoid returning to the ED") are opposite answers to the same pain question. That contrast marks one of them as correct. `f` is kept, because it tests the "any opioid contact threatens recovery" misconception that P5's strategy names.
- Stage 3's patient questions (whether ibuprofen is enough, severe pain overnight, the age of the naloxone kit) and its unmet supports (sponsor, NA, MAT confirmation) point to P5's topics. They don't answer them; they are the chart data P5 asks the nurse to act on.
- Stage 1's last sentence, "The buprenorphine/naloxone hold still needs clarification before a dose is missed", is a nurse-judgment line. No part keys it: P3's option d is a distractor because Stage 2 records the resolved MAT plan. It is kept.

**Rendered check:** file:// build of `b39898e`, Preview Lab, Live answer, unsubmitted, Show all stages unchecked.
- Paths walked in EN and EN/ZH, with every inline Chinese reveal opened: 1→6, 6→5→1, 5→6 and 3→2→1.
- Each part showed its gate stage.
- No old title, summary, P1 stem or P6 stem string appeared before Submit.
- After answering with the key and submitting, P5's new `b` text and feedback and P6's new stem render in EN and ZH.

**Scoring:** whole case 25/25 with the key, before and after. P5 scores 5/5 with the key, and 4/5 without `b` or with `f` added.

**Checks:** validate-bank (gpt, 797 OK); audit GATE PASSED, with output identical to `main`; census:check up to date; schema-bank, case-completeness, audit-stage-refs, text-hygiene, exam-layout, grading and review-memory all pass; the build passes.

**Learner history:** IDs and keys are preserved.
- The fingerprint changes from `fnv1a64-v1:d292246739a5e716` to `5fafefe17ea0a940`, so active sets that contain the case can enter recovery.
- Stored P5 answers that selected `b` chose the shorter pain-plan wording. `b` is still keyed correct, so no stored answer changes its grade meaning.

**Review (OUD):** GPT Pro accepted at `19b3ec6` on 2026-12-11 with no blockers. It made two nonblocking record corrections, both applied above with no learner-facing change. Gemini Neon High declined to review and returned no verdict, so this counts as one independent acceptance.

## MAINT-2026-12-11-HIPAA: option fixes for `gpt_case_hipaa_disclosure_breach_01`

**Producer:** Claude (Opus 5.5). **Independent review:** GPT Pro and Gemini Neon both accepted `5e67441` on 2026-12-11, with zero blockers. Optional notes, left unchanged:
- P3's distinction could rest on Casey's access purpose rather than on the photo's unknown sharing.
- The P3 system-risk phrasing is pre-existing.
- Minor ZH terminology consistency.

After acceptance, this entry was edited (docs only) to record the reviews and to correct "only option wording" to "option and rationale wording".

**Source of the work:** Clanker P5 findings #67 and #68, which P5 triage lists as option-construction fixes, and #69 and #70, which are feedback that relies on chart text learners never see. Luke approved starting on 2026-12-11.

**Scope:** 5 preconditioned `setValue` ops on this one parent in `gpt-canonical.json` ([patch](scripts/patches/2026-12-11-case-hipaa-options.ts)). Base `main` is `c09f8a3`.
- Unchanged: stage text, gates (all six parts gate at `stage_1`), keys, IDs, option order, and P1, P2 and P5.
- No other record in any bank changed. This was checked record by record against `main`.

**Changes**
- **#68, P3 option `q3_a` (keyed).** It read "RN Casey's unauthorized access to Mrs. Torrance's EHR". It was the only option labelled "unauthorized access", which is the phrase the stem asks the learner to identify. It now reads "RN Casey's opening of Mrs. Torrance's operative report and MAR at 0830", matching the distractors' neutral event form. Whether the access was authorized now has to come from the chart ("no care role").
- **#70, P3 option `q3_e` and feedback.**
  - The distractor said the photo "is still on one device and has not yet been transmitted". Stage 1 doesn't establish that, and Stages 2 and 3 leave cloud syncing under investigation.
  - It now reads "with no sharing known so far". The rationale and the `q3_e` feedback no longer treat the photo as confined to one device.
  - The rationale also lost the authoring leftover "the skeleton frames".
- **#67, P4 option `q4_b` (keyed).** It stated P5's keyed first action and reporting order ("exit the chart, notify the charge nurse, complete the incident report") at the same gate. It now reads "Report RN Casey's chart access through the facility's privacy-breach process and keep the incident report out of the medical record". It stays correct, and the sequence is still tested in P5.
- **#69, P4 `q4_a` and P6 `q6_f` feedback.** Both relied on Mrs. Torrance's restriction of Robert. That restriction is in Stage 2, which no part ever shows, because every part is capped at `stage_1` (PR #112). Both are rewritten without it.

**Not changed:**
- P6 still evaluates Stage 2/3 outcomes while gated at `stage_1`. This is the deliberate cap from PR #112 (P5 triage 1c), and fixing it needs stage-split authoring.
- The case title "Multiple HIPAA disclosure events during one shift" names the domain but not any keyed event, so it is kept.

**Rendered check:** file:// build of `1967f58`, Preview Lab, Live answer, unsubmitted, Show all stages unchecked.
- Paths walked: 1→6 and 5→4→3, in EN and in EN/ZH with every reveal opened. Each part shows Stage 1 only.
- None of the old `q3_a`, `q4_b` or `q3_e` strings appear (EN/ZH).
- After answering with the key and submitting, the new P3, P4 and P6 text and feedback render in EN and ZH.

**Scoring:**
- Whole case: 21/21 with the key, before and after.
- P4: 5/5 with the key, and 4/5 either without `q4_b` or with `q4_f` added.

**Checks:**
- validate-bank (gpt, 797 OK).
- audit GATE PASSED, with output identical to `main`.
- census:check up to date.
- schema-bank, case-completeness, audit-stage-refs, text-hygiene, exam-layout, grading and review-memory all pass.
- The build passes.

**Learner history:** IDs and keys are preserved. The fingerprint changes from `fnv1a64-v1:c915477584b2cc58` to `5c4abc95e063cf02`, so active sets that contain the case can enter recovery. Stored answers keep their meaning, because only option and rationale wording changed (no key, ID or order change).

## MAINT-2026-12-11-TPN — Whole-case repair: `opus_tpn_case_mucositis_01`

**Producer:** Codex, with r3 by Claude. **Independent review:** GPT Pro and Gemini Neon accepted r3; see the r3 paragraph below. Findings #120–#122. Luke merges and publishes; no history edit, merge or deployment.

**Scope:** 15 preconditioned `setValue` fields on this parent only in `banks/hard-cases-canonical.json`, applied via [patch](scripts/patches/2026-12-11-case-tpn-mucositis.ts) and [feedback follow-up](scripts/patches/2026-12-11-case-tpn-mucositis-r2.ts), `--allow-canonical --reason MAINT-2026-12-11-TPN`. Base `cf87080`. [EN/ZH field manifest](docs/evidence/MAINT-2026-12-11-TPN/field-manifest.md), [machine manifest](docs/evidence/MAINT-2026-12-11-TPN/field-manifest.json), [scope/scoring proof](docs/evidence/MAINT-2026-12-11-TPN/scope-scoring.json), [reproducible verification](docs/evidence/MAINT-2026-12-11-TPN/verify.ts). Every other parent is identical; all IDs and storage orders preserved; all structured panels are byte-identical. The gate’s typed baseline object intentionally becomes a stage string for P6. Restoring exactly the manifest paths reproduces the old parent. Preserve every concurrent ledger entry on rebase/merge.

**Chart decisions:** Neutral age/setting title removes the complication preview; baseline history and orders retained. Stage 1 removes completed provider notification, repeated escalation and worsening/glucose interpretation; raw findings, fluid/electrolyte orders and administration time anchor remain for P1. Stage 2 retains preliminary culture results and orders but removes the CRBSI/DTP conclusion and nurse’s decision-plan narration. Stage 3 retains the paired culture organism/timing and objective values, current TPN/insulin record and rinse tolerance with continuing inability to swallow. Removes named CRBSI confirmation, line removal/replacement, antibiotic continuation plan, response classifications, analgesia-before-rinses narration and nutritional reassessment plan. No new immediate replacement-PICC practice is endorsed. P6 now explicitly anchors to Stage 3 and no longer narrates coaching.

**KEY CHANGE — P5 row_B:** `col_1` (Clinical Improvement) → `col_2` (Ongoing Monitoring/Intervention). The old 180–200 glucose trend fit both categories. The new row asks about the continuing requirement for hourly checks during IV insulin, which belongs uniquely in ongoing monitoring. The stem states this classification rule. No column/selection-mode redesign; all other keys unchanged. Feedback distinguishes a lower glucose value from stopping surveillance and describes usual inpatient targets with individualization. P3 ZH “正在积极输注” becomes “正在输注”; EN unchanged.

**Sources:** [ADA Standards of Care 2026, hospital section](https://diabetesjournals.org/care/article/49/Supplement_1/S339/163925/16-Diabetes-Care-in-the-Hospital-Standards-of-Care), recommendations 16.5a/b and Glucose Monitoring: usual ICU target 140–180 mg/dL, non-ICU 100–180 if safe; IV insulin monitoring typically every 30 minutes to 2 hours. Hourly monitoring here follows the existing order. [IDSA catheter infection guideline](https://pmc.ncbi.nlm.nih.gov/articles/PMC4039170/), recommendations 17–20, supports paired culture/DTP data; the chart leaves interpretation to the learner. [NCI oral complications](https://www.cancer.gov/about-cancer/treatment/side-effects/mouth-throat/oral-complications-pdq) supports separate assessment of oral comfort, swallowing and nutrition. Rinse tolerance does not establish adequate nutritional intake.

**Gate map:** P1/P2 `stage_1`; P3/P4 `stage_2`; P5/P6 `stage_3` (highest). Visible updates **1/1/2/2/3/3**, plus baseline on each. P5 now sees its outcome chart; P6 sees the late-course rinse/swallow observations. Every stem was checked against its time anchor in EN/ZH.

**Residual hints:** Stage 2 insulin/TPN orders support P2, and vancomycin supports P3; retained as neutral orders, without completed keyed actions. Stage 3 paired cultures strongly support P1’s source hypothesis and inform P3, but are permitted unfolding result data; the explicit diagnostic label is removed. Current TPN/insulin rates and hourly-check order support the late monitoring task, without interpreting improvement. Rinse tolerance can suggest a response to care but does not narrate analgesia before care or establish safe nutrition. Response alternatives in sibling parts retain shared CRBSI/nutrition concepts; redesign outside the findings is excluded. Reviewers should assess residual overlap in P5’s other trend rows, which were not keyed differently.

**Learner history:** Parent/part/choice IDs retained. The parent fingerprint changes (exact hashes in scope-scoring.json), so active sets containing the parent enter recovery. Submitted historical scores remain recorded; no silent regrading. An old row_B response used a glucose-trend row and must not be treated as a new attempt at the hourly-monitoring row. Keyed P1–P6 scores **1/1, 1/1, 4/4, 1/1, 5/5, 1/1**, parent **13/13**. Partial control: reverting row_B alone to old `col_1` yields **4/5** for P5.

**Verification:** All required commands pass: validate-bank (66), audit **GATE PASSED (warnings present)**, census:check (no movement), schema-bank, case-completeness, audit-stage-refs, text-hygiene, exam-layout, grading, review-memory and build. [Command results](docs/evidence/MAINT-2026-12-11-TPN/checks.json). [Comparison with main](docs/evidence/MAINT-2026-12-11-TPN/audit-vs-main.diff) retains the same gate/warnings; only absent-vs-empty raw draft directory wording differs. [file:// procedure](docs/evidence/MAINT-2026-12-11-TPN/render-check.mjs) and [results/build identity](docs/evidence/MAINT-2026-12-11-TPN/render-results.json): EN and EN/ZH each walked 1→6, 6→1 and 3→2→1 with expected gates on all 30 visits and zero removed-string hits before Submit. Both keyed submissions score 13/13; every part's full correct and per-choice feedback renders, with Chinese reveals clicked via `card.evaluate`. P5 bilingual screenshot inspected. The feedback follow-up removes the now-unsupported claim that source-control removal occurred and aligns the strategy with the revised row. Fingerprint `fnv1a64-v1:1a48a794b0ea1e90` → `fnv1a64-v1:887edf16540c0cd0`.

**r3 (Claude, 2026-12-11; GPT Pro RETURN on P2 only at `7d938a4`).** GPT Pro accepted every other repair, including the P5/P6 `stage_3` gates and the P5 `row_B` re-key. Its return was that P2's keyed `opt_A` predicted the exact Stage 2 orders: an IV insulin infusion plus a reduced TPN rate. Those orders, and their rationale, are visible from P3/P4 before Submit, so moving P2→P3→P2 gave away P2's answer.

r3 makes 3 preconditioned ops ([patch](scripts/patches/2026-12-11-case-tpn-mucositis-r3.ts)):
- **Stage 2.** The insulin-infusion and TPN-rate orders stay as data. Two interpretive clauses are removed in EN and ZH: "given that the blood glucose is now persistently above 300 mg/dL and sliding scale is inadequate" and "to decrease the dextrose load". Nothing else in the stage changes.
- **P2 `opt_A` (keyed).** It now reads: "Notify the provider of the rising glucose trend despite sliding-scale coverage, request revised glycemic orders, and check glucose more often as the protocol allows while awaiting them." It tests prompt escalation and monitoring while revised orders are sought. IDs, order and key are unchanged.
- **P2 rationale and `opt_A` feedback.** The insulin-infusion and TPN-rate teaching now sits in post-Submit feedback. Distractor feedback is unchanged.

**r3 evidence**
- Parent 13/13 with the key. P2: `opt_A` 1/1; `opt_C` and `opt_D` 0.
- Only this parent differs from r2.
- validate-bank (66 OK); audit GATE PASSED, with output identical to r2; census:check is up to date; the seven test suites and the build pass.
- Rendered file:// walk, unsubmitted, Show all stages unchecked: P2→P3→P2, 1→6 and 6→1 in EN and EN/ZH with reveals opened. Gates are as above, the removed clauses appear nowhere, and the old `opt_A` text is absent.
- After a keyed Submit, the new P2 option, rationale and feedback render in EN and ZH.
- Fingerprint `887edf16540c0cd0` → `fnv1a64-v1:f05d510ccadf2931`.
- Codex's `docs/evidence/MAINT-2026-12-11-TPN/` files describe r2 and were not regenerated.
- The r3 render evidence is in [r3/README.md](docs/evidence/MAINT-2026-12-11-TPN/r3/README.md). It records the build and bank identity at `135f712` and covers the P2→P3→P2, forward, reverse and 3→2→1 walks in EN and EN/ZH. It also confirms that the old text is absent and that the post-Submit feedback renders. This was added after GPT Pro's NOT VERIFIED verdict on evidence, which also accepted the content.

**Independent review of r3:** accepted.
- GPT Pro accepted the content at `135f712`, marked NOT VERIFIED only for missing evidence, then accepted at `4dafdac` once the r3 render packet was added (bank byte-identical).
- Gemini Neon gave a scoped ACCEPT of the r3 content at `135f712`.
- Neither reviewer raised a blocker.
- Luke approved the merge on 2026-12-11.

## MAINT-2026-12-11-SCC — Whole-case repair: `opus_scc_case_01`

**Producer:** Codex. **Independent review: pending** — GPT and Gemini Neon review required. Findings #117–#119. Luke merges and publishes; no history edit, merge or deployment.

**Scope:** 10 preconditioned `setValue` operations on this parent only in `banks/hard-cases-canonical.json`, applied via [patch](scripts/patches/2026-12-11-case-scc.ts), `--allow-canonical --reason MAINT-2026-12-11-SCC`. Base `cf87080`. [EN/ZH field manifest](docs/evidence/MAINT-2026-12-11-SCC/field-manifest.md), [machine manifest](docs/evidence/MAINT-2026-12-11-SCC/field-manifest.json), [scope/scoring proof](docs/evidence/MAINT-2026-12-11-SCC/scope-scoring.json), [reproducible verification](docs/evidence/MAINT-2026-12-11-SCC/verify.ts). Every other parent is identical; all IDs, array order and structured panels are byte-identical; restoring the manifest paths reproduces the original parent exactly. Keys unchanged. Preserve every concurrent PR's ledger entry on rebase/merge.

**Clinical decisions:** Neutral age/setting title; baseline summary retained because it contains history and observations, without the diagnosis. P1's baseline stem does not name the answer. Stage 1 removes named diagnostic confirmation and completed notification/reassessment narration; retains raw MRI findings, the dexamethasone order and observed bladder findings. Stage 2 removes completed dexamethasone administration and recasts catheter documentation as device/output data. Stage 3 retains objective postoperative findings, medications/orders and the patient's question; removes improvement labels, explanatory lab interpretations, future radiation/taper plans. It contains no completed surgical-prep checklist or prognosis. P6 now gates at Stage 3 and explicitly compares with Stage 2 immediately before surgery, avoiding confusion with admission baseline. P4's enoxaparin option and feedback verify last-dose timing and the team’s plan per protocol rather than assume a hold order. No answer-key change.

**Sources:** [UKCPA perioperative enoxaparin](https://periop-handbook.ukclinicalpharmacy.org/drug/enoxaparin/) supports dose/timing verification and specialist planning when emergency surgery cannot follow elective intervals; no invented hold order or last-dose time. [NICE NG234 recommendations](https://www.nice.org.uk/guidance/ng234/chapter/recommendations), especially 1.8, supports urgent corticosteroids and specialist management of neurological MSCC. Existing 10-mg loading/4-mg q6h local order is retained as chart data, not represented as the NICE loading regimen. Reviewers should source-check that retained regimen if clinically accepting the whole case.

**Gate map:** P1 typed baseline; P2/P3 `stage_1`; P4/P5 `stage_2`; P6 `stage_3` (highest). Visible update-stage counts **0/1/1/2/2/3**, plus baseline on each. All three updates are reachable pre-Submit through part navigation.

**Residual hints:** MRI canal narrowing, cord edema and surgery recommendation strongly support P1; retained as unfolding result/order data. The dexamethasone order supports P2, but the learner must prioritize administration; completed administration was removed. Catheter/output data support bladder dysfunction but do not state its mechanism. Stage 3 raw motor and sensory findings can inform family discussion; no prognosis or guarantee appears. P5’s unmarked response alternatives describe surgical goals and overlap P1/P4 concepts; option redesign is outside scope. P4’s stem appropriately names the surgical recommendation after Stage 2.

**Verification:** All required commands pass, including audit **GATE PASSED (warnings present)**, census:check with no movement, all requested regression groups and build. [Results/logs](docs/evidence/MAINT-2026-12-11-SCC/checks.json). [Audit comparison](docs/evidence/MAINT-2026-12-11-SCC/audit-vs-main.diff): same gate/warnings as main; only empty-vs-absent raw-draft directory wording differs. Keyed scores P1–P6 **1/1, 1/1, 1/1, 4/4, 1/1, 4/4**, parent **12/12**. No changed-key part requires a partial control.

**Learner history:** IDs and keys preserved; submitted history stays recorded and no silent regrading is requested. The changed content fingerprint sends active sets containing this parent through recovery. Exact before/after fingerprints are recorded in scope-scoring.json.

**Render evidence:** [file:// walk/submission procedure](docs/evidence/MAINT-2026-12-11-SCC/render-check.mjs), [results/build identity](docs/evidence/MAINT-2026-12-11-SCC/render-results.json). EN and EN/ZH each walked 1→6, 6→1 and 3→2→1; all 30 visits matched expected gates, no removed string appeared pre-Submit. Both keyed submissions scored 12/12; every part's full correct and per-choice feedback rendered, including Chinese opened via `card.evaluate`. Screenshot P6 inspected. Fingerprint `fnv1a64-v1:296ef78ef1f60cee` → `fnv1a64-v1:cb470a10e68ae2ea`. The initial automation used the wrong radio role for matrix buttons; corrected selector and reran successfully. No app changes.

**r2 (Claude, 2026-12-11; Neon RETURN on P6 at `3d4a24c`; GPT Pro had accepted r1).** Neon found that P6's "improvement from that preoperative status" and "persistent spinal cord dysfunction" were not mutually exclusive: strength going from 2/5 to 3/5 is improved yet still dysfunctional. The stem phrase also named P1's diagnosis, and that stem is reachable before Submit. r2 makes 6 preconditioned ops ([patch](scripts/patches/2026-12-11-case-scc-r2.ts)):
- **P6 stem.** It now asks whether each finding is "improved compared with Stage 2, even if not yet normal, or unchanged from Stage 2". "Spinal cord dysfunction" is removed.
- **P6 columns.**
  - `opt_per`: "Unchanged from Stage 2: the deficit is still present" (与阶段 2 相比无变化：功能缺损仍然存在).
  - `opt_imp`: "Improved compared with Stage 2, even if not yet normal" (与阶段 2 相比有改善（即使尚未恢复正常）).
  - Each label stands on its own. Every row's Stage 2 → Stage 3 comparison fits exactly one column: strength 2/5 → 3/5 is improved; Babinski positive → positive is unchanged; sensory level T6 → T8–T9 is improved; perineal sensation absent → absent is unchanged.
  - Rows, IDs, order and key are unchanged.
- **P6 rationale, row feedback and strategy.** These now use the same framing.
- **P4 (Neon's nonblocking note).** The EN `opt_b`, the rationale and the `opt_b` feedback now say "the time of the last enoxaparin dose", which matches the ZH 末次给药时间. ZH and the key are unchanged.
- **Residual (P1).** The Stage 1 MRI (epidural mass, canal narrowing, cord edema) is reachable from P1 before Submit and points strongly to P1's answer. GPT accepted it as unfolding result data. P3 `opt_c` and P5's response options also name compression. Removing the P6 phrase takes away one stem-level cue, but it does not change this exposure. Removing the MRI or redesigning the P3 and P5 options would go beyond the findings.

r2 evidence:
- Parent scores 12/12 with the key. The P6 key scores 4/4; flipping row_1 to `opt_per` scores 3/4.
- Only this parent differs from r1.
- validate-bank (66 OK) passes. The audit reports GATE PASSED, with output identical to r1. census:check is up to date. The seven test suites pass.
- Fingerprint: `cb470a10e68ae2ea` → `fnv1a64-v1:9cd2c9fad6d66c51`.
- Inspectable render packet: [r2/README.md](docs/evidence/MAINT-2026-12-11-SCC/r2/README.md). It covers build and bank identity at `7e655b9`; the 1→6→1, forward, reverse and 3→2→1 walks in EN and EN/ZH; the absence of the old text; the presence of the new labels; and post-Submit feedback, 12/12.

**Independent review of r2:** GPT Pro and Neon cleared the P6 categories, the four comparisons and the P4 timing language at `680c6ff`. GPT returned one narrow point.

**r3 (Claude, 2026-12-11; GPT Pro RETURN at `680c6ff`).** GPT found no applicable primary evidence for the P6 correct-rationale claim that upper motor neuron signs and sacral function "often recover last, if at all". One op ([patch](scripts/patches/2026-12-11-case-scc-r3.ts)) trims the claim in EN and ZH to the day-1 observation: "On postoperative day 1, bilateral positive Babinski signs and absent perineal sensation are unchanged from Stage 2."
- **Unchanged:** key, gates and row feedback. The fingerprint stays at `9cd2c9fad6d66c51`.
- **Scores:** 12/12 with the key, and 3/4 for the P6 control with row_1 flipped.
- **Checks:** validate-bank, audit GATE PASSED, census:check, the seven test suites and the build all pass.
- **Render packet:** [r3/README.md](docs/evidence/MAINT-2026-12-11-SCC/r3/README.md).
- **Not changed:** the P1 MRI look-ahead. GPT accepted it as unfolding data; Neon called it a blocker for baseline recognition under free navigation. **Owner decision (Luke, 2026-12-11):** GPT's position stands. The strongly diagnostic Stage 1 MRI is allowed as unfolding result data reachable before Submit, so P1 stays as is.

**Independent review of r3:** GPT Pro accepted at `8c9ac94` and at the integrated head `704a9e6` (Promotion Gate run 48862777201): the prognosis generalization is gone in EN and ZH, the score is 12/12, and the flipped-row control scores 3/4. Neon accepted the bilingual rationale at `8c9ac94` (content only). Luke's P1 MRI decision is recorded: the navigation risk is accepted for this case, not technically eliminated. Recorded in the Dec 12 history PR. **Merge:** approved by Luke, 2026-12-11.

## MAINT-2026-12-11-WARF — Whole-case repair: `gpt_case_warfarin_mvr_2026_06_11_01`

**Producer:** Codex. **Independent review: pending** — GPT and Gemini Neon required. Findings #92–#93. Luke merges and publishes; no history edit, merge or deployment.

**Scope:** 3 preconditioned `setValue` operations on this parent only in `banks/gpt-canonical.json`, applied via [patch](scripts/patches/2026-12-11-case-warfarin-mvr.ts), `--allow-canonical --reason MAINT-2026-12-11-WARF`. Base `cf87080`. The stage split replaces the entire `caseStudy.stages` array with the complete old array as `before`. [EN/ZH field manifest](docs/evidence/MAINT-2026-12-11-WARF/field-manifest.md), [machine manifest](docs/evidence/MAINT-2026-12-11-WARF/field-manifest.json), [scope/scoring proof](docs/evidence/MAINT-2026-12-11-WARF/scope-scoring.json), [reproducible verification](docs/evidence/MAINT-2026-12-11-WARF/verify.ts). Every other parent is identical; bank/part/option/row/column IDs and order unchanged. Every existing stage and exhibit ID is retained in the same order; only `stage_3_0700` and its new exhibit `stage_3_0700_orders` are added. All structured panels are byte-identical. Restoring precisely the manifest paths reproduces the original parent. Preserve all concurrent ledger entries on rebase/merge.

**Clinical decisions:** The original combined stage already contained neutral orders/results, not the nursing-action narration identified in the earlier audit. Its 0700 order paragraph moves verbatim in EN/ZH into the new orders stage; its 1100–1200 findings paragraph stays verbatim in the existing `stage_3_1200` and existing `stage_3_orders_outcomes` exhibit, along with the original response panels. Titles distinguish the two times. No medication dose, route, infusion duration, result or order content changes. P5 gates on `stage_3_0700`; P6 retains `stage_3_1200`. P1 feedback deletes the uncharted ED hold and cardiology continuation rather than add a baseline hold order that would cue the answer. P1/P2 typed-baseline gates remain appropriate: INR/bleeding and home medications/naproxen are visible at baseline. P3 sees the original oral vitamin K order and stable findings; P4 sees the evening and morning trend; P5 sees reversal orders; P6 sees response and pending GI/urology assessments. No key changes.

**Sources:** [ACC 2020 anticoagulant-related bleeding pathway summary](https://www.acc.org/Latest-in-Cardiology/ten-points-to-remember/2020/07/10/11/26/2020-ACC-Expert-Consensus-Decision-Pathway-on-Bleeding) supports anticoagulant interruption in bleeding requiring hospitalization/intervention and vitamin K/4-factor PCC for major VKA bleeding, with reassessment for restart after control. [Phytonadione label](https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=226c0a5c-3e04-65a9-01ac-e67aad9a430a) warns of severe IV hypersensitivity and directs very slow IV administration, no faster than 1 mg/min. The retained 10-mg/30-minute order is below that maximum. The repair changes chart boundaries and removes an unsupported historical claim; it does not independently prescribe a reversal or restart regimen.

**Gate map:** P1/P2 typed baseline; P3 `stage_1_1400`; P4 `stage_3_0645`; P5 new `stage_3_0700`; P6 `stage_3_1200` (highest). Visible update counts **0/0/1/3/4/5**, plus baseline on each. P5’s own chart excludes the later response; every update through 1200 can still be reached from another part before Submit, as the app allows.

**Residual hints:** Reversal prescriptions necessarily support the P5 medication-safety question and earlier severity assessments, but no completed pump use, product checking, priority report or infusion monitoring is narrated in a stage. The retained 30-minute order informs infusion speed; the learner must distinguish correct administration/monitoring from delaying PCC. Later raw INR, urine and hemoglobin findings can still be seen by navigating to P6; splitting does not create a navigation barrier, and neutral results are allowed by the brief. Target INR and mechanical valve history are baseline clinical data, not a decision to continue warfarin despite bleeding. The Stage 2 meeting to review medications remains a generic encounter note; it does not state the P2 teaching or NSAID mechanisms. P5/P6 feedback retains prior post-Submit teaching narratives; the chart contains no equivalent completed nursing-action answers.

**Learner history:** Parent/part/choice IDs and all keys retained; submitted historical results remain recorded with no silent regrading. The content fingerprint changes (exact hashes in scope-scoring.json), so active sets containing this case enter recovery. Keyed scores P1–P6 **1/1, 4/4, 3/3, 5/5, 5/5, 1/1**, parent **19/19**. No changed-key part requires a partial control.

**Verification:** All required commands pass: validate-bank (797), audit **GATE PASSED (warnings present)**, census:check (no movement), schema-bank, case-completeness, audit-stage-refs, text-hygiene, exam-layout, grading, review-memory and build. [Command results](docs/evidence/MAINT-2026-12-11-WARF/checks.json), [audit comparison](docs/evidence/MAINT-2026-12-11-WARF/audit-vs-main.diff): same main gate/warnings; only absent-vs-empty raw draft directory wording differs. [file:// procedure](docs/evidence/MAINT-2026-12-11-WARF/render-check.mjs), [results/build identity](docs/evidence/MAINT-2026-12-11-WARF/render-results.json): EN and EN/ZH each walked 1→6, 6→1 and 3→2→1; all 30 visits matched gates, zero removed-string hits pre-Submit. P5 shows four updates through 0700 and P6 five through 1200. Both keyed submissions score 19/19; every part's full correct/per-choice feedback renders, including Chinese reveals clicked via `card.evaluate`. P5 bilingual screenshot inspected. Fingerprint `fnv1a64-v1:34cb5b566205751d` → `fnv1a64-v1:4767e5e9f7e6cffc`.


**r2 (Claude, 2026-12-11; Neon conditional pass at `ae9abde` with a continuity request; GPT Pro accepted r1).** Neon raised two gaps that were already in the base:
- The 0700 order covered only type and crossmatch, yet at 1100–1200 the second PRBC unit is infusing.
- The 1100 INR of 3.8 had no PCC administration time or earlier post-PCC INR.

r2 makes 2 preconditioned ops ([patch](scripts/patches/2026-12-11-case-warfarin-mvr-r2.ts)):
- **0700 orders:** "type and crossmatch 2 units PRBCs and transfuse 2 units when available" (ZH matches).
- **1100–1200 findings:**
  - the medication record documents the 0700 IV vitamin K and 4-factor PCC as given by 0800. Sequence and infusion rate are deliberately not stated, because P5 keys the pump and rate (B) and rejects delaying PCC (F);
  - PRBC unit 1 ran 0900–1030, and unit 2 started at 1100;
  - the 1100 INR of 3.8 is "the first INR since the reversal doses".
  
  Panels are unchanged.

**Not changed, for reviewers:** an INR of 3.8 about 3 hours after weight/INR-based 4F-PCC is a partial correction. I did not add an earlier post-PCC INR, because any value below 3.8 would turn the 1100 result into a rebound and change P6's premise. The reviewers should say whether the dose or the 1100 INR needs adjusting.

**Residual:** "given by 0800", with no INR between the doses, is reachable from P5 through P6 before Submit. It implies the PCC was not held for a repeat INR, which weakly cues that P5 F is wrong. Neon asked for this timestamp, and P5's own feedback teaches the same point.

**Evidence:**
- Parent scores 19/19 with the key, and no part or key changed. Only this parent differs from r1.
- validate-bank (797 OK), audit GATE PASSED (identical to r1), census:check up to date, seven test suites pass.
- Fingerprint `4767e5e9f7e6cffc` → `fnv1a64-v1:6f8ab61b828d9fb9`.
- Render packet: [r2/README.md](docs/evidence/MAINT-2026-12-11-WARF/r2/README.md).

**Independent review of r2:** GPT Pro and Neon both returned it at `dbe47de`. They passed the transfusion continuity, but neither accepted INR 3.8 as an unexplained first INR 3 or more hours after weight/INR-based 4F-PCC and IV vitamin K. Both also flagged the "by 0800" plus "first INR" wording as a shortcut against P5 F.

**r3 (Claude, 2026-12-11).** 3 preconditioned ops ([patch](scripts/patches/2026-12-11-case-warfarin-mvr-r3.ts)):
- **1100–1200 exhibit.**
  - Adds an early post-PCC INR ("INR at 0830: 1.4") and a compatible 1100 INR of 1.5 in EN, ZH and the structured INR row (previously 3.8).
  - Sources: the Kcentra label (Table 8: median 1.3, range 0.9–2.5 at 2–3 h after infusion start) and the 2023 ACC/AHA/ACCP/HRS guideline (early INR within 30 minutes after PCC).
  - Removes "by 0800" and "the first INR since the reversal doses". The medication record now says only that the 0700 doses "are documented as given". It states no sequence and makes no claim that there was no interim lab.
  - Unchanged: the weight/INR-based PCC order and the PRBC order and timeline.
- **P6 B (distractor).** It changes from "The INR is close enough to the target range…" to "The INR has corrected, so routine every-4-hour vital signs are sufficient and hourly urine assessment can stop." It is still incorrect, because close monitoring must continue. The B feedback matches.
- **P6 correct rationale.** It now separates acute reversal from maintenance anticoagulation: the INR is now below the 2.5–3.5 valve range, so thrombosis risk is rising, and the timing of restarting anticoagulation and any bridging is a provider decision after bleeding control. Key A and its feedback are unchanged.

**Evidence**
- Scores: 19/19 with the key. P5 key plus F scores 4/5, and P6 B scores 0/1.
- validate-bank, audit GATE PASSED, census:check, the seven test suites and the build all pass.
- The fingerprint changes from `6f8ab61b828d9fb9` to `fnv1a64-v1:c3c88aad0c447e92`.
- Render packet: [r3/README.md](docs/evidence/MAINT-2026-12-11-WARF/r3/README.md), with 5→6→5, forward, reverse and 3→2→1 walks in EN and EN/ZH.

**Independent review of r3:** GPT Pro accepted at `d57d832` and at the integrated head `3e3fead` (Promotion Gate run 48862784835), and Neon accepted the revised content at `d57d832`. Both find the INR values plausible: 1.4 at 0830 and 1.5 at 1100. The score is 19/19, P5 A–E plus F scores 4/5, and P6 B scores 0/1. One nonblocking note: P6 C's feedback says the coagulopathy persists, which is imprecise at INR 1.5; later copy could cite recent major bleeding, the ongoing source evaluation and fall risk instead. Recorded in the Dec 12 history PR. **Merge:** approved by Luke, 2026-12-11.

## MAINT-2026-12-11-WOUND: Stage 3 split for `gpt_gap_2026_06_12_nonmcq_balanced_b_case_wound_teachback_04`

**Producer:** Claude (Opus 5.5). **Independent review:** GPT Pro and Gemini Neon; see the review paragraphs below.

**Source of the work:** the deliberate PR #112 cap on P4/P5 (Clanker P5 #95, triage 1c), and #96 (the L×W area is not labelled an estimate). Luke approved the stage-split round on 2026-12-11.

**Scope:** 7 preconditioned `setValue` ops on this one parent in `gpt-canonical.json` ([patch](scripts/patches/2026-12-11-case-wound-teachback-stage-split.ts)). Base `main` is `cf87080`.
- Unchanged and byte-identical: Stages 1 and 2, P1–P3, the P5 options, key and feedback, the title, the summary, and all IDs.
- No other record in any bank changed. This was checked record by record against `main`.

**Changes**
- **Stage 3 (#95).** It narrated the re-teaching sequence that P5 keys (setup and hand hygiene, saline, dressing, offloading, when to call). It also narrated the spouse's coached correct return demonstration, which is P2's second blank. It now contains only follow-up data:
  - the visit is 1 week later;
  - the measurement that P4 needs;
  - the wound-care provider saw the client, and the saline and prescribed-dressing order is unchanged;
  - the spouse is present for teaching.
  
  The title changes from "Follow-up measurement and revised plan" to "Follow-up home visit". The stage and exhibit IDs are kept.
- **Gates (#95).** P4 and P5 move from `stage_2_teachback` to `stage_3_followup`. The gate map is now s1, s2, s2, s3, s3, with the highest gate at `stage_3_followup`.
- **P4 (#96).**
  - The stem says length × width is used "to estimate wound surface area".
  - The blank prompt reads "increase in estimated area, cm²".
  - The rationale states that L×W overstates the area of an irregular wound, so trends should use the same method each time (Langemo et al., *Adv Skin Wound Care* 2008;21(1):42-45, PMID 18156829; the r1 entry gave the wrong pages, corrected in r2).
  - The answer stays 1.68, with the same tolerance.
- **Parent stem (cue sweep).** "a failed caregiver teach-back" named P2's first-blank key on every part. It now reads "a caregiver teach-back".

**Exposure before Submit.** Stage 3 is now reachable from P1–P3. It holds a measurement, the provider follow-up with an unchanged order, and the spouse's presence. None of these is a P1–P3 key.
- **Residual:** "the wound-care provider saw the client" confirms that contact happened. P3's stem already presupposes that contact, and the stage doesn't say which finding prompted it.

**Rendered check:** file:// build at this branch, Preview Lab, Live answer, unsubmitted.
- Paths walked: 1→5, 5→1 and 3→4→2, in EN and EN/ZH with every reveal opened.
- P1 shows s1; P2 and P3 show s1–s2; P4 and P5 show s1–s3.
- None of the removed Stage 3 strings appear ("re-teaches", "correct return demonstration", "revised plan", and their ZH).
- The new parent stem renders in EN and ZH.
- After Submit, the new P4 rationale and blank prompt render in EN and ZH.

**Scoring:**
- Whole case: 10/10 with the key, before and after.
- P4: 1.68 earns 1/1; 1.7 and 5.04 earn 0.

**Checks:**
- validate-bank (gpt, 797 OK).
- audit GATE PASSED, with output identical to `main`.
- census:check up to date.
- schema-bank, case-completeness, audit-stage-refs, text-hygiene, exam-layout, grading and review-memory all pass.
- The build passes.

**Learner history:** IDs and keys are preserved. The fingerprint changes from `fnv1a64-v1:610accdd059b67bc` to `074a5c9d7095468c`, so active sets that contain the case can enter recovery. Stored answers keep their meaning.

**Independent review of r1 (at `50d6d72`):** GPT Pro passed the content, keys and math (10/10) but marked it NOT VERIFIED because the r1 render runs had no inspectable build-bound record. Neon returned the Langemo citation: the r1 entry gave the wrong pages. Neither asked for a key or sequencing change.

**r2 (Claude, 2026-12-11).**
- **Citation:** corrected to Langemo et al., *Adv Skin Wound Care* 2008;21(1):42-45, PMID 18156829. Fixed in the r1 entry above and in the r1 patch note.
- **P4 rationale (1 op, [patch](scripts/patches/2026-12-11-case-wound-teachback-r2.ts)):** "overstates" is hedged to "can overestimate" the area of an irregular wound, in EN and ZH (可能高估).
- **Unchanged:** key, gates, stages and blank. The fingerprint stays at `074a5c9d7095468c`, and the keyed score is 10/10.
- **Not taken:** the optional reframing of P5 D's barriers as troubleshooting after the return demonstration. It would change sequencing text, and no reviewer required it.
- **Checks:** validate-bank, audit GATE PASSED, census:check, the seven test suites and the build all pass.
- **Render packet:** [r2/README.md](docs/evidence/MAINT-2026-12-11-WOUND/r2/README.md). It is build-bound at `701959f` and covers EN and EN/ZH with Show all stages off: forward, reverse, 1→4→1, 2→5→2 and 3→4→5→3. It confirms that the old wording is absent and that the revised P4 prompt and feedback render after Submit (10/10).

**Independent review of r2:** GPT Pro and Neon accepted at `9a7c737`. The citation, hedge and 1.68 cm² are correct, and the score is 10/10. GPT inspected the build-bound packet: 10 walks and 40 observations. Luke merged it as `34e4b24`. Recorded in the Dec 12 history PR.

## MAINT-2026-12-11-PINUT: stage split and option fixes for `gpt_gap_2026_06_12_nonmcq_balanced_case_pressure_injury_nutrition_03`

**Producer:** Claude (Opus 5.5). **Independent review:** GPT Pro and Gemini Neon; see the review paragraphs below.

**Source of the work:** Clanker P5 findings:
- #97: the deliberate PR #112 cap on P4/P5 (triage 1c).
- #98: the P1 category treats nonblanchable redness as only a risk.
- #99: the P3 incontinence sequence has no hand hygiene or gloves.

Luke approved the stage-split round on 2026-12-11.

**Scope:** 10 preconditioned `setValue` ops on this one parent in `gpt-canonical.json` ([patch](scripts/patches/2026-12-11-case-pressure-injury-nutrition.ts)). Base `main` is `cf87080`.
- **Unchanged:** every key, ID and option order; P2 is byte-identical; the title, summary and baseline are unchanged.
- No other record in any bank changed. This was checked record by record against `main`.

**Changes**
- **Stage 2 (#97).** It was titled "Care plan update" with the exhibit "Interventions under review".
  - It said a dietitian consult was available today and that heel protectors and moisture barrier were stocked. That cued P4 D, B and E, and P2's second blank.
  - It is now "Later the same shift" with the exhibit "Afternoon notes". It holds only data: the redness is unchanged at 3 × 2 cm, nonblanchable, with skin intact (P4's stem says the redness persists); there was another incontinence episode; the client ate 25% of lunch; the nursing assistant asked about massage; the family asked about a donut cushion.
  - The stage and exhibit IDs are kept.
- **Stage 3 (#97).** "accepts vanilla oral supplement" narrated the supplementation that P4 D and P2 key, so it is removed. "skin intact" is added. The measurements P5 keys are unchanged.
- **Stage 1 (consistency).** The redness size was 4 × 3 cm. That contradicted Stage 3's "yesterday 3 × 2 cm, today 4 × 3 cm", so it now reads 3 × 2 cm. No part keys the Stage 1 size.
- **Gates (#97).** P4 moves from `stage_1_skin` to `stage_2_plan`. P5 moves from `stage_1_skin` to `stage_3_trend`. The map is now s1, s1, baseline, s2, s3, with the highest gate at `stage_3_trend`.
- **P1 (#98).**
  - Column `c1` changes from "Increases risk" to "Risk factor or existing skin injury", and the stem matches.
  - The rationale and the r4 feedback now name nonblanchable redness over intact skin as an existing Stage 1 pressure injury (NPIAP 2016 staging).
  - The summary sentence no longer calls low albumin a risk. Albumin isn't a row, and it is not a reliable marker of nutritional status.
  - The key is unchanged (r4 → c1).
- **P3 (#99).**
  - Option A now reads "Gather supplies, provide privacy, perform hand hygiene, and put on gloves".
  - Option C now reads "Change gloves, apply moisture barrier, and replace damp linens".
  - The rationale and the A/C feedback match.
  - The key [A, B, C, D] is unchanged. Sources: CDC hand hygiene in healthcare settings and the WHO 5 moments.

**Exposure before Submit.** Stages 2 and 3 are now reachable from every part.
- Neither stage names a P1–P5 key.
- The nursing assistant's and family's questions raise P4's distractors C and F without judging them.
- The Stage 3 enlargement is the data P5 computes from, and the P5 stem already states it.
- **Residual:** P4's stem, which is visible before Submit, still says the redness persists. That is now chart-supported, and it gives away no key.

**Rendered check:** file:// build at this branch, Preview Lab, Live answer, unsubmitted.
- Paths walked: 1→5, 5→1 and 3→4→2, in EN and EN/ZH with every reveal opened.
- Visible stages: P1 and P2 show s1; P3 shows baseline only; P4 shows s1–s2; P5 shows s1–s3.
- None of the removed strings appear: the dietitian line, "stocked", the supplement, the old Stage 2 titles, the old Stage 1 size, the old column label, or the old P3 A (EN/ZH).
- After a keyed Submit, the new P1 column, the P1 rationale, and the P3 options and rationale render in EN and ZH.

**Scoring:** whole case 13/13 with the key, before and after. P5: 6 earns 1/1; 12 and 2 earn 0.

**Checks:**
- validate-bank (gpt, 797 OK).
- audit GATE PASSED, with output identical to `main`.
- census:check up to date.
- schema-bank, case-completeness, audit-stage-refs, text-hygiene, exam-layout, grading and review-memory all pass.
- The build passes.

**Learner history:** IDs and keys are preserved. The fingerprint changes from `fnv1a64-v1:aea0e02e6dcdc8d4` to `1f585923b5c35cc0`, so active sets that contain the case can enter recovery. Stored answers keep their meaning.

**Independent review of r1 (at `eab6f0f`):** GPT Pro and Neon both returned P3 option C, the main rationale and the C feedback. "Change gloves" did not teach the dirty-to-clean transition. Both passed the rest: P1's inclusive category, the unanswered massage and donut questions, and albumin as context. GPT reran 13/13.

**r2 (Claude, 2026-12-11; 2 ops, [patch](scripts/patches/2026-12-11-case-pressure-injury-nutrition-r2.ts)).**
- **P3 option C** now reads "Remove soiled gloves, perform hand hygiene, and put on clean gloves; then apply moisture barrier and replace damp linens". The ZH is "脱下污染手套，进行手卫生，戴上清洁手套；然后涂防潮屏障并更换潮湿床单".
- **Main rationale and C feedback** teach the same sequence in EN and ZH, before any barrier or linen work. Sources: CDC, Hand Hygiene in Healthcare Settings (after glove removal, and when moving from a contaminated body site to a clean task); WHO, 5 Moments.
- **Unchanged:** the key A→B→C→D, the option IDs and order, and every other part. Keyed score is 13/13.
- **Fingerprint:** `1f585923b5c35cc0` → `fnv1a64-v1:9e328f59476c4445`.
- **Checks:** validate-bank, audit GATE PASSED, census:check, the seven test suites and the build all pass.
- **Render packet:** [r2/README.md](docs/evidence/MAINT-2026-12-11-PINUT/r2/README.md). It is build-bound at `6dfd8fe`, runs in EN and EN/ZH with Show all stages off, and covers five walks per mode, the absence of old wording and post-Submit feedback (13/13).

**Independent review of r2:** GPT Pro and Neon accepted P3 at `fddc839`. A→B→C→D, the baseline P3 gate and 13/13 all hold. Luke approved the merge, and it landed as `a9d0f33`. Recorded in the Dec 12 history PR.

## MAINT-2026-12-11-HIPAA6: Part 6 stage split for `gpt_case_hipaa_disclosure_breach_01`

**Producer:** Claude (Opus 5.5). **Independent review:** GPT Pro and Gemini Neon; see the review paragraphs below.

**Source of the work:** the deliberate PR #112 cap on P6 (P5 triage 1c, Clanker #69). Stage 2 narrated RN Jordan's mitigation, which is P4's key. Stage 3 named the formal breach investigation of RN Casey's access, which is P3's key. So every part was capped at `stage_1`, and P6 evaluated outcomes that no part ever showed. Luke approved the stage-split round on 2026-12-11.

**Scope:** 3 preconditioned `setValue` ops on this one parent in `gpt-canonical.json` ([patch](scripts/patches/2026-12-11-case-hipaa-p6-stage-split.ts)). Base `main` is `cf87080`.
- Unchanged: Stage 1 (byte-identical), P1–P5 (byte-identical), P6 options, key, feedback and IDs, title and summary.
- No other record in any bank changed. This was checked record by record against `main`.

**Changes**
- **Stages.** `stage_2` and `stage_3` are replaced by a single neutral `stage_2`, "Stage 2: 1400-1900, follow-up records". It contains:
  - the Privacy Officer's open breach-determination review of the morning events, with the EHR audit trail saved;
  - a security note that the phone and photo are held with the instructor pending direction, that the instructor is named on the incident report, and that cloud syncing will be checked;
  - a release-of-information log showing no release to Robert or the employer;
  - the unit manager's note that the incident reports were received before 1200 and are not referenced in the medical record;
  - no further calls logged through 1900;
  - the 1900 vital signs and dressing.
- **Removed from the reachable chart:** Robert's separation statement, the charge-nurse escalation, the HIM routing of the fax, the hallway move, RN Jordan's narrated actions, the naming of RN Casey's access as the investigated event, the patient's 1530 question, and the 1700 safeguards. The `stage_3` ID is retired; no part referenced it.
- **P6 stem** now begins "Review the 1400-1900 follow-up records." **P6 gate** moves from `stage_1` to `stage_2`. The highest gate is now `stage_2`.

**Exposure before Submit.** The new Stage 2 is reachable from every part.
- Each record restates no more than the P6 option text that is already reachable before Submit: P6 `b` (review open, audit trail), `d` (photo, device, instructor, cloud syncing), `c` (no release to Robert or the employer), `a` (reports complete and not in the record), the premise of `f` (no further calls), and `e` (stable vitals, dressing).
- The review is attributed to "the morning events" rather than to RN Casey's access, so P3's key is not named. The fax is not tied to HIM, so P4 `c` gains nothing beyond P4's own wording.
- **Residual hints (accepted):** the security note and the release log are the downstream results of P4 `d`, `a` and `c`. P6 `d` and `c` already disclose the same facts, so this split adds no exposure, but the coupling between P4 (generate solutions) and P6 (evaluate outcomes) remains. The baseline policy already states that incident reports stay out of the record, which bears on P4 `f`.

**Rendered check:** file:// build at this branch, Preview Lab, Live answer, unsubmitted, "Show all stages" unchecked.
- Paths walked: 1→6, 6→1 and 5→4→3, in EN and in EN/ZH with every reveal opened.
- P1–P5 show Stage 1 only. P6 shows Stages 1 and 2.
- None of the removed Stage 2/3 strings appear (EN/ZH).
- After a keyed submit, the P6 stem, the Stage 2 records and the P6 feedback render in EN and ZH.

**Scoring:** whole case 21/21 with the key, before and after. P6 is unchanged apart from its stem and gate.

**Checks:**
- validate-bank (gpt, 797 OK).
- audit GATE PASSED, with output identical to `main`.
- census:check up to date.
- schema-bank, case-completeness, audit-stage-refs, text-hygiene, exam-layout, grading and review-memory all pass.
- The build passes.

**Learner history:** IDs and keys are preserved. The fingerprint changes from `fnv1a64-v1:5c4abc95e063cf02` to `4bc45048cd019c1f`, so active sets that contain the case can enter recovery. Stored answers keep their meaning.

**Independent review of r1 (at `3a7837f`):** GPT Pro and Neon both returned it. GPT reran 21/21.
- **H1.** On a pre-Submit P4→P6→P4 path, two Stage 2 records confirmed P4 answers as completed actions:
  - The 1445 security note (phone and photo held with the clinical instructor, instructor named on the incident report) confirmed P4 `q4_d`.
  - The 1600 unit-manager note (incident reports received, none referenced in the chart) confirmed `q4_b` and refuted `q4_f`.
- **H2.** `q6_c` and its feedback asserted that no PHI was disclosed. The ROI log supports only that no release was logged.
- **Neon.** It flagged report receipt vs completion in `q6_a`, and an open review or sync check vs completed containment. It asked for a tighter stem, device custody kept facility-policy-specific, and 信息披露记录 for ROI.

**r2 (Claude, 2026-12-11; 5 ops, [patch](scripts/patches/2026-12-11-case-hipaa-p6-r2.ts)).** The coupled constructs are reworked, not hidden. P6 stays answerable from Stage 2.
- **Stage 2.**
  - The 1445 note now records only that, at the Privacy Officer's request, security has opened a check for cloud syncing, with no result yet. It has no custody, instructor or incident-report detail, and no outcome that could cue P3's photo-vs-Casey choice.
  - The 1600 note is removed.
  - The ROI log's ZH heading is now 信息披露记录.
  - 1430, the call log and the 1900 vitals are unchanged.
- **P6 stem:** "Which findings support that exposure from the morning privacy events has been limited and that the events are under formal privacy review?"
- **P6 options.** The count stays at 6.
  - `q6_a` (incident reports complete and not in the chart) is removed with the 1600 note.
  - `q6_c` now reads "The release-of-information log records no release of Mrs. Torrance's information to Robert or to the employer."
  - `q6_d` is now a distractor: "Security has opened a check …, so the photo's exposure is known to be limited." It tests a pending check against completed containment.
  - New distractor `q6_g`: an open review means the notification decision "has already been made".
  - `q6_b`, `q6_e` and `q6_f` are unchanged.
- **Key change.** P6 is now `q6_b`, `q6_c`, with the rationale and feedback rewritten to match in EN and ZH. The `q6_c` feedback limits its claim to logged releases (H2).
- **Not changed:** P4's `q4_d` custody wording. P4 already says "pending Privacy Officer or security direction", and P6 no longer restates it.

**Scores:**
- Keyed: 19/19. P6 is now worth 2.
- P6 controls: `b,c,d` scores 1/2, `b,c,g` 1/2, `b` 1/2, and all six 0/2.

**Fingerprint:** `4bc45048cd019c1f` → `fnv1a64-v1:206b2c279f30af46`.

**Exposure before Submit:** a P4 learner can still reach the following through Stage 2 and the P6 options:
- the Privacy Officer review of "the morning events" (1430);
- a requested photo sync check (1445);
- no logged release to Robert or the employer (1500).
These imply that the events reached the Privacy Officer. They do not confirm any of P4's six actions: no custody or instructor detail, no incident-report filing or chart separation, and no HIM routing or patient authorization. GPT judged the generic 1430 review acceptable in r1.

**Checks:**
- validate-bank, census:check, the seven test suites and the build all pass.
- The audit reports GATE PASSED, with output identical to r1.

**Render packet:** [r2/README.md](docs/evidence/MAINT-2026-12-11-HIPAA6/r2/README.md). It is build-bound at `eb61732`, in EN and EN/ZH with Show all stages off. It covers forward, reverse, 4→6→4, 3→6→3 and 1→6→1, confirms the old wording is absent, and records post-Submit feedback at 19/19.

**Independent review of r2:** see the next paragraph.

**Independent review of r2 (at `ae6e538`):** Neon accepted. GPT Pro returned one narrow bilingual feedback issue. Both agree that the cross-part action confirmation and the overbroad no-disclosure key are closed, and that P4's existing custody wording is nonblocking. GPT's issue: the P6 main rationale assumed an open review means no notification decision has been made, and the `q6_g` feedback taught waiting for review completion as a rule. The chart documents neither.

**r3 (Claude, 2026-12-11; 1 op, [patch](scripts/patches/2026-12-11-case-hipaa-p6-r3.ts)).**
- **Wording.** The P6 main rationale and the `q6_g` feedback now use GPT's wording: "The records show that the review is open; they do not establish whether a notification decision has been made." In ZH: 记录显示审查正在进行，但未说明是否已经作出通知患者与否的决定。
- **`q6_g`** stays wrong because concluding the decision was made goes beyond the evidence.
- **Main rationale.** Where it describes the combined evidence, it now says "support" instead of "show" (Neon, optional).
- **Unchanged:** key `q6_b`, `q6_c`, the options, the gates and 19/19. Rationale text is outside the fingerprint, so it stays `206b2c279f30af46`. The P6 controls are unchanged.
- **Checks:** validate-bank, audit GATE PASSED, census:check, the seven test suites and the build all pass.
- **Render packet:** [r3/README.md](docs/evidence/MAINT-2026-12-11-HIPAA6/r3/README.md). It is build-bound at `1bfcc06`, uses the same walks as r2, and asserts that the replaced r2 wording is absent and the r3 wording renders after Submit in EN and ZH.

**Independent review of r3:** GPT Pro accepted at `6183998` with zero blocking findings. Four text values changed, all 64 P6 selections grade the same as in r2, the score is 19/19 and the fingerprint is `206b2c279f30af46`. Final-head CI passed (Promotion Gate run 48888104520). Neon accepted r2, and r3 changes only the four strings GPT returned. **Merge:** approved by Luke, 2026-12-12.

## MAINT-2026-12-12-FB01-ADRENAL: adrenal crisis re-key, `gemini_b1_05` (unsafe teaching)

**Producer:** Claude (Opus 5.5). **Independent review:** pending (Sol). **Finding:** FULLBANK-01 Workasaurus standalone shard s01, adjudicated Real/unsafe in `clanker/fullbank-01/triage/wave-1/DISPOSITIONS.md`.

**Defect:** The item keyed "Start an IV infusion of 0.9% Normal Saline at 200 mL/hr" first for a client with Addison's disease, vomiting, diarrhea and hypotension, and the rationale said hydrocortisone "follows immediate volume resuscitation". That teaches delaying the steroid in adrenal crisis. 200 mL/hr is also not resuscitation.

**Source:** [Society for Endocrinology, *Emergency guidance: acute adrenal insufficiency (adrenal crisis) in adult patients*](https://endocrinology.org/adrenal-crisis): "Please immediately inject 100mg hydrocortisone i.v. or i.m.", "followed by rapid rehydration with i.v. 0.9% saline solution (or equivalent)", given without delay for diagnostic tests.

**Scope:** 3 preconditioned `setValue` operations in `gemini-canonical.json` ([patch](scripts/patches/2026-12-12-fb01-adrenal-crisis-gemini.ts)): `correct` C → A; `rationale` (correct + all four byChoice, EN/ZH); `testTakingStrategy` (EN/ZH). Stem, options, option IDs and storage order, glossary and metadata are unchanged.

| Field | Before | After |
|---|---|---|
| `correct` | `["C"]` (saline 200 mL/hr) | `["A"]` (IV hydrocortisone 100 mg) |
| rationale | Volume first; hydrocortisone "follows immediate volume resuscitation" | Hydrocortisone 100 mg IV immediately, without waiting for labs; rapid 0.9% saline rehydration at once; 200 mL/hr is not resuscitation and must not delay the steroid |
| byChoice C | "Correct. Priority is treating hypovolemia." | Saline is needed, but 200 mL/hr is a maintenance-type rate and does not replace cortisol |
| strategy | ABCs: "Circulation (fluids) is the priority" | Replace the missing hormone first, then rehydrate rapidly; tests do not delay the steroid |

**Learner history:** ID preserved. **Key change:** stored attempts that chose C were graded correct and would now be wrong; attempts that chose A were graded wrong. Results already recorded stand. The question fingerprint changes (correct key), so active sets containing this item can enter recovery.

**Checks:** validate-bank (all banks), audit GATE PASSED (only movement: 4-option MC slot counts 117/110 → 118/109, still PASS), census:check up to date, test:non-mcq-bias, test:schema-bank, audit:text-hygiene unchanged from main, build. **Render:** [docs/evidence/MAINT-2026-12-12-FB01-ADRENAL/README.md](docs/evidence/MAINT-2026-12-12-FB01-ADRENAL/README.md).

**Reviews of r1 (`15d2c3a`):** Sol accepted, with an optional precision: allow concurrent resuscitation. An independent GPT review returned the PR because the rationale, the C feedback and the strategy (EN/ZH) implied that fluids wait for the steroid. Neither reviewer asked for a key change.

**r2, 3 ops ([r2 patch](scripts/patches/2026-12-12-fb01-adrenal-crisis-r2-gemini.ts)):**
- **Stem:** adds "IV access has been established" (已建立静脉通路), so the first-action question is about orders, not access.
- **Rationale:** hydrocortisone is given immediately, and rapid 0.9% saline starts at the same time or right after it; when both can be done, neither waits for the other. The listed 200 mL/hr order is too slow to count as resuscitation, which is why it is not the best first order. byChoice A and C say the same. The strategy reads "give the missing hormone without delay and start rapid fluid resuscitation alongside it".
- **Unchanged:** key A, options, IDs. **Render r2:** [r2/README.md](docs/evidence/MAINT-2026-12-12-FB01-ADRENAL/r2/README.md). The key gets full marks and the saline option is graded not correct.

## MAINT-2026-12-12-FB01-CONSTRUCT: construction batch, twelve items (FB01 s01 + sweep)

**Producer:** Claude (Opus 5.5). **Independent review:** pending (Sol). **Findings:** the ten construction defects from FULLBANK-01 Workasaurus standalone shard s01 (`clanker/fullbank-01/triage/wave-1/DISPOSITIONS.md`; `gemini_c9_08` was dismissed there) and Instinct sweep c1 on `cs_copd_01` Part 2 (`triage/sweep/SWEEP-DISPOSITIONS.md`). That makes 11 adjudicated defects across 12 items, with `vit_gpt_2026_07_02_t02_004` counted separately from `ekg_b4_mc_01`.

**Scope:** 19 preconditioned `setValue` operations: gpt 11 ([patch](scripts/patches/2026-12-12-fb01-construction-gpt.ts)), gemini 5 ([patch](scripts/patches/2026-12-12-fb01-construction-gemini.ts)), visual 2 ([patch](scripts/patches/2026-12-12-fb01-construction-visual.ts)), hard-cases 1 ([patch](scripts/patches/2026-12-12-fb01-construction-hard-cases.ts)). No answer key, option/row/segment/token ID, storage order or gate changes. One answer set widens: drain blank b1 now also accepts 1, 2 and 3 hours.

| Item | Defect | Change (EN/ZH) |
|---|---|---|
| `gpt_deepen_2026_06_23_bow_02` | `answer_cued`: the stem stated the DIC lab rule | Rule sentence removed; rationale and strategy no longer cite "the stem's rule" and name sepsis as the trigger |
| `ekg_b4_mc_01` | Stem described every PVC feature, so the strip was decorative | Stem now says "sees the rhythm shown". Strategy reads from the strip and drops "wide and bizarre complexes **always** indicate a ventricular origin" (aberrancy; that maintenance finding is closed here) |
| `vit_gpt_2026_07_02_t02_004` | Distractors (atropine; septic shock) could be rejected without the trend | B: "BP and SpO₂ still falling, second IM epinephrine needed now". D: "oxygenation improving but BP has not responded; fluid bolus". Only the trend (SBP 82→110, MAP 63→83, SpO₂ 88→97) rules them out. byChoice B/D cite the values |
| `gemini_p7_09` | Instruction asked for the one aid each row describes, but r4 is keyed to all three | "Select every mobility aid it applies to. An instruction may apply to more than one aid." |
| `gpt_deepen_2026_06_23_bcc_02` | s6 (suction while feeding) keyed under a policy with no matching clause | Policy now adds "the feeding tube is not connected to suction while a feeding is infusing"; byChoice s6 cites it |
| `gpt_gap_jun12_fib_drain_monitoring_01` | Numeric blank keyed exactly q4h, which depends on protocol | b1 prompt "Longest acceptable interval…", acceptable adds 1/2/3 hours (numeric 4 kept, so the displayed answer is 4). Rationale: q4h is the longest acceptable interval; q1–2h protocols are also correct |
| `gen_psi_batch2_06` | r2 read as denial; r3 read as adaptive coping | r2: yells at the family dog after a supervisor's criticism (displacement). r3: discusses statistics in detail but changes the subject when asked about feelings (intellectualization) |
| `gpt_canonical_or_incident_report_fall_059` | Charting vs incident-report order is convention | Stem states facility policy: health record entry before the incident report |
| `trad_batchD_08` | "Early signs of shock" did not name a type | "early (compensatory) stage of hypovolemic shock" in a client with acute blood loss |
| `trad_batchC_09` | Distractor C (unwashed raw vegetables) is also a food-safety risk | C → "Deli turkey reheated until steaming hot". Rationale: unheated deli meats; reheated to 165 °F (74 °C) or steaming hot is safer ([CDC, *Prevent Listeria*](https://www.cdc.gov/listeria/prevention.html)) |
| `gpt_format15_palliative_malignant_bowel_obstruction_bowtie` | Hyoscine-before-octreotide depends on the pathway | Stem names the pathway: the unit follows NICE NG31 (care of dying adults in the last days of life), which the rationale already cites |
| `cs_copd_01` Part 2 | Stem offered "respiratory alkalosis", which the grid has no column for | Removed from the stem |

**Learner history:** IDs preserved, no key changes, existing results stand. Stem, option and row text changes alter the question fingerprints of all twelve items. The drain item now also accepts 1, 2 and 3 hours, so a stored answer of 1–3 graded wrong would now grade right.

**Checks:** validate-bank (all banks), audit GATE PASSED with no output change vs main, census:check up to date, test:non-mcq-bias, test:schema-bank, test-visuals, test:visual-parity-promoted (199 snapshots), audit:text-hygiene unchanged vs main, build. **Render:** [docs/evidence/MAINT-2026-12-12-FB01-CONSTRUCT/README.md](docs/evidence/MAINT-2026-12-12-FB01-CONSTRUCT/README.md).

**Reviews of r1 (`34f5637`):** Sol and an independent GPT review both returned the drain blank, which asked for the longest interval but accepted 1–4, and `gemini_p7_09` r1, which fit a cane as well as a walker once the stem said "select every aid". Sol also asked for "persistent or recurrent" in vit option A, pasteurized milk in the hard-cheese distractor, a softer PVC strategy, and submitted grading on all twelve items. Both passed the COPD and visual-necessity repairs.

**r2, 9 ops (patches `scripts/patches/2026-12-12-fb01-construction-r2-{gpt,gemini,visual}.ts`):**
- **`gpt_gap_jun12_fib_drain_monitoring_01`:** the stem now names a hemodynamically stable client and the unit protocol: drain assessment at least every 4 hours for 24 hours, more often if the condition changes. b1 asks for the longest interval the protocol allows and accepts only `4`, `4 hours`, `every 4 hours`, `q4h` and `at least every 4 hours` (numeric 4 ± 0). Rationale and byChoice are rescoped to the protocol. The grading check gives 2/2 for 4 and its equivalents, and 1/2 for 1, 2, 3, 3.5, 5 and q2h.
- **`gemini_p7_09` r1:** "Move the frame forward about one step while holding it with both hands, then step into it with the weaker leg first" (walker only). Parent rationale updated. Key r1 = walker unchanged.
- **`vit_gpt_2026_07_02_t02_004` A:** "if airway, breathing, or circulation problems persist or recur" (EN/ZH).
- **`trad_batchC_09` B:** "Hard cheeses such as cheddar made with pasteurized milk", with byChoice citing CDC.
- **`ekg_b4_mc_01` strategy:** for a PAC conducted with aberrancy, the strategy now says to look for a premature P wave, which may be hidden in the preceding T wave.
- **Grading:** 10 items were submitted positive and negative in the browser. `fall_059` (ordered) and `cs_copd_01` P2 (case) were checked with the grading function. [r2/README.md](docs/evidence/MAINT-2026-12-12-FB01-CONSTRUCT/r2/README.md).
- **Learner history:** the drain blank's accepted set shrinks back to 4 only. Stored answers of 1–3 that r1 would have accepted are graded wrong again, which matches main.

## MAINT-2026-12-12-FB01-KEYS: priority key support, three gemini standalone items

**Producer:** Claude (Opus 5.5). **Independent review:** pending (Sol). **Findings:** FULLBANK-01 Workasaurus standalone shard s01, adjudicated Real/priority in `clanker/fullbank-01/triage/wave-1/DISPOSITIONS.md`.

**Scope:** 9 preconditioned `setValue` operations in `gemini-canonical.json` ([patch](scripts/patches/2026-12-12-fb01-priority-keys-gemini.ts)). Every answer key, option, option/segment/dropdown ID and storage order is unchanged; the fix makes each stem support its existing key.

| Item | Defect | Change | Source |
|---|---|---|---|
| `gemini_d8_04` (ABG, COPD + vomiting) | At pH 7.37, PaCO₂ 65, HCO₃ 36, HCO₃ sat near expected chronic renal compensation, so keyed "mixed" and distractor "fully compensated respiratory acidosis" were both defensible. The rationale argued from "extreme values". | Values now pH 7.43, PaCO₂ 65, HCO₃ 42 (Henderson–Hasselbalch: 6.1 + log(42 / 1.95) = 7.43), EN/ZH stem. HCO₃ 42 is far above the ~32–34 expected for chronic respiratory acidosis, PaCO₂ 65 is above the ~55 ceiling for respiratory compensation of metabolic alkalosis, and the pH sits on the alkaline side of 7.40. Rationale, all byChoice and strategy rewritten around expected compensation. Key D unchanged. | [Merck Manual Professional, *Primary Changes and Compensations in Simple Acid-Base Disorders*](https://www.merckmanuals.com/professional/multimedia/table/primary-changes-and-compensations-in-simple-acid-base-disorders): chronic respiratory acidosis "3–4 mEq/L increase in HCO3− for every 10-mm Hg increase in Pco2"; metabolic alkalosis "(Pco2 should not rise above 55 mm Hg in compensation)". |
| `gemini_hl_sic_precautions_06` (C. diff hand rub) | Keyed s4 (alcohol rub after C. diff care) as a breach, teaching soap and water as always required. CDC prefers alcohol rub for CDI care outside outbreaks. | Stem now states a C. diff outbreak on the unit and a contact-enteric protocol requiring soap and water after care, and asks for the action that breaches "this protocol". Rationale (EN/ZH) gives CDC's routine preference and the outbreak exception. Key s4 unchanged. | [CDC, *Clinical Safety: Hand Hygiene for Healthcare Workers*](https://www.cdc.gov/clean-hands/hcp/clinical-safety/index.html): "Unless hands are visibly soiled, alcohol-based hand sanitizer (ABHS) is preferred over soap and water"; this "does not vary when caring for patients with C. difficile infection"; soap and water "during the care of patients with suspected or confirmed infection during outbreaks of C. difficile". |
| `gemini_moc_ngn_2026_06_22_q3` (HIPAA photo) | Stem said "without patient identifiers", yet the key asserted a HIPAA violation, and the strategy called privacy "absolute … regardless of whether identifiers are removed". | Stem now: the image shows a distinctive tattoo beside the incision, it is shared with nurses from other facilities, and the client has not authorized it (EN/ZH). Rationale and strategy explain identifiability and disclosure outside the care team; the absolute is gone. Keys o1/o1 unchanged. | [HHS, *Guidance Regarding Methods for De-identification of PHI*](https://www.hhs.gov/hipaa/for-professionals/special-topics/de-identification/index.html), Safe Harbor identifiers "(Q) Full-face photographs and any comparable images" and "(R) Any other unique identifying number, characteristic, or code". |

**Learner history:** IDs preserved, no key changes, existing results stand. Stem changes alter the question fingerprint for all three items, so active sets containing them can enter recovery.

**Checks:** validate-bank (all banks), audit GATE PASSED with no output change vs main, census:check up to date, test:non-mcq-bias, test:schema-bank, audit:text-hygiene unchanged vs main, build. **Render:** [docs/evidence/MAINT-2026-12-12-FB01-KEYS/README.md](docs/evidence/MAINT-2026-12-12-FB01-KEYS/README.md).

**Reviews of r1 (`24f64ac`):** Sol passed ABG and C. diff and returned the HIPAA photo item: recipients outside care, unapproved device and chat, scope of the explanation, and the ZH glossary. An independent GPT review returned ABG (remove the categorical 55 mm Hg ceiling, frame the formulas as estimates, ground the call in the history) and the HIPAA photo item (no permissible purpose, set up any device claim in the stem, make the disclosure the causal basis). Both kept C. diff and every key.

**r2, 6 ops ([r2 patch](scripts/patches/2026-12-12-fb01-priority-keys-r2-gemini.ts)):**
- **`gemini_d8_04`:** rationale, byChoice and strategy (EN/ZH) now open with the history (end-stage COPD plus three days of vomiting) and call the 3–4 mEq/L per 10 mmHg rule an estimate. They no longer state a fixed 55 mm Hg ceiling or say compensation "never" crosses 7.40; instead, compensation "would not be expected to" cross 7.40 and would be expected to produce a lower PaCO₂. Values and key unchanged.
- **`gemini_moc_ngn_2026_06_22_q3`:**
  - **Stem:** an informal chat of nurses from other facilities, "none of whom are involved in the client's care", posted to show an interesting case and outside any approved education or consultation. Facility policy allows clinical photos on personal devices only with written authorization, and there is none.
  - **Rationale:** opens "The violation is the disclosure". The device is described as how it happened, and as a policy breach.
  - **Strategy:** asks whether the photo is identifiable and whether the recipients have a permitted purpose.
  - **ZH glossary:** HIPAA is now 《健康保险流通与责任法案》（HIPAA）.
  - Keys o1/o1 unchanged.
- **Render r2:** [r2/README.md](docs/evidence/MAINT-2026-12-12-FB01-KEYS/r2/README.md). Keyed submissions get full marks; distractor submissions are graded not correct (HIPAA 1 of 2).

**Review of r2 (`ce073a6`):** GPT passed ABG and C. diff and returned the HIPAA cloze, whose blank 2 still keyed device use ("because the nurse used a personal electronic device without written authorization"). **r3, 4 ops ([r3 patch](scripts/patches/2026-12-12-fb01-priority-keys-r3-gemini.ts)):** the cloze is now "because the nurse {{2}}". Key o1 is "disclosed identifiable client information without authorization or a permitted purpose". Distractor o3 is "left the client's name out of the image" and o2 is "shared the image only with licensed nurses", in EN and ZH. Blank 2 feedback and the parent rationale state that the disclosure itself is the HIPAA violation, and that device use breaks facility policy. IDs and keys (o1/o1) are unchanged. Render: o1/o1 scores 2/2, and o1 with o3 scores 1/2 ([r3/README.md](docs/evidence/MAINT-2026-12-12-FB01-KEYS/r3/README.md)).

## MAINT-2026-12-12-FB01-MAINT: rationale, translation and topic batch, 20 items (FB01 s01 + sweep)

**Producer:** Claude (Opus 5.5). **Independent review:** pending (Sol). **Findings:** the maintenance-batch rows of FULLBANK-01 Workasaurus standalone s01 (`clanker/fullbank-01/triage/wave-1/DISPOSITIONS.md`) and the three translation rows of the Instinct sweep (`triage/sweep/SWEEP-DISPOSITIONS.md`). Not included: `ekg_b4_mc_01` "always ventricular" (closed in MAINT-2026-12-12-FB01-CONSTRUCT), `claude_a_mc_reye_syndrome_43` and the cosmetic and benchmark rows marked Accumulate, and the clozapine P5 ordering question (waiting for a non-Claude clinical call).

**Scope:** 31 preconditioned `setValue` operations: gpt 10, gemini 12, claude 3, hard-cases 3, vitals 2, visual 1 (`scripts/patches/2026-12-12-fb01-maint-*.ts`). No answer key, ID, storage order or gate changes. Two topic changes move the census (below).

| Item | Change (EN/ZH unless noted) | Source |
|---|---|---|
| `gpt_gap_jun12_matrix_pressure_injury_staging_01` | r6 feedback adds the stable-heel-eschar exception (do not soften or remove). The c2 label now reads "full-thickness loss, suspected deep damage, or base not visible", so DTI is no longer lumped in as full-thickness. Parent rationale clarifies DTI vs unstageable | NPIAP pressure injury stages (2016): "Stable eschar (i.e. dry, adherent, intact without erythema or fluctuance) on the heel or ischemic limb should not be softened or removed" |
| `vit_07` | Strategy drops "if HR also low, it is neurogenic shock" and adds that hemorrhage must still be ruled out in trauma. byChoice C "unique" → "typically" | ATLS (item's cited source) |
| `gemini_p1_10` | Rationale and strategy: PCV15/PCV20/**PCV21** for all adults 50+ (PPSV23 a year after PCV15). RSV: one dose for adults 50–74 at increased risk and all 75+; shared decision-making removed | [CDC pneumococcal recommendations](https://www.cdc.gov/pneumococcal/hcp/vaccine-recommendations/index.html); [CDC RSV adult guidance](https://www.cdc.gov/rsv/hcp/vaccine-clinical-guidance/adults.html) |
| `gen_hpm_batch1_2` | Keyed B "600 mcg of folic acid" → "prenatal vitamin or supplement with at least 400 mcg of folic acid"; rationale gives ~600 mcg DFE total. Keyed D now says deli meats "that have not been reheated until steaming hot" | [CDC, *Prevent Listeria*](https://www.cdc.gov/listeria/prevention.html) |
| `claude_a_mc_alendronate_teaching_49` | Keyed D, rationale and strategy: upright at least 30 minutes **and until after the first food of the day** | FOSAMAX prescribing information, Dosage and Administration |
| `gap_50_mc_05` | Dropdown 1 o1 "signs an AMA form" → "is asked to sign". Rationale drops "absolute right" and "release the hospital from liability", and says the nurse documents a refusal | — (legal framing; reviewer to confirm) |
| `gemini_ppt_ngn_2026_06_22_q8` | Keyed E "avoid all alcohol" → "limit alcohol and avoid binge drinking". Rationale: NSAIDs "avoid unless prescribed", not "contraindicated" | Warfarin labeling (avoid large amounts of alcohol); reviewer to confirm |
| `gemini_d1_09_matrix_hhs_neuro` | Strategy softens "DKA without the A" and adds mixed DKA/HHS | ADA hyperglycemic crises consensus (2024) |
| ZH `gpt_gap_2026_06_12_nonmcq_balanced_b_matrix_stroke_rehab_10` stem | 蜜稠 (honey-thick) → 花蜜状稠度（轻度稠）, matching EN nectar-thick | Clinical meaning, so included in review |
| ZH `gemini_c6_01` strategy | 清除病原 → 清除致伤化学物质 | — |
| ZH `gpt_canonical_mc_staff_assignment_057` stem | 责任护士 → 当班主管护士 (charge nurse) | — |
| ZH `gpt_deepen_2026_06_22_b_moc1_02` rationale | 预立指示 → DNR 医嘱 (2 places) | — |
| `ekg_b2_mc_07` strategy | ZH 中心房率 garble fixed; EN/ZH "always corresponds" → "is characteristic of" | — |
| ZH `gemini_u5_fib_or_2026_06_09_fib_enteral_02` byChoice b1 | 输液泵 → 肠内营养泵 | — |
| ZH `sata_prioritize_change_condition_002` | 喘鸣 → 喉鸣 (stridor) in option, feedback and glossary term | — |
| ZH `case_preeclampsia_magnesium_01` P1 rationale | 较为 reassuring → 令人放心 | sweep c4 |
| ZH `case_dka_01` P1 rationale | 渗透性利尿 and 脱水 → 和 | sweep c5 |
| ZH `cs_ngn_006_tbi` P2 rationale | Sentence rewritten: 提示颅内压增高晚期及即将发生的脑疝 | sweep c5 |
| Topic `mc_potassium_preop_notify_021` | Maternal-Newborn Care & Teaching → Perioperative Care (licensed for Reduction of Risk Potential) | — |
| Topic `gemini_p10_9` | Suicide & Crisis Intervention → Therapeutic Communication | — |

**Census:** the expected movement only. Psychosocial Integrity: Suicide & Crisis 34→33 and Therapeutic Communication 31→32 (units); 60→59 and 44→45 (leaves). Reduction of Risk Potential: Perioperative Care 43→44 and Maternal-Newborn 11→10 (units); 54→55 and 14→13 (leaves). `census` regenerated; `census:check` passes.

**Learner history:** IDs preserved, no key changes, existing results stand. Option or stem text changes alter fingerprints for `gen_hpm_batch1_2`, `claude_a_mc_alendronate_teaching_49`, `gemini_ppt_ngn_2026_06_22_q8`, `gap_50_mc_05`, `gpt_canonical_mc_staff_assignment_057`, `sata_prioritize_change_condition_002`, `gpt_gap_jun12_matrix_pressure_injury_staging_01` and the stroke rehab stem.

**Checks:** validate-bank, audit (output identical to main), census procedure as above, test:non-mcq-bias, test:schema-bank, test:topic-vocabulary, test:topic-population, audit:topic-license (clean), test:topic-license, test-visuals, test:visual-parity-promoted, audit:text-hygiene unchanged vs main, build. **Render:** [docs/evidence/MAINT-2026-12-12-FB01-MAINT/README.md](docs/evidence/MAINT-2026-12-12-FB01-MAINT/README.md).

**Reviews of r1 (`781de4b`):** Sol returned eight wording points and passed the heel eschar/DTI, the remaining ZH fixes and the topic moves. An independent GPT review returned `gemini_p1_10` and `case_dka_01` Part 1 and accepted the topics.

**r2, 14 ops (patches `scripts/patches/2026-12-12-fb01-maint-r2-{gemini,claude,gpt,hard-cases,visual,vitals}.ts`), no key changes:**
- **`gemini_p1_10`:** the stem now says the client has never received a pneumococcal vaccine. The rationale and strategy scope the conjugate-vaccine recommendation to adults 50+ with no prior or unknown PCV history, and send others to catch-up guidance.
- **`claude_a_mc_alendronate_teaching_49`:** option D, the rationale and the strategy separate the two rules: wait at least 30 minutes before food, other drinks or other medicines, and stay upright at least 30 minutes and until after the first food.
- **`gemini_ppt_ngn_2026_06_22_q8`:** option E keeps alcohol within the limit the provider advises and avoids binge drinking. The strategy says to avoid NSAIDs and aspirin unless the provider prescribes them.
- **`gemini_d1_09_matrix_hhs_neuro` r4 feedback:** in HHS ketones are absent or only mild; marked ketosis points to DKA, and the two can overlap.
- **`gpt_gap_2026_06_12_nonmcq_balanced_b_matrix_stroke_rehab_10` ZH stem:** 花蜜状稠度液体, without the 轻度稠 gloss that implied an IDDSI level.
- **`case_dka_01` Part 1 rationale:** Kussmaul respirations are the respiratory compensation; fruity breath is acetone from ketosis (EN/ZH).
- **`ekg_b2_mc_07` strategy:** "pathognomonic" removed.
- **`vit_07`:** byChoice D and the strategy say tachycardia in hemorrhage is usual but not obligatory (EN/ZH).
- **Grading:** 7 items submitted positive and negative in the browser; `case_dka_01` checked in the bank (rationale only, key identical to main). [r2/README.md](docs/evidence/MAINT-2026-12-12-FB01-MAINT/r2/README.md). **Checks:** validate-bank, audit GATE PASSED (no change vs main beyond the slot tally), census:check, audit:text-hygiene unchanged, test:non-mcq-bias, test:schema-bank, build.

**Review of r2 (`2441356`):** GPT accepted every r2 edit, DKA included, except `gemini_p1_10`. There, option C feedback still said every adult needs more doses after childhood vaccination and called age 50 the start of a primary series. **r3, 2 ops ([r3 patch](scripts/patches/2026-12-12-fb01-maint-r3-gemini.ts)):** the C feedback now says adult need depends on documented vaccination history. Adults 50+ with no prior or unknown conjugate-vaccine history get a dose, and everyone else follows catch-up guidance. The A feedback is qualified the same way, in EN and ZH. Key B is unchanged. Render: B scores full marks and C is not correct ([r3/README.md](docs/evidence/MAINT-2026-12-12-FB01-MAINT/r3/README.md)).

## MAINT-2026-12-13-FB01-GAGENT-IO: I&O flowsheets no longer print the total they ask for (5 items + `io_record` flag)

**Producer:** Claude (Opus 5.5). **Independent review:** pending (Sol). **Finding:** s06 row 13 (`clanker/fullbank-01/triage/wave-2/GAGENT-S06-DISPOSITIONS.md`): `io_fib_postop_output_total_06` asks for the shift's output total, and the `io_record` renderer always printed "Output total 620". The renderer prints Intake total, Output total and Net balance rows for every `io_record`, so every item that asks the learner to compute one of them had the same defect.

**Renderer (commit `8e26d2f`):** optional `showTotals` boolean on `io_record` (default `true`, so every other render is byte-identical). `false` drops the three derived rows. Validation rejects a non-boolean, `allowedKeys` admits the field, `scripts/tests/io-record.ts` covers both renders, and `NCLEX-Question-Schema.md` documents the rule: set `showTotals: false` whenever the item asks for a derived total.

**Content, 5 `setValue` operations** (`scripts/patches/2026-12-13-fb01-gagent-io-totals-{gpt,io}.ts`), `showTotals: false` on:
- `io_fib_postop_output_total_06` (output total)
- `io_fib_hf_net_balance_01` (net balance)
- `gpt_visual_smoke_2026_06_12_fib_io_net_balance_04` (net balance)
- `gpt_visual_smoke_2026_06_12_mc_io_output_total_05` (output total)
- `gpt_visual_smoke_2026_06_12_matrix_io_totals_06` (intake, output and net values to verify)

The other six `io_record` items ask the learner to interpret the balance, not compute it, and keep their totals. No stem, key, rationale, ID, topic or census change.

**Parity rebaseline:** `--scope io_record --before-ref 8e26d2f`; receipt `audit/visual-parity-rebaseline-2026-12-13T06-18-19-644Z/receipt.json`: 5 changed (cause: content), 0 added, 0 removed, every other record unchanged. The renderer commit alone passes parity with no hash movement.

**Learner history:** IDs and keys preserved; existing results stand.

**Checks:** tsc, test-visuals (including io-record and promoted parity after the rebaseline), validate-bank, audit (identical to main), census:check, test:schema-bank, test:exam-layout, test:audit-validate-bank, test:grading, audit:text-hygiene identical to main, build. **Render:** [docs/evidence/MAINT-2026-12-13-FB01-GAGENT-IO/README.md](docs/evidence/MAINT-2026-12-13-FB01-GAGENT-IO/README.md).

## MAINT-2026-12-13-FB01-GAGENT: rationale, translation and topic batch, 19 items (FB01 Gemini agent benchmark + standalone s06)

**Producer:** Claude (Opus 5.5). **Independent review:** pending (Sol). **Findings:** the rationale, translation, topic and cosmetic rows of the Gemini agent benchmark (`clanker/fullbank-01/triage/bench/GAGENT-BENCH-DISPOSITIONS.md`, G1, G2, G4–G9) and counted standalone shard 6 (`triage/wave-2/GAGENT-S06-DISPOSITIONS.md`, rows 1, 4, 7, 8, 10, 12, 19). Not included: the construction rows (MAINT-2026-12-13-FB01-GAGENT-CONSTRUCT and -IO), the protocol-in-stem pattern (rows 2, 3, 11, 15, 16, 18; waits for a reviewer rule), and `gemini_b1_02` (topic and the low-potassium-diet key go to Sol as one question; no change here).

**Scope:** 34 preconditioned operations (`scripts/patches/2026-12-13-fb01-gagent-maint-{gemini,gpt,claude}.ts`): gemini 24, gpt 8, claude 2. No answer key, ID or storage-order change. One category move and three topic moves shift the census (below).

| Item | Change (EN/ZH unless noted) | Source |
|---|---|---|
| `gemini_gap_case_chronic_hf_05` Part 1 byChoice D | "Absence of chest pain rules out coronary ischemia" → it does **not** rule out ischemia, which can be silent or atypical (older adults, women, heart failure, diabetes), and says nothing about fluid status | Bench G9. AHA/ACC 2021 chest pain guideline (atypical and silent presentations) |
| ZH `trad_ppt_16` byChoice A, E | 迈之灵/呋塞米 and 力尿/呋塞米 → 呋塞米. 迈之灵 is a horse-chestnut product, not furosemide | s06 #4 |
| ZH antiseptic, 7 items | 防腐(剂/溶液/消毒剂) → 消毒(剂/液) or 皮肤消毒剂: `gemini_p8_10` C, `gemini_c8_09` A, `trad_batchD_10` B, `gen_bcc_batch1_6` rationale, `gen_rrp_batch2_02` byChoice E + glossary, `gemini_sic_ngn_2026_06_21_q4` rationale, `gpt_canonical_mc_sterile_field_048` glossary. `trad_batchD_21` keeps 防腐剂 (sodium as a food preservative, correct) | Bench G1, s06 #10 |
| ZH `gemini_d1_03_matrix_hypercalcemia` | 回路利尿剂 → 袢利尿剂 (row r2, rationale, byChoice r2, strategy). The strategy mnemonic also read 噻嗪类 = "带走"钙（保留）, where 带走 means "take away" and contradicts 保留; now 噻嗪类 = "留住"钙 | Bench G7, found while fixing |
| ZH `gemini_p9_or_03` C + glossary | 巡航 (vehicle cruising) → 扶走 | Bench G4 |
| ZH `claude_a_matrix_neonatal_assessment_46` glossary | molding 颅缝重叠（产瘤塑形）→ 颅骨塑形（颅缝重叠）; 产瘤 is caput succedaneum. Claude-produced item | Bench G5 |
| ZH `gap_50_bcc_05` dropdown 1 o2 | 起避免 → 以避免 | Bench G8 |
| ZH `gap_50_mc_02` stem, strategy | bare 档 → 文件 (3 places) | s06 #8 |
| ZH `gpt_format10c_ect_continuation_maintenance_plan` | "index course" 指数疗程 → 首轮疗程 / 急性期首轮 ECT 疗程 (stem, byChoice 1:o2 and 3:o2, glossary, dropdown 1 o2, dropdown 3 o2) | s06 #19 |
| `gen_hpm_batch1_5` strategy (EN) | "pneumonic" → "mnemonic" | s06 #12 |
| Topic `gemini_d1_03_matrix_hypercalcemia` | Cardiovascular Disorders → Electrolyte Imbalances | Bench G6 |
| Topic `opus_bcc_rehab_2026_06_10_04` | Sleep & Rest → Nutritional & Fluid Support (protein requirement) | s06 #1 |
| Topic `gpt_u6_matrix_cloze_2026_06_09_matrix_vancomycin_monitoring_01` | Dosage Calculations → Medication Safety & Admin (hold-or-continue decisions, no calculation) | s06 #7 |
| Category + topic `gemini_c10_06` | Reduction of Risk Potential / Laboratory & Diagnostic Tests → Physiological Adaptation / Respiratory & Infectious Disorders. No licensed RRP topic fits a croup vs epiglottitis sign matrix; reviewer to confirm the category move | Bench G2 |

**Census:** the expected movement only. Session units: Reduction of Risk Potential 219→218 and Physiological Adaptation 336→337; Basic Care Nutritional & Fluid Support 57→58, Sleep & Rest 22→21; Pharmacological Medication Safety & Admin 93→94, Dosage Calculations 59→58; RRP Laboratory & Diagnostic Tests 51→50; Physiological Adaptation Cardiovascular 95→94, Respiratory & Infectious 37→38, Electrolyte Imbalances 31→32. Scored leaves move the same way (RRP 279→278, PA 446→447). `census` regenerated; `census:check` passes.

**Learner history:** IDs and keys preserved, existing results stand. Option or stem text changes alter fingerprints for `gemini_p8_10`, `gemini_c8_09`, `trad_batchD_10`, `gemini_p9_or_03`, `gap_50_bcc_05`, `gap_50_mc_02`, `gemini_d1_03_matrix_hypercalcemia` and `gpt_format10c_ect_continuation_maintenance_plan` (ZH only).

**Checks:** validate-bank, audit (output identical to main), census procedure as above, test:non-mcq-bias, test:schema-bank, test:topic-vocabulary, test:topic-population, audit:topic-license (clean), test:topic-license, test:storage-category-migration, audit:text-hygiene identical to main, build. **Render:** [docs/evidence/MAINT-2026-12-13-FB01-GAGENT/README.md](docs/evidence/MAINT-2026-12-13-FB01-GAGENT/README.md).

**Review of r1 (`1d13006`):** Workasaurus (independent, relayed by Luke) RETURNED two touched items and accepted the rest, including the HF line, the ZH terms and the `gemini_c10_06` category move. **r2, 12 ops ([r2 patch](scripts/patches/2026-12-13-fb01-gagent-maint-r2-gemini.ts)), no key change:**
- **`trad_ppt_16`:** the rationale and option E feedback no longer say furosemide does not affect the WBC count (the label lists leukopenia/agranulocytosis). They now say a WBC count is not a monitoring priority for furosemide in this scenario, and to monitor electrolytes and kidney function (EN/ZH). Key unchanged.
- **`gemini_d1_03_matrix_hypercalcemia`:** row r2 keyed furosemide as routine for hypercalcemia of malignancy. It now reads "After volume repletion, administer furosemide (loop diuretic) as prescribed for signs of fluid overload" (EN/ZH), matching Endocrine Society 2023 Table 2. The rationale, r2 feedback and strategy say hydration comes first and a loop diuretic follows repletion, mainly for overload, not as routine calcium-lowering therapy. Key r2 Expected unchanged; the hydration row stays consistent.
- Render: [r2/README.md](docs/evidence/MAINT-2026-12-13-FB01-GAGENT/r2/README.md). **Checks:** validate-bank (patch), audit identical to main, census:check, test:schema-bank, audit:text-hygiene identical to main, build.

## MAINT-2026-12-13-FB01-GAGENT-CONSTRUCT: answer cues in five items (FB01 Gemini agent benchmark + standalone s06)

**Producer:** Claude (Opus 5.5). **Independent review:** pending (Sol). **Findings:** bench G3 and s06 rows 5, 6, 9 and 14 (`clanker/fullbank-01/triage/bench/GAGENT-BENCH-DISPOSITIONS.md`, `triage/wave-2/GAGENT-S06-DISPOSITIONS.md`). The I&O exhibit that prints its own answer (s06 row 13) is MAINT-2026-12-13-FB01-GAGENT-IO. The protocol-in-stem rows wait for a reviewer rule.

**Scope:** 16 preconditioned operations (`scripts/patches/2026-12-13-fb01-gagent-construct-{gpt,visual}.ts`). No key, ID, storage order, category or topic change.

| Item | Cue | Change (EN/ZH) |
|---|---|---|
| `gpt_hl_sic_airborne_tb_08` s4 (keyed) | Span said "instead of a fit-tested N95 respirator" | "The nurse puts on a surgical mask before entering the room." The learner must know a surgical mask is inadequate |
| `cap_gpt_2026_07_02_t03_001` | Hives, flushing and wheezing in the stem gave bronchospasm without the capnogram | Stem now gives sedation with fentanyl and midazolam plus an IV antibiotic 10 minutes ago and increasing work of breathing, so opioid hypoventilation, PE and allergic bronchospasm stay plausible until the shark-fin waveform is read. Rationale, option A feedback and `meta` updated; the rationale tells the nurse to then assess for hives, flushing, wheezing and hypotension. Key A unchanged |
| `gpt_balance6a_2026_07_16_hl_disaster_emergency_preparedness_16` | Stem said "do not assume every possible use of tap water is prohibited", refuting `q16_s_all` | Sentence removed from the stem; rationale unchanged |
| `gpt_balance3_2026_07_16_bt_dosage_calculations_09` | Only the keyed condition token showed the computed 87.2 mg/m² | Value removed from token c1, so no token shows a computed value |
| `ekg_b1_mc_10` | Caption named the rhythm ("Sinus tachycardia …") | Caption "Cardiac monitor strip after albuterol" / 使用沙丁胺醇后的心电监护节律条 |

**Census:** unchanged (`census:check` passes).

**Learner history:** IDs and keys preserved. Stem, segment or token text changes alter fingerprints for all five items; existing results stand.

**Checks:** validate-bank, audit (identical to main), census:check, test:non-mcq-bias, test:schema-bank, test:highlight, test:authorial-constraint-leakage, test:producer-vocabulary-leakage, test-visuals, audit:text-hygiene identical to main, build. **Render:** [docs/evidence/MAINT-2026-12-13-FB01-GAGENT-CONSTRUCT/README.md](docs/evidence/MAINT-2026-12-13-FB01-GAGENT-CONSTRUCT/README.md).

**Review of r1 (`18dc6b3`):** Workasaurus (independent, relayed by Luke) RETURNED `cap_gpt_2026_07_02_t03_001` only; the other four cue fixes passed. **r2, 4 ops ([r2 patch](scripts/patches/2026-12-13-fb01-gagent-construct-r2-gpt.ts)), no key or option change:** the rationale no longer says hypoventilation and PE "do not produce this shape". It says the shark-fin pattern supports expiratory airflow obstruction, so bronchospasm is the best fit of the listed options; the recent IV antibiotic raises concern for possible anaphylaxis, but the waveform alone does not establish the cause; assess promptly, and skin signs may be absent (EN/ZH, ZH uses 严重过敏反应). Option A feedback now frames hypersensitivity as the cause to suspect and act on, not a proven one. Option A text is unchanged so the key is not the only hedged option. Render, negative submit and a with/without-exhibit check: [r2/README.md](docs/evidence/MAINT-2026-12-13-FB01-GAGENT-CONSTRUCT/r2/README.md). **Checks:** validate-bank (patch), audit identical to main, census:check, audit:text-hygiene identical to main, build.

## MAINT-2026-12-13-FB01-ADDISON: `gemini_b1_02` Addison's plan of care (FB01 Gemini agent s06 row 17)

**Producer:** Claude (Opus 5.5). **Independent review:** Workasaurus set the direction (relayed by Luke, 2026-12-13); clinical r2 re-review ACCEPT at `fba641a` (see final review below). **Finding:** s06 row 17: topic Renal & Gastrointestinal on an adrenal item, and keyed A "Maintain a low-potassium diet", which is not routine once replacement is established.

**Scope:** 7 `setValue` operations ([patch](scripts/patches/2026-12-13-fb01-addison-b1-02-gemini.ts)). Key IDs unchanged (A, B, C, D, E); the meaning of keyed A changes.
- **Option A:** "Maintain a low-potassium diet" → "Keep scheduled electrolyte checks and follow any dietary restriction the provider prescribes." (EN/ZH)
- **Option D:** lifelong glucocorticoid replacement, plus mineralocorticoid replacement **when aldosterone deficiency is confirmed** (EN/ZH).
- **r1 rationale, A and D feedback, strategy (salt wording superseded by r2):** hyperkalemia can occur before treatment; once replacement is adjusted, potassium is followed with scheduled electrolyte checks, not a standing low-potassium diet; salt may need to increase in heat, humidity or heavy sweating. The strategy drops "potassium moves opposite to sodium".
- **Topic:** Renal & Gastrointestinal Disorders → Endocrine & Neurological Disorders.
- Source: Endocrine Society primary adrenal insufficiency guideline (2016) §§3.7–3.8, https://pmc.ncbi.nlm.nih.gov/articles/PMC4880116/.

**Census:** Physiological Adaptation Endocrine & Neurological 51→52 and Renal & Gastrointestinal 50→49 (units); 66→67 and 66→65 (leaves). `census` regenerated; `census:check` passes.

**Learner history:** ID and key IDs preserved; option A and D text changes alter the fingerprint.

**Checks:** validate-bank (patch), audit identical to main, census procedure, audit:topic-license, test:schema-bank, test:topic-population, test:non-mcq-bias, test:shuffle, audit:text-hygiene identical to main, build. **Render:** [docs/evidence/MAINT-2026-12-13-FB01-ADDISON/README.md](docs/evidence/MAINT-2026-12-13-FB01-ADDISON/README.md).

**Review of r1 (`b8e51b4`):** Workasaurus (independent, relayed by Luke) kept A and D keyed and accepted the topic move, and RETURNED option B and its explanation/strategy: the blanket salt increase in heat repeated in the new mnemonic and B feedback generalized aldosterone deficiency. **r2, 5 ops ([r2 patch](scripts/patches/2026-12-13-fb01-addison-b1-02-r2-gemini.ts)), key unchanged:** B now reads "Follow the clinician's plan for replacing salt losses during hot weather or heavy sweating" / 在炎热天气或大量出汗时，按医护团队制定的方案补充盐分. B feedback and the overall rationale tie extra salt to confirmed aldosterone deficiency and an individualized plan. The mnemonic is now "add back the missing hormones", with diet and salt following the client's plan (EN/ZH). Render: [r2/README.md](docs/evidence/MAINT-2026-12-13-FB01-ADDISON/r2/README.md). **Checks:** validate-bank (patch), audit identical to main, census:check, build.

**Independent r2 clinical review (Workasaurus, 2026-12-13): ACCEPT** at `fba641a459dcd8621c8adc00baa183ecff7e61e9`. Producer: Claude (Opus 5.5). [Endocrine Society guideline §§3.1, 3.7–3.8 and mineralocorticoid evidence](https://academic.oup.com/jcem/article/101/2/364/2810222): replacement is indicated for primary adrenal insufficiency, mineralocorticoid replacement for confirmed aldosterone deficiency, and monitoring includes “blood electrolyte measurements”; extra salt “can be recommended in a hot climate” or with excessive sweating. A’s “Keep scheduled electrolyte checks” / “按时复查电解质” replaces blanket potassium restriction. B’s “Follow the clinician's plan” / “按医护团队制定的方案” makes heat/sweat teaching conditional rather than automatic; B feedback and the rationale specify confirmed aldosterone deficiency, and the strategy retains the individualized plan in both locales. D’s “when aldosterone deficiency is confirmed” / “确认存在醛固酮缺乏时” correctly qualifies mineralocorticoid replacement. Only `gemini_b1_02` changed in the bank; no key/ID changes, and exactly one unit/leaf moved to the endocrine topic. Independently built and ran bank validation and census check, exercised canonical scores (5/5 for A–E, 1/5 for A+B+F by stored IDs), and inspected the producer’s bilingual render receipt.

## MAINT-2026-12-13-FB01-S07: rationale, translation and topic batch (FB01 Gemini agent standalone s07)

**Producer:** Claude (Opus 5.5). **Independent review:** pending (Workasaurus). **Findings:** counted standalone shard 7 (`clanker/fullbank-01/triage/wave-3/GAGENT-S07-DISPOSITIONS.md`), rows 1, 3, 4, 6–10, 19 and 20. Not included: the construction rows 11, 12, 14 and 16 (MAINT-2026-12-13-FB01-S07-CONSTRUCT; row 17 rides there because it edits the same `cap_02` feedback), the capnogram baseline (row 5, MAINT-2026-12-13-FB01-CAPNO-AXIS), the protocol-in-stem row 18 (added to the held presort) and the clinical calls in rows 2, 13 and 15 (for the reviewer).

**Scope:** 16 preconditioned operations (`scripts/patches/2026-12-13-fb01-s07-maint-{claude,gpt,vitals,gemini,hard-cases}.ts`). No answer key, ID or storage-order change. Two category moves and five topic moves shift the census (below).

| Item | Change (EN/ZH unless noted) | Source |
|---|---|---|
| `opus_bcc_rehab_2026_06_10_01` strategy | Said to map *every* finding to a Braden subscale, but age maps to none. Now maps each finding to the subscale it affects and says some risk factors, such as advanced age, sit outside the subscales but still raise risk. Construction note for the reviewer: every row is keyed "Increased risk", so the matrix has no discriminating row; not changed here | s07 #1 |
| `mc_transfusion_reaction_first_019` rationale + option C feedback | Option C feedback said only that saline keeps IV access. It now says not to flush the blood tubing (it pushes more blood in), never to use dextrose with blood, and to disconnect the blood tubing and keep access open with normal saline through new tubing. The main rationale adds the same next steps plus notifying the provider and blood bank. Key D unchanged | s07 #6 |
| `gpt_case_pe_2026_06_16_case_pulmonary_embolism_01_bowtie` rationale | Cited an ECG, a chest x-ray and clear lungs that the stem never gives. The main rationale now cites clinical RV strain (JVD); the STEMI and tension-pneumothorax feedback rest on the CT-PA findings | s07 #20 |
| ZH `vit_gpt_2026_07_02_t02_006` row r2 | 趋势显示 transfusion reaction → 趋势显示发生了输血反应 | s07 #4 |
| ZH `trad_pa_09` byChoice | 简单气胸 and 张力性气胸 → 简单气胸和张力性气胸 | s07 #9 |
| Topic `vit_gpt_2026_07_02_t02_006` | Perioperative Care → Transfusion & Blood Products (medical GI bleed, PRBC response; stays Reduction of Risk Potential) | s07 #3 |
| Topic `trad_pa_09` | Cardiovascular Disorders → Respiratory & Infectious Disorders (tension pneumothorax) | s07 #8 |
| Topic `gpt_case_pe_2026_06_16_case_pulmonary_embolism_01_bowtie` | Renal & Gastrointestinal Disorders → Respiratory & Infectious Disorders | s07 #19 |
| Category + topic `vit_05` | Reduction of Risk Potential / Skin & Wound Care → Physiological Adaptation / Endocrine & Neurological Disorders (TBI with Cushing's triad). No licensed RRP topic fits; reviewer to confirm the category move | s07 #7 |
| Category + topic `gemini_d8_06` | Reduction of Risk Potential / Procedural Complications & Dialysis → Physiological Adaptation / Respiratory & Infectious Disorders (recognizing PE). Same reason | s07 #10 |

**Census:** the expected movement only. Session units: Reduction of Risk Potential 218→216 and Physiological Adaptation 337→339; RRP Procedural Complications & Dialysis 64→63, Perioperative Care 44→43, Skin & Wound Care 4→3, Transfusion & Blood Products 0→1; Physiological Adaptation Cardiovascular 94→93, Renal & GI 49→48, Endocrine & Neurological 52→53, Respiratory & Infectious 38→41 (against main `bba4a04`, after #162). Scored leaves move the same way (RRP 278→276, PA 447→449). `census` regenerated; `census:check` passes.

**Learner history:** IDs and keys preserved; existing results stand. Text changes alter fingerprints for `vit_gpt_2026_07_02_t02_006` (row text, ZH only).

**Checks:** validate-bank (all banks), audit (identical to main), census procedure as above, test:non-mcq-bias, test:schema-bank, test:topic-vocabulary, test:topic-population, audit:topic-license (identical to main), test:topic-license, test:storage-category-migration, test:highlight, test:grading, test:exam-layout, audit:text-hygiene identical to main, build. **Render:** [docs/evidence/MAINT-2026-12-13-FB01-S07/README.md](docs/evidence/MAINT-2026-12-13-FB01-S07/README.md).

**Review of r1 (`f7752d3`):** Workasaurus (independent, relayed by Luke) RETURNED two rationales. The other ZH and topic repairs, both category moves and the Braden strategy passed. The all-"Increased risk" Braden matrix goes to separate construction triage, not a re-key. **r2, 4 ops ([r2 patch, gpt](scripts/patches/2026-12-13-fb01-s07-maint-r2-gpt.ts), [hard-cases](scripts/patches/2026-12-13-fb01-s07-maint-r2-hard-cases.ts)), no key change:**
- **`mc_transfusion_reaction_first_019`:** the main rationale and option D feedback no longer say "incompatible blood" or "removes the source of the reaction". Symptoms establish suspicion, not the cause. Now: stop the transfusion so no more of the **implicated unit** enters; disconnect the blood tubing; keep access with normal saline through new tubing; notify the provider and blood bank so the cause can be investigated (EN/ZH 所涉血液单位). Source: Lifeblood, management of suspected transfusion reactions.
- **PE bowtie:** the STEMI feedback now says CT-PA confirms PE with RV strain, which *can* explain the troponin rise, and that no specific coronary-territory evidence is supplied. The tension-pneumothorax feedback no longer claims a negative CT finding the stem does not report; it says no specific evidence (tracheal deviation, unilateral absent breath sounds) is supplied (EN/ZH). Key unchanged.
- Render: [r2/README.md](docs/evidence/MAINT-2026-12-13-FB01-S07/r2/README.md). **Checks:** validate-bank (all banks), audit identical to main, census:check, build.

**Independent r2 review (Workasaurus, relayed by Luke, 2026-12-13): ACCEPT** at `d24c8fc86c5e6e834b194559b825af78703f3201`, scoped to the returned items: 8 scalar changes across the two rationale/feedback items, EN/ZH. The transfusion text now names the implicated unit rather than a proven incompatibility, and the PE feedback gives a plausible cause of the troponin without inventing absent findings. Keys intact. The transfusion item was checked with positive and negative render receipts; the revised PE feedback was verified in the committed bank, not rendered independently. Review only; merge waits for Luke.

## MAINT-2026-12-13-FB01-S07-CONSTRUCT: exhibits that print the answer and visuals that aren't needed (FB01 Gemini agent standalone s07)

**Producer:** Claude (Opus 5.5). **Independent review:** pending (Workasaurus). **Findings:** counted standalone shard 7 (`clanker/fullbank-01/triage/wave-3/GAGENT-S07-DISPOSITIONS.md`) rows 11, 12, 14, 16 and 17, plus one more item from the row-14 sweep. Row 5 (capnogram baseline) is MAINT-2026-12-13-FB01-CAPNO-AXIS. Row 18 (protocol in stem) waits for the reviewer rule.

**Scope:** 14 preconditioned operations (`scripts/patches/2026-12-13-fb01-s07-construct-{device,visual,capnography}.ts`). No key, ID, storage-order, category or topic change.

| Item | Cue | Change (EN/ZH) |
|---|---|---|
| `dev_enteral_volume_shift_01` | The pump screen showed VTBI 600 mL, which is the answer asked for | VTBI setting removed; rate 75 mL/hr and duration 480 min remain, so 600 mL must be computed. Keyed derivation unchanged |
| `dev_pca_max_dose_basal_01` | Sweep of all 12 `device_screen` items for a setting equal to the keyed answer: the 1 hr limit (1.4 mg) equalled the asked-for maximum | Limit setting removed; caption "PCA dose-limit settings" → "Current PCA pump settings" / 当前PCA泵设置. The other 10 items have no such setting. (In `gpt_visual_smoke_…_enteral_duration_10`, VTBI 240 mL matches 240 *min*, but the answer is 4 hours and VTBI is a needed input, so no change) |
| `ekg_b2_mc_05` | The question asks only how to give adenosine, so the strip is not needed (the stem already says SVT at 190) | Decorative rhythm strip removed. The pinned promoted-visual population drops 199 → 198 (question 195 → 194) in `scripts/tests/{visual-parity-promoted,promoted-visual-parity-survey}.ts`, and the survey manifest is regenerated |
| `ekg_b4_mc_03` | The stem listed every VT feature (regular, 160, wide uniform QRS 0.16 s, no P waves) | That sentence removed, so the strip must be read. Option D feedback "described as highly regular" → "this strip is regular" |
| `cap_02` | Epigastric gurgling and no chest rise settled esophageal intubation without the capnogram; ZH feedback had an untranslated "and" | The stem now says the sensor is connected correctly, the client has a palpable pulse and is being bag-ventilated through the tube, which rules out disconnection and no-flow explanations so the flat waveform decides. Rationale, option A feedback (ZH "and" gone), `meta`, and glossary (epigastrium → capnography) updated. Key A unchanged |

**Census:** visual counts only (rhythm_strip 50→49, svt 4→3, visuals 199→198). `census` regenerated; `census:check` passes.

**Learner history:** IDs and keys preserved; existing results stand. Stem text changes alter fingerprints for `ekg_b4_mc_03` and `cap_02`.

**Visual parity:** [receipt](audit/visual-parity-rebaseline-2026-12-13T18-23-10-466Z/receipt.json). Two changed and one removed, all content-caused, with no renderer change. The removed strip's tracing is in the receipt's contact sheet for Luke's visual sign-off.

**Checks:** validate-bank (all banks), audit (identical to main), census:check, test-visuals, test:non-mcq-bias, test:schema-bank, test:highlight, test:authorial-constraint-leakage, test:producer-vocabulary-leakage, test:grading, test:exam-layout, audit:text-hygiene identical to main, build. **Render:** [docs/evidence/MAINT-2026-12-13-FB01-S07-CONSTRUCT/README.md](docs/evidence/MAINT-2026-12-13-FB01-S07-CONSTRUCT/README.md).

**Review of r1 (`490ee81`):** Workasaurus (independent, relayed by Luke) RETURNED `cap_02` only. The pump-leak fixes (displayed settings, unchanged numeric keys, before/after self-check at 600 mL and 1.4 mg), the adenosine strip removal and the VT stem passed; Luke's separate visual sign-off on the strip removal still stands. **r2, 7 ops ([r2 patch](scripts/patches/2026-12-13-fb01-s07-construct-r2-capnography.ts)), key A unchanged, stem unchanged:** the rationale, all four option feedbacks, the strategy and `meta.visual_justification` no longer say the flat trace proves or "indicates" esophageal placement. They now say a flat trace means tracheal placement is not confirmed, esophageal placement is presumed until excluded, and prompt removal with bag-valve-mask ventilation is the best next action as presented (EN/ZH). Source: PUMA airway guidance (PMC9804892). The epigastric and chest-rise giveaways stay out of the stem. Render: [r2/README.md](docs/evidence/MAINT-2026-12-13-FB01-S07-CONSTRUCT/r2/README.md). **Checks:** validate-bank (all banks), audit identical to main, census:check, test-visuals, build.

**Independent r2 review (Workasaurus, relayed by Luke, 2026-12-13): ACCEPT** at `f38481018cf1382f94a6992cdb330a723f1ad3f6`. `cap_02` now separates unconfirmed tracheal placement from proof of esophageal placement throughout EN/ZH. Prompt removal and mask ventilation stay keyed, and none of the old stem giveaways came back. The positive and negative render receipts check out, and the pump and strip content is unchanged from the accepted parts of r1. Luke's visual sign-off on the adenosine strip removal is still needed. Review only; merge waits for Luke.

## MAINT-2026-12-13-FB01-ASTRA-T1: ten confirmed text and arithmetic defects (Codex Astra advisory pass)

**Producer:** Claude (Opus 5.5). **Independent review:** pending (Workasaurus). **Findings:** the T1 table in `clanker/fullbank-01/triage/codex-astra/ASTRA-INTAKE-TRIAGE.md`. Astra's pass is advisory: it earns no coverage or corroboration credit. Each defect was confirmed against bank text at `1636c98` and rechecked at `e81c2d0`. The T2 clinical calls and the 193-row T2-safety queue are not here.

**Scope (after r2):** 28 preconditioned operations on nine items (`scripts/patches/2026-12-13-fb01-astra-t1-{gemini,hard-cases,gpt,visual,claude}.ts`). No scoring key, option, ID, storage-order, category or topic change. Two clozapine bowtie condition-token labels change ("…severe neutropenia" → "…neutropenia"); the keyed token IDs do not.

| Item | Defect → change (EN/ZH unless noted) | Astra |
|---|---|---|
| ZH `gemini_p3_07` rationale | 允许在手术前2小时内饮用透明液体 (drinking allowed *within* the last 2 h) → 允许健康成人在手术前2小时以前饮用透明液体，即术前最后2小时内应禁饮 | s15/047 |
| `sa_parkland_01` strategy | "divide by 2 for the first 8-hour requirement" read as halving the 8-h amount → "Calculate the 24-hour total first, then divide it by 2 to get the volume for the first 8 hours." Key 4,200 mL unchanged | s28/038 |
| `gemini_d9_07` option D feedback | Called 1,000 mL/hr the second-16-h rate. Now: 8,000 ÷ 8 = 1,000 starts the clock at arrival, not injury; the second-16-h rate is 500 mL/hr | s25/009 |
| ~~`gemini_d1_05_matrix_hypermagnesemia` stem~~ | **Split out at r2** (below); not changed by this entry | s17/031 |
| `gpt_fresh_2026_06_22_pharm_02` | ANC 650 called severe neutropenia. The condition token, rationale and glossary now say neutropenia, and the rationale grades 650 as moderate (500–999/mm3). Hold and notify keys unchanged | s21/009 |
| `gpt_deepen_2026_06_22_bow_03` | Same at ANC 680 (token, rationale, feedback c1/a1/a3, glossary; ZH 严重/重度 removed) | s27/017 |
| ZH `trad_pa_03` option C feedback | 去皮层强直 (decorticate) → 去大脑强直 (decerebrate), matching the option | s25/023 |
| ZH `ekg_b4_mc_04` option C feedback + strategy | 室房速 → 室速 (3 places) | s32/046 |
| `gpt_deepen_2026_06_23_bow_01` strategy (EN) | "low pH moving in the same direction as high PaCO₂" → "a low pH with a high PaCO₂ (the two moving in opposite directions)"; ZH was already right | s26/051 |
| `claude_a_fib_infant_acetaminophen_45` strategy | "÷ concentration × volume" double-counts if concentration is read as mg/mL → "÷ drug amount in the labeled volume × that volume (here, ÷ 160 mg × 5 mL)". Claude-produced item. Key 3 mL unchanged | s20/035 |

**Census:** unchanged (`census:check` passes).

**Learner history:** IDs and keys preserved; existing results stand. Token text changes alter fingerprints for `gpt_fresh_2026_06_22_pharm_02` and `gpt_deepen_2026_06_22_bow_03`.

**Checks:** validate-bank (all banks), audit (identical to main), census:check, test:non-mcq-bias, test:schema-bank, test:highlight, test:authorial-constraint-leakage, test:producer-vocabulary-leakage, test:grading, test:exam-layout, audit:text-hygiene identical to main, build. **Render:** [docs/evidence/MAINT-2026-12-13-FB01-ASTRA-T1/README.md](docs/evidence/MAINT-2026-12-13-FB01-ASTRA-T1/README.md).

**Review of r1 (`18b950a`):** Workasaurus (independent, relayed by Luke) RETURNED `gemini_d1_05_matrix_hypermagnesemia` on its clinical framing. The 2.6 mmol/L conversion is correct, but BP 88/50 is taught as merely expected without evidence that it is stable, the two columns overlap (a toxicity finding can be expected and still need immediate intervention), and the rationale implies absent DTRs and RR 8 are typical at exactly 5.2 mEq/L. The other nine fixes passed, including both moderate-ANC labels and the hold/notify keys. **r2:** the matrix is split out of this entry (its two ops removed; the item is byte-identical to main) for a separate authoring order that redesigns the stem, rows and grading together, with its own independent review. The scope line now says no scoring key changed and names the two relabeled clozapine tokens. **Checks:** validate-bank (all banks), audit identical to main, census:check, build.

**Independent r2 review (Workasaurus, relayed by Luke, 2026-12-13): ACCEPT** at `ef95037e70185bea218ae0faadf550e9a27a44eb` for the remaining nine fixes. No scoring key changed. Workasaurus verified that `gemini_d1_05_matrix_hypermagnesemia` is identical to live main and not part of this entry. It is still a real clinical defect, including the wrong 2.15 mmol/L equivalent on main, and it stays on a separate authoring hold; its rewrite carries 2.6 mmol/L. Not marked repaired. Review only; merge waits for Luke.

## MAINT-2026-12-13-FB01-CAPNO-AXIS: capnogram zero baseline and mmHg scale (FB01 Gemini agent standalone s07 row 5)

**Producer:** Claude (Opus 5.5). **Independent review:** pending (Workasaurus), plus Luke's visual sign-off. **Finding:** s07 row 5 (`clanker/fullbank-01/triage/wave-3/GAGENT-S07-DISPOSITIONS.md`). `cap_gpt_2026_07_02_t03_004` keys rebreathing on an inspiratory baseline that does not return to zero, but the capnogram had no zero line or scale. The ECG-style grid is offset 18 px from the trace's zero, so an 8 mmHg baseline could not be told apart from zero.

**Scope:** renderer only (`src/visuals/kinds/capnography/index.ts`). A dashed zero line runs across the trace area, the major grid lines are labeled 0, 10, 20… on the left edge, and a small "mmHg" mark sits above them. Trace geometry, the `data-*` scale attributes and the EtCO2 readout are unchanged. No bank, key, census or schema change.

**Visual parity:** [receipt](audit/visual-parity-rebaseline-2026-12-13T18-32-17-704Z/receipt.json). 25 of 25 capnography visuals changed, all renderer-caused. 174 visuals of other kinds are unchanged. The capnography snapshot hash in `scripts/tests/capnography.ts` is updated.

**Checks:** test-visuals (registry conformance, determinism, parity, capnography morphology), tsc, audit (identical to main), test:exam-layout, build. **Render:** [docs/evidence/MAINT-2026-12-13-FB01-CAPNO-AXIS/README.md](docs/evidence/MAINT-2026-12-13-FB01-CAPNO-AXIS/README.md).

**Review of r1 (`9c8249f`):** Workasaurus (independent, relayed by Luke) confirmed the zero line and trace are right, and that the waveform polylines of all 25 capnograms are identical before and after. It RETURNED on calibration: every tick level sat off the heavy horizontal grid, because the grid was anchored to the ECG origin (rebreathing example: zero y=168, 10 mmHg y=138; heavy lines at y=120 and 150). **r2 (renderer only):** the capnogram now draws its own horizontal grid anchored to the trace zero, with a minor line every 2 mmHg and a heavy line every 10 mmHg. Vertical lines are unchanged, and the shared `renderGrid` and other renderers are untouched. A new regression in `scripts/tests/capnography.ts` (flat, normal, rebreathing) asserts the zero line is on `data-baseline-y`, a heavy line sits on zero and on every tick, and heavy lines are 10 mmHg apart. It fails on r1 and passes on r2. A bank scan shows 25/25 polylines unchanged and ticks on heavy lines. Parity: [r2 receipt](audit/visual-parity-rebaseline-2026-12-13T18-45-35-781Z/receipt.json), 25 changed, all renderer-caused. Render: [r2/README.md](docs/evidence/MAINT-2026-12-13-FB01-CAPNO-AXIS/r2/README.md). **Checks:** test-visuals, tsc, audit identical to main, build. Luke's visual sign-off is still required.

**Independent r2 review (Workasaurus, relayed by Luke, 2026-12-13): renderer ACCEPT** at `e772d60dcf2123660e53a05218d0d32bae802b29`. Workasaurus independently verified that all 25 trace polylines are unchanged and that all 25 capnograms have their zero and 10-mmHg ticks on heavy grid lines. The focused regression passed and the revised crop is readable. Luke's visual sign-off on the revised capnogram is still needed. Review only; merge waits for Luke.

## MAINT-2026-12-14-FB01-S08: topics, two ECG strips, code-status ZH, lithium bowtie rationale and a stray stem rewrite (FB01 Gemini agent standalone s08)

**Producer:** Claude (Opus 5.5). **Independent review:** pending (Workasaurus). **Findings:** counted standalone shard 8 (`clanker/fullbank-01/triage/wave-4/GAGENT-S08-DISPOSITIONS.md`), rows 1–5 and 8–12. Not included:
- row 6, the ice-chip I&O key (held for the reviewer);
- row 7, the glossary "ect" mid-word highlight (an app fix in its own PR);
- rows 13 and 14 (weak; kept unless a reviewer agrees).

**Scope:** 44 preconditioned operations (`scripts/patches/2026-12-14-fb01-s08-{gemini,visual,gpt,mar,claude}.ts`). Scoring keys, option and token IDs, storage order and categories are unchanged. ZH option and token text is corrected where listed.

| Item | Change (EN/ZH unless noted) | Source |
|---|---|---|
| `trad_batchD_16` topic | Maternal-Newborn Care & Teaching → Laboratory & Diagnostic Tests (CKD labs) | s08 #1 |
| `ekg_b3_sata_08` topic | Renal & Gastrointestinal Disorders → Cardiovascular Disorders | s08 #2 |
| `gemini_d5_06` topic | Legal & Ethical Principles → Discharge Planning & Handoff (insulin return demonstration, home-health referral) | s08 #8 |
| `gpt_gap_2026_06_10_or_mobility_progression_03` topic | Sleep & Rest → Mobility & Immobility | s08 #10 |
| `mar_digoxin_low_pulse_due_08` topic | Dosage Calculations → Cardiovascular & Endocrine Medications (hold decision, no calculation) | s08 #12 |
| `ekg_b3_sata_08` visual | Strip removed. The stem states complete heart block at 30/min and asks for signs of compromise, so the strip was decorative. Same treatment as `ekg_b2_mc_05` in MAINT-2026-12-13-FB01-S07-CONSTRUCT | s08 #3 |
| `ekg_b3_mc_03` stem, caption | The stem described the Wenckebach pattern in words (PR lengthens until a P wave has no QRS), so the strip wasn't needed. The sentence is removed, so the learner identifies the rhythm from the strip. The caption "…demonstrating conduction block pattern" becomes "Telemetry tracing" / 遥测图. Same treatment as `ekg_b4_mc_03`. Rationale unchanged | s08 #5 |
| ZH code status, 3 items, 19 strings | 代码状态 → 抢救状态, the term the code-status case uses: `gpt_deepen_2026_06_22_esc_05` (stem, rationale, tokens), `gpt_deepen_2026_06_22_esc_10`, `gpt_fresh_2026_06_22_moc_04` | s08 #4 and a bank sweep |
| ZH sweep for the same mistranslation | `opus2_case_code_status_01` 发生代码事件 → 发生心搏骤停抢救事件 (Claude-produced). `gemini_backfill_or_cardio_01` 急救代码团队 → 急救团队. 灰色代码 (Code Gray) and the billing and diagnosis codes are correct and stay | s08 #4 sweep |
| `opus_case_lithium_toxicity_bowtie` rationale (Claude-produced) | Removed claims the stem does not support:<br>• "and volume depletion" → thiazides reduce renal lithium clearance;<br>• "acute kidney injury" → impaired eGFR;<br>• cond2 "hyperreflexia, and clonus" → the stem's myoclonic jerks and facial fasciculations with obtundation;<br>• cond3 "vomiting and diarrhea contributed" → the stem reports no vomiting or diarrhea;<br>• act2 "active vomiting" → obtundation impairs airway protection;<br>• act3 "Four hours of vigorous hydration" → aggressive IV hydration;<br>• param4 "Serum calcium is normal here" → dropped.<br>Keys and tokens unchanged | s08 #9, same pattern as the s07 PE bowtie |
| `gpt_canonical_mc_sterile_field_048` stem (EN) | "turns away to this option question" → "turns away to answer a question". This is the only instance in the bank; ZH already read 回答问题 | s08 #11 |

**Visual parity:** the receipt is `audit/visual-parity-rebaseline-2026-12-14T01-54-37-181Z/receipt.json`, with scope `rhythm_strip` and before-ref `11b6732`. One record (`ekg_b3_sata_08`, cause content) is removed; there are 0 added, 0 changed and 197 unchanged. The pinned promoted counts go 198→197 (`visual-parity-promoted.ts`, survey population) and question location 194→193, and the survey is regenerated.

**Census:** only the expected topic movement and one fewer rhythm strip (197 visual artifacts).
- Session units:
  - Legal & Ethical Principles 74→73
  - Discharge Planning & Handoff 48→49
  - Mobility & Immobility 31→32
  - Sleep & Rest 21→20
  - Dosage Calculations 58→57
  - Cardiovascular & Endocrine Medications 43→44
  - RRP Laboratory & Diagnostic Tests 50→51
  - RRP Maternal-Newborn 10→9
  - Cardiovascular Disorders 93→94
  - Renal & Gastrointestinal Disorders 48→47
- Category totals are unchanged.

**Learner history:** IDs and keys are preserved, and existing results stand. Stem or token text changes alter fingerprints for:
- `ekg_b3_mc_03`;
- `gpt_canonical_mc_sterile_field_048`;
- `ekg_b3_sata_08` (visual removed);
- the three code-status items (ZH only).

**Checks:**
- validate-bank, audit, audit:text-hygiene: identical to main;
- census:check;
- test:non-mcq-bias, test:schema-bank, test:topic-vocabulary, test:topic-population;
- audit:topic-license (clean), test:topic-license;
- test:storage-category-migration, test:highlight;
- test:authorial-constraint-leakage, test:producer-vocabulary-leakage;
- test:grading, test:exam-layout;
- test-visuals;
- build.

**Render:** [docs/evidence/MAINT-2026-12-14-FB01-S08/README.md](docs/evidence/MAINT-2026-12-14-FB01-S08/README.md).

**Independent review of r1 (`d9113c4`):** Workasaurus (relayed by Luke, 2026-12-14) RETURNED one clinical point: the lithium rationale. Everything else passed: the five topic moves, the code-translation sweep, the sterile-field stem, both ECG decisions, and the 44 scoped operations with keys, IDs, ordering and categories preserved. Workasaurus also ruled on held row 6: use 120 mL oral water. The r1 Mobitz screenshot showed the key labelled but a wrong option selected, so it was not proof of a keyed attempt; r2 replaces it.

**r2, 13 operations ([claude](scripts/patches/2026-12-14-fb01-s08-r2-claude.ts), [gpt](scripts/patches/2026-12-14-fb01-s08-r2-gpt.ts)). Keys, tokens and IDs are unchanged.**
- **`opus_case_lithium_toxicity_bowtie` (EN/ZH).** The overall rationale, cond1, act1, act3 and the strategy no longer cite "progressive neurotoxicity" or make dialysis depend on fluids failing. They now anchor the indication in the documented obtundation with severe neurotoxicity (myoclonus, fasciculations) and impaired eGFR. Extracorporeal treatment is recommended for decreased consciousness regardless of the lithium level (EXTRIP, https://www.extrip-workgroup.org/lithium), and IV fluids are supportive, not a gate. The thiazide interaction and aspiration wording from r1 stand.
- **`gpt_visual_smoke_2026_06_12_matrix_io_totals_06` (s08 row 6).**
  - The intake entry "PO ice chips 120 mL" becomes "PO water 120 mL". Raw ice chips are commonly counted at about half volume (OpenStax Clinical Nursing Skills 19.2), and this item tests arithmetic.
  - The r1 byChoice now reads "IV fluid and oral water" / 口服饮水.
  - Intake 720, output 575, net +145 and all keys are unchanged.
  - Parity: [receipt](audit/visual-parity-rebaseline-2026-12-14T02-08-19-667Z/receipt.json), scope `io_record`, before-ref `d9113c4`: 1 changed (cause content), 196 unchanged.
- **Render:** [r2/README.md](docs/evidence/MAINT-2026-12-14-FB01-S08/r2/README.md).
- **Checks:** validate-bank, audit and audit:text-hygiene identical to main; census:check; test-visuals; build.

## MAINT-2026-12-15-FB01-REWRITE-A — Held clinical decisions in five bilingual items

**Producer** — Codex / Astra. **Independent review** — pending, Workasaurus. **Findings** — `clanker/fullbank-01/repairs/HELD-CALLS-DISPOSITIONS-2026-12-15.md` as relayed in the released group A brief.

**Scope** — 47 preconditioned `setValue` operations through `scripts/patch-raw.ts` in canonical mode with this ledger ID as the reason. [`2026-12-15-fb01-rewrite-a-gemini.ts`](scripts/patches/2026-12-15-fb01-rewrite-a-gemini.ts) (28), [`2026-12-15-fb01-rewrite-a-claude.ts`](scripts/patches/2026-12-15-fb01-rewrite-a-claude.ts) (12), [`2026-12-15-fb01-rewrite-a-gpt.ts`](scripts/patches/2026-12-15-fb01-rewrite-a-gpt.ts) (7).

| Item | Change (EN/ZH) and scoring | Source |
|---|---|---|
| `gemini_d1_05_matrix_hypermagnesemia` | Separate escalation from monitoring at 5.2 mEq/L (2.6 mmol/L). New symptomatic hypotension changes r3 from c1 to c2. Reflex loss is a toxicity warning. | [Magnesium label](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=e175d329-315f-4f3b-bb4c-06ad4e042967), [Mg conversion](https://www.moh.gov.sa/Ministry/MediaCenter/Publications/Documents/Adults-Electrolyte-Replacement-Therapy-protocol.pdf#page=8) |
| `opus_bcc_rehab_2026_06_10_01` | Use Braden subscales with observed sensory loss, skin moisture and diet history. Age still matters clinically. r5 changes from c1 to c2. | [AHRQ slides 18–20](https://www.ahrq.gov/patient-safety/settings/hospital/resource/pressureinjury/workshop/slides3.html), [Bergstrom 1987](https://pubmed.ncbi.nlm.nih.gov/3299278/) |
| `gemini_jun05_a_mc_digoxin_toxicity_26` | Ask about the dose with bedside stability, pulse and rhythm supplied. Keep B. The competing pulse check was stored as A. All four IDs retained. | [Digoxin label §5.3](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=41c16cff-b03e-405e-a617-d6f45d3ce2bd) |
| `gpt_canonical_or_seizure_safety_032` | Combine timing with protection in B. Remove redundant option C and its feedback. C→B→A→D→E becomes B→A→D→E. The safe turn precedes the end of jerking in this scenario. | [AHA/Red Cross](https://cpr.heart.org/en/resuscitation-science/2024-first-aid-guidelines), [CDC](https://www.cdc.gov/epilepsy/first-aid-for-seizures/index.html) |
| `gemini_b1_07` | Add c4 for opioid analgesia after maximal tolerated anti-ischemic therapy. Morphine r1 moves from c1 to c4. Explain delayed oral P2Y12 effect. | [2025 ACS guideline, Table 6](https://www.jacc.org/doi/full/10.1016/j.jacc.2024.11.009) |

All item IDs, categories, topics and item types are preserved. All other keys and IDs are unchanged.

**Census** — No inventory or visual changes. No regeneration.

**Learner history** — All five fingerprints changed. Stored results remain as submitted. Changed fingerprints can flag earlier attempts for review.

**Checks** — Passed `validate-bank -- banks/*.json` (13/13), `audit` and `audit:text-hygiene` (both byte-identical to the pinned base, including existing warnings), `census:check`, `test:schema-bank`, `test:non-mcq-bias`, `test:grading`, `test:highlight`, `test:bowtie`, `coverage-report`, `npx tsc -b --pretty false` and `build` including build identity.

**Render** — [Keyed bilingual screenshots and fingerprints](docs/evidence/MAINT-2026-12-15-FB01-REWRITE-A/README.md).

## MAINT-2026-12-15-FB01-REWRITE-B — Emergency responses, adult START and feeding-tube verification

**Producer** — Codex / Astra. **Independent review** — pending, Workasaurus. **Findings** — `clanker/fullbank-01/repairs/HELD-CALLS-DISPOSITIONS-2026-12-15.md` as relayed in the released group B brief.

**Scope** — 54 preconditioned `setValue` operations through `scripts/patch-raw.ts` in canonical mode with this ledger ID as the reason. [`2026-12-15-fb01-rewrite-b-gemini.ts`](scripts/patches/2026-12-15-fb01-rewrite-b-gemini.ts) (30), [`2026-12-15-fb01-rewrite-b-visual.ts`](scripts/patches/2026-12-15-fb01-rewrite-b-visual.ts) (24).

| Item | Change (EN/ZH) and scoring | Source |
|---|---|---|
| `trad_ppt_14` | Vancomycin C → B. Stop and assess ABCs and vitals first. Reserve restart for an assessed, resolved infusion reaction under orders or protocol. Distinguish anaphylaxis. | [UCSF](https://idmp.ucsf.edu/VIRGuideline) |
| `rhy_vtach_001` | Pulseless VT onset only. A,B,C,F → A,B,F. Drop immediate epinephrine C from the key. Use the strip to select unsynchronized defibrillation alongside CPR and ventilation. | [AHA 2025 arrest algorithm](https://www.heart.org/-/media/CPR-Files/CPR-Guidelines-Files/2025-Algorithms/Algorithm-ACLS-CA-250527.pdf) |
| `ekg_b4_sata_07` | VF onset only. A,B,C,E → A,B,C. E now means giving epinephrine at collapse. Both arrest items distinguish preparation from later administration during CPR following shock two. | [AHA 2025 arrest algorithm](https://www.heart.org/-/media/CPR-Files/CPR-Guidelines-Files/2025-Algorithms/Algorithm-ACLS-CA-250527.pdf) |
| `trad_batchB_24` | Explicit adult START. C → D because the breathing patient cannot follow commands. Explain persistent apnea after airway repositioning separately. | [HHS START](https://chemm.hhs.gov/incident-primer/triage/start-triage), [USFA field guide](https://www.usfa.fema.gov/downloads/pdf/publications/field_operations_guide.pdf#page=204) |
| `gen_rrp_batch1_09` | Keep ordered response. A→B→C→D becomes A→C→B→D across initial radiographic clearance, baseline marking, a later check and response to suspected displacement. Air auscultation is excluded from all steps. | [AACN](https://www.aacn.org/clinical-resources/practice-alerts/initial-and-ongoing-verification-of-feeding-tube-placement-in-adults), [AACN recommendations](https://www.aacn.org/newsroom/feeding-tube-placement) |

All item IDs, categories, topics and item types are preserved. All other keys and IDs are unchanged.

**Census** — No inventory or visual changes. No regeneration.

**Learner history** — All five fingerprints changed. Stored results remain as submitted. Changed fingerprints can flag earlier attempts for review.

**Checks** — Passed `validate-bank -- banks/*.json` (13/13), `audit` and `audit:text-hygiene` (both byte-identical to the pinned base, including existing warnings), `census:check`, `test:schema-bank`, `test:non-mcq-bias`, `test:grading`, `test:highlight`, `test:bowtie`, `test-visuals`, `coverage-report`, `npx tsc -b --pretty false` and `build` including build identity.

**Render** — [Keyed bilingual screenshots and fingerprints](docs/evidence/MAINT-2026-12-15-FB01-REWRITE-B/README.md).

## MAINT-2026-12-15-FB01-REWRITE-C — Bilingual feedback, precautions, asthma patterns and clozapine ANC

**Producer** — Codex / Astra. **Independent review** — pending, Workasaurus. **Findings** — `clanker/fullbank-01/repairs/HELD-CALLS-DISPOSITIONS-2026-12-15.md` as relayed in the released group C brief.

**Scope** — 37 preconditioned `setValue` operations through `scripts/patch-raw.ts` in canonical mode with this ledger ID as the reason. [`2026-12-15-fb01-rewrite-c-gemini.ts`](scripts/patches/2026-12-15-fb01-rewrite-c-gemini.ts) (10), [`2026-12-15-fb01-rewrite-c-gpt.ts`](scripts/patches/2026-12-15-fb01-rewrite-c-gpt.ts) (27).

| Item | Change (EN/ZH) and scoring | Source |
|---|---|---|
| `gpt_balance2_2026_07_15_bt_cardiovascular_endocrine_medications_12` | Retain a2 and p1. Use dextrose from the outset, check potassium before insulin and follow ketones plus acid-base recovery. | [2024 consensus](https://pmc.ncbi.nlm.nih.gov/articles/PMC11272983/) |
| `gemini_backfill_hl_physadapt_12` | Only s3 feedback changes. Keep hypothermia selected and use passive insulation with supportive care. | [Endotext](https://www.ncbi.nlm.nih.gov/sites/books/NBK279007/) |
| `gpt_canonical_matrix_meningitis_precautions_105` | Specify suspected meningococcal meningitis, Standard plus Droplet through 24 hours of effective therapy and separate exposure assessment. | [CDC Appendix A](https://www.cdc.gov/infection-control/hcp/isolation-precautions/appendix-a-type-duration.html), [CDC V.C.3.a](https://www.cdc.gov/infection-control/hcp/isolation-precautions/recommendations.html) |
| `gpt_canonical_matrix_asthma_exacerbation_065` | Use the authorized r3 alternative (peak flow 60% of personal best). Keep c1 moderate and use c2 for severe or life-threatening signs. | [GINA 2026](https://ginasthma.org/wp-content/uploads/2026/07/GINA-Summary-Guide-2026-WEB-WMS.pdf#page=36) |
| `gemini_b2_09` | Replace WBC with confirmed on-treatment ANC in an adult without documented Duffy-null associated counts. D is 800 cells/µL. A is mild neutropenia with intensified monitoring. | [Clozapine label](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=4bb4e035-7dbc-4582-8e46-3f128f6c2790) |

All item IDs, categories, topics and item types are preserved. All other keys and IDs are unchanged.

**Census** — No inventory or visual changes. No regeneration.

**Learner history** — Four fingerprints changed. The s3 feedback-only correction leaves the highlight fingerprint unchanged. Stored results remain as submitted. Changed fingerprints can flag earlier attempts for review.

**Checks** — Passed `validate-bank -- banks/*.json` (13/13), `audit` and `audit:text-hygiene` (both byte-identical to the pinned base, including existing warnings), `census:check`, `test:schema-bank`, `test:non-mcq-bias`, `test:grading`, `test:highlight`, `test:bowtie`, `coverage-report`, `npx tsc -b --pretty false` and `build` including build identity.

**Render** — [Keyed bilingual screenshots and fingerprints](docs/evidence/MAINT-2026-12-15-FB01-REWRITE-C/README.md).

## MAINT-2026-12-15-FB01-REWRITE-D — Lithium monitoring fill-in

### r1 — Exact report limits (superseded by r2)

**Producer** — Codex / Astra. **Independent review** — pending, Workasaurus. **Findings** — `clanker/fullbank-01/repairs/HELD-CALLS-DISPOSITIONS-2026-12-15.md` as relayed in the released group D brief.

**Scope** — 8 preconditioned `setValue` operations through `scripts/patch-raw.ts` in canonical mode with this ledger ID as the reason. [`2026-12-15-fb01-rewrite-d-gemini.ts`](scripts/patches/2026-12-15-fb01-rewrite-d-gemini.ts) (8).

| Item | Change (EN/ZH) and scoring | Source |
|---|---|---|
| `gen_psi_batch2_05` | Use the supplied institutional reference for a 12-hour trough, separate the result from the interval and avoid a toxicity cliff. Keep b1 = 0.6 and b2 = 1.2 mEq/L. Both numeric tolerances change from ±0.1 to 0. Add 11 real-item cases in `scripts/tests/grading.ts`. | [Michigan Medicine MLabs](https://mlabs.umich.edu/tests/lithium), [ISBD/IGSLI](https://pmc.ncbi.nlm.nih.gov/articles/PMC6688930/), [Lithium label](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=59d0e8e3-bc0b-0cc1-e063-6394a90a0a6d) |

All item IDs, categories, topics and item types are preserved. All other keys and IDs are unchanged.

**Census** — No inventory or visual changes. No regeneration.

**Learner history** — The stem, prompts and tolerance changes alter this item's fingerprint. Stored results remain as submitted. Changed fingerprints can flag earlier attempts for review.

**Checks** — Passed `validate-bank -- banks/*.json` (13/13), `audit` and `audit:text-hygiene` (both byte-identical to the pinned base, including existing warnings), `census:check`, `test:schema-bank`, `test:non-mcq-bias`, `test:grading`, `test:highlight`, `test:bowtie`, `coverage-report`, `npx tsc -b --pretty false` and `build` including build identity.

**Render** — [Keyed bilingual screenshots and fingerprints](docs/evidence/MAINT-2026-12-15-FB01-REWRITE-D/README.md).

### r2 — Check the timing of a lithium trough sample

**Producer** — Codex / Astra. **Independent review** — Workasaurus re-review pending. Luke held #174 because both r1 answers appeared in the report.

**Scope** — [Six preconditioned field changes and one removal](scripts/patches/2026-12-15-fb01-rewrite-d-r2-gemini.ts) via `scripts/patch-raw.ts` in canonical mode with this ledger ID as the reason. No shared grader or renderer changes.

| Item | Change in English and Simplified Chinese | Sources |
|---|---|---|
| `gen_psi_batch2_05` | Keep the lab result and reference interval for the twice-daily regimen. Ask for the labeled interval from evening dose to trough draw. Explain individualized targets and the possibility of toxicity within the reported interval. | [Lithium carbonate §2.3](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=1c320bff-b4d5-42f2-b2b5-238564fe9589), [MLabs](https://mlabs.umich.edu/tests/lithium), [ISBD/IGSLI Table 5](https://pmc.ncbi.nlm.nih.gov/articles/PMC6688930/) |

**Key and learner history** — `b1` changes from 0.6 mEq/L to 12 h with zero tolerance. Removing `b2` (1.2 mEq/L) reduces new attempts from two possible points to one. The item ID stays the same. Last set preserves earlier scores and flags the changed fingerprint. Saved answers containing `b2` fail the current ID check.

**Census and checks** — No inventory or visual change. All 13 banks validated. Both audits matched the pinned base, including existing warnings. Census check, grading, schema, bias, highlight, bowtie, review memory, visuals, coverage, TypeScript and production build passed. [Offline screenshots, 11 input cases and fingerprints](docs/evidence/MAINT-2026-12-15-FB01-REWRITE-D/r2/README.md).

### r3 — Name the governing label

**Producer** — Claude, applying the reviewer's wording. Luke approved a wording-only fix and a branch push on 2026-12-15. **Independent review** — Workasaurus (GPT Pro) RETURNed r2 at `b16a680` with one blocker: the stem left the formulation and label implicit. Capsule PI §2.3 gives 12 h, but extended-release labeling gives 8–12 h. Pinned review: ChatGPT 6b21b873 (relayed by Luke). Workasaurus's targeted re-review of the r3 head is pending.

**Scope** — [Two preconditioned `replaceText` operations](scripts/patches/2026-12-15-fb01-rewrite-d-r3-gemini.ts) change only the final sentence of the EN and ZH stem, using the reviewer's text. The key (12 h), the zero tolerance, the prompt, the rationale and the strategy are unchanged. No grader change was made; the shared parseFloat junk-input behavior is a separate backlog item.

**Checks** — All 13 banks validated. Both audits are byte-identical to r2. These passed: census check, schema, grading, bias, highlight, bowtie, review memory, visuals and build. The fingerprint changed again (`74614a08…` → `c2c6a3ad…`). [Offline render and details](docs/evidence/MAINT-2026-12-15-FB01-REWRITE-D/r3/README.md).

### FB01 A–D — Final independent acceptance (2026-12-15)

**Review:** Workasaurus, independent of Codex / Astra (A–D r1/r2) and Claude (D r3). ACCEPT the exact heads below; supersedes pending review lines for these candidates, not the historical results. D r1 and r2 remain superseded; only r3 is operative. English and Simplified Chinese changed stems, options and feedback were compared with their stable scoring IDs.

| Candidate | Source check and result (EN / ZH) |
| --- | --- |
| #171 `184085c13c6af15085f649830ce303c57aa8697d` | [Magnesium label](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=e175d329-315f-4f3b-bb4c-06ad4e042967): “hypotension, depressed reflexes” supports escalating new signs, not asserting a numerical onset threshold / 新出现的低血压与反射减弱需评估，非固定浓度界值. [AHRQ Braden subscales](https://www.ahrq.gov/patient-safety/settings/hospital/resource/pressureinjury/workshop/slides3.html): four directly scored domains here; no standalone age score / 年龄不单独计分. [Digoxin label](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=5500ee2a-077d-486c-b56d-36e0c5e5c31d): “anorexia, nausea, vomiting, visual changes”; stable pulse does not rule out toxicity; hold and promptly escalate / 暂缓给药并立即上报. [AHA/Red Cross seizure first aid](https://cpr.heart.org/en/resuscitation-science/2024-first-aid-guidelines): protection, side positioning when safe and no restraint / 保护并计时，安全时侧卧，不约束. [ACS Table 6](https://www.ahajournals.org/doi/pdf/10.1161/CIR.0000000000001309#page=18): morphine for pain resistant to “maximally tolerated anti-ischemic medications”; may delay oral P2Y12 / 仅用于充分抗缺血治疗后仍持续的疼痛，可能延迟口服 P2Y12 起效. |
| #172 `3226196624d07ca63f679fb526a344ce35e36ebe` | [UCSF VIR](https://idmp.ucsf.edu/VIRGuideline): distinguish a rate-related reaction from anaphylaxis; stop and assess before considering restart / 先停药、评估，非直接减速继续. [AHA adult arrest, steps 1–6](https://www.heart.org/en/-/media/CPR-Files/CPR-Guidelines-Files/2025-Algorithms/Algorithm-ACLS-CA-250527.pdf): CPR, ventilation/oxygen and defibrillation first for both unchanged VF/pVT exhibits; epinephrine during CPR after the second shock for persistent shockable rhythm / 先按压、给氧通气及除颤，持续可电击心律在第二次电击后给肾上腺素. [HHS adult START](https://chemm.hhs.gov/incident-primer/triage/start-triage): acuity follows breathing, perfusion and ability to obey commands, not wound appearance / 自主呼吸但不能遵从指令，红色. [AACN tube verification](https://www.aacn.org/newsroom/feeding-tube-placement): mark and document after initial confirmation, then detect change before reuse / 首次影像确认后标记记录，移位疑虑时停用并复核. |
| #173 `89e6850291da322727185990fee2dc0a847101a6` | [2024 ADA/EASD consensus](https://pmc.ncbi.nlm.nih.gov/articles/PMC11272983/): dextrose for low presenting glucose, delay insulin with K below 3.5 until above 3.5, track ketones plus acid-base recovery / 初始补糖、先纠正低钾、用酮体和酸碱状态判断缓解. [Endotext](https://www.ncbi.nlm.nih.gov/books/NBK279007/), note 4: peripheral warming may cause “vasodilatation and shock” / 被动保温，避免强力外部加温. [CDC Appendix A](https://www.cdc.gov/infection-control/hcp/isolation-precautions/appendix-a-type-duration.html): known or suspected meningococcal disease, Droplet plus Standard until 24 hours of effective therapy / 标准加飞沫防护至有效治疗满 24 小时，暴露评估另行处理. [GINA 2026 Fig. 9](https://ginasthma.org/wp-content/uploads/2026/07/GINA-Summary-Guide-2026-WEB-WMS.pdf#page=36): moderate PEF 50–70%; silent chest, cyanosis or drowsiness change urgency / PEF 60% 符合中度表现，静默胸、发绀或嗜睡优先. [Clozapine label](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=4bb4e035-7dbc-4582-8e46-3f128f6c2790): general-population moderate ANC 500–999 requires interruption; mild ANC 1,000–1,499 calls for continued treatment with closer monitoring / 800 时中断，轻度减少时加强监测. |
| #174 `4245cba760be821efcc58a7f5767878aa0f6d4fe` | [Lithium capsule label §2.3](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=1c320bff-b4d5-42f2-b2b5-238564fe9589): “12 hours after the previous dose.” The question names the capsule label in both languages and asks for its target, not a universal clinical timing rule / 依据美国胶囊说明书第 2.3 节，目标为给药后 12 小时. Answer not shown before submission, one blank, numeric 12 h, zero tolerance. Shared permissive number parsing remains a separate pre-existing issue. |

Validation: all four exact-head Promotion Gates passed. The combined candidate preserved all intended 16 records exactly and changed no other question or inventory. Validation of all 13 banks, audit, text hygiene, census, schema, grading, highlight, bow-tie, review memory, bias, visuals, coverage and production/file build passed on the combined bank tree. Offline keyed screenshots are producer evidence.

## MAINT-2026-12-16-FB01-S02B — Standalone 02b bilingual repairs

**Producer** — Codex. **Source** — Astra Pro pre-implementation review (SHA-256 `626e4b46c819bc87881417c96a5f7692028c212bf1fc86238d417f417f69b92a`) as narrowed by Neon. No delegated production work.

Independent review: pending (Neon, exact head)

**Scope** — Candidate on `codex/fb01-s02b-14` from `6faa506cd48033fbe71005b49678829ec430a786`. Two preconditioned patches through `scripts/patch-raw.ts` with this maintenance ID as the canonical reason. [Gemini](scripts/patches/2026-12-16-fb01-s02b-14-gemini.ts) has 153 operations and [GPT](scripts/patches/2026-12-16-fb01-s02b-14-gpt.ts) has 9. Q8 monitoring changes from p1+p2 to p2+p4. Q16 changes from 167 to 125 mL/hr at zero tolerance. No other key changes.

| Run and ID | Candidate change | Review references |
|---|---|---|
| Q3 `trad_batchD_10` | Distinguish manual hub disinfection and aseptic dressing changes from maximal barriers at insertion. | [CDC §§3–6, 19](https://www.cdc.gov/infection-control/hcp/intravascular-catheter-related-infections/summary-recommendations.html), [Device-specific scrub and dry instructions](https://www.bd.com/en-us/products-and-solutions/products/product-families/site-scrub) |
| Q7 `gemini_p2_09` | Use 置换 alone for displacement. | [APA displacement](https://dictionary.apa.org/displacement), [APA transference](https://dictionary.apa.org/transference) |
| Q8 `gemini_backfill_bt_psych_04` | Prioritize continuous observation, cardiorespiratory monitoring and RASS. CIWA-Ar depends on self-report. Avoid fixed onset and categorical exclusions. | [ASAM VI.7–14, Box 5](https://downloads.asam.org/sitefinity-production-blobs/docs/default-source/quality-science/the_asam_clinical_practice_guideline_on_alcohol-1.pdf), [RASS validation](https://pubmed.ncbi.nlm.nih.gov/12421743/), [AASLD/EASL recommendations 4 and 9](https://www.aasld.org/sites/default/files/2022-07/Hepatic%20Encephalopathy%20in%20Chronic%20Liver%20Disease%202014.pdf) |
| Q11 `gpt_fresh_2026_06_22_pharm_05` | Correct the Chinese hypoglycemia risk phrase only. The protocol cue remains held. | [HUMALOG §10](https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=c8ecbd7a-0e22-4fc7-a503-faa58c1b6f3f) |
| Q12 `gemini_sic_ngn_2026_06_21_q5` | Assess rail purpose, effect and ability to exit. No immediate hazard is established by s4 alone. | [CMS Appendix A, side rails](https://www.cms.gov/Regulations-and-Guidance/Guidance/Manuals/downloads/som107ap_a_hospitals.pdf) |
| Q16 `gpt_pharm_easy_medium_2026_06_21_b_fib_vancomycin_rate_02` | Use an adult prescription over 120 min. Final volume 250 mL gives 125 mL/hr. Concentration 4 mg/mL and delivery about 8.33 mg/min. | [Civica label, adult administration and preparation](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=3e041ec6-811b-4f26-9303-959cb09d5f57) |
| Q22 `trad_pa_13` | Keep both time conditions visible. Address BP while checking urinary triggers and before protected bowel assessment for persistent symptoms. | [Consortium 2.6–2.28](https://pva.org/wp-content/uploads/2021/09/CPG_Autonomic-Dysreflexia_2025_digital_03.26-.pdf) |
| Q25 `trad_batchB_05` | Describe treatment preferences in the Chinese distractor. Preserve the designated decision-maker key. | [NIA living will, packet reference](https://www.nia.nih.gov/health/advance-care-planning/preparing-living-will) |
| Q28 `easy_renal_gi_01` | Use 尿痛 and distinguish the symptom pattern from early CKD. | [MedlinePlus](https://medlineplus.gov/ency/article/003145.htm), [NIDDK bladder infection](https://www.niddk.nih.gov/health-information/urologic-diseases/bladder-infection-uti-in-adults/symptoms-causes), [NIDDK CKD](https://www.niddk.nih.gov/health-information/kidney-disease/chronic-kidney-disease-ckd/tests-diagnosis) |
| Q29 `gemini_d1_02_cloze_hypocalcemia` | Distinguish the elicited sign from spontaneous spasm with markedly low adjusted calcium. Anticipate prescribed therapy with monitoring. | [AAES 61](https://baets.org.uk/wp-content/uploads/2024/07/The_American_Association_of_Endocrine_Surgeons_Guidelines.pdf), [Society for Endocrinology](https://pmc.ncbi.nlm.nih.gov/articles/PMC5314808/), [Calcium gluconate §§1–2](https://dailymed.nlm.nih.gov/dailymed/fda/fdaDrugXsl.cfm?setid=787603c6-3f50-473a-8e3b-71dcf6d86964&type=display) |
| Q38 `gemini_backfill_hl_wellness_08` | Delete only five parenthesized segment references per language and adjacent excess spaces. | Literal comparison |
| Q46 `gen_sic_batch2_8` | Use device-specific fit and attachment, clinical monitoring and policy-based renewal. | [42 CFR 482.13(e)](https://www.ecfr.gov/current/title-42/chapter-IV/subchapter-G/part-482/subpart-B/section-482.13), [Posey 2530 p. 1](https://www.tidiproducts.com/hubfs/ifu/restraints-and-restraint-alternatives/2024-q3/POSEY%20LIMB%20HOLDERS_2530_I9209%20REV%20C%2006-17-2024_I9200B%20REV%20G%202023-11-09.pdf) |
| Q49 `gemini_c8_08` | Translate sharp pain as 局部锐痛. Assess and report pain or reduced sounds. Escalate the combined signs of possible tension pneumothorax immediately. | [ATS p. 2](https://www.thoracic.org/patients/patient-resources/resources/thoracentesis.pdf#page=2), [BTS postprocedure imaging](https://thorax.bmj.com/content/78/Suppl_3/s43), [UHS §2.3](https://www.uhs.nhs.uk/Media/SUHTExtranet/WessexTraumaNetwork/UHS-adult-major-trauma-guidelines.pdf#page=38) |
| Q51 `gemini_p1_08` | Individualize checks and care. Distinguish brief supervised release from discontinuation and end restraint as soon as safe. | [42 CFR 482.13(e)](https://www.ecfr.gov/current/title-42/chapter-IV/subchapter-G/part-482/subpart-B/section-482.13), [CMS Appendix A, A-0169 and A-0173–175](https://www.cms.gov/Regulations-and-Guidance/Guidance/Manuals/downloads/som107ap_a_hospitals.pdf) |

**Intentional ZH-only changes** — Q7 option B, Q11 overall rationale, Q25 option D, Q28 overall rationale and strategy, Q49 option C. Glossary fields checked separately. Q18, Q48, Q13, Q9, Q31, the Q11 protocol cue and the matrix row-count patch remain outside this work.

**Saved attempts** — Q3, Q7, Q8, Q16, Q22, Q25, Q29, Q46, Q49 and Q51 change fingerprints. Q11, Q12, Q28 and Q38 retain them. Old answers, including Q8’s former token meanings and Q16’s 167, stay in original history. Changed content can require recovery of active work. No migration or regrading.

**Verification** — [Evidence](docs/evidence/MAINT-2026-12-16-FB01-S02B/README.md) covers all 14 records, 1,952 unchanged records, 487 finite patterns, 21 numeric controls, fingerprints, validation, unchanged audit output, census, regression tests, TypeScript, build and offline/HTTP Preview Lab. Clinical acceptance and publication remain pending.

### FB01 S02B — Final independent acceptance (2026-12-17)

**Review:** Neon (Gemini, Task mode), independent of the producer (Codex) and of Claude. **ACCEPT, zero blockers**, on the exact head `d3fb97bc0f772a2015f42168ad4a8316a4267892` from base `6faa506cd48033fbe71005b49678829ec430a786`; supersedes the pending review line above, not the producer record. It reviewed all 14 changed records, including both key changes (Q8 p2+p4; Q16 125 mL/hr), and reproduced the 487 finite scoring patterns and 21 numeric controls. The review's source checks and English/Chinese comparisons are in the linked review: https://gemini.google.com/app/3b05d738f1dbcfe6. Luke rechecked the draft, the exact head and the green Run audit, then approved the merge (2026-12-17 00:20 UTC).

Open, non-blocking: Neon inspected desktop captures only. Q22 wrapping at phone width is untested and was reported to Luke. Out of scope and unchanged: Q18 `gen_hpm_batch2_6`, Q48 `gemini_sic_ngn_2026_06_21_q16`, Q13 `gemini_c9_10`, the Q11 protocol cue and the separate case-table patch.

Integration: this acceptance section is the only change after the reviewed head. Every other file is byte-identical to `d3fb97bc`.

## MAINT-2026-12-17-FB01-S10 — Standalone 10 held clinical calls

**Producer** — Claude. **Source** — Workasaurus's independent adjudication of the two held s10 calls (2026-12-17 03:20 UTC, against main 3e7b1e8), which supplied the EN/ZH wording used verbatim. Finder: Gemini s10 (`fb01-w6-gagent-s10`); `gap_50_mc_11` was also flagged by the Instinct sweep (advisory).

Independent review: pending (non-Claude, exact head)

**Scope** — Two preconditioned patches through `scripts/patch-raw.ts` (`scripts/patches/2026-12-17-fb01-s10-held-calls-{gemini,claude}.ts`, `--strict-parity`).

| ID | Change | Source |
|---|---|---|
| `gap_50_mc_11` | **Key 1 → 2** (acceptable 2 / level 2 / two; numeric 2, tolerance 0). Stem adds that the client is alert and needs no immediate lifesaving intervention, and drops the doubled "level". Rationale: suspected ACS is high risk (ESI 2); ESI 1 requires immediate lifesaving intervention. | [ENA ESI v5, decision points A/B](https://d1w2w5dpazlk1u.cloudfront.net/ENA/pdf/729e51c2-2e61-4a39-ba83-441d729c71d1.pdf#page=18) |
| `claude_a_sata_mmr_vaccine_48` | Feedback for stored option F: mild acute illness, with or without low-grade fever, is neither a contraindication nor a precaution; moderate or severe acute illness is a precaution. Key unchanged. | [CDC Pink Book ch. 2](https://www.cdc.gov/pinkbook/hcp/table-of-contents/chapter-2-general-best-practice-guidance.html); [ACIP Table 4-1](https://www.cdc.gov/vaccines/hcp/imz-best-practices/contraindications-precautions.html) |

Held, not changed: MMR route by product (PRIORIX SC only; M-M-R II SC or IM). Keyed A and the strategy state SC without qualification; this is a separate pre-existing precision issue awaiting Luke's decision.

**Verification** — [Evidence](docs/evidence/MAINT-2026-12-17-FB01-S10/README.md).

### FB01 S10 — Final independent acceptance (2026-12-17)

**Review:** GPT Pro, independent of the producer (Claude). **ACCEPT** on the exact head `2151f6fded098622f5eceb7f36607bb4392d9a05` against base `ce1b8e89bac8990d9ce2557acdd8320a19af4fe7`. This supersedes the pending review line above. Pro retrieved both bank revisions itself and confirmed:
- exactly two changed records, with byte-identical patch reproduction;
- ENA ESI v5 and CDC/ACIP support for both changes;
- EN/ZH parity;
- 46 numeric inputs and all 64 MMR answer combinations through the unchanged grader;
- a passing Promotion Gate.

It did not rerun Preview Lab or the full suite. Luke rechecked the same head, base and gate, and approved the merge (2026-12-17 06:46 UTC). Full review: https://chatgpt.com/c/6b238099-e3a8-83e9-be57-3f82144714b7.

**Non-blocking issues, all pre-existing and deferred:**
- the shared numeric-prefix parser;
- the compressed severe-pain wording in the ESI strategy;
- qualifying the MMR route by product.

**Integration:** this section is the only change after the reviewed head.

## MAINT-2026-12-17-FB01-W8 — Wave 8 s11 and s03 repairs

**Producer** — Codex. Helpers located source passages and Preview Lab controls. Codex wrote the patch and ran the checks.

**Sources** — Clanker run `fb01-w8-gagent-s11`, final export SHA-256 `4ccc72daf3afdd102b82f1b3669c8c68b5989b86ec625b6152cfb598bb4696de`. GPT Pro independently adjudicated A1 and A2 on 2026-12-17 (RETURN / HOLD-pending-rewrite, no re-keys). The patch uses the supplied wording and implements the accompanying feedback and strategy directions. Claude triaged B1–B2 from s11 and B3–B11 from `fb01-w8-gptdot-s03`, final export SHA-256 `5612b5a1fd05e52ac9dbb6780e84f5db5b20c086162831b8c86d8191ac433bd0`.

**Independent review** — Neon reviewed `3ae2102850066ebd67d889dd7776383a54638116` against `505d54c4e159d7e7a5d7fb3a25165e2c5f4d12e4` and returned B8 only. The other 12 items, keys, order, scope and fingerprints passed at that head. The wording “them” / “它们” could extend the glove indications to gowns.

**B8 correction** — Codex applied Neon's supplied EN/ZH feedback verbatim to stored D using `--b8-return-only --strict-parity`. A helper checked the patch replay approach. [CDC Core Practices §5d](https://www.cdc.gov/infection-control/hcp/core-practices/) separates anticipated hand contact from tasks that could expose skin or soil clothing. Targeted independent re-review is pending on the new head. No merge approval.

**Scope** — [Preconditioned field patch](scripts/patches/2026-12-17-fb01-w8.ts) through `scripts/patch-raw.ts` in place on the Gemini, GPT and visual canonical banks with `--allow-canonical --reason MAINT-2026-12-17-FB01-W8`.

| Item | ID | Change and reference for review |
|---|---|---|
| A1 | `gen_psi_batch2_08` | Ask about reporting while safety and fracture care continue. Remove bruise aging. Keep C and D feedback and the topic. See [NY §413](https://www.nysenate.gov/legislation/laws/SOS/413), [§415](https://www.nysenate.gov/legislation/laws/SOS/415) and [AAP](https://doi.org/10.1542/peds.2024-070074). |
| A2 | `gemini_c9_06` | Rebuild the four postoperative cues and explanations. Remove the unused glossary term. See [thyroid hematoma guidance](https://doi.org/10.1111/anae.15585), [hip replacement guidance](https://cpmedcarepoints.tgh.org/CPG_Hip%20Replace_Fall2014.pdf#page=4) and [gastric tube care](https://www.ppno.ca/wp-content/uploads/2022/01/Care-of-the-Adult-Patient-with-Gastric-Tubes-3.pdf#page=8). |
| B1 | `gemini_ppt_ngn_2026_06_22_q6` | Match the English infusion duration in the Chinese stem. |
| B2 | `gemini_d9_01` | Translate the [bolus](https://www.medlineplus.gov/ency/patientinstructions/000496.htm) in distractor A as rapid infusion. |
| B3 | `gpt_format13_kawasaki_highlight` | Include the boundary in the rationale and s5 feedback. See [AHA Figure 1C](https://www.ahajournals.org/doi/pdf/10.1161/CIR.0000000000001324#page=1) and the [CHOP pathway](https://www.chop.edu/clinical-pathway/kawasaki-disease-incomplete-kawasaki-disease-clinical-pathway). |
| B4 | `fhr_gemini_smoke_2026_06_13_05` | Align the strategy with the [NICHD workshop duration criteria](https://onlinelibrary.wiley.com/doi/full/10.1111/j.1552-6909.2008.00284.x). |
| B5 | `ekg_b1_mc_02` | Correct pacing and atropine feedback in A and C. See [AHA adult advanced life support](https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/adult-advanced-life-support/). |
| B6 | `gemini_p9_mc_04` | Clarify who swallows in Chinese option A. The separate latch and nose-contact review remains open. |
| B7 | `gemini_jun05_a_matrix_delirium_22` | Qualify reversibility in the strategy. See [NICE CG103](https://www.nice.org.uk/guidance/cg103/chapter/Recommendations). |
| B8 | `gemini_jun05_a_sata_airborne_precautions_03` | Explain glove and gown indications separately in D feedback. Key `["A","B","C","E"]` unchanged. |
| B9 | `gen_rrp_batch1_01` | Match the English dose hold in Chinese feedback B. See [Queensland Health](https://www.health.qld.gov.au/__data/assets/pdf_file/0015/1152213/statewide-anticoagulant-guideline.pdf#page=85). |
| B10 | `gpt_format7c_exercise_hypoglycemia_bowtie` | Clarify the prescriber role in the Chinese action, rationale and feedback. |
| B11 | `gemini_d4_06` | Clarify supervision in English option D. See [NSW Health inpatient guidance](https://www.health.nsw.gov.au/mentalhealth/resources/Publications/inpatient-adult-eating-disorders.pdf#page=12). |

**Saved attempts** — All keys, IDs and stored orders are unchanged. Previous fingerprints register as changed for A1, A2, B1, B2, B6, B10 and B11. B10 includes a selectable action. The other six items retain their fingerprints.

**Verification** — [Preview Lab captures and check results](docs/evidence/MAINT-2026-12-17-FB01-W8/README.md). The aggregate audit matches the base. Three additional regression failures also reproduce on the base.

### FB01 Wave 8 — Final independent acceptance (2026-12-17)

**Review** — Gemini Neon, independent of Codex production, **ACCEPT** at exact content head `4eaf27cc0884eb45f41e2ec2eed2563ca8358528`, against the prior audited head `3ae2102850066ebd67d889dd7776383a54638116` and original base `505d54c4e159d7e7a5d7fb3a25165e2c5f4d12e4`. The initial review cleared 12 records and returned B8 only; the targeted re-review cleared that blocker on the corrected head. In stored D feedback, EN and ZH separately distinguish anticipated hand contact (gloves) from skin or clothing exposure (gown) under [CDC Core Practices §5d](https://www.cdc.gov/infection-control/hcp/core-practices/). Airborne Precautions alone do not impose both. The only bank delta since the original review is those two feedback fields; no key, order, or fingerprint changes in the correction. [Promotion Gate passed on the reviewed head](https://github.com/cai-Luke/nclex-bilingual-prep/actions/runs/50112962517).

**Evidence boundary** — Neon inspected the pinned repository records and patches; it did not rerun the full local suite or visually inspect the producer screenshots. The separate s03 clinical follow-up is out of scope.

**Integration** — This acceptance entry is the only change after the reviewed head.

## MAINT-2026-12-18-FB01-W9-MECH — Wave 9 mechanical repairs (s13, s04)

**Producer** — Claude. Claude also triaged the source findings, so every item needs independent non-Claude review at the exact head before merge.

**Sources** — Clanker runs `fb01-w9-gagent-s13`, final export SHA-256 `d3af6a916a0045163cd7d152f6fd27cffc61bc220cd5d6ce00267442ceb65a00`, and `fb01-w9-gptdot-s04`, final export SHA-256 `de0caf7cfab74c79fed5bb578299ac387a2ba24db1c68dfc328a9547442405a3`, both at `8d2f0ba7ee3de7c17ca7274add3f7325f4e0962a`. Only mechanical findings are included: translation, displayed-label references, an internal numeric contradiction, a chart-text mismatch, English friction and two acceptable-answer synonyms. Clinical, key, construction, visual-necessity and topic calls are held for independent review.

**Scope** — Preconditioned field patches through `scripts/patch-raw.ts` with `--allow-canonical --reason MAINT-2026-12-18-FB01-W9-MECH`: [gemini](scripts/patches/2026-12-18-fb01-w9-mech-gemini.ts), [gpt](scripts/patches/2026-12-18-fb01-w9-mech-gpt.ts), [vitals](scripts/patches/2026-12-18-fb01-w9-mech-vitals.ts), [hard-cases](scripts/patches/2026-12-18-fb01-w9-mech-hard-cases.ts), then [r2 gpt](scripts/patches/2026-12-18-fb01-w9-mech-r2-gpt.ts).

| # | ID | Run | Change |
|---|---|---|---|
| M1 | `gemini_c6_05` | s13 | ZH option B (stored ID B): 半私立病房 → 双人病房 (semi-private = shared room). |
| M2 | `gemini_backfill_hl_legal_10` | s13 | EN/ZH rationale cite displayed H1–H5 instead of internal s2–s6 (selectable segments, `App.tsx` marker order). |
| M3 | `gemini_backfill_hl_cardio_02` | s13 | Same as M2. |
| M4 | `vit_03` | s13 | EN/ZH rationale: chart shows HR and MAP only; drop the SBP claim. |
| M5 | `gpt_deepen_2026_06_22_b_moc2_07` | s13 | Accept "home health", "home health visits" (equivalent to accepted "home health nursing"). |
| M6 | `gpt_gap_jun11_fib_norovirus_outbreak_02` | s13 | Blank 2 accepts "bleach" (equivalent to accepted "chlorine bleach"). |
| M7 | `gpt_gap_2026_06_12_nonmcq_balanced_cloze_food_med_access_08` | s04 | ZH 食物不安全 → 食物获取无保障 in dropdown option and glossary term. |
| M8 | `gpt_2026_07_03_2114_t3_insulin_correction_fib_04` | s04 | ZH blank label and feedback unit translated (单位). r2: EN/ZH feedback states the inclusive 301–350 range. |
| M9 | `sa_blood_transfusion_01` | s04 | ZH option: saline connected to the Y-set, not inserted into the blood bag. |
| M10 | `vit_gpt_2026_07_02_t01_002` | s04 | ZH stem surgery name and feedback terms (脉搏, 脉压, 出血) translated. r2: complete ZH stem and feedback D and B. |
| M11 | `gpt_canonical_cloze_panic_attack_051` | s04 | ZH grounding: 接地技巧 → 着陆（回到当下）技巧 in rationale and glossary term. |
| M12 | `gemini_jun05_a_matrix_autonomic_dysreflexia_35` | s04 | ZH rationale 荒燥 → 出汗 (matches EN, R2 feedback, strategy). Row r4 two-defensible call held. |
| M13 | `gemini_d4_01` | s04 | EN/ZH feedback A: Mg 1.8 is inside both stated ranges; no longer called low. |
| M14 | `gpt_gap_2026_06_10_b_or_wheelchair_transfer_03` | s04 | EN/ZH option A: wheelchair placed so the bed is on the client's stronger side. |

**Keys and grading** — No key, ID or stored order changes. Through `scoreStandaloneQuestion`: M5 "home health" 1/1, "hospice" 0/1; M6 "bleach" 2/2, "alcohol" 1/2.

**Saved attempts** — `questionFingerprint` changes for M1, M5, M6, M7, M8, M9, M10, M14; the other six keep their fingerprints.

**Verification** — `tsc -b`, `validate-bank` (all banks), topic population/license/vocabulary, `audit` (gate passed), `test:schema-bank`, `test:grading`, `test:highlight`, `test:glossary-match`, `census:check` passed locally on the candidate.

**Independent review (r1)** — Workasaurus, reviewing for Luke, independently reviewed head `df6d3db94c2e43e3c29223f7744137f411e60927` independently: RETURN for narrow text and ledger cleanup. Exactly 14 records changed, with no ID, stored order, key or shared scorer change. The H1–H5 mappings, the vit_03 chart data, eight fingerprint deltas, Promotion Gate run 50207945252 and the M5/M6 grader results were confirmed. Returns: M1 ledger named option A, but the changed option is B; M8 "above 301" misstated the inclusive 301–350 boundary; M10 ZH needed complete natural wording. The other scoped changes passed. M11 "回到当下的练习" was offered as optional and is not applied.

**r2** — M1 ledger wording corrected (no bank change). M8 and M10 use the reviewer's EN/ZH wording verbatim via the r2 patch. Option IDs, keys and stored order are unchanged. Awaiting focused recheck at the r2 head.

**Independent recheck (r2)** — Workasaurus, reviewing for Luke, **ACCEPT** at exact head `069c6c88d9be32f6e0e44f5a2e9d4e3c012b9609` (Promotion Gate run 50209581780). The exact r1→r2 diff is limited to the required ledger correction, the bilingual inclusive-boundary wording, the natural ZH updates and their patch script. This is an implementation acceptance, not Luke's merge approval.

**Integration** — This acceptance entry is the only change after the accepted head. The ledger append at the end of the file must be reconciled with `MAINT-2026-12-18-FB01-S03PRO` (#181) if both are later integrated in sequence.

## MAINT-2026-12-18-FB01-S03PRO — Shard 03 GPT Pro adjudication (10 records)

**Producer** — Claude, implementing GPT Pro's independent adjudication of the FB01 shard 03 clinical and construction calls (2026-12-17) with Pro's EN/ZH wording. Claude triaged the source findings, and `claude_a_sata_pancreatitis_care_28` is Claude-produced, so Pro's ruling decides that item and every item needs an independent non-Claude implementation review at the exact head before merge.

**Source** — Clanker run `fb01-w8-gptdot-s03` (final export SHA-256 prefix `5612b5a1`) at build `505d54c`. Base for this change is `8d2f0ba7ee3de7c17ca7274add3f7325f4e0962a`.

**Scope** — Preconditioned field patches through `scripts/patch-raw.ts` with `--allow-canonical --reason MAINT-2026-12-18-FB01-S03PRO`: [gemini](scripts/patches/2026-12-18-fb01-s03-pro-gemini.ts), [claude](scripts/patches/2026-12-18-fb01-s03-pro-claude.ts), [gpt](scripts/patches/2026-12-18-fb01-s03-pro-gpt.ts).

| # | ID | Change |
|---|---|---|
| P1 | `gemini_d3_07` | NG placement: stem separates displacement checks from placement verification. Options A, B, D, E, rationale, all feedback and strategy rewritten. **Re-key A,B,D,E → A,B,E**: D (aspirate appearance) is now a distractor. |
| P2 | `gemini_d10_01` | Acute HF cloze: oxygen is already under way in the stem. Keys 1:o1 and 2:o1 kept. |
| P3 | `gemini_c8_05` | Thoracentesis: feedback A and C and strategy; positioning does not treat pneumothorax. Key D kept. |
| P4 | `gemini_p5_09` | Restraint matrix: stem, rows r2 (quick-release knot) and r3 (individualized monitoring per policy), rationale and strategy. Keys kept; r3's meaning changed. Aligns with the `#175` restraint cohort. |
| P5 | `claude_a_sata_pancreatitis_care_28` | Mild acute pancreatitis: early low-fat oral feeding as tolerated (ACG 2024). Stem, options A, B, D, rationale, all feedback and strategy rewritten; NPO glossary entry removed. **Key A,B,C,E kept, but option A's meaning is reversed** (fasting → early feeding). |
| P6 | `gemini_sic_ngn_2026_06_21_q8` | C. diff clause 3 in the EN/ZH rationale and feedback r3: soap-and-water qualified by visible soiling and outbreak context. Keys kept. The adjacent r2 influenza mask wording is **held** and unchanged. |
| P7 | `gpt_canonical_mc_cdiff_precautions_080` | Stem sets an outbreak context; rationale, feedback D and strategy. Key D kept. |
| P8 | `gemini_p9_mc_04` | Latch: option D no longer requires nose contact ("nostrils are unobstructed"); rationale and feedback D. Key D kept, D's meaning changed. Option A ZH from `#178` B6 is unchanged. |
| P9 | `gpt_fresh_2026_06_22_pharm_08` | HIT cloze: answer-bearing protocol wording removed from the stem; rationale and feedback d2_o1, d2_o4. Keys kept. |
| P10 | `gpt_balance6a_2026_07_16_bt_perioperative_care_13_r2` | Bowtie action token `q13_a_stop` drops the cross-zone LAST label. Keys kept. |

**Held** — `mar_av_nodal_blockers_1600_01` (Pro HOLD for redesign) is not touched.

**Keys and grading** — Only P1 changes a key. No option IDs or stored orders change. Through `scoreStandaloneQuestion` on P1: A,B,E 3/3; the former full answer A,B,D,E 2/3; A,B 2/3; all five 1/3.

**Saved attempts** — `questionFingerprint` changes for P1, P2, P4, P5, P7, P8, P9 and P10. P3 and P6 change only rationale and strategy text and keep their fingerprints. Prior P1 attempts that included D were scored under the old key.

**Overlap** — No shared IDs with `#180` (`MAINT-2026-12-18-FB01-W9-MECH`). Both PRs append to this ledger, so the second to merge must keep both entries.

**Verification** — `tsc -b`, `validate-bank` (all banks), topic population/license/vocabulary, `audit` (gate passed), `test:schema-bank`, `test:grading`, `test:highlight`, `test:glossary-match` and `census:check` passed locally. A before/after comparison shows exactly these 10 records changed.

**Independent review** — Workasaurus, reviewing for Luke, **ACCEPT** of the implementation at exact head `726f2bda7a58c18311a7da9d738e0dc327cc63be` (Promotion Gate run 50209826482). The reviewer read the full prior Pro adjudication and the exact diff and confirmed: 10 records; IDs and stored order preserved; the only re-key is NG A,B,D,E → A,B,E; exact scorer 3/3 new, 2/3 old full answer, 1/3 all five; eight fingerprints change; pancreatitis option A semantics changed; latch option A ZH byte-identical; held MAR and influenza wording untouched; keeping the "3)" numbering on clause 3 is fine. No record overlap with #180. This is an implementation acceptance, not Luke's merge approval.

**Integration** — This acceptance entry is the only change after the accepted head. The ledger append at the end of the file must be reconciled with `MAINT-2026-12-18-FB01-W9-MECH` (#180) if both are later integrated in sequence.

## MAINT-2026-12-18-FB01-W9-SAFETY — Wave 9 clinical safety repairs (A1–A3)

**Producer** — Claude, implementing GPT Pro's independent Wave 9 adjudication (2026-12-17), items A1–A3 only, with Pro's exact EN/ZH wording. Claude triaged the source findings, so this needs an independent non-Claude implementation review at the exact head before merge.

**Sources** — Clanker runs `fb01-w9-gptdot-s04` (final export SHA-256 prefix `de0caf7c`) and the Wave 9 triage, at base `8d2f0ba7ee3de7c17ca7274add3f7325f4e0962a`. Clinical sources as cited by Pro: the 2024 ADA/EASD/JBDS/AACE/DTS hyperglycemic-crises consensus (doi:10.2337/dci24-0032; PMC11343900), the Houston Methodist 2025 DKA order set, ADA hospital hypoglycemia guidance and CDC hypoglycemia guidance. Direct citations (supplied by the independent reviewer):
- 2024 consensus: https://pmc.ncbi.nlm.nih.gov/articles/PMC11343900/. Delay insulin until K > 3.5; add dextrose below 250 mg/dL.
- Houston Methodist DKA/HHS order set (2025), which covers an already-running infusion: https://it.houstonmethodist.org/wp-content/uploads/2025/03/3361_HM_IP_ENDO_DIABETIC_KETOACIDOSIS_DKA_HYPERGLYCEMIAC_HYPEROSMOLAR_STATE_HHS_MANAGEMENT-1-1.pdf
- ADA Standards of Care, section 16, Diabetes Care in the Hospital: https://diabetesjournals.org/care/article/50/Supplement_1/S383/173028/16-Diabetes-Care-in-the-Hospital-Standards-of-Care
- CDC, treatment of low blood sugar, including the recovery snack: https://www.cdc.gov/diabetes/treatment/treatment-low-blood-sugar-hypoglycemia.html

**Scope** — Preconditioned field patches through `scripts/patch-raw.ts` with `--allow-canonical --reason MAINT-2026-12-18-FB01-W9-SAFETY`: [gemini](scripts/patches/2026-12-18-fb01-w9-safety-gemini.ts), [gpt](scripts/patches/2026-12-18-fb01-w9-safety-gpt.ts).

| # | ID | Change |
|---|---|---|
| A1 | `gemini_c10_03` | DKA with K 3.4 mEq/L on running insulin. The stem now has a separate insulin line, adequate urine output, persistent ketonemia and a protocol in effect. The cloze becomes fluids, electrolyte and plan. Blank 1 o1 is now D5 in 0.9% NaCl. Blank 3 options: o9 continue insulin, o7 pause insulin pending K replacement and a repeat test, o8 increase insulin. Rationale, feedback o1/o4/o7 and strategy are rewritten: resume insulin only once K > 3.5. **Keys 1:o1, 2:o4, 3:o7 kept; blank 3's assessed decision is reversed** (from "insulin shifts K and glucose is falling", which implied continuing insulin, to "pause insulin"). |
| A2 | `gemini_d10_06` | ABG pH 7.25 → 7.32 in EN/ZH so the set is internally consistent: 6.1 + log10(15 / (0.03 × 30)) = 7.3218, and Winter's formula gives an expected PaCO₂ of 30.5 ± 2. Rationale and strategy are rewritten. Key unchanged. |
| A3 | `or_hypoglycemia_actions_026` | Single successful trajectory: the stem states safe swallowing, oral intake permitted and resolution after one treatment, and tiles B–D carry the results (58 then 92 mg/dL). **Tile A (escalation if persistent) and its feedback are removed. Key B,C,D,E,A → B,C,D,E**; the maximum stays 1 (exact order). The stored order of the remaining tiles is unchanged (E,C,D,B). Feedback C, rationale and strategy are rewritten. The `diaphoretic` glossary entry is left unchanged. |

**Keys and grading** — Through `scoreStandaloneQuestion`, old record versus new:
- A1: key 3/3 → 3/3. o9 in blank 3 scores 2/3 → 2/3, and o8 scores 2/3 → 2/3.
- A2: key 3/3 → 3/3.
- A3: the old full key B,C,D,E,A scored 1/1. The new key B,C,D,E scores 1/1, and C,B,D,E scores 0/1.

**Opening order** — `getOrderedResponseInitialOrder` now opens A3 as C,D,E,B. It is not solved: no tile is in its keyed position, and it scores 0/1. The old opening order was D,B,A,C,E.

**Saved attempts** — `questionFingerprint` changes for all three records, so earlier saved attempts no longer match. A3's earlier attempts were graded on the five-tile key. A1's blank 3 assessed a different decision.

**Out of scope** — A4 (`gap_50_mc_13`, HOLD), B8 (autonomic dysreflexia r4, HOLD), B10 (eye irrigation, parked) and every other Wave 9 B/C/D/E item.

**Overlap** — No shared IDs with #180 (`MAINT-2026-12-18-FB01-W9-MECH`) or #181 (`MAINT-2026-12-18-FB01-S03PRO`). All three PRs append to this ledger, so later merges must keep every entry.

**Verification** — These passed locally: `tsc -b`, `validate-bank` (all banks), topic population/license/vocabulary, `audit` (gate passed), `test:schema-bank`, `test:grading`, `test:highlight`, `test:glossary-match` and `census:check`. A before/after comparison shows exactly these 3 records changed, with bank counts unchanged.

**Independent review** — Workasaurus, reviewing for Luke, **ACCEPT** of the implementation at exact head `64d2ac3918725e1b38b96bf93e19b55cc8056fee` (Promotion Gate run 50211533807). The reviewer compared the full EN/ZH records with Pro's text and all canonical IDs and orders against base and confirmed:
- Only the three authorized records changed, and there is no shared scorer change.
- All three fingerprints changed, and the glossary was retained.
- Real-grader checks:
  - A1: the key scores 3/3; continue or increase scores 2/3.
  - A2: the same three keys score 3/3; pH is 7.32185 and the expected PaCO₂ is 30.5 ± 2.
  - A3: the question opens as C,D,E,B for 0/1; the new key B,C,D,E scores 1/1; the old five-tile answer and the B/C swap both score 0/1.

This is an implementation acceptance, not Luke's merge approval.

**Integration** — This acceptance entry and its citations are the only change after the accepted head; no clinical text changed. The ledger append at the end of the file must be reconciled with #180 and #181 if they are integrated in sequence.

## MAINT-2026-12-20-FB01-W11-S15-MECH — Wave 11 s15 mechanical repairs

**Producer** — Codex. Claude triaged the findings. Workasaurus returned r1 for the M4 correction below. Independent non-Claude re-review at the exact r2 head is pending. The clinical review floor applies to M1, M3, M4, M5 and M6. The reviewer must independently derive each changed claim from authoritative sources, quote the passages compared in both languages where applicable, and record the reviewer, sources and result here before acceptance. Unresolved clinical questions remain `needs-human-clinical-review`.

**Sources** — Gemini Clanker run `fb01-w11-gagent-s15`, final export SHA-256 `0619b79bd83e7449c8ab657c394500c193fcda13ea0f361f4660d26eaaca84ee`, build `3a4f98730767c64e322e68de876eff45e1ee859d`. Q numbers refer to the frozen s15 queue. Luke specified 抽取 for M5.

**Scope** — Preconditioned field patches through `scripts/patch-raw.ts` with `--allow-canonical --reason MAINT-2026-12-20-FB01-W11-S15-MECH` in [gemini](scripts/patches/2026-12-20-fb01-w11-s15-mech-gemini.ts), [gpt](scripts/patches/2026-12-20-fb01-w11-s15-mech-gpt.ts), [claude](scripts/patches/2026-12-20-fb01-w11-s15-mech-claude.ts).

| # | ID | Run | Change and producer source |
|---|---|---|---|
| M1 | `gemini_c8_09` | s15 Q52 | ZH option D, final step, D feedback and glossary use 封闭敷料 for “occlusive dressing.” [NSW Emergency Care Institute](https://aci.health.nsw.gov.au/networks/eci/clinical/tools/respiratory/pleural-effusion/pleural-tap-thoracentesis) specifies a sterile occlusive dressing after thoracentesis. |
| M2 | `gemini_p2_08` | s15 Q6 | EN cloze uses “ensure … and provide” with both placeholders intact. The [delegation rights](https://www.ncsbn.org/public-files/NCSBN_Delegation_Guidelines.pdf#page=4) and ZH stay the same. |
| M3 | `gpt_format7c_heart_failure_action_plan_bowtie` | s15 Q46 | EN feedback for `cond_deconditioning` now says “isolated deconditioning,” matching 单纯体能下降. The [AHA](https://www.heart.org/en/health-topics/heart-failure/warning-signs-of-heart-failure) links edema and weight gain to fluid retention. |
| M4 | `gpt_deepen_2026_06_22_esc_02` | s15 Q2 | EN/ZH feedback now addresses p8 “Name of the transporter assigned” / “被安排转运人员的姓名”. The [contrast history](https://radiology.ucsf.edu/patient-care/health-professionals/patient-safety-healthcare-professionals/ct-and-x-ray-contrast-guidelines/info) bears on risk. The stem’s policy governs escalation. Neither depends on the name. |
| M5 | `gemini_backfill_mx_medsafe_06` | s15 Q15 | EN/ZH r4 feedback identifies Regular as short-acting / 短效（普通） and NPH as intermediate-acting / 中效. Both describe drawing clear Regular first / 在 NPH（浊）之前抽取普通（清）胰岛素. See the label check below. |
| M6 | `claude_a_sata_tracheostomy_09` | s15 Q17 | ZH option D, correct rationale and D feedback use 预开口 for split gauze. [Stoma care guidance](https://pmc.ncbi.nlm.nih.gov/articles/PMC8365473/) distinguishes pre-split dressings from cutting standard gauze, which can leave loose fibers. |
| M7 | `gpt_canonical_matrix_lithium_034` | s15 Q45 | Moved [lithium](https://www.nimh.nih.gov/health/topics/mental-health-medications) to Psychotropic Medications within Pharmacological and Parenteral Therapies under [the existing topic license](src/topics.ts). |

**Producer checks for review**

- M4 r2 aligns “priority fact to communicate” / “应优先上报的事实” with “Two facts to communicate up the chain” / “向上级沟通的两项事实”. The p8 explanation appears after submission. The keyed facts remain p5 and p6.
- M5 r4 specifies a single syringe with Regular first, keyed c1 (Safe Practice / 安全操作). The [Humulin R U-100 label](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=b519bd83-038c-4ec5-a231-a51ec5cc291f) identifies a clear short-acting insulin and says “Humulin R should be drawn into the syringe first.” The [Humulin N label](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=f6edd793-440b-40c2-96b5-c16133b7a921) identifies cloudy intermediate-acting NPH. [Injection technique guidance](https://pmc.ncbi.nlm.nih.gov/articles/PMC5477451/) explains contamination of the Regular vial if reversed. [臺中榮民總醫院](https://ihealth.vghtc.gov.tw/media/894) uses “抽取” and “先抽澄清的短效胰島素，再抽混濁的中效胰島素”. Only the r4 feedback changed. See the two separate legacy wording flags below.
- M7 shows the topic before submission on desktop. Both stems already name lithium / 锂盐. The new label gives no row finding, interaction or follow-up decision. All eight choices appeared unselected without feedback.

**Keys and grading** — No key, accepted answer, ID, stored order, visual or scoring change. Against the base, `scoreStandaloneQuestion` and `gradeQuestion` matched for 356 response combinations, including all 32 M5 and 16 M7 row assignments.

**Saved attempts** — [questionFingerprint](src/completedMemory.ts) changes for M1, M2 and M6 only. Previous matching fingerprints for these items will show as changed. Stored scores were left intact.

| Item | Before | After |
|---|---|---|
| M1 | `fnv1a64-v1:ffc4e5b941b9c76a` | `fnv1a64-v1:4b2868b78f074cd7` |
| M2 | `fnv1a64-v1:165343aaf7b04d43` | `fnv1a64-v1:c559418d202c962e` |
| M3 | `fnv1a64-v1:91985f1ffac65aa2` | `fnv1a64-v1:91985f1ffac65aa2` |
| M4 | `fnv1a64-v1:4be775e15b6f64b0` | `fnv1a64-v1:4be775e15b6f64b0` |
| M5 | `fnv1a64-v1:84700e197df98c76` | `fnv1a64-v1:84700e197df98c76` |
| M6 | `fnv1a64-v1:99b452e4c13519ac` | `fnv1a64-v1:37d3c0c1fd11d2ee` |
| M7 | `fnv1a64-v1:ea5e0b3553f20af8` | `fnv1a64-v1:ea5e0b3553f20af8` |

**Verification** — Local candidate

- Compared all 13 banks to the base. Exactly 14 fields in seven records changed. All other fields matched, including the order of 1,966 top-level and 731 embedded IDs.
- Passed TypeScript, validation of all banks, topic population/license/vocabulary, schema-bank, grading, highlight, glossary-match, decisions-format and production build with build identity validation.
- `npm run audit` returned `GATE PASSED` with distributional and text-hygiene warnings. Integrity reported `INSUFFICIENT` with no raw drafts.
- Confirmed drift, regenerated and inspected both census artifacts, then passed `census:check`. Cardiovascular & Endocrine Medications moved from 44 to 43 session units and 56 to 55 scored leaves. Psychotropic Medications moved from 24 to 25 and 36 to 37 respectively. Totals stayed fixed.
- Verified EN/ZH in the file build’s Preview Lab using Newest and 需要中文. Screenshots show [M1](docs/evidence/MAINT-2026-12-20-FB01-W11-S15-MECH/M1.png) (stored D, displayed B), [M4](docs/evidence/MAINT-2026-12-20-FB01-W11-S15-MECH/M4.png) (p8, displayed P4) and [M6](docs/evidence/MAINT-2026-12-20-FB01-W11-S15-MECH/M6.png) (stored D, displayed A).

**Independent review (r1)** — Workasaurus returned `ea77704e677e335d85bf88aba7e40c480c3d92b1` for one correction after [Promotion Gate passed](https://github.com/cai-Luke/nclex-bilingual-prep/actions/runs/50653151396). The prompt asks for facts to communicate to leadership. The p8 distractor feedback used “priority parameter” / “优先监测的参数”. The reviewer also confirmed M5 r4 feedback uses 抽取 and cited the [Humulin R label](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=b519bd83-038c-4ec5-a231-a51ec5cc291f) for short-acting Regular and the draw-first instruction in §2.5.

**r2** — Codex applied Workasaurus’s wording verbatim through the [r2 GPT patch](scripts/patches/2026-12-20-fb01-w11-s15-mech-r2-gpt.ts) with both r1 strings as preconditions. Only `gpt_deepen_2026_06_22_esc_02` → `rationale.byChoice[refId=p8].en` and `.zh` changed in the banks. The [refreshed M4 capture](docs/evidence/MAINT-2026-12-20-FB01-W11-S15-MECH/M4.png) shows both lines at P4. The token remains fourth in the same slot, with p5 and p6 keyed. All 108 M4 response combinations matched r1, including 54 with p8. The key scored 5/5 and replacing p6 with p8 scored 4/5. All fingerprints stayed the same from r1 to r2. The local checks above passed again with identical audit advisories and a clean census check. No census regeneration in r2.

**M5 legacy wording flagged separately** — Both fields remain unchanged pending separate scope.

- `matrix.rows[id=r4].zh` uses “吸入同一个注射器中” and “吸入注射器”, explicitly describing the syringe.
- `rationale.correct.zh` point 4 uses “在 NPH（浑浊）胰岛素之前吸入普通（清亮）胰岛素”.

**Independent review (r2): ACCEPT** — Workasaurus (independent, reviewing for Luke) accepted the exact head `a15b3a7adf35214b2f3df5bf08abdf7cc7597c45` (base `3a4f98730767c64e322e68de876eff45e1ee859d`) on 2026-12-20 for Luke's final review. The reviewer:
- compared all canonical banks at r1 and at base;
- reconciled the full r2 delta: exactly seven records and 14 eligible strings versus base, and r2 changed only the M4 p8 EN/ZH learner data plus its patch, ledger and render;
- confirmed Promotion Gate 50653827274 passed and the diff check is clean;
- found no change to keys, order, scorer, acceptable answers or visual data.

The reviewer inspected the committed bilingual M4 capture from the producer; this was not a new browser smoke. Provenance cited:
- M1: UC San Diego thoracentesis SP042, p. 5, "Cover the insertion site with a sterile occlusive dressing" (https://health.ucsd.edu/globalassets/content/for-health-care-professionals/medical-staff/standardized-procedures/sp042-thoracentesis-adult.pdf#page=5).
- M3: AHA, managing heart failure symptoms (https://www.heart.org/en/health-topics/heart-failure/warning-signs-of-heart-failure/managing-heart-failure-symptoms/).
- M5: DailyMed Humulin R, classification and §2.5 (https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=b519bd83-038c-4ec5-a231-a51ec5cc291f). The two legacy 吸入 strings stay out of scope and are not endorsed.
- M6: TRAMS stoma care, p. 2, "Pre-cut Y non-woven gauze … Do not cut ordinary gauze dressings" (https://tracheostomyteam.org/wp-content/uploads/2023/11/TRACHEOSTOMY-STOMA-CARE.pdf#page=2).
- M7: taxonomy only.

Fingerprints changed for M1, M2 and M6, per the producer. Luke cleared the merge on 2026-12-20 at 12:09 ET. This acceptance commit changes the ledger only.

## MAINT-2026-12-20-FB01-W10-DKA — DKA potassium safety (s05 Q6)

**Producer** — Claude, on Luke's approval of one separate DKA safety draft (2026-12-20 09:37 ET). Claude triaged the source finding, so this needs an independent non-Claude exact-head clinical review before merge. That review is pending and not claimed here.

**Source** — Clanker run `fb01-w10-gptdot-s05`, final export SHA-256 `40558e8a76ec4c680640f71d83fdb999b0c3feb6895857bbbebb8f1f925021f2`, at `3a4f98730767c64e322e68de876eff45e1ee859d`. The finding (clinical_error, post, quote verified) says that at K 3.1 the item's vague follow-up and "possible" replacement could teach unsafe insulin continuation.

**Clinical basis** — 2024 ADA/EASD/JBDS/AACE/DTS hyperglycemic crises consensus (doi:10.2337/dci24-0032; https://pmc.ncbi.nlm.nih.gov/articles/PMC11343900/), Potassium section:
- start replacement once K is below 5.0 mmol/l, with a target of 4–5;
- if K is below 3.5 mmol/l, start replacement and delay insulin until K is above 3.5 mmol/l, to avoid life-threatening arrhythmias;
- measure K 2 h after starting insulin, then every 4 h.

This is the same position as W9 A1 (`gemini_c10_03`, #182): pause insulin while K < 3.5 and resume above 3.5. The Figure 4 pathway is an image that could not be read from this environment, so the wording rests on the Potassium section text. The reviewer should confirm it against Figure 4.

The chart displays K⁺ in mEq/L, which is numerically equal to mmol/L for potassium. The text therefore uses mEq/L to match the chart and states the 3.5 mmol/L equivalence once.

**Scope** — One preconditioned patch through `scripts/patch-raw.ts` with `--allow-canonical --reason MAINT-2026-12-20-FB01-W10-DKA`: [lab](scripts/patches/2026-12-20-fb01-w10-dka-lab.ts), 10 text fields in one record.

| Field | Change |
|---|---|
| Row r2 EN/ZH | Was "requires prompt follow-up before continuing insulin unchanged". Now: insulin should not continue unchanged; pause it and escalate the low potassium under the applicable DKA protocol or orders. |
| Row r4 EN/ZH | Was "may need potassium replacement according to provider orders and ongoing monitoring". Now (r2): "The client needs potassium replacement under the DKA protocol or provider orders, with repeat potassium checks." / 患者需要按 DKA 方案或医嘱补钾，并复查血钾。 |
| Rationale (correct) EN/ZH | Explains the insulin–potassium shift and dysrhythmia risk. Under the protocol or orders: pause insulin, report, replace K as ordered, monitor rhythm, recheck K. Resume insulin only when K is above 3.5 mEq/L (3.5 mmol/L) under that plan. |
| Feedback r2 EN/ZH | K fell from 4.6 to 3.1. Below 3.5, insulin is paused and the result escalated under the protocol or orders rather than continued unchanged. |
| Feedback r4 EN/ZH | Replace K as the protocol or orders direct, with cardiac monitoring and repeat checks; resume insulin only once K is above 3.5. |

The new text gives no fixed infusion rate and no nurse-initiated prescribing. It does not claim the question directs continuation; the stem still says only "has been receiving". The stem, strategy, glossary, visual, chart values and meta are unchanged.

**Keys and grading** — No change to row or column IDs or order, keyed pairs (r1 c1, r2 c1, r3 c2, r4 c1), selection mode or scorer. Through `scoreStandaloneQuestion`, base and candidate give identical results: key 4/4, r2 wrong 3/4, r4 wrong 3/4, all "Supported" 3/4, all "Not supported" 1/4.

**Saved attempts** — `questionFingerprint` changes for this record, so earlier saved attempts no longer match. The keyed answers themselves are unchanged.

**Evidence** — [docs/evidence/MAINT-2026-12-20-FB01-W10-DKA](docs/evidence/MAINT-2026-12-20-FB01-W10-DKA/README.md): grader comparison and EN/ZH rendered checks (key and r2-wrong).

**r1 review (Workasaurus, reviewing for Luke) at `a125c4b12ded4d6e66fd3cac532bfe23fbe1489b`: RETURN for one bounded pre-submit cue.** The clinical safety wording was judged sound. The finding: the pre-submit row r4 said "before insulin resumes" / 然后才能恢复胰岛素, which presupposes the pause that r2 asks learners to classify. r2 replaces only those two strings with the reviewer's wording. The restart threshold (>3.5) and the monitoring stay in post-submit feedback, unchanged.

The reviewer's checks:
- read the actual Fig. 4 from the Diabetologia co-publication (https://media.springernature.com/full/springer-static/image/art%3A10.1007%2Fs00125-024-06183-8/MediaObjects/125_2024_6183_Fig4_HTML.png). Below 3.5 the pathway replaces potassium until it is above 3.5. There is no universal rule at exactly 3.5.
- noted that the consensus Potassium section addresses delaying insulin initiation, and that the MWL NHS adult DKA protocol (https://sthk.merseywestlancs.nhs.uk/media/.resources/667a90763ff1c7.45085985.pdf#page=39) explicitly supports halting an active infusion below 3.5.
- compared the 20-record bank, all ten text leaves, and the unchanged chart and keys.
- ran all 81 matrix states through the pinned, unchanged scorer; every score matched.
- inspected both producer screenshots and confirmed CI.

The reviewer did not regenerate browser captures or rerun the full suite. A focused independent recheck at the r2 head is pending.

**Independent review (r2): ACCEPT** — Workasaurus (independent, reviewing for Luke) accepted the exact head `2ca7562acaf19f5df418d9576876acef311981fd` on 2026-12-20, for Luke's final review. The full-bank delta from r1 to r2 is only the EN/ZH r4 strings, which removes the cue. Unchanged: the approved post-submit >3.5 threshold and monitoring, the chart, the keys and the scorer. The reviewer re-ran all 81 matrix states against base (identical), checked both updated committed producer renders (exact bilingual r4; 4/4 and 3/4) and verified Promotion Gate 50640051709. The reviewer did not generate fresh renders or run the full suite. The r1 primary-source and Fig. 4 derivation still applies. Luke approved release together with #185 (cleared 2026-12-20 12:09 ET). Integration merged main (#185, `db4fd22`); this record's learner content is byte-identical to the reviewed head.

## MAINT-2026-12-20-FB01-W10-MECH — Wave 10 mechanical EN/ZH parity fixes (s05)

**Producer** — Claude. Claude also triaged the source findings, so every item needs independent non-Claude review at the exact head before merge. No item is Claude-produced.

**Sources** — Clanker run `fb01-w10-gptdot-s05`, final export SHA-256 `40558e8a76ec4c680640f71d83fdb999b0c3feb6895857bbbebb8f1f925021f2`, at `3a4f98730767c64e322e68de876eff45e1ee859d`. Q numbers are positions in the frozen queue `queue-standalone-05-of-32-3a4f987.tsv`. Only translation, wording-parity and instruction-clarity findings are included. Clinical, key, construction, visual-necessity, topic and UI calls are held (docket: `clanker/fullbank-01/repairs/w10/W10-HELD-DOCKET.md` in project files).

**Scope** — Preconditioned field patches through `scripts/patch-raw.ts` with `--allow-canonical --reason MAINT-2026-12-20-FB01-W10-MECH`: [gemini](scripts/patches/2026-12-20-fb01-w10-mech-gemini.ts).

| # | ID | Run | Change |
|---|---|---|---|
| W1 | `gemini_u5_fib_or_2026_06_09_fib_bmi_05` | s05 Q19 | ZH strategy said to square height "before dividing by weight" (reversed). EN/ZH now: square the height first, then divide the weight by that value. Blank, accepted answer (32) and tolerance unchanged. |
| W2 | `trad_batchD_04` | s05 Q1 | ZH option D only: said clear liquids may be stopped within the final 2 hours; now matches the existing conditional EN (clear liquids may continue until 2 hours before sedation unless told otherwise). |
| W3 | `gen_psi_batch1_1` | s05 Q42 | ZH stem 晚期癌症 (advanced) → 终末期癌症 (terminal), matching EN "terminal cancer". The rationale's denial inference is held, not changed. |
| W4 | `gemini_p7_05` | s05 Q44 | EN/ZH stem instruction: "click to specify the appropriate type of isolation precautions" → "For each condition, select all appropriate isolation precautions." / 针对每种疾病，选择所有适用的隔离预防措施。 No row-specific cue; selection mode `multiple_per_row` and the four row keys unchanged. |

**Keys and grading** — No key, ID, option order, acceptable-answer or scoring change.

**Saved attempts** — `questionFingerprint` changes for W2, W3, W4; W1 keeps its fingerprint.

**r1 review (Workasaurus, reviewing for Luke) at `804b450b9a5d69ec4cd961ff1331ba0f6e243bb5`: RETURN.** W1, W2, W3 accepted (W1: CDC metric formula, 72 ÷ 1.5² = 32; W2: ASA 2023 practice guideline, healthy adults for elective procedures, clear liquids until 2 h, doi:10.1097/ALN.0000000000004381; W3 parity only). W4: replace the singular instruction rather than append a sentence; reviewer wording used. W5 (`gpt_case_pressure_injury_prevention_mobility_01_bowtie`, sacral → coccygeal) removed from this PR and moved to the held docket, because its rationale also asserts findings the rendered stem does not supply. Provenance corrected: the BMI item is s05 Q19, not Q17.

**Verification** — see the PR body for the exact-head check list.

**Independent review (r2): ACCEPT** — Workasaurus (independent, reviewing for Luke) passed the focused re-review of r2 at exact head `950b8036e288f5a37e9da557b0f47f4fab69b1ff` on 2026-12-20, with CI green, for Luke's final review. Luke cleared the merge on 2026-12-20 at 12:09 ET. Integration merged main (#185 `db4fd22`, #184 `737e3d0`). #185 also edits `banks/gemini-canonical.json` (M1, M2 and M5). Both record sets are preserved, and the four W1–W4 records are byte-identical to the reviewed head.

## MAINT-2026-12-21-FB01-W13-S17-MECH — Wave 13 s17 mechanical EN/ZH fixes

**Producer** — Claude, implementing items M1–M4 of the staged Codex work order `CODEX-WORK-ORDER-S17-MECH.txt` (sha256 `0a0fe3a0bb904eb6917dd4c203b76737d7605129022e50bf778c43d1a6c91281`) verbatim, on Luke's 2026-12-21 instruction. Needs independent non-Claude review at the exact head. Claude also triaged the findings, so the reviewer must check each changed string against the EN source and the item's own glossary, not against this entry.

**Sources** — Gemini Clanker run `fb01-w13-gagent-s17`, final export SHA-256 `c387c6c4e9f18f778478bef51905de014f1e11eab6b2be11dd62b9c59fd10a03`, build `d1ca1df8e0b80603e5172ca3b1e162d63cb5c542`. Q numbers refer to the frozen s17 queue.

**Scope** — Preconditioned field patches through `scripts/patch-raw.ts` with `--allow-canonical --reason MAINT-2026-12-21-FB01-W13-S17-MECH` in [gpt](scripts/patches/2026-12-21-fb01-w13-s17-mech-gpt.ts) and [gemini](scripts/patches/2026-12-21-fb01-w13-s17-mech-gemini.ts). 15 fields in four records (13 at r1; r2 adds two).

| # | ID | Run | Change |
|---|---|---|---|
| M1 | `gpt_2026_07_03_2114_t3_hypoglycemia_cloze_rule15_06` | s17 Q22 | ZH stem spacing, two dropdown options, rationale, both choice feedbacks and strategy replace English “carbohydrate”/“hypoglycemia” with 碳水化合物/低血糖, matching the item's own glossary. Cloze placeholders `{{carbohydrate}}`/`{{recheck}}` are dropdown IDs and unchanged. EN unchanged. |
| M2 | `trad_batchC_16` | s17 Q39 | EN/ZH general rationale: the leftover “Reporting (this option)” / “报告（该选项）” sentence is replaced (r2, below). Option B feedback replaced with the same two sentences (r2). Key A unchanged. |
| M3 | `gemini_hl_moc_discharge_05` | s17 Q40 | ZH rationale, strategy and glossary termZh (glossary index 1, termEn “throw rugs”) replace 防滑 (“non-slip”), which reversed the hazard, with 活动小地毯. No 防滑 remains in the record. EN unchanged. |
| M4 | `gemini_c7_06` | s17 Q51 | ZH option D drops a leaked editor comment absent from EN; ZH now matches EN. |

**Out of scope** — Work-order M5 (glaucoma topic move) is held: the topic vocabulary has no eye/sensory topic, so the move is a classification choice beyond what it supports. Independent calls R1–R6 are not touched.

**Keys and grading** — No key, accepted answer, ID, stored order, visual or scoring change. `scoreStandaloneQuestion` gives the same result before and after for each keyed answer (M1 2/2, M2 1/1, M3 1/1, M4 1/1).

**Saved attempts** — [questionFingerprint](src/completedMemory.ts) changes for M1 and M4 only (pre-submit text changed).

| Item | Before | After |
|---|---|---|
| M1 | `fnv1a64-v1:756e02e2aca1d956` | `fnv1a64-v1:40037aba28d77a56` |
| M2 | `fnv1a64-v1:a827e362c1234868` | `fnv1a64-v1:a827e362c1234868` |
| M3 | `fnv1a64-v1:412e8a86e9b76da5` | `fnv1a64-v1:412e8a86e9b76da5` |
| M4 | `fnv1a64-v1:b5d0109798dcdbfb` | `fnv1a64-v1:868029a872274c91` |

**Verification** — Local candidate
- Compared gpt and gemini canonical banks to the base: exactly these four records changed and ID order is identical. Other banks untouched.
- Passed TypeScript, validation of all banks, topic population/license/vocabulary, schema-bank, grading, highlight, glossary-match, census:check and decisions-format. `npm run audit` returned `GATE PASSED` (warnings present). No census change (no topic move).
- Rendered EN/ZH in the file build's Preview Lab (Newest, 需要中文 revealed, keyed answer submitted): [M1](docs/evidence/MAINT-2026-12-21-FB01-W13-S17-MECH/m1-hypoglycemia.png), [M2](docs/evidence/MAINT-2026-12-21-FB01-W13-S17-MECH/m2-domestic-violence.png), [M3](docs/evidence/MAINT-2026-12-21-FB01-W13-S17-MECH/m3-throw-rugs.png), [M4](docs/evidence/MAINT-2026-12-21-FB01-W13-S17-MECH/m4-tpn.png). Every changed string was found in the rendered text.

**r2 — M2 review fix (2026-12-21)** — The independent review of r1 (head `583685f5a21ffff05d95279c83e3d333cef8485a`) asked for one fix, and Luke accepted it. Applied only to `trad_batchC_16`, Claude producing. Private assessment stays first in this scenario, and key A is unchanged.
- `rationale.correct`: the last sentence is now “Calling the police is not the first action in this scenario. Follow applicable reporting laws and facility policy.” / “在此情境下，报警不是首要措施。应遵循适用的报告法律和机构政策。”
- `rationale.byChoice` refId B (police option): replaced “Reporting is necessary but usually requires more assessment or client disclosure in adults.” / “报告是必要的，但通常需要对成年人进行更多评估或患者披露。” with the same two sentences. Neither text says police reporting is mandatory for every adult, or that a legal duty can be deferred.
- Support named in the review: WHO, *Responding to intimate partner violence and sexual violence against women* (2013), recommendation 37 (https://www.who.int/publications/i/item/9789241548595).
- The gemini patch was regenerated from base `d1ca1df` and re-applied: 8 ops. The gpt patch and bank are byte-identical to r1. Against r1, only `trad_batchC_16` changed, and ID order is identical. The M2 fingerprint is unchanged (`a827e362c1234868`), because only post-submit text changed. M2 still scores 1/1.
- The M2 screenshot was re-rendered at r2 and replaces the r1 image. The keyed answer was submitted, and each new EN and ZH sentence appears twice: once in the rationale and once in the police option's feedback. That option displays as letter A, because badges follow display order. None of the old r1 sentences remain. M1, M3 and M4 are not affected.

**Independent re-review (r2): ACCEPT** — Workasaurus, independent of producer Claude, verified learner-facing head `c1a2ab6285b7cfe2632a54542d32f3806621f38f` on 2026-12-21. The r1 language and integrity review accepted M1/M3/M4 and required the M2 correction; those other records are unchanged. In M2, both the rationale and stable option B feedback now say “Calling the police is not the first action in this scenario. Follow applicable reporting laws and facility policy.” / “在此情境下，报警不是首要措施。应遵循适用的报告法律和机构政策。” [WHO guideline recommendations 1 and 37](https://www.who.int/publications/i/item/9789241548595) support private consultation and distinguish clinical support from blanket reporting to police. The qualifier preserves applicable reporting duties and does not suggest waiting on an immediate legal obligation. Compared exact raw bank files against r1: only these four English/Chinese rationale and feedback fields changed, GPT is identical, and key A, stable IDs, order and scoring are unchanged. Rendered screenshot and score checks are producer evidence. Luke approved merge after the fix and verification on 2026-12-21.

## MAINT-2026-12-20-FB01-W12-S16-MECH — Wave 12 s16 mechanical repairs

**Producer** — Claude, on Luke's 2026-12-22 instruction, implementing M1–M2 of the staged work order `CODEX-WORK-ORDER-S16-MECH.txt` (sha256 `32d54041baedc037a95900ed730a208e3335061cb0307779866d6a42bad91ac0`). That order was written for base `d1ca1df8e0b80603e5172ca3b1e162d63cb5c542`; it is re-pinned here to `a88ec8f9f640bd67da10c3b03f0b4c0de16354a9`, the only squash after it (#186). Both target records are byte-identical between those commits and every `before` matched. Claude also triaged the findings, and M2 is a Claude-produced item. **Independent non-Claude review at the exact head is pending.** M2 is scope-of-practice wording and needs a source-backed review; no acceptance is claimed.

**Sources** — Gemini Clanker run `fb01-w12-gagent-s16`, final export SHA-256 `bef5e83ac9b19b5dc9fcc8e39e1c5cfde24a0b7aeba7f7d4d535074379c9815a`, build `d1ca1df8e0b80603e5172ca3b1e162d63cb5c542`. Q numbers refer to the frozen s16 queue.

**Scope** — Preconditioned field patches through `scripts/patch-raw.ts` with `--allow-canonical --reason MAINT-2026-12-20-FB01-W12-S16-MECH` in [gemini](scripts/patches/2026-12-20-fb01-w12-s16-mech-gemini.ts) and [claude](scripts/patches/2026-12-20-fb01-w12-s16-mech-claude.ts). Four fields in two records.

| # | ID | Run | Change |
|---|---|---|---|
| M1 | `gemini_b8_10` | s16 Q15 | ZH stem drops 虚构型 (factitious/fictitious): “哪种行为最符合表演型人格障碍患者的特征？”, matching the item's glossary 表演型人格障碍. ZH option C now matches EN “a pattern of detachment from social relationships”: “表现出脱离社会关系的模式”. EN and key A unchanged. |
| M2 | `claude_moc_deleg_uap_hl_01` | s16 Q42 | Keyed segment s4 no longer delegates a prescribed (possibly medicated) topical to UAP: “Reposition the client every 2 hours and apply non-medicated moisturizing lotion.” / “每2小时为患者翻身并涂抹非药用保湿润肤露。” Key s1–s4, rationale and all other fields unchanged. |

**Out of scope** — The s16 independent calls R1–R6 and every held clinical item.

**Keys and grading** — None changed. No ID, stored order, accepted answer, visual, topic or scoring change. `scoreStandaloneQuestion` before and after is identical: M1 keyed A 1/1, C 0/1; M2 s1–s4 4/4, s1–s3 3/4, s1–s5 3/4.

**Saved attempts** — [questionFingerprint](src/completedMemory.ts) changes for both items (pre-submit text changed), so earlier matching attempts will show as changed. Stored scores are left intact.

| Item | Before | After |
|---|---|---|
| M1 | `fnv1a64-v1:3375cb992cd04529` | `fnv1a64-v1:a48f9148d27a86bb` |
| M2 | `fnv1a64-v1:f55c68d4bda68ebb` | `fnv1a64-v1:4e4625f82c92d4e8` |

**Verification** — Local candidate
- Compared all 13 banks to the base field by field. Exactly four fields in these two records changed, and ID order is identical in every bank.
- Passed TypeScript, validation of all banks, topic population/license/vocabulary, schema-bank, grading, highlight, glossary-match, census:check and decisions-format, plus the production build with build-identity validation. `npm run audit` returned `GATE PASSED` (warnings present).
- Rendered EN/ZH in the file build's Preview Lab (Newest, 需要中文 revealed, keyed answer submitted): [M1](docs/evidence/MAINT-2026-12-20-FB01-W12-S16-MECH/m1-histrionic.png), [M2](docs/evidence/MAINT-2026-12-20-FB01-W12-S16-MECH/m2-uap-lotion.png). Each new string rendered, the old strings (虚构型, 脱离社会模式, “prescribed lotion”, 医嘱规定的润肤露) were absent, and M2 scored 4 of 4 on the learner surface.

**Independent review: ACCEPT** — Workasaurus, independent of producer Claude, reviewed the exact learner-facing head `c497c25bb4d114ce794ab80f0d063905977dec4b` against base `a88ec8f9f640bd67da10c3b03f0b4c0de16354a9` on 2026-12-22. Inspected both complete raw bilingual records at both revisions and all seven PR file patches. M1's stem uses 表演型人格障碍; stable option C accurately expresses detachment from social relationships; EN, key A and explanation are unchanged. [APA personality disorder descriptions](https://www.psychiatry.org/patients-families/personality-disorders/what-are-personality-disorders) and [APA DSM-5 feature comparison](https://www.psychiatry.org/getContentAsset/2ca2a2ed-d6f1-42c4-b390-7514945a6cf5/dfc3d011-8f63-43f6-9ed8-4b444333a1d0/Personality-Sharp-Nelson.pdf?language=en) support the distinction. M2 s4 reads “Reposition the client every 2 hours and apply non-medicated moisturizing lotion.” / “每2小时为患者翻身并涂抹非药用保湿润肤露。” This is routine care for a stable client, subject to UAP competency, applicable law/facility policy and RN supervision; not a categorical prohibition on delegation of all topical medications. The specified repositioning interval is the assigned task here, not a universal schedule. [NCSBN delegation guidelines](https://www.ncsbn.org/public-files/NCSBN_Delegation_Guidelines.pdf#page=4) and [Texas HHS nurse aide curriculum, p.160](https://www.hhs.texas.gov/sites/default/files/documents/doing-business-with-hhs/licensing-credentialing-regulation/nurse-aide/cna.pdf#page=160) support routine skin care and delegation principles. Stable s1–s4, all other fields, IDs, order and scoring remain unchanged. Exactly four learner-facing fields changed; no scorer or other bank change. Recomputed both attempt fingerprints independently from the pinned implementation; they match the producer ledger. [Promotion Gate](https://github.com/cai-Luke/nclex-bilingual-prep/actions/runs/51053481161) passed at the reviewed head. Local suite, scorer examples and rendering are producer evidence, not independently rerun. No content blocker. Acceptance is not merge approval; Luke retains the final merge decision. Verify ledger-only follow-up and final-head green gate before release.

## MAINT-2026-12-22-FB01-W14-S18-MECH — Wave 14 s18 mechanical repairs

**Producer** — Claude, on Luke's 2026-12-22 instruction. Claude also triaged the findings. **Independent non-Claude review at the exact head is pending; no acceptance is claimed.** M2 is safety-relevant route wording and needs a source-backed review. M1, M3 and M4 are wording or classification only.

**Sources** — Gemini Clanker run `fb01-w14-gagent-s18`, final export SHA-256 `f1a27967414f58bf232da8b71b7ec92b7d011cf76a74e436a973971b21eebd99`, build `a8211731116f7e828a52f90aafa991f63e308130`. Q numbers refer to the frozen s18 queue.

**Scope** — Preconditioned field patches through `scripts/patch-raw.ts` with `--allow-canonical --reason MAINT-2026-12-22-FB01-W14-S18-MECH` in [gpt](scripts/patches/2026-12-22-fb01-w14-s18-mech-gpt.ts) and [gemini](scripts/patches/2026-12-22-fb01-w14-s18-mech-gemini.ts). Five fields in four records.

| # | ID | Run | Change |
|---|---|---|---|
| M1 | `gpt_balance2_2026_07_15_bt_confidentiality_hipaa_03` | s18 Q15 | The ZH stem now includes the admission date that EN gives (“并附上入院日期和一张显示患者独特纹身的照片”). The c1 feedback already lists 日期 as an identifier. EN unchanged. |
| M2 | `gemini_b8_09` | s18 Q19 | The ZH stem replaces 服用纳洛酮 (the client takes it, implying oral intake) with 给予纳洛酮 to match EN “administering”: “在为阿片类药物过量的患者给予纳洛酮后，护士最重要的行动是什么？”. Key C unchanged. |
| M3 | `gpt_balance6b_2026_07_16_bt_procedural_complications_dialysis_14_r2` | s18 Q39 | Parameter token q14_p05 now reads “chosen by the client” / “由患者自行选择的” instead of the meta-exam “chosen by the learner” / “由答题者选择的”. It stays an unkeyed distractor, and its feedback is unchanged. |
| M4 | `gpt_gap_2026_06_12_nonmcq_balanced_b_fib_pressure_area_trend_06` | s18 Q48 | Topic Sleep & Rest → Skin & Wound Care (a sacral pressure-injury area calculation). That topic is licensed for Basic Care and Comfort, so the category is unchanged. |

**Out of scope** — These items are excluded pending independent adjudication or a separate design decision:
- Q49 `gpt_fresh_2026_06_22_vis_01`: the MAR INR lab row. The MAR kind has no lab-row form, and a data-only fix changes where a keyed value lives.
- Q7 topic: two licensed fits.
- Q52 and Q18: cue findings.
- Q6, Q25, Q36 and Q47: protocol-in-stem.
- Q27 `sa_post_mortem_01`: the ordering key.

**Keys and grading** — None changed. No ID, stored order, accepted answer, visual or scoring change. `scoreStandaloneQuestion` before and after is identical:
- M1: keyed 5/5, wrong set 0/5.
- M2: C 1/1, A 0/1.
- M3: keyed 5/5, with p05 in place of p02 4/5.
- M4: 4.4 scores 1/1.

**Saved attempts** — [questionFingerprint](src/completedMemory.ts) changes for M1, M2 and M3, because pre-submit text changed. M4 is unchanged, since topic is not fingerprinted.

| Item | Before | After |
|---|---|---|
| M1 | `fnv1a64-v1:9adac07404fd5c2e` | `fnv1a64-v1:0c63cb5adc8c3974` |
| M2 | `fnv1a64-v1:fc72f41b73212cd4` | `fnv1a64-v1:eb9cacccbec4bda8` |
| M3 | `fnv1a64-v1:cdeca4e8145d020b` | `fnv1a64-v1:6166837f9e45611f` |
| M4 | `fnv1a64-v1:52e872e9e21d329f` | `fnv1a64-v1:52e872e9e21d329f` |

**Census** — Regenerated. In Basic Care and Comfort, Sleep & Rest goes 20→19 session units (27→26 scored leaves) and Skin & Wound Care 16→17 (22→23). Totals are unchanged at 1,966 units and 2,552 leaves. Sleep & Rest moves one place in PRIORITIZE_TOPICS.

**Verification** — Local candidate
- Compared all 13 banks to the base field by field. Exactly these five fields changed, and ID order is identical in every bank.
- Passed TypeScript, validation of all banks, topic population/license/vocabulary, schema-bank, grading, highlight, glossary-match, census:check and decisions-format. The production build passed with build-identity validation. `npm run audit` returned `GATE PASSED` (warnings present).
- Rendered EN/ZH in the file build's Preview Lab (Newest, 需要中文 revealed):
  - [M1](docs/evidence/MAINT-2026-12-22-FB01-W14-S18-MECH/m1-hipaa-admission-date.png)
  - [M2](docs/evidence/MAINT-2026-12-22-FB01-W14-S18-MECH/m2-naloxone-route.png), keyed answer submitted
  - [M3](docs/evidence/MAINT-2026-12-22-FB01-W14-S18-MECH/m3-pd-client-choice.png)
  - [M4](docs/evidence/MAINT-2026-12-22-FB01-W14-S18-MECH/m4-pressure-topic.png), topic shown pre-submit

  The new strings rendered, and 服用纳洛酮, “chosen by the learner”, 答题者 and the Sleep & Rest label were absent.

**Independent review: ACCEPT** — Workasaurus, reviewing for Luke, independent of producer Claude, reviewed exact content head `709bd1d2f2c507ff967b090fb1d0bd4b0bd5a90d` against base `a8211731116f7e828a52f90aafa991f63e308130` on 2026-12-22 (Pro selector usage-locked, so it reviewed directly). It verified the full pinned bilingual records and all 13 bank JSONs field by field: only five fields in four records differ. IDs and order, keys, numeric tolerance, rationales, metadata and the scorer are unchanged. The patch scripts match, and the census moves 20→19 / 16→17 units and 27→26 / 22→23 leaves. It recomputed all four before/after fingerprints from the pinned algorithm, and they match this entry.
- M1: EN includes the admission date. The corrected ZH “并附上入院日期和一张显示患者独特纹身的照片” aligns with c1 and with [HHS Safe Harbor](https://www.hhs.gov/hipaa/for-professionals/special-topics/de-identification/index.html) (admission dates and unique identifiers).
- M2: EN “administering naloxone”. ZH “在为阿片类药物过量的患者给予纳洛酮后” is now route-neutral, unlike 服用. No other oral-naloxone language remains; the oral methadone distractor is expressly wrong. Keyed C (repeat dose with recurrent respiratory depression) stands, and the explanation requires monitoring. The US label supports IV/IM/SC use and surveillance with repeat PRN dosing ([DailyMed naloxone](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=7faaedb3-227b-408d-b772-6b326638b00e)), and intranasal use ([DailyMed NARCAN](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=76b5a1ce-e601-457c-ab35-43533bba4394)).
- M3: “A fixed antibiotic duration chosen by the client” / “由患者自行选择的固定抗生素疗程” is an unkeyed parameter. It is consistent with the p05 and a05 feedback and with ISPD guidance that prophylaxis after wet contamination is team-directed ([ISPD](https://journals.sagepub.com/doi/10.1177/08968608221080586)). Correct parameters p01/p02 are unchanged.
- M4: the topic Skin & Wound Care is appropriate for a pressure-injury measurement. 14.0−9.6=4.4 is unchanged, and the existing 0.1 tolerance is untouched.
- It confirmed only one open PR, which is a draft and mergeable, and [Promotion Gate 51150851096](https://github.com/cai-Luke/nclex-bilingual-prep/actions/runs/51150851096) succeeded. Local tests and screenshots are producer evidence and were not independently rerun.

Acceptance is not merge approval; Luke retains the final merge decision. Held items (Q49, Q7, Q52, Q18, Q6/25/36/47, Q27) stay separate.

## MAINT-2026-12-22-FB01-W14-S18-REPAIR — Wave 14 s18 adjudicated repairs (no key changes)

**Producer** — Claude, on Luke's 2026-12-22 go (“Merge #188 and stage repairs”). It implements the four REPAIR rulings of Workasaurus's independent advisory adjudication of s18 (pinned `a8211731…`), recorded in the project's `repairs/w14/S18-ADJUDICATION-DISPOSITIONS-AND-STAGED-PROPOSALS.md`. Claude drafted every new string, so **independent non-Claude, source-backed review of the exact head is pending and no acceptance is claimed.** Redesign rulings Q27, Q6, Q36, Q52 and Q49 are not touched.

**Sources** — Gemini Clanker run `fb01-w14-gagent-s18`, final export SHA-256 `f1a27967414f58bf232da8b71b7ec92b7d011cf76a74e436a973971b21eebd99`. Sources named in the adjudication:
- Q25: [AHS opioid-induced neurotoxicity guideline](https://www.albertahealthservices.ca/assets/info/ppih/if-ppih-covid-19-peolc-provincial-guideline-for-treatment-opioid-neurotoxicity.pdf) and [HDFT palliative opioid guideline p. 17](https://northyorkshireccg.nhs.uk/wp-content/uploads/2021/03/HDFT-guidelines-for-prescribing-opioids-in-palliative-care-15.06.20.pdf)
- Q47: [ADA hypoglycemia treatment](https://diabetes.org/living-with-diabetes/hypoglycemia-low-blood-glucose/symptoms-treatment)
- Q18: [lithium label](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=d20ed2aa-aa56-4709-9e7a-9243c71465c9) and [PubMed 3138131](https://pubmed.ncbi.nlm.nih.gov/3138131/)
- Q7: [furosemide label](https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=4227fab8-a64a-1c9e-e063-6294a90a0682)

**Scope** — Preconditioned patches with `--allow-canonical --reason MAINT-2026-12-22-FB01-W14-S18-REPAIR` in [gpt](scripts/patches/2026-12-22-fb01-w14-s18-repair-gpt.ts), [gemini](scripts/patches/2026-12-22-fb01-w14-s18-repair-gemini.ts) and [lab](scripts/patches/2026-12-22-fb01-w14-s18-repair-lab.ts). 25 fields in four records.

| Q | ID | Change |
|---|---|---|
| 25 | `gpt_deepen_2026_06_23_bcc_09` | Stem EN/ZH: the protocol sentence that named the keyed condition and both actions is replaced with the non-answer-bearing “Unit policy allows the nurse to hold a scheduled medication that appears unsafe pending prompt provider review.” / “病区政策允许护士在按时用药看似不安全时暂缓给药，并尽快请医务人员复核。” ZH 蝴蝶题 → 蝴蝶结题. Feedback is rewritten to clinical reasoning: cond_opioid_neurotox no longer says “matches the stated protocol cue”; cond_terminal says prompt assessment and provider review rather than progression alone; act_hold_notify is a conditional hold pending prompt review, with urgent escalation if breathing or consciousness worsens; act_safety_assess adds assessing sedation, arousability and respirations now. No extra morphine or naloxone teaching. |
| 47 | `gpt_deepen_2026_06_23_bow_09` | Stem EN/ZH: “The item hypoglycemia protocol says … recheck in 15 minutes.” is replaced with “The unit has a hypoglycemia protocol.” / “本单位有低血糖处理流程。” The rationale now explains 15 g, the 15-minute recheck, repeating if still below 70 mg/dL, monitoring, meal and recurrence, and urgent escalation if the client cannot swallow or doesn't respond. The a_carb and a_document_only feedback no longer cite the protocol. The optional q09_p_glucose_symptoms token wording was not changed. |
| 18 | `gemini_ppt_ngn_2026_06_22_q3` | ClozeStem EN/ZH is the adjudicated wording: “…if they experience {{1}}. Under those conditions, the kidneys are more likely to {{2}}.” Feedback 2 replaces the absolute “renal tubules cannot distinguish…” with “Volume or sodium depletion can reduce renal lithium clearance and increase lithium retention.” The test-taking strategy is corrected to match. |
| 7 | `gpt_u3_labtrend_2026_06_09_mc_potassium_furosemide_01` | Topic Dosage Calculations → Cardiovascular & Endocrine Medications. The category is unchanged and nothing else changes. |

**Keys and grading** — No key, accepted answer, ID, token/option set or order, visual or scoring change. `scoreStandaloneQuestion` before and after is identical:
- Q25: keyed 5/5, mixed wrong 2/5.
- Q47: keyed 5/5, mixed wrong 2/5.
- Q18: o1/o1 2/2, o3/o2 0/2.
- Q7: B 1/1, A 0/1.

**Saved attempts** — [questionFingerprint](src/completedMemory.ts) changes for Q25, Q47 and Q18 (pre-submit stem or cloze text). Q7 is unchanged.

| Item | Before | After |
|---|---|---|
| Q25 | `fnv1a64-v1:36b47fc73d208d59` | `fnv1a64-v1:4df9461d7c3aaf1b` |
| Q47 | `fnv1a64-v1:411554c303886dd4` | `fnv1a64-v1:6e0b03e89b274293` |
| Q18 | `fnv1a64-v1:07d591a91c700f83` | `fnv1a64-v1:07a0c2a1ad23a9ce` |
| Q7 | `fnv1a64-v1:7514579d21b76fcc` | `fnv1a64-v1:7514579d21b76fcc` |

**Census** — Regenerated. In Pharmacological and Parenteral Therapies, Dosage Calculations goes 57→56 units (72→71 leaves) and Cardiovascular & Endocrine Medications 43→44 (55→56). Totals are unchanged.

**Verification** — Local candidate
- Compared all 13 banks to the base field by field. Exactly 25 fields in these four records changed, and ID order is identical.
- Passed TypeScript, validation of all banks, topic population/license/vocabulary, schema-bank, grading, highlight, glossary-match, census:check and decisions-format. The production build passed with build-identity validation. `npm run audit` returned `GATE PASSED` (warnings present).
- Rendered EN/ZH pre-submit in the file build's Preview Lab (Newest, 需要中文 revealed): [Q25](docs/evidence/MAINT-2026-12-22-FB01-W14-S18-REPAIR/q25-bcc09.png), [Q47](docs/evidence/MAINT-2026-12-22-FB01-W14-S18-REPAIR/q47-bow09.png), [Q18](docs/evidence/MAINT-2026-12-22-FB01-W14-S18-REPAIR/q18-lithium.png), [Q7](docs/evidence/MAINT-2026-12-22-FB01-W14-S18-REPAIR/q07-topic.png). The new stem, cloze and topic strings rendered, and the removed protocol sentences, the old fixed clause and the old topic were absent. Post-submit feedback strings were verified in the bank, not rendered.

**r1 independent review: RETURN** — Neon task review on 2026-12-22, relayed by Luke at 21:14Z, of exact head `ac98148781a010973f00a0fc27a8d062baa90ede` against base `5dbc9665…`. Workasaurus concurs.
- Q18 and Q7: ACCEPT.
- Q25: RETURN. The unit-policy sentence still telegraphed the keyed hold/notify (“hold”, “unsafe”, “provider”), so it must be deleted from both stems.
- Q47: RETURN.
  - Monitoring must explicitly include mental status, for improvement or new confusion.
  - The stem must say “can swallow safely”.
  - Replace the residual diagnosis cue “hypoglycemia protocol” with a neutral glycemic-management protocol.
  - The keyed q09_p_glucose_symptoms token must not presuppose confusion.
  - Specify nothing by mouth plus urgent escalation if the client is unsafe to swallow or not responding.
- Sources: ADA 2026 and the [ADA severe hypoglycemia page](https://diabetes.org/living-with-diabetes/hypoglycemia-low-blood-glucose/severe) for Q47; AHS opioid-induced neurotoxicity guideline for Q25.

**r2** — [r2 patch](scripts/patches/2026-12-22-fb01-w14-s18-repair-r2-gpt.ts) applies 10 chained ops to the gpt bank. The branch was first merged with main `6a49746` (#190, history only).
- Q25 stem EN/ZH: the policy sentence is deleted. The stem now ends with the clinical facts and “Complete the bowtie.” / “请完成蝴蝶结题。”
- Q47 stem EN/ZH:
  - “can swallow” → “can swallow safely” / “可吞咽” → “可安全吞咽”.
  - “The unit has a hypoglycemia protocol.” → “The unit has a glycemic-management protocol.” / “本单位有血糖管理流程。”
- Q47 rationale.correct EN/ZH: the last sentence now reads “Then monitor symptoms and mental status for improvement or new confusion, arrange the meal, and address recurrence risk. If the client cannot swallow safely or does not respond, give nothing by mouth and escalate urgently for emergency treatment under facility protocol, such as glucagon or IV dextrose.” The ZH is the reviewer's text, extended with 禁止经口进食 and the facility emergency treatment.
- Keyed token q09_p_glucose_symptoms (wording only; ID and key unchanged): “Repeat glucose value, resolution of sweating and tremor, and changes in mental status” / “复查血糖值、出汗和震颤是否缓解及意识状态变化”.
- Q18 and Q7 are unchanged from r1.

**r2 verification**
- Changes against base 5dbc966: 27 fields in the same 4 records. Against r1: 8 fields in Q25 and Q47.
- Scores are unchanged (Q25 5/5 and 2/5; Q47 5/5 and 2/5).
- Fingerprints after r2:

| Item | Fingerprint |
|---|---|
| Q25 | `fnv1a64-v1:e92710edfdd7c61e` |
| Q47 | `fnv1a64-v1:287fb30fdece5099` |
| Q18 | `fnv1a64-v1:07a0c2a1ad23a9ce` (unchanged from r1) |
| Q7 | `fnv1a64-v1:7514579d21b76fcc` (unchanged) |

- The census is unchanged from r1 apart from volatile stamps.
- All local checks pass, and audit reports `GATE PASSED (warnings present)`.
- The Q25 and Q47 PNGs were re-rendered. The removed sentences, “hypoglycemia protocol” and “tremor, and confusion” are absent. The new stem and token strings are present in EN and ZH.

**r2 independent re-review: ACCEPT.** Neon's task re-review was relayed by Luke at 21:27Z on 2026-12-22. It covers exact content head `94d850d2ba6a4201f42721550aba58911b349831` on base `6a497467a329f6b85a0860637275355ed4c0f3f7`.

- Both return items, Q25 and Q47, are resolved cleanly in EN and ZH, with no regressions.
- Q18 and Q7 are byte-identical to the reviewed `ac981487`. All keys, IDs, orders and visuals are untouched, and so are the held redesigns.
- Exact-head gate 51172160480 passed.

Workasaurus read the exact git diff independently and confirmed:
- Q25: the policy sentence is deleted from both stems.
- Q47: the stem explicitly says the client can swallow safely, and names a neutral glycemic-management protocol.
- Q47: the mental-status monitoring token no longer presupposes confusion.
- Q47: the rationale adds urgent facility rescue, with nothing by mouth, if swallowing is unsafe or the client does not respond.
- r2 makes 8 intended string-field changes compared with r1.

The clinical rationale is consistent with the ADA and AHS sources. No new clinical edits were requested. This acceptance is recorded in a ledger-only commit, so learner content is identical to `94d850d2`. It is not merge clearance; Luke clears. The second-merge integration safeguard recorded for #191 applies here too.

## MAINT-2026-12-22-FB01-W14-S18-REDESIGN — Wave 14 s18 redesigns: Q27, Q6, Q36, Q52 (format and key changes)

**Producer** — Claude. Luke picked this scope on 2026-12-22 at 20:58Z (“You can put them into the one PR”) from the project's `repairs/w14/S18-REDESIGN-SCOPE-PROPOSALS.md`. The PR carries out the redesign rulings in Workasaurus's independent advisory adjudication of s18. Claude drafted every string, key and option. **No acceptance is claimed. An independent, source-backed, non-Claude review of the exact head is pending.** Q49 (MAR and INR) stays on its own track and is not touched here.

**Sources** — Gemini Clanker run `fb01-w14-gagent-s18`, final export SHA-256 `f1a27967414f58bf232da8b71b7ec92b7d011cf76a74e436a973971b21eebd99`. The sources named in the adjudication:
- Q27: [Lothian §9.3.1](https://rightdecisions.scot.nhs.uk/media/oddbnysr/9-personal-care-after-death-last-offices.pdf), [Cornwall §6.7.11–12](https://doclibrary-rcht.cornwall.nhs.uk/DocumentsLibrary/RoyalCornwallHospitalsTrust/Clinical/PalliativeAndEndOfLifeCare/CareAfterDeathPolicy.pdf) and [RUH](https://www.ruh.nhs.uk/patients/advice_and_support/patient_affairs/documents/When_a_patient_dies.pdf)
- Q6: [AMA Code of Medical Ethics Opinion 5.4](https://code-medical-ethics.ama-assn.org/ethics-opinions/orders-not-attempt-resuscitation-dnar)
- Q36: [ACOG Clinical Practice Guideline No. 10 (2025)](https://pubmed.ncbi.nlm.nih.gov/40966736/)
- Q52: [ADA Standards of Care 2026, Table 2.8](https://diabetesjournals.org/care/article/49/Supplement_1/S27/163926/2-Diagnosis-and-Classification-of-Diabetes)

**Scope** — Preconditioned whole-field patches, applied with `--allow-canonical --reason MAINT-2026-12-22-FB01-W14-S18-REDESIGN`: [hard-cases](scripts/patches/2026-12-22-fb01-w14-s18-redesign-hard-cases.ts), [gpt](scripts/patches/2026-12-22-fb01-w14-s18-redesign-gpt.ts) and [gemini](scripts/patches/2026-12-22-fb01-w14-s18-redesign-gemini.ts). Four records, 25 operations. IDs, category, topic, difficulty, ngnSkill and glossary are unchanged.

| Q | ID | Before | After |
|---|---|---|---|
| 27 | `sa_post_mortem_01` | Ordered response A,B,C,D. Strategy said “aesthetic appearance” / 美学外观. Rationale said the pillow “prevents” livor mortis. | **select_all**, care after death in an expected death, 6 options. Key **A,B,C,E**: death verified and documented; family's cultural and religious wishes; supine with the head supported and eyes closed; lines and devices handled per policy and reportability. Distractors: D, every death referred to the ME; F, family asked to leave. No livor-mortis claim. Framing is dignity and respect. |
| 6 | `gpt_deepen_2026_06_22_esc_10` | Ordered response. The stem's facility-policy list copied the keyed five-step sequence. | **select_all**. The policy list is removed; capacity and the full-code chart are kept. Key **A,B,C**: notify the provider promptly for discussion and an order; document the statement and the notification; stay full code until a DNR order is entered. Distractors: D, the nurse changes the order; E, stop other care; F, require family agreement. |
| 36 | `gpt_2026_08_30_1642_t1_03_oxytocin_tachysystole_sequence` | Ordered response. The stem's standing order copied the keyed sequence. | **select_all** of concurrent measures; the standing order is removed and the prescribed PRN LR bolus is kept. Key **A,B,C,D**: stop oxytocin; lateral position; prescribed bolus; prompt provider notice while assessment continues. Distractors: E, 10 L/min O2 with SpO2 98%; F, halve the rate and wait 30 minutes. |
| 52 | `gemini_d6_gestational_diabetes_gtt_03` | Fill-in-blank recalling “140” with the 7.8 mmol/L conversion. The stem called the test a 1-hour OGTT. | **multiple_choice**, adjudication option (i). The stem states a 50-g nonfasting challenge, an explicit facility cutoff of 140 mg/dL and a result of 142 mg/dL (7.9 mmol/L). Key **A**: a positive screen, so a fasting 100-g, 3-hour diagnostic OGTT. `blanks` is removed. |

**Keys and grading** — These items' keys, formats and options change on purpose. `scoreStandaloneQuestion` on the new key:
- Q27 4/4
- Q6 3/3
- Q36 4/4
- Q52 1/1

Mixed answers score under the existing select_all rule. For example, Q27 A,B,C,D scores 2/4 and Q36 A,B,E scores 1/4. The old Q52 blank answer `140` no longer applies.

**Saved attempts** — [questionFingerprint](src/completedMemory.ts) changes for all four records, so earlier completions of the old items are not carried over:

| Q | Before | After |
|---|---|---|
| Q27 | `fnv1a64-v1:54c116105bff4234` | `fnv1a64-v1:122b80ee9fd27fe4` |
| Q6 | `fnv1a64-v1:dc4a0c4b6dbbb444` | `fnv1a64-v1:4f6005f583c71660` |
| Q36 | `fnv1a64-v1:7de07b2303e39983` | `fnv1a64-v1:c2cbd612153f99ac` |
| Q52 | `fnv1a64-v1:bf276e306620ef78` | `fnv1a64-v1:fb1eae4f064ac808` |

**Census** — Regenerated. Item types: ordered_response 186→183, select_all 223→226, fill_in_blank 199→198, multiple_choice 455→456. Session units and scored leaves are unchanged.

**Verification** — Local candidate:
- Passed: TypeScript, validation of every bank, topic population, license and vocabulary, schema-bank, grading, highlight, glossary-match, census:check and decisions-format.
- The production build passed. `npm run audit` returned `GATE PASSED (warnings present)`, and its only change from the base is the 4-option MC slot distribution (n 455→456, still PASS).
- Pre-submit EN/ZH renders in the file build's Preview Lab, with 需要中文 revealed: [Q27](docs/evidence/MAINT-2026-12-22-FB01-W14-S18-REDESIGN/q27-care-after-death.png), [Q6](docs/evidence/MAINT-2026-12-22-FB01-W14-S18-REDESIGN/q06-code-status.png), [Q36](docs/evidence/MAINT-2026-12-22-FB01-W14-S18-REDESIGN/q36-oxytocin.png) and [Q52](docs/evidence/MAINT-2026-12-22-FB01-W14-S18-REDESIGN/q52-gdm-screen.png). The new stems and options render. The removed policy and standing-order sentences, the “aesthetic” strategy, the ordering prompt and the whole-number blank instruction are absent.
- Post-submit feedback was verified in the bank, not rendered.

**Independent review: ACCEPT** — Neon task review on 2026-12-22, relayed by Luke at 21:23Z, of exact content head `537b7651264b60e4f67844ff8fdd619aeca6cdcd` against base `6a497467a329f6b85a0860637275355ed4c0f3f7`. Workasaurus read the exact git diff separately and concurs on scope, keys and wording. It also confirmed that the scorer fingerprint uses the canonical answer surface.
- **Q27, select_all A,B,C,E:** accepted. An expected death, verified and documented per policy. Religious wishes are honored where possible. Device handling depends on facility policy and medical-examiner reportability. Positioning is about dignity. D and F are false. There is no rigid order and no overclaim about livor mortis. Source: [Cornwall care-after-death policy](https://doclibrary-rcht.cornwall.nhs.uk/DocumentsLibrary/RoyalCornwallHospitalsTrust/Clinical/PalliativeAndEndOfLifeCare/CareAfterDeathPolicy.pdf).
- **Q6, select_all A,B,C:** accepted. Prompt provider discussion and order. Document the client's request and the notification. Full code stands until the new order. The nurse does not change the chart independently. Other care continues. A capacitated adult does not need family consent. Sources: [AMA Opinion 5.4](https://code-medical-ethics.ama-assn.org/ethics-opinions/orders-not-attempt-resuscitation-dnar) and the ANA DNR position statement.
- **Q36, select_all A,B,C,D:** accepted. Stop oxytocin, position laterally, give the prescribed PRN LR bolus, and notify the provider promptly, with reassessment running alongside. No routine oxygen at SpO2 98%. Source: [ACOG CPG 10 (2025)](https://pubmed.ncbi.nlm.nih.gov/40966736/).
- **Q52, MC A:** accepted. A 50 g nonfasting 1 h screen at 26 weeks, with an explicit 140 cutoff and a result of 142, is a positive screen, not a diagnosis. Next is the 100 g fasting 3 h OGTT. Source: [ADA 2026 Table 2.8](https://diabetesjournals.org/care/article/49/Supplement_1/S27/163926/2-Diagnosis-and-Classification-of-Diabetes).
- **Also checked:** EN/ZH parity and exact keys pass. The 13-file diff touches four IDs, and their metadata and glossary are retained. Q49 and #189 are untouched. Census item-type deltas are correct, with totals of 1,966 units and 2,552 leaves. Gate 51169838826 is green.
- **Not checked independently:** the four PNGs are present and nonempty but were not visually inspected. Local grader, test and build results and the exact fingerprint values are producer-only.
- **Nonblocking notes:** Q27's ZH 保持身体对线 reads slightly orthopedic. Q6 implies an adult but doesn't say so. No edits are required for this acceptance.

This acceptance is recorded in a ledger-only commit, so learner content stays identical to `537b7651`. It is not merge clearance; Luke clears the merge. Whichever of #189 and #191 lands second must first reconcile the shared gpt and gemini banks and both ledger entries, confirm that both sets of accepted records survive, regenerate BANK-CENSUS.md and census.json from the combined state, rerun the gate, and get re-review of any learner-facing change at the exact final head.

**Integration review: ACCEPT.** Workasaurus's independent review was relayed by Luke on 2026-12-23 at 01:01Z. It covers the exact reconciled head `8a26dea76d198a87946883f25535d76cf28e5029` on base `be36116d05d8d4a53b1962b851c24b4a0e2a215d` (#189 merged).

The reviewer fetched the exact git objects and compared every bank record and the bank metadata against the original base, both accepted content pins and the new main.
- All eight intended records match the full accepted structures exactly: the four from #189 and the four from #191.
- Every other record, including order and metadata, is unchanged, and the two sets do not overlap.
- Every non-bank file outside the census and ledger matches the intended union.
- The ledger equals both appended entries byte for byte.
- Both census changes are correct: #189's topic move is retained, and #191's format deltas are applied. The census check passed in CI, and gate 51213680066 is green.
- Reconciliation made no learner-facing change, so Neon's earlier clinical ACCEPT stands.

Luke had already cleared #189 and #191 in sequence. This acceptance is recorded in a ledger-only commit.

## MAINT-2026-12-23-FB01-W14-S18-Q49 — s18 Q49 MAR/INR item-only rewrite (key unchanged)

**Producer.** Claude, on Luke's approval at 2026-12-23 01:14Z ("I'll approve a rewrite of the question"). The fix is item-only: the MAR schema and renderer are unchanged. **An independent, non-Claude check of the exact head is pending.** Luke's stated merge condition is that "another clanker just checks that it was written properly". Nothing has been accepted yet.

**Defect.** `gpt_fresh_2026_06_22_vis_01` was flagged in s18 run `fb01-w14-gagent-s18`, final export `f1a27967…`. Two problems:
- The INR lab value was charted inside the MAR as if it were a medication ("INR (Lab Result)", dose "Value: 4.6", PO, daily, "given" at 1700). The MAR kind has no lab row.
- The stem supplied the hold rule ("hold warfarin and notify the provider when the same-day INR is greater than 4.0"), and the keyed option restated it.

An earlier proposal moved the INR into the stem while keeping the rule. Workasaurus rejected it. This rewrite also drops the rule.

**Change.** [Patch](scripts/patches/2026-12-23-fb01-w14-s18-q49-gpt.ts): 5 whole-field ops on one record.
- **Stem (EN/ZH):** "A client with atrial fibrillation has a target INR of 2.0 to 3.0. The INR resulted at 1700 today is 4.6, and the client has no signs of bleeding. Review the medication administration record. Which action should the nurse take at 2100?" The stem doesn't say which anticoagulants are scheduled. The warfarin 2100 due cell and the enoxaparin 0900 given cell appear only in the MAR.
- **`visual.medications`:** the INR pseudo-medication row is removed. Enoxaparin and warfarin are unchanged.
- **Rationale and byChoice (EN/ZH):** the reasoning now comes from the supratherapeutic INR versus the target range (bleeding risk), not from a supplied protocol. A and B are rewritten. C and D keep their text.
- **`testTakingStrategy`:** rewritten to "compare the most recent INR with the target range before giving a due anticoagulant".
- **`meta`:** visual justification, disambiguators and keyed cells updated (the INR cell is removed).
- **Unchanged:** options, key B, ID, category, topic, difficulty, ngnSkill and glossary.

**Visual parity.** `npm run parity:rebaseline -- --scope mar` ([receipt](audit/visual-parity-rebaseline-2026-12-23T01-16-42-558Z/receipt.json)) reports exactly one change: this item's SVG hash `b9cb41d5…` → `34d53fe7…`, cause "content". The other 196 visuals are unchanged. The `survey:promoted-visual-parity` manifest was regenerated; its only change is this item's keyed cells.

**Grading.** Unchanged. B scores 1/1 and A scores 0/1 both before and after.

**Saved attempts.** [questionFingerprint](src/completedMemory.ts) changes from `fnv1a64-v1:b22b8a30d42f4e1b` to `fnv1a64-v1:94310f9f6e6772a2`.

**Census.** Only the volatile stamps change, so the census files are not committed.

**Verification.** Local candidate:
- Passed: test-visuals (parity and survey), TypeScript, validation of all banks, topic population/license/vocabulary, schema-bank, grading, highlight, glossary-match, census:check and decisions-format.
- `npm run audit` returned `GATE PASSED (warnings present)`.
- EN/ZH pre-submit [render](docs/evidence/MAINT-2026-12-23-FB01-W14-S18-Q49/q49-mar.png): the MAR shows two rows, and the new stem shows in both languages. "INR (Lab Result)", "Value: 4.6" and the protocol sentence are absent.

**Reviewer question.** Does the item still need the visual? Without the MAR, a learner could still guess B, because "hold" pairs naturally with a high INR. Only the MAR establishes that warfarin, not enoxaparin, is due at 2100, and it is what rules out A and D.

**Sources.** The MAR gives the dose timing. [DailyMed warfarin label](https://dailymed.nlm.nih.gov/dailymed/search.cfm?labeltype=all&query=warfarin) §2: individualize dosing to the INR target, which is 2.0–3.0 for atrial fibrillation.

**r1 independent review: RETURN.** Relayed by Luke at 2026-12-23 01:25Z, on exact head `bf022da7c30a28d0833c20870a11fac42948fa06`. Removing the fake lab row and the stated rule is correct. Only one record changed, EN/ZH agree, key B is preserved and the gate is green. Two issues remain:
1. **The MAR is not yet load-bearing.** A ("because it is listed as due") and C ("administered earlier again") give away the schedule, and D lacks a response to the high INR. The reviewer supplied replacement A, C and D text so that, without the chart, a learner cannot decide between B and D.
2. **The B rationale and the strategy over-generalize.** They imply that any INR above goal requires holding the dose, and they apply the INR to LMWH. The reasoning should tie to INR 4.6 with no bleeding, on warfarin specifically, and must not imply a general threshold or that the nurse changes the prescription.

Sources: [CHEST 2012](https://pmc.ncbi.nlm.nih.gov/articles/PMC3278055/) §3.2 and §9.1; [ASH 2018](https://ashpublications.org/bloodadvances/article/2/22/3257/16107/American-Society-of-Hematology-2018-guidelines-for) recommendation 16; [DailyMed warfarin label](https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?audience=consumer&setid=7b3b6f89-1feb-4939-a95b-7ad0707f4d76).

**r2.** The [r2 patch](scripts/patches/2026-12-23-fb01-w14-s18-q49-r2-gpt.ts) applies 4 whole-field ops to the same record.
- **Options A, C, D:** replaced with the reviewer's exact EN/ZH text. Option B, the option IDs and the stored order are unchanged.
- **rationale.correct:** now cites warfarin due at 2100, INR 4.6 well above the 2.0–3.0 target despite no bleeding, holding this dose, notifying the provider (who decides the adjustment), monitoring for bleeding, and enoxaparin already given at 0900 and not due at 2100.
- **byChoice B:** tied to INR 4.6 on warfarin. The nurse does not change the prescription.
- **byChoice A:** giving the dose without clarifying the INR adds bleeding risk.
- **byChoice C:** the MAR shows enoxaparin is not due at 2100 and was given at 0900. Anticoagulants are not substituted without an order.
- **byChoice D:** the MAR shows warfarin is scheduled at 2100, so notifying alone leaves the due dose unaddressed.
- **testTakingStrategy:** now specific to warfarin and to a markedly elevated INR such as 4.6.
- **meta.visual_justification:** updated.
- **Unchanged:** the stem and the MAR are the same as r1, so the parity snapshot did not change.

**r2 checks.**
- Fingerprint `fnv1a64-v1:f2dd79aae6e58d7e`.
- Scores unchanged: B 1/1, A 0/1.
- All local checks pass, including test-visuals. Audit: `GATE PASSED (warnings present)`.
- The [render](docs/evidence/MAINT-2026-12-23-FB01-W14-S18-Q49/q49-mar.png) was refreshed. All new option text is present in EN/ZH. The old text "because it is listed as due" and "administered earlier again" is absent.

**r2 independent re-review: ACCEPT.** Luke relayed a focused independent re-review on 2026-12-23 at 01:34Z. It covers exact head `7e1a75d36c73b75bc5f4bcc3442e29ec22c439dc` on base `abe36361c9165f187a6fb14ac5f4274e599f712f`.

What the reviewer verified:
- **Diff scope:** the exact git diff changes one record only. The ID is stable, the key is still B, and the stored option order is still C/A/B/D.
- **Unchanged from r1:** the stem and the MAR.
- **Option wording:** A, C and D use the exact bilingual wording requested.
- **Chart dependence:** choosing between B and D needs the MAR, because D correctly notifies the provider but wrongly says no warfarin dose is scheduled. A and C no longer carry any chart cue.
- **Rationale and feedback:** specific to an INR of 4.6 on warfarin with no bleeding. The provider decides the dose adjustment, there is no substitution, and there is no general hold rule. The strategy is specific to warfarin.
- **Sources:** CHEST 2012 §3.2 and §9.1, ASH 2018 rec 16 (VTE), and the DailyMed label.
- **Render:** the reviewer viewed the committed q49-mar.png. It shows both languages and two real MAR rows, with no pseudo-medication and none of the earlier cues.
- **Gate:** exact-head gate 51218615752 is green.

The local score, fingerprint and test results are the producer's evidence; there are no scorer or renderer changes.

This acceptance is recorded in a ledger-only commit. Luke approved the merge after a clean review.

## MAINT-2026-12-23-FB01-W16-SAFETY — s19/s29 same-key safety repairs (batch A)

**Producer.** Claude, on Luke's instruction of 2026-12-23 15:59Z (relayed by Workasaurus: "Proceed with the staged A/B/C plan, starting with A"). Text is GPT-6.3 Astra Pro's independent adjudication `PRO-ADJUDICATION-S19-S29-RETURN-2026-12-23.md` (sha256 `ee355fb0e10b9c55369ef247882e538d006056275564ea7655f443e510694748`), applied verbatim except where noted. **An independent, non-Claude review of the exact head is pending.** Nothing has been accepted yet.

**Source findings.** s19 run `fb01-w15-gagent-s19` (final export `9a05bc7c…`), s29 run `fb01-w16-claude-s29` (final export `f7b79cd2…`). Pro ranked all four as fix-before-further-exposure.

**Change.** Whole-field ops via patch-raw on four records; keys, item types, option/token/row IDs and point totals unchanged.
- **`gemini_d3_05`** (s29 Q7, [patch](scripts/patches/2026-12-23-fb01-w16-safety-gemini.ts)): stem now "enteral formula … through a feeding tube … enteral feeding pump" (ZH 肠内营养泵, was 输液泵); rationale adds enteral pump and compatible enteral set; glossary "Infusion pump" replaced by "Enteral feeding pump". Key 60 mL/hr, tolerance 0.
- **`gemini_gap_bt_infective_endocarditis_03`** (s19 Q7, same patch): parameters prompt narrowed to "Bedside assessments for fever response and possible cerebral embolic complications"; p2 "Body temperature trend" (was "Core body temperature"); a1 ordered sets by separate venipunctures before the first dose; a2 prompt empiric antibiotics after cultures; a3 now "Initiate systemic anticoagulation solely to prevent embolization…"; rationale and byChoice a1–a4, p2–p4 replaced; strategy no longer says cultures "must" precede antibiotics; ZH stem adds 响亮 (EN "loud"). Keys c1, a1+a2, p1+p2.
- **`claude_a_matrix_neonatal_assessment_46`** (s29 Q29, [patch](scripts/patches/2026-12-23-fb01-w16-safety-claude.ts)): stem specifies a term newborn after an uncomplicated vaginal birth; rationale and r3 feedback classify 36.0 °C as mild hypothermia (below 36.5–37.5 °C), replacing "low-normal"; strategy and acrocyanosis glossary no longer time-only. Key r1–r5 unchanged (r3 follow-up). Claude-authored item; Claude did not judge the clinical content.
- **`gpt_gap_jun11_sata_varicella_precautions_02`** (s29 Q31, [patch](scripts/patches/2026-12-23-fb01-w16-safety-gpt.ts)): option C now "Assign personnel with evidence of varicella immunity when available and follow the facility's respiratory protection policy for room entry."; D "on room entry"; E "if tolerated"; rationale and C feedback replaced. **Claude-drafted (no exact Pro text):** A feedback adds "If none is available, escalate to infection prevention to arrange appropriate placement or transfer." / "如无此类病房，应上报感染防控部门，以安排合适的安置或转院。" — reviewer please confirm. Key A–E.

**Checks.**
- Exactly four records differ from `718b0671`; keys and item types identical. Fingerprints: neonatal `8a0080d459a4d82c→2f0c14d060829614`, d3_05 `3e7dae688786a498→da3c48bf5a0114cf`, IE `99aa27649e7d8762→b22b52c976fd6eab`, varicella `f1e06672444bf21b→c4c642a3997531b0` (answer surface changed, as expected; changed-question handling applies to saved attempts).
- Renders (EN and ZH layers, [evidence](docs/evidence/MAINT-2026-12-23-FB01-W16-SAFETY/)): new strings present in both languages; "infusion pump", 输液泵, "if not immune" and "Core body temperature" absent.
- No grader, schema, renderer or topic change; no census change.

**r1 independent review: RETURN** (Workasaurus, 2026-12-23 16:09Z, exact head `e82997b5d60313a6a8ae78d8472c3195649ad68b` on `718b0671`). Enteral pump and endocarditis accepted; two bounded fixes requested on the newborn and varicella records. Acceptance will be recorded only after re-review.

**r2 change.** Patches [claude](scripts/patches/2026-12-23-fb01-w16-safety-r2-claude.ts) and [gpt](scripts/patches/2026-12-23-fb01-w16-safety-r2-gpt.ts), 3 ops; keys unchanged; teaching fields only, so fingerprints are unchanged from r1.
- **`claude_a_matrix_neonatal_assessment_46`:** rationale EN/ZH now Fahrenheit first per house style — 96.8 °F (36.0 °C), normal range 97.7–99.5 °F (36.5–37.5 °C); strategy threshold 97.7 °F (36.5 °C); r2 feedback now "Isolated acrocyanosis (blue hands and feet) with normal central color in a well-appearing newborn can be an expected early finding." (no time-only 24–48 h rule).
- **`gpt_gap_jun11_sata_varicella_precautions_02`:** A feedback adds immediate interim closed single-room isolation with no contact with personnel or patients lacking evidence of immunity, facility infection prevention guidance, and arranging an AIIR or transfer (CDC VPD Surveillance Manual ch. 17; CDC isolation Appendix A).
- Evidence screenshots recaptured with a taller viewport so the sticky header no longer covers the English stem.

**r2 independent re-review: ACCEPT** (Workasaurus, independent exact-head review relayed by Luke on 2026-12-23 at 16:17Z). It covers content head `f092f25a2ec0ef117b546795c2cc635bd6f72a46` on base `718b0671f27fa355ede68a683c0e21afa65a2bad`.

What the reviewer verified:
- **r2 diff scope:** only the requested changes, in both locales. These are the Fahrenheit-first neonatal rationale and strategy, the r2 acrocyanosis qualifier, and the varicella A feedback (immediate closed single room, no contact with susceptible people, infection prevention arrangements).
- **Unchanged from r1:** the enteral pump and endocarditis records accepted at r1, and every key.
- **Render:** the recaptured varicella PNG shows the full stem and the display mapping.
- **Gate:** exact-head gate 51378385928 is green.

This acceptance is recorded in a ledger-only commit. It is not merge approval: nothing merges or deploys until Luke clears it.

## MAINT-2026-12-23-FB01-W16-REDESIGN — s19/s29 safety redesigns (batch B)

**Producer.** Claude, on Luke's instruction of 2026-12-23 15:59Z (relayed by Workasaurus: "prepare B immediately afterward … For B retain IDs and verify historical attempts are not regraded against revised keys; include rendered bilingual evidence"). Replacement items are GPT-6.3 Astra Pro's independent adjudication `PRO-ADJUDICATION-S19-S29-RETURN-2026-12-23.md` (sha256 `ee355fb0e10b9c55369ef247882e538d006056275564ea7655f443e510694748`), applied verbatim. **An independent, non-Claude review of the exact head is pending.** Nothing has been accepted yet. Branch is cut from `718b0671` separately from batch A (`MAINT-2026-12-23-FB01-W16-SAFETY`); the records do not overlap, and whichever merges second reconciles the ledger tail and census.

**Change.** [Patch](scripts/patches/2026-12-23-fb01-w16-redesign-gemini.ts): 24 whole-field ops on four gemini records; IDs retained.
- **`gemini_jun05_a_or_epiglottitis_33`** (s19 Q9): `ordered_response` → `multiple_choice`, key **B** ("Keep the child calm in the preferred position while summoning expert airway assistance and preparing rescue equipment."). New stem, options A–D, rationale, byChoice and strategy; the laryngospasm claim and its glossary entry removed.
- **`gemini_d4_04`** (s29 Q30): `ordered_response` → `multiple_choice`, key **A** (airway patency and assisted ventilation with the anesthesia team for inadequate respirations after ECT). Priority numbers removed; the gag reflex alone no longer clears oral intake.
- **`gemini_c8_07`** (s29 Q49): `fill_in_blank` → `multiple_choice`, key **B** (review a fibrinogen of 95 mg/dL in clinical context and follow reporting policy; no universal cancellation or prophylactic-correction threshold). Blank `b1` removed.
- **`gemini_p3_09`** (s29 Q41): matrix redesign. Columns now "Additional MR safety review required" / "May proceed under documented conditions"; rows state the documentation for each implant; stem, rationale and strategy replaced; the "contraindication" glossary entry removed (term no longer used). Row-to-column key unchanged (r1, r2 → c1; r3, r4 → c2); `single_per_row`; 4 points.

**Checks.**
- Exactly four records differ from `718b0671`. Fingerprints: epiglottitis `f1bf5308384bc4f0→5584c0e717367aff`, ECT `90adcc8c45904c6c→08c10a1589b4bc13`, fibrinogen `94bebefd05a4aaea→101fc1a2b2ad8ffa`, MRI `2df75c2fd1b95838→294efb155b273197`.
- **Historical attempts** ([script](docs/evidence/MAINT-2026-12-23-FB01-W16-REDESIGN/history-check.ts), [output](docs/evidence/MAINT-2026-12-23-FB01-W16-REDESIGN/history-check.txt), all PASS): an attempt captured on each pre-redesign record keeps its stored result and score in the completed set; `entryCompatibility` classes it `changed` against the new record, so the summary does not pair it with the new stem or regrade it; a resumed in-progress set containing one of these IDs enters the existing "This set needs recovery" state with saved work kept. Each new MC option scores 1/1 only for the new key; the MRI matrix still scores 4/4 on the unchanged mapping.
- Renders (EN and ZH layers, [evidence](docs/evidence/MAINT-2026-12-23-FB01-W16-REDESIGN/)): new stems and options present in both languages; "Place the following", "laryngospasm", "Priority #", "below what value", "Absolute Contraindication" and 绝对禁忌症 absent.
- Census regenerated: ordered_response −2, fill_in_blank −1, multiple_choice +3 (gemini and overall).
- No grader, schema or renderer change. Clanker coverage for these four units goes stale by content hash and needs fresh review in a later shard.

**r1 independent review: ACCEPT** (Workasaurus, independent exact-head review relayed by Luke on 2026-12-23 at 16:17Z). It covers content head `aacc4c1d4be6fadacb9d1aad941c82ff66024494` on base `718b0671f27fa355ede68a683c0e21afa65a2bad`.

What the reviewer verified:
- **Diff scope:** the bank diff is exactly four records. Metadata, order and IDs are unchanged. It makes three MC conversions and keeps the MRI row mapping.
- **Census:** the total stays 1,966, with ordered response −2, fill-in-the-blank −1 and multiple choice +3.
- **Renders:** all four committed bilingual PNGs were inspected, with no learner text missing.
- **Epiglottitis B:** RCH acute upper airway obstruction guideline (position of choice, minimal distress, emergency airway expertise, investigations deferred until the airway is secure). Both locales teach calling emergency help concurrently, not waiting.
- **ECT A:** 2023 clinical practice guideline (PMC10096214): anesthetic care until breathing returns, vital-sign monitoring, nothing by mouth until fully conscious. The stem's inadequate ventilation supports immediate airway and ventilation support, not a gag check alone or waiting.
- **MRI c1/c1/c2/c2:** SCMR 2024 (PMC11211236), FDA cochlear-implant MRI safety guidance, FDA screening information for professionals, and Paragard PI §5.10 all require verified conditions. The hip row is cleared for this exam specifically, not on generic titanium safety. EN and ZH are precise.
- **Fibrinogen B:** EASL 2022 rates stable paracentesis as low risk, and AASLD finds no evidence for prophylactic correction. There is no universal 100 cutoff and no blanket rule against reporting, so B is defensible. The glossary removals are acceptable.
- **History:** the reviewer reran the pinned `history-check.ts` on extracted files, and all 29 checks passed (old scores, changed compatibility, fingerprints, new keys and maximum points). They also inspected `App.tsx`: the summary uses the stored `attempt.score`, and `hydrateSession` detects a fingerprint mismatch before checking saved-answer compatibility and keeps the snapshot. This is a helper test plus code inspection; no browser upgrade UI test was observed. A disposable old-to-new saved-set fixture (Last set score, Resume recovery, an unaffected control) is to be added to the release smoke if it is not already covered.
- **Gate:** exact-head gate 51378426844 is green.

This acceptance is recorded in a ledger-only commit. It is not merge approval: nothing merges or deploys until Luke clears it. When batch A merges first, this branch must be reconciled onto the merged base: keep both ledger entries, regenerate the census, and have the final reconciliation independently rechecked.

## MAINT-2026-12-23-FB01-W16-MAINT — s19/s29 maintenance repairs (batch C)

**Producer.** Claude, on Luke's instruction of 2026-12-23 15:59Z (relayed by Workasaurus): "then C including the confirmed mechanical fixes. Keep engineering and the 25 unadjudicated cue flags out of C." **An independent, non-Claude review of the exact head is pending.** Nothing has been accepted yet.

**Source findings.** s19 run `fb01-w15-gagent-s19` (final export `9a05bc7c…`) and s29 run `fb01-w16-claude-s29` (final export `f7b79cd2…`). Dispositions are in `triage/wave-15/GAGENT-S19-DISPOSITIONS.md` and `triage/wave-16/CLAUDE-S29-DISPOSITIONS.md`. The three Pro items use GPT-6.3 Astra Pro's independent adjudication `PRO-ADJUDICATION-S19-S29-RETURN-2026-12-23.md` (sha256 `ee355fb0e10b9c55369ef247882e538d006056275564ea7655f443e510694748`).

**Change.** Patch-raw whole-field ops on 18 records in five banks ([gemini](scripts/patches/2026-12-23-fb01-w16-maint-gemini.ts), [gpt](scripts/patches/2026-12-23-fb01-w16-maint-gpt.ts), [vitals](scripts/patches/2026-12-23-fb01-w16-maint-vitals.ts), [visual](scripts/patches/2026-12-23-fb01-w16-maint-visual.ts), [claude](scripts/patches/2026-12-23-fb01-w16-maint-claude.ts)). Every key, item type, option/token/row ID and point total is unchanged.

Pro REPAIR text, applied verbatim except where noted:
- **`gen_rrp_batch2_02`** (s29 Q1, CVC dressing): stem, all six options by stored ID, rationale, byChoice, strategy, and the CLABSI glossary entry (ZH term 中心静脉导管相关血流感染, with no English in defZh). Key A,B,D,E.
- **`gen_hpm_batch2_9`** (s29 Q12, scoliosis screen): stem names standing inspection and the Adams forward bend test, option E is routine tape-measure leg lengths for every student, and the rationale and E feedback are replaced. Key A–D.
- **`vit_10`** (s29 Q15, malignant hyperthermia): stem now says 18 minutes and points to the chart and table, matching the visual. The rationale, all four byChoice entries, the strategy, the MH defZh, option ZH (B 严重过敏反应, D 脓毒症) and `meta.visual_justification` and `stem_disambiguators` are replaced to match. **Deviation:** the rationale gives temperatures Fahrenheit first, 98.6 °F (37.0 °C) to 105.4 °F (40.8 °C), per house style; Pro gave Celsius only. Key C. Visual data and expected_trend are unchanged.

Mechanical fixes:
- **ZH:**
  - `claude_a_cloze_aki_20` (Q5): 液体挑战 → 补液试验.
  - `gemini_hpm_ngn_2026_06_22_q10` (Q10): 暴食症 → 神经性贪食症.
  - `gpt_format15_transfusion_anaphylaxis_cues_highlight` (Q25): 过敏性休克 → 严重过敏反应 in 6 strings.
  - `gpt_fresh_2026_06_22_moc_05` (Q26) and `gpt_canonical_matrix_scope_assignment_050` (Q48): LPN 执业护士 → 持照实用护士, charge nurse 责任护士 → 负责护士.
  - `gemini_c4_03` (Q36): 属灵顾问 → 灵性关怀顾问.
  - `gemini_b7_10` (Q39): 防御感 → 肌卫.
  - `gemini_c7_02` (Q45): 熏制肉类 → 腌制肉类.
- **EN:**
  - `gemini_c10_06` (Q19): epiglottis → epiglottitis.
  - `gemini_b2_04` (Q54): removed the rebuttal of an unmentioned three-hour bed-rest rule, EN/ZH.
  - `gpt_format14_measles_hcp_dropdown` (Q55): each feedback now names its option, the authoring jargon is gone, and the strategy is plain language.
  - `gpt_format9a_suspected_uterine_rupture` (Q52): "category 1 birth" → "emergency cesarean birth" (紧急剖宫产) in the rationale, token q3a2 and glossary. The ZH q3c2 now means labor after a prior cesarean.
- **s19 cue fixes:**
  - `ekg_b2_mc_01` (s19 Q33): the stem no longer narrates the strip.
  - `gpt_deepen_2026_06_23_bow_04` (s19 Q43): the "item rule" sentence is deleted, EN/ZH.
- **Topics:**
  - `gemini_c2_01` (Q28) → Basic Care and Comfort | Palliative & Supportive Care.
  - `gemini_b7_10` (Q39) → Physiological Adaptation | Renal & Gastrointestinal Disorders.
  - Q48 → Prioritization & Delegation.
  - **Held:** Q20 `trad_pa_25` (compartment syndrome). Physiological Adaptation has no licensed musculoskeletal topic, so the move needs a category call.

**Out of scope.** No engineering: vitals dual-axis scale, numeric parser and capnogram are untouched. The 25 answer_cued flags are not acted on.

**Checks.**
- Exactly 18 records differ from `718b0671`, with record order unchanged and every key identical (dropdown, highlight and bowtie keys checked directly).
- Fingerprints change on 13 answer-surface records, so changed-question handling applies to saved attempts. They stay the same on `gemini_b2_04`, `gemini_c10_06`, `gemini_c2_01`, `gemini_c7_02` and `gpt_format14_measles_hcp_dropdown`, whose changes are teaching or metadata fields only.
- The census was regenerated: category moves Psychosocial −1, Basic Care +1, Reduction of Risk −1, Physiological Adaptation +1. The total is 1,966.
- No grader, schema or renderer change.

**r1 independent review: RETURN** (Workasaurus, 2026-12-23 16:28Z, exact head `3385f18155a774c864feccdb8faa046d4f78ed70` on `718b0671`). The reviewer returned two scoped items and found everything else acceptable on the reviewed content. Acceptance will be recorded only after re-review.

**r2 change.** [Patch](scripts/patches/2026-12-23-fb01-w16-maint-r2-gpt.ts), 5 ops on 2 gpt records. Keys and token IDs are unchanged.
- **`gpt_format15_transfusion_anaphylaxis_cues_highlight`:**
  - The ZH stem drops the duplicated 反应 that r1's term swap created (严重过敏反应反应 → 严重过敏反应).
  - txa_flank feedback uses the reviewer's wording, EN/ZH: absent flank or back pain does not exclude an acute hemolytic reaction, and it is not evidence of respiratory or cardiovascular involvement in anaphylaxis.
- **`gpt_deepen_2026_06_23_bow_04`:**
  - Parameter token p (shown before submit) now reads "Baseline fetal heart rate, variability, and recurrence of decelerations" / 胎心基线、变异性及减速是否反复出现, so it no longer names late decelerations.
  - The rationale, the moderate-variability feedback and the strategy now teach the actual late-deceleration timing, with no "stem definition", "stem rule" or "in this stem" hedge.
  - The rationale adds prompt notification of the obstetric provider, ongoing reassessment, and correcting low maternal blood pressure (ACOG intrauterine resuscitation; NICE NG229).
- The answer surface changed on the bowtie token and the transfusion ZH stem, so both fingerprints change again; changed-question handling applies.

**r2 independent re-review: ACCEPT** (Workasaurus, independent exact-head review relayed by Luke on 2026-12-23 at 16:39Z). It covers content head `2946cd9f9e388f0b30a00f657361d8e5e072e1a2` on base `718b0671f27fa355ede68a683c0e21afa65a2bad`.

What the reviewer verified:
- **r2 diff scope:** only the two scoped learner records, plus the ledger, patch and render evidence. Keys and IDs are unchanged, and the other 16 records accepted at r1 are unchanged.
- **Transfusion item:** the ZH duplicate is removed, and txa_flank EN/ZH no longer falsely excludes hemolysis.
- **Bowtie item:** the bowtie parameter token no longer cross-cues the condition. The rationale and strategy teach the actual timing, correcting low blood pressure and prompt escalation.
- **Render:** both PNGs were inspected.
- **Gate:** exact-head gate 51382407312 is green.

r1 (exact head `3385f181`) was accepted for the other 16 records on reviewed content. This acceptance is recorded in a ledger-only commit. Luke approved merging #195 after #194, conditional on a clean independent reconciliation review. Nothing merges before that review.

## MAINT-2026-12-23-FB01-W17-S20-MECH — s20 mechanical fixes and bow_03 cue removal

**Producer.** Claude, on Luke's approval of 2026-12-23 15:35 ET (relayed by Workasaurus): "prepare the small s20 bank-only repair PR including Q48 bow_03". **An independent, non-Claude review of the exact head is pending.** Nothing has been accepted yet.

**Source findings.** s20 run `fb01-w17-gagent-s20` (build `2bb4c166`, final export `b2b9a59e…`). Dispositions are in `triage/wave-17/GAGENT-S20-DISPOSITIONS.md`.

**Change.** Patch-raw whole-field ops on 6 records ([vitals](scripts/patches/2026-12-23-fb01-w17-s20-mech-vitals.ts), [visual](scripts/patches/2026-12-23-fb01-w17-s20-mech-visual.ts), [capnography](scripts/patches/2026-12-23-fb01-w17-s20-mech-capnography.ts), [gpt](scripts/patches/2026-12-23-fb01-w17-s20-mech-gpt.ts), [gemini](scripts/patches/2026-12-23-fb01-w17-s20-mech-gemini.ts)). Every key, item type, option/token/row ID and point total is unchanged.
- **`vit_06`** (Q21): the rationale no longer says systolic BP dropped, because the visual shows HR and MAP only (EN/ZH).
- **`ekg_b5_sata_06`** (Q18): the strategy used stored-ID letters ("select A…eliminate F") that don't match the displayed order. It now uses semantic wording (EN/ZH).
- **Topics:**
  - `cap_01` (Q57) and `gpt_u6_matrix_cloze_2026_06_09_matrix_respiratory_deterioration_05` (Q24) → Respiratory & Infectious Disorders.
  - `gemini_d8_05` (Q36) → Basic Care and Comfort | Mobility & Immobility.
- **`gpt_deepen_2026_06_23_bow_03`** (Q48): the "item rule" sentence is deleted, EN/ZH. The stem keeps every clinical fact: enclosed-space fire, full-thickness chest and neck burns, singed nasal hair, soot, hoarseness, restlessness and SpO₂ 94%.
  - Feedback for q03_c_inhalation, q03_a_delay_swelling and q03_c_hypovolemic, and the strategy, now teach the actual airway cues instead of a "stem rule". The new wording notes that CO can falsely elevate SpO₂, which matches the existing pulse-oximetry-limitations token.
  - Tokens and keys are unchanged: c_inhalation; a_oxygen + a_airway_team; p_airway_voice + p_cohb_abg.

**Out of scope.** Held: the trad_ppt_10 phenytoin topic (vocabulary gap), and the s20 judgment calls Q2, Q22, Q42, Q44 and Q52 (with Luke). No engineering.

**Checks.**
- Exactly 6 records differ from `2bb4c166`, with record order unchanged; keys and structure are identical.
- Fingerprints: only bow_03 changes (`e4b09419→da01d90a`), so changed-question handling applies to saved attempts. The other five changed teaching or taxonomy fields only.
- The census was regenerated: Reduction of Risk −1, Basic Care +1; total 1,966.
- No grader, schema or renderer change.

**Independent review: ACCEPT** (Workasaurus, non-Claude; relayed by Luke 2026-12-23 20:50Z) at exact head `f19930ebbc426b6fad47b2e8df141fc270123bf2` over base `2bb4c1662913d3d253f561c26eaa7b8b44862f5b`.
- **Scope:** the reviewer compared all 13 bank JSONs (1,966 records) field by field. There are exactly 18 leaf changes, all in the 6 authorized records. Keys, order, IDs, points, visuals and the scorer are untouched. The phenytoin item and the 5 held items are unchanged.
- **Census and fingerprints:** the census moves match expectations. The completedMemory fingerprint was reproduced: only bow_03 changes (`e4b094195fad200c→da01d90a4e0066df`).
- **Renders:** the reviewer inspected all six PNGs.
- **Clinical:**
  - Q21: the chart supports the edited rationale.
  - Q18: the wording is semantic and consistent with AHA device guidance.
  - Q48: the facts and tokens are unchanged; the airway and SpO₂ teaching is consistent with CDC CO and ABA airway guidance.
- **Gate:** 51433085363 passed on the exact head; `diff --check` is clean.
- **Not claimed:** a post-submit screenshot or a fresh upgrade run.
- **Out of scope:** the capnogram/shared-axis item and the legacy MRI wording.
- This entry is review only. It is not merge approval.

## MAINT-2026-12-23-FB01-W17-S20-REPAIR — s20 independent-adjudication repairs (Q2, Q22, Q42, Q44)

**Producer.** Claude implemented this on Luke's clearance of 2026-12-23 16:13 ET ("Merge #196 and prepare D1/D2"). **An independent exact-head review that does not involve the text's author (GPT Pro or Neon) is pending.** Luke's separate merge clearance is also required.

**Adjudication.** Workasaurus, `WORKASAURUS-S20-INDEPENDENT-ADJUDICATION-2026-12-23.md` (sha256 `5f4dc256efbb444de54041bf8b988011fba31d0bd312726593089af6a78fc160`), pinned at `2bb4c166`. The source run is `fb01-w17-gagent-s20`.
- Every replacement string is copied verbatim from that packet; the generator asserts that each of its 46 strings occurs in the packet.
- Fields the packet does not name keep their existing values.

**Change.** [Patch](scripts/patches/2026-12-23-fb01-w17-s20-repair-gpt.ts), 12 whole-field setValue ops on 4 gpt records.
- **`gpt_deepen_2026_06_22_b_pharm_07` (Q2):**
  - The stem no longer contains the stated medication-safety protocol, which reproduced the keyed action and the criteria.
  - The keyed option `action_hold_apixaban` is reworded to "withhold … promptly assess bleeding and hemodynamic status, and urgently notify the prescriber".
  - The correct rationale and the action feedback follow the packet.
  - Dropdown IDs, keys, the clozeStem and the 3 points are unchanged.
- **`gpt_deepen_2026_06_23_bcc_03` (Q22):** the unit-guideline sentence is removed from the stem. The correct rationale and the ileus and abdomen feedback follow the packet. The 5 slots are unchanged.
- **`gpt_case_nurse_provider_conflict_01_bowtie` (Q42):**
  - The "Stage 3 synthesis" label and the narrated chain-of-command outcome are removed from the stem. The local potassium limits and the eGFR stay.
  - The `bt_p_order` token, the correct rationale and 4 feedback entries follow the packet.
  - The 5 slots are unchanged.
- **`gpt_deepen_2026_06_22_b_moc1_03` (Q44):**
  - The START card is removed from the stem, since it printed the key.
  - The action tokens `a_report_command`, `a_tag_red` and `a_black_no_care` no longer carry the cross-zone red/black cues.
  - The correct rationale, the `c_red_rr` and `a_black_no_care` feedback, and the strategy follow the packet.
  - The 5 slots are unchanged.

**Left verbatim for the reviewer (not covered by the packet).** These are post-submit feedback lines on Q44. Neither is a pre-submit cue.
- `a_tag_red` still reads "Red tagging communicates immediate priority…" / 红色标签…. This is correct for this client.
- `a_report_command` says "counts and locations", while the token now says "category and location".

**Checks.**
- Exactly 4 records differ from `b1e31886`, with record order unchanged.
- Item types, every option/token ID, every key, the clozeStem, the points and the byChoice refId sets and order are identical. The dropdown keys were checked directly.
- No cue terms remain in the changed records, apart from the two Q44 feedback lines above.
- Fingerprints change for all 4: pharm_07 `c8109455→2d557043`, bcc_03 `9a81f2b1→507308b5`, conflict bowtie `53b9ce5e→794957b6`, b_moc1_03 `3c361ec8→6fd2f60a`. Saved attempts get changed-question handling: the stored score is kept, Resume goes to recovery, and nothing is regraded.
- The census is unchanged; only the stamp moved, so it was not committed.
- No grader, schema or renderer change.

**r2 (MAINT-2026-12-23-FB01-W17-S20-REPAIR).** Independent review by GPT-6.3 Astra Pro (non-Claude, not the text's author; relayed by Luke 2026-12-23 21:33Z) at r1 `2b789f41`: Q2, Q22 and Q42 ACCEPT; Q44 RETURN, solely for residual post-submit feedback.
- [r2 patch](scripts/patches/2026-12-23-fb01-w17-s20-repair-r2-gpt.ts) is one op on `gpt_deepen_2026_06_22_b_moc1_03` `rationale.byChoice`:
  - `p_perfusion_commands`: no longer calls these the next START decision points or says they change urgency. RR 34 already makes this nonwalking adult immediate/red, and reassessment detects deterioration. The reviewer's EN/ZH text is used verbatim.
  - `a_report_command`: now matches its token ("category and location"). The reviewer's EN/ZH text is used verbatim, with a straight apostrophe.
  - `c_red_rr`: now names "this breathing nonwalking adult" / 该…不能行走…的成人. I wrote this wording at the reviewer's request.
- No answer-surface, key or ID change. The fingerprint is unchanged (`6fd2f60a`), because feedback is not part of it.

**Independent review: final ACCEPT** (MAINT-2026-12-23-FB01-W17-S20-REPAIR). GPT-6.3 Astra Pro, which is non-Claude and did not write the replacement text, accepted the exact head `925b3eb8b5b902dcbf0ba04bbd88102322d7d6fd` over base `b1e318863be1d5cd5751876ea9b19b09a7be5c98` (gate 51443584567). Luke relayed the review at 2026-12-23 21:45Z, and his own check of the head deltas and gates was recorded with it. All blockers are resolved and there are no new findings. The three Q44 feedback lines are correct in both languages. Q2, Q22 and Q42 are byte-identical to the accepted r1. Pro reran all 652 complete answer combinations. Keys, IDs, points and presentation are unchanged, and the fingerprints are 2d557043, 507308b5, 794957b6 and 6fd2f60a.
This entry is review only. It is not merge approval; Luke's separate merge clearance is required.

## MAINT-2026-12-23-FB01-W17-S20-Q52 — s20 Q52 moc_05 redesigned as select-all

**Producer.** Claude implemented this on Luke's clearance of 2026-12-23 16:13 ET ("Merge #196 and prepare D1/D2"). **An independent exact-head review that does not involve the text's author (GPT Pro or Neon) is pending.** Luke's separate merge clearance is also required.

**Adjudication.** Workasaurus REDESIGN in `WORKASAURUS-S20-INDEPENDENT-ADJUDICATION-2026-12-23.md` (sha256 `5f4dc256…`).
- Finding: the ordered key A,B,C,D,E,F forced escalation after a plan had already been agreed. The finder's A,B,C,D,F,E scored 0 but is not universally correct either.
- Ruling: convert to select-all rather than re-key. All text is verbatim from the packet; the generator asserts it.

**Change.** [Patch](scripts/patches/2026-12-23-fb01-w17-s20-q52-gpt.ts) to `gpt_deepen_2026_06_22_moc_05` only, with 6 whole-field ops: itemType, stem, options, correct, rationale and testTakingStrategy.
- **Type:** `ordered_response` → `select_all`.
- **Key:** A,B,C,D,E,F → **A,D,E,F**.
- **Options:** A and D–F are reworded. Old B and C are folded into A. New distractors G (discharge because the equipment was delivered) and H (delay escalation until documentation is done) are added.
- **Display order:** stored and displayed as D, G, A, F, H, E, so the four keyed options are not listed first. The app relabels by position, so learners see the keyed options at positions A, C, D and F. The reviewer should confirm this order.
- **Scoring:** the existing plus-minus select-all scorer gives /4. No grader change.
- The question ID, glossary, category, topic, difficulty and ngnSkill are unchanged.

**Saved attempts.** Evidence in [history-check](docs/evidence/MAINT-2026-12-23-FB01-W17-S20-Q52/history-check.ts), output in `history-check.txt`, ALL PASS.
- **Fingerprint:** `2187d1e6b8c1ea27 → 1b1feaa382c556a4`.
- **Old attempts:** two saved ordered attempts were tested, the finder's A,B,C,D,F,E (0/1) and the exact old key (1/1).
  - Each keeps its stored /1 score and its completed-set entry is "changed". Neither is regraded to /4.
  - In-progress Resume goes to recovery because the fingerprint no longer matches.
  - The old answer IDs don't fit the new option set, because B and C are gone, so they can't be silently reread as selections.
- **Neighbour:** `moc_04` in the same set stays "match".
- **New scoring:** ADEF 4/4, ADE 3/4, all six 2/4, G, H or G+H 0/4, nothing selected 0/4, A+G 0/4, A+D+G 1/4.

**Census** regenerated: ordered_response −1 and select_all +1, in the gpt bank and in total.

**r2 (MAINT-2026-12-23-FB01-W17-S20-Q52).** Independent review by GPT-6.3 Astra Pro (non-Claude, not the text's author; relayed by Luke 2026-12-23 21:33Z) on r1 `a5999b57`, confirmed at `ca1f97dc`: the clinical redesign is ACCEPTED, but one blocker was RETURNED. In option E's Chinese, "当班责任护士" can be read as the bedside assigned nurse rather than the charge nurse.
- [r2 patch](scripts/patches/2026-12-23-fb01-w17-s20-q52-r2-gpt.ts) replaces only E's Chinese, using the reviewer's text verbatim: "若安全问题仍未解决，应及时按指挥链向当班护理组长（charge nurse）上报。"
- The English text, ID E, the key A,D,E,F and the order D,G,A,F,H,E (shown as A–F, with the keyed options at A, C, D and F) are unchanged.
- The fingerprint is now `2187d1e6b8c1ea27 → b45d73d694fe6619`, which supersedes `1b1feaa3` above. The history-check was rerun and ALL PASS.

**Independent review: final ACCEPT** (MAINT-2026-12-23-FB01-W17-S20-Q52). GPT-6.3 Astra Pro, which is non-Claude and did not write the replacement text, accepted the exact head `8e2b687018f9525787f0746f2e2f4fa929be7aed` over base `b1e318863be1d5cd5751876ea9b19b09a7be5c98` (gate 51444070485). Luke relayed the review at 2026-12-23 21:45Z, and his own check of the head deltas and gates was recorded with it. All blockers are resolved. The intermediate reorder and the final option E Chinese are correct, and all six regenerated PNGs were verified. The display mapping and scores were confirmed: ACDF displayed (ADEF stored) 4/4; ACF (ADE) 3/4; all six 2/4; ABC (ADG) 1/4; BE (GH) 0/4. Pro ran all 64 subsets and 1,957 sequences, and the fingerprint is b45d73d694fe6619. Production hydration keeps the old 0/1 and 1/1 scores and the mixed-set scores, and recovery keeps the snapshot. The history-check output was reproduced. The producer's Mac same-origin fixture at 8e2b6870 passed 115/115; Pro did not rerun it.
This entry is review only. It is not merge approval; Luke's separate merge clearance is required.

## MAINT-2026-12-24-FB01-W18-S21-SAFETY — s21 priority safety repairs (Q37, Q51, Q7, Q26, Q38, Q3, Q39)

**Producer.** Claude implemented this on Luke's instruction of 2026-12-24 01:51Z: prepare tightly bounded draft bank-only PRs from the independent report's proposed text, not from Claude's own clinical judgment. **An independent exact-head review that does not involve Claude (GPT Pro or Neon) is pending.** Luke's separate merge clearance is also required. Nothing merges while a finder run is open.

**Adjudication.** Workasaurus (GPT Pro) independent adjudication of `fb01-w18-claude-s21`, `WORKASAURUS-S21-INDEPENDENT-ADJUDICATION-2026-12-23.md` (sha256 `6ad8bad2977bd5700dab659a2b314661caf5d8fbd6e731d429a25dd07731156e`), sections A1, A2, A6, A8, A9, A10, A13, C2–3 and C20–21, plus the Q7 row of its ZH table. Pro reviewed the records at 78a65038; the bank is byte-identical at base f8c984ce.

**Change.** Bank-only patches, whole-field `setValue` with before-values asserted: [visual](scripts/patches/2026-12-24-fb01-w18-s21-safety-visual.ts) 28 ops, [gpt](scripts/patches/2026-12-24-fb01-w18-s21-safety-gpt.ts) 35, [claude](scripts/patches/2026-12-24-fb01-w18-s21-safety-claude.ts) 18, [gemini](scripts/patches/2026-12-24-fb01-w18-s21-safety-gemini.ts) 6. **No key, option ID, token ID, item type or option order changes.**
- **Q37 `ekg_b1_mc_08`** (A8): D becomes "Give 500 mL of 0.9% sodium chloride IV over less than 15 minutes, then reassess perfusion and signs of fluid overload." The stem now names an adult with no known heart or kidney failure, the team at the bedside, and "The monitor shows sinus tachycardia at 125 beats/min." Main, D, B and C feedback use Pro's text. Pro's main/D/B paragraph is split by sentence: D gets the fluid sentences, B gets the metoprolol sentence. **The rhythm strip is removed** (Pro's text-only option; C20–21). The glossary termZh is aligned to 低血容量性休克.
- **Q7 `ekg_b3_mc_02`** (A2, C2–3, ZH): the stem states HR 64/min and PR 0.28 s in text and the facility's strict >0.24 s hold rule. B becomes "Prepare for transcutaneous pacing." Main and C feedback, A feedback and strategy use Pro's text. ZH uses 暂缓本次给药 in place of 停用. Option C's ZH is "暂缓本次美托洛尔给药并通知医生": Pro named the field, but the exact sentence is the producer's, so **the reviewer should confirm it.** **The rhythm strip is removed** (decorative for this medication decision).
- **Q26 adrenal crisis cloze** (A6): main, strategy, blank 1 feedback and the cloze frame use Pro's text. 2/o1 becomes "IV hydrocortisone and isotonic fluids", and "as ordered" moves into the frame.
- **Q38 `claude_a_sata_ckd_diet_19`** (A9; Claude-authored item, text from Pro): option A becomes the potassium-results-and-dietitian statement. Main and strategy are identical Pro text, and A–F feedback is Pro's. "All must be restricted" / 均需限制 is gone. Pro wrote the apostrophes as ’; they are stored as ASCII '.
- **Q3 `gpt_deepen_2026_06_22_esc_04`** (A1): the a14 token, a14 feedback and the main rationale's action sentences use Pro's text. The condition sentence is kept.
- **Q39 `easy_burns_01`** (A10): main and D feedback ("Of these actions, assess airway patency first…") and strategy use Pro's text.
- **Q51 postpartum preeclampsia bowtie** (A13): Pro's sentence is added to the stem after the labs (15 minutes apart; alert, can swallow; orders verified; neither magnesium nor an antihypertensive given). The act_hold_antihypertensive, act_mag_load, act_ir_nifedipine and param_mag_safety tokens use Pro's text. Pro's action paragraph replaces the main rationale's action and monitoring sentences and the hold feedback. 癫痫预防/癫痫风险 become 预防子痫发作/子痫发作风险 in feedback and the glossary.

**Visuals.** 197 → 195 promoted visuals (question location 193 → 191). The rhythm_strip parity snapshots were rebaselined (`audit/visual-parity-rebaseline-2026-12-24T01-56-48-040Z/`), the survey was regenerated, and the pins were updated in `visual-parity-promoted.ts` and `promoted-visual-parity-survey.ts`. `npm run test-visuals` passes.

**Saved attempts.** Evidence in [history-check](docs/evidence/MAINT-2026-12-24-FB01-W18-S21-SAFETY/history-check.ts), output in `history-check.txt`, ALL PASS (83 checks).
- Six records change fingerprint, so completed-set entries are "changed" and an in-progress Resume goes to recovery.
- Q39's fingerprint is unchanged (only rationale and strategy changed), so its entries stay "match".
- For a canonical and a deliberately imperfect saved answer on each record, the stored score is kept and the old and new records score identically. Saved IDs still fit. Nothing is regraded.

**Render check.** Offline Preview Lab on a local build of this head (`render-check.mjs`, PNGs in the evidence folder). All expected EN/ZH strings were present on each record. Keyed answers scored full on Q37, Q7, Q38, Q39 and Q26. Q37 and Q7 render with no strip. The bowtie rationale text (Q51, Q3) was verified in the bank; only pre-submit tokens and stem were rendered.

**Census** regenerated (visual count only). Gate: `tsc -b`, validate-bank on all canonicals, the listed `npm run -s test:*` suite, `test-visuals`, and `npm run -s audit` → GATE PASSED (warnings present).

**Not in this PR.** Q29 and Q50 are held for Luke's redesign decision. PR 2/3/4 items are separate. The shared ECG renderer, numeric parser, MAR focus and feedback markers are untouched.

**r2 (MAINT-2026-12-24-FB01-W18-S21-SAFETY).** The independent GPT Pro exact-head review of r1 `f8d4d2840113514bebecc91322db854eeabd67ec` (relayed by Luke 2026-12-24 02:20Z; `PR200-PRO-RETURN.md` sha256 `ee8887c8f06bc54c2d9f41706f3854699c21cb32ca93c1f6cd9f6a2d72c31f6e`) ACCEPTED Q37, Q51, Q26, Q38, Q3 and Q39, and RETURNED Q7 on one field. There were no holds or rekeys.
- The [r2 patch](scripts/patches/2026-12-24-fb01-w18-s21-safety-r2-visual.ts) replaces only `ekg_b3_mc_02.rationale.byChoice[refId=A].zh` (displayed B), using the reviewer's text verbatim: "患者的 PR 间期已超过本院规定的界值，此时仍给予美托洛尔会违反暂缓给药规定，并可能进一步减慢房室传导。"
- English, option C ZH and every other field are unchanged.
- Q7's fingerprint is still `26394961ec1da7a9`, because feedback is not part of it. The history-check was rerun and ALL PASS.
- Render `r2-ekg_b3_mc_02.png`: the new ZH is shown and the old sentence is absent.

## MAINT-2026-12-24-FB01-W18-S21-SCOPE — s21 prerequisite and scope repairs (Q30, Q44, Q34, Q28, Q41, Q49)

**Producer.** Claude implemented this on Luke's instruction of 2026-12-24 01:51Z, using the independent report's proposed text. **An independent exact-head review that does not involve Claude (GPT Pro or Neon) is pending.** Luke's separate merge clearance is also required. Nothing merges while a finder run is open.

**Adjudication.** Workasaurus (GPT Pro) independent adjudication of `fb01-w18-claude-s21` (sha256 `6ad8bad2977bd5700dab659a2b314661caf5d8fbd6e731d429a25dd07731156e`): sections B2, A11, B3, C19, the taxonomy note, and the Q28/Q41/Q49 rows of the ZH table. The bank is byte-identical at base f8c984ce to the reviewed 78a65038.

**Change.** Bank-only patches with before-values asserted: [burn](scripts/patches/2026-12-24-fb01-w18-s21-scope-burn.ts) 6 ops, [gemini](scripts/patches/2026-12-24-fb01-w18-s21-scope-gemini.ts) 21, [hard-cases](scripts/patches/2026-12-24-fb01-w18-s21-scope-hard-cases.ts) 23, and the Q34 [token order](scripts/patches/2026-12-24-fb01-w18-s21-scope-order-hard-cases.ts) 2 (applied after the text patch). **No key, option or token ID, or item type changes.**
- **Q30 `burn_mc_resuscitation_threshold_02`** (B2): Pro's depth sentence is added before the final question. Main and A feedback use Pro's text. The map is kept, and the total is not printed.
- **Q44 `gemini_p3_01`** (A11): stem, option B, main and B feedback (one text), and C feedback use Pro's text. B is not a second key.
- **Q34 `gpt_r1_regen_case_celiac_01_bowtie`** (B3, C19):
  - "Stage 3 summary" / 第3阶段摘要 is deleted, and the final task uses Pro's text.
  - cond_celiac_dh becomes "Celiac disease" / 乳糜泻.
  - The act_dexa, act_stop_supp and act_biopsy_now tokens use Pro's text, and so do the main rationale and the act_dexa, param_hgb_ferritin, param_b12, param_esr_crp and cond_ibs feedback.
  - Tokens are intermixed: actions are stored as biopsy_now, gfd, stop_supp, dexa (keyed at 2 and 4), and parameters as ttg, esr_crp, hgb_ferritin, b12 (keyed at 1 and 3). **This order is the producer's choice.**
  - Topic moves Electrolyte Imbalances → Renal & Gastrointestinal Disorders, which is licensed for Physiological Adaptation.
- **Q28 `trad_batchB_02`** (ZH table):
  - The ZH stem uses "持证实用护士（LPN，美国护士执照类别，与注册护士 RN 不同）".
  - Pro's setting sentence ("In this setting, trained LPNs provide routine care… IV push analgesia and the initial comprehensive assessment are reserved for the RN.") is added **to the stem**. That placement is the producer's reading of "add", and it now states the unit rule behind C and E. **The reviewer should confirm the placement.**
  - The ZH main uses 病情危重或护理复杂 in place of 高敏锐度. E feedback is Pro's text, and the uniform "NCLEX scope" is removed.
  - The EN main's "(except IV push in most jurisdictions)" is left unchanged because Pro gave no replacement.
- **Q41 `easy_prioritization_04`** (ZH table): the ZH stem uses 持证实用护士或持证职业护士（LPN/LVN）. A and C feedback are narrowed to local scope and demonstrated competence. **That wording is the producer's**, since Pro gave a direction but no text.
- **Q49 `gemini_jun05_a_fib_peds_calc_58`** (ZH table): in b1 feedback, 流速为 becomes 本次口服药液的体积为. The answer 4.7 and the tolerance are unchanged; the precision-policy question stays separate.

**Saved attempts.** Evidence in [history-check](docs/evidence/MAINT-2026-12-24-FB01-W18-S21-SCOPE/history-check.ts), output in `history-check.txt`, ALL PASS (71 checks).
- Five fingerprints changed, so completed-set entries are "changed" and Resume goes to recovery.
- Q49's fingerprint is unchanged (feedback only), so its entries stay "match".
- Stored scores are kept and the old and new records score identically. Nothing is regraded.

**Render check.** Offline Preview Lab on a local build of this head. All expected strings were present. Keyed answers scored full on Q30, Q44, Q28, Q41 and Q49. Q34 renders without "Stage 3".

**Census** regenerated: Renal & GI +1, Electrolyte Imbalances −1. The gate is green.

**r2 (MAINT-2026-12-24-FB01-W18-S21-SCOPE).** The independent GPT Pro exact-head review of r1 `dd18a129a8e65967e11ab32bab16d4d6039407b7` (relayed by Luke 2026-12-24 02:31Z; `Project-Shrimp-PR201-203-Independent-Review-2026-12-23.md` sha256 `b0a4da8e98715fcd0f926a211e0ced1fbb527611123cffc229fb2409f118956d`) ACCEPTED Q30, Q44, Q34, Q41 and Q49, and RETURNED Q28 on its main rationale only. There were no holds or rekeys.
- The [r2 patch](scripts/patches/2026-12-24-fb01-w18-s21-scope-r2-gemini.ts) replaces only `trad_batchB_02.rationale.correct.en` and `.zh`, using the reviewer's text verbatim. The "most parenteral medications" and "most jurisdictions" generalizations are gone. The stem, options, key, byChoice and strategy are unchanged.
- Q28's fingerprint is still `366e4deaae5f3986`, because the rationale is not part of it.
- Evidence: the history-check's partial answer for fill-in items is now a real miss (Q49 submits 4.6 and scores 0/1) instead of repeating the key, as the reviewer asked. Rerun: 70 PASS lines plus ALL PASS. Render `r2-trad_batchB_02.png` shows the new EN and ZH after submit.

## MAINT-2026-12-24-FB01-W18-S21-CLINICAL — s21 clinical completion and ZH repairs (Q14, Q18, Q13, Q24, Q45, Q47, Q53, Q22)

**Producer.** Claude implemented this on Luke's instruction of 2026-12-24 01:51Z, using the independent report's proposed text. **An independent exact-head review that does not involve Claude (GPT Pro or Neon) is pending.** Luke's separate merge clearance is also required. Nothing merges while a finder run is open.

**Adjudication.** Workasaurus (GPT Pro) independent adjudication of `fb01-w18-claude-s21` (sha256 `6ad8bad2977bd5700dab659a2b314661caf5d8fbd6e731d429a25dd07731156e`): sections A3, A4, A5, B1, C13, the Q45 additional clinical repair, and the Q22/Q45/Q47/Q53 rows of the ZH table. The bank is byte-identical at base f8c984ce to the reviewed 78a65038.

**Change.** Bank-only patches with before-values asserted: [gemini](scripts/patches/2026-12-24-fb01-w18-s21-clinical-gemini.ts) 44 ops, [gpt](scripts/patches/2026-12-24-fb01-w18-s21-clinical-gpt.ts) 13, and the Q24 [segment order](scripts/patches/2026-12-24-fb01-w18-s21-clinical-order-gpt.ts) 1 (applied after the text patch). **No key, ID or item type changes.**
- **Q14 `gemini_d9_10`** (A4): stem task, rows r1–r3, column c1 (hint removed), main, strategy and the procalcitonin glossary definition use Pro's text. The stem keeps its opening "acute resuscitation phase" clause, with "laboratory results" changed to "findings". **Pro labels the row contexts as authoring proposals that add clinical facts**, so the reviewer should confirm them.
- **Q18 `gen_hpm_batch2_1`** (A5): stem scoped to average NTD risk. Main and C feedback name the 4,000 mcg higher-risk dose, and D feedback is Pro's text.
- **Q13 `gemini_backfill_bt_wellness_09`** (A3): a2, a3 and a4 feedback use Pro's text. In the main, Pro's a3 and a4 sentences replace the two overgeneralized sentences, and the vaccine qualifier there is **producer wording** mirroring Pro's a2 text.
- **Q24 `gpt_balance6b_2026_07_16_hl_intrapartum_fetal_monitoring_15`** (B1, C13): the final stem sentence, q15_s03 and the s03 feedback use Pro's text. The main adds "These steps follow NICE NG229 (Fetal monitoring in labour)." (**producer wording**). Segments are stored in Pro's order 02, 06, 01, 03, 07, 05, 08, 04, so the keyed segments show at 1, 3, 4, 6 and 8.
- **Q45 `gemini_jun05_a_mc_ibd_diet_46`**: option B, the main, B feedback and strategy use Pro's text, which removes 伤口愈合. **A and D feedback are producer sentences** built around Pro's "may aggravate symptoms in some people".
- **Q47 `gpt_deepen_2026_06_23_cue_09`**: cue09_s06 ZH is Pro's text (只要 removed).
- **Q53 `gemini_jun05_a_matrix_asthma_exacerbation_07`**: r2 ZH is Pro's text (静音胸 no longer named before submit).
- **Q22 `gpt_gap_jun11_mc_cultural_beliefs_care_03`**: 热敷 → 敷布 in the stem, option A and the glossary, per Pro.

**Saved attempts.** Evidence in [history-check](docs/evidence/MAINT-2026-12-24-FB01-W18-S21-CLINICAL/history-check.ts), output in `history-check.txt`, ALL PASS (95 checks).
- Seven fingerprints changed, so those entries are "changed" and Resume goes to recovery.
- Q13's fingerprint is unchanged (rationale only), so its entries stay "match".
- Stored scores are kept and nothing is regraded.

**Render check.** Offline Preview Lab on a local build of this head. Expected strings are present and removed strings are absent. Keyed answers scored full on Q18, Q45 and Q22. Census unchanged (stamp-only drift not committed). The gate is green.

## MAINT-2026-12-24-FB01-W18-S21-CUES — s21 cue repairs with exact text (Q16, Q55, Q8 ZH)

**Producer.** Claude implemented this on Luke's instruction of 2026-12-24 01:51Z, using the independent report's proposed text. **An independent exact-head review that does not involve Claude (GPT Pro or Neon) is pending.** Luke's separate merge clearance is also required. Nothing merges while a finder run is open.

**Adjudication.** Workasaurus (GPT Pro) independent adjudication of `fb01-w18-claude-s21` (sha256 `6ad8bad2977bd5700dab659a2b314661caf5d8fbd6e731d429a25dd07731156e`), Part C rows C4, C10 and C28–29, the Q55 interpretation paragraph, and the taxonomy note. Only items with exact replacement text are included. Q12 (MAR option rewrite) and Q52 (redesign) are held.

**Change.** Bank-only patches with before-values asserted: [gpt](scripts/patches/2026-12-24-fb01-w18-s21-cues-gpt.ts) 8 ops, [visual](scripts/patches/2026-12-24-fb01-w18-s21-cues-visual.ts) 8, [gemini](scripts/patches/2026-12-24-fb01-w18-s21-cues-gemini.ts) 1. **No key, ID or item type changes.**
- **Q16 `gpt_format9c_delayed_hemolytic_reaction`** (C10): the blank 3 frame, 2/o1, 3/o1 and 3/o2 use Pro's text. 3/o3 and the post-submit reasoning are kept.
- **Q55 `ekg_b1_sata_07`**: the stem question, option E and A feedback use Pro's text, which removes 向左侧回流至肺部. **The rhythm strip is removed**, because the caption named the rhythm and the item is answerable from text. The topic moves Endocrine & Neurological Disorders → Cardiovascular Disorders, which is licensed for Physiological Adaptation.
- **Q8 `gemini_jun05_b_cloze_dysphagia_19`** (C4, ZH only): 2/o1 ZH "收下颌（下巴触胸）" → "收下颌". The C4 application redesign is not attempted.

**Visuals.** 197 → 196 on this branch (question location 193 → 192): rhythm_strip rebaseline `audit/visual-parity-rebaseline-2026-12-24T02-11-41-744Z/`, and the pins and survey are updated. **If MAINT-2026-12-24-FB01-W18-S21-SAFETY (which removes two strips) merges first, this branch must be refreshed and rebaselined to 194.**

**Saved attempts.** [history-check](docs/evidence/MAINT-2026-12-24-FB01-W18-S21-CUES/history-check.ts), ALL PASS (37 checks). All three fingerprints changed, so entries are "changed" and Resume goes to recovery. Stored scores are kept and nothing is regraded.

**Render check.** Offline Preview Lab: keyed answers scored full on all three. New strings are present, and the removed strings (向左侧回流, 下巴触胸, the strip caption) are absent. Census regenerated (topic move). The gate is green.

**r2 (MAINT-2026-12-24-FB01-W18-S21-CUES).** The independent GPT Pro exact-head review of r1 `70e2cc6f84dd4153d178f32576378fa6f99d706a` (relayed by Luke 2026-12-24 02:31Z; `Project-Shrimp-PR201-203-Independent-Review-2026-12-23.md` sha256 `b0a4da8e98715fcd0f926a211e0ced1fbb527611123cffc229fb2409f118956d`) ACCEPTED Q16 and RETURNED Q55 and Q8 on feedback fields only. There were no holds or rekeys.
- The [r2 visual patch](scripts/patches/2026-12-24-fb01-w18-s21-cues-r2-visual.ts) replaces, using the reviewer's text verbatim, `ekg_b1_sata_07` `rationale.correct`, `rationale.byChoice` refIds B, C and D (displayed A, C and B), and `testTakingStrategy`, each in EN and ZH (10 fields). The explanations no longer infer low output from blood pressure alone or treat warm skin and strong pulses as excluding shock. Options, key, the A/E/F feedback and the strip removal are unchanged.
- The [r2 gemini patch](scripts/patches/2026-12-24-fb01-w18-s21-cues-r2-gemini.ts) replaces only `gemini_jun05_b_cloze_dysphagia_19.rationale.byChoice[refId=1].zh`, so the bolus passes through the pharynx into the esophagus rather than "通过喉部". EN, the 收下颌 option and scoring are unchanged.
- Fingerprints are unchanged from r1 (Q55 `0d53711aae8c731b`, Q8 `306f849288cb78d3`). The history-check was rerun and its output is identical: 36 PASS lines plus ALL PASS. Renders `r2-ekg_b1_sata_07.png` and `r2-gemini_jun05_b_cloze_dysphagia_19.png` show the new EN and ZH after submit.
- Visual counts on this branch are unchanged by r2 (196 combined). Integration with #200 must regenerate the pins against the preceding revision (expected 194 combined, 190 question-level, 45 rhythm strips).

## MAINT-2026-12-24-FB01-W19-S22-MECH — s22 mechanical batch (7 records, keys unchanged)

Source: Gemini finder run `fb01-w19-gagent-s22` (credited 67/67), dispositions `triage/wave-19/GAGENT-S22-DISPOSITIONS.md` §B. Luke authorized this bounded bank-only draft on 2026-12-24 03:45Z. Base: live `530422caaa93377570ffecce8b48a39f0f123e88`. Producer: Claude. It needs an independent non-Claude exact-head review before Luke's merge clearance.

- **Q47 `gpt_case_svc_syndrome_01_bowtie`** (gpt): the stem never says lowering the head of bed caused desaturation or that symptoms worsen with position. Removed "and previously caused desaturation in this client" from `act_lower_hob` feedback and "positional worsening" from `cond_svc_airway` feedback, EN and ZH (4 ops, [patch](scripts/patches/2026-12-24-fb01-w19-s22-mech-gpt.ts)). Key, tokens and the rest of the text unchanged.
- **Q25 `gemini_c10_05`** (gemini): `dropdowns[1].options[o2].zh` 趋势伦伯卧位 → 特伦德伦堡卧位, matching the bank's existing usage; （头低脚高位） kept ([patch](scripts/patches/2026-12-24-fb01-w19-s22-mech-gemini.ts)). Option ID and key unchanged; the fingerprint changes because option text is part of it.
- **Topic-only moves**, no other field touched:
  - Q12 `ekg_b3_mc_09`, Q42 `ekg_b4_sata_09`, Q48 `ekg_pacer_failure_to_capture_2026_07_01`: Electrolyte Imbalances → Cardiovascular Disorders ([patch](scripts/patches/2026-12-24-fb01-w19-s22-mech-visual.ts)).
  - Q23 `gpt_case_gbs_respiratory_compromise_01_bowtie`: Cardiovascular Disorders → Endocrine & Neurological Disorders ([patch](scripts/patches/2026-12-24-fb01-w19-s22-mech-hard-cases.ts)).
  - Q56 `gemini_c7_01` (lithium): Cardiovascular & Endocrine Medications → Psychotropic Medications (gemini patch).

**Evidence** in `docs/evidence/MAINT-2026-12-24-FB01-W19-S22-MECH/`: history-check ALL PASS (only Q25's fingerprint changes; nothing regraded), Preview Lab renders for Q47 and Q25 after submit.

**Census** regenerated (topic counts only). Gate: `tsc -b`, validate-bank on all canonicals, the `npm run -s test:*` suite, `test-visuals`, and `npm run -s audit` → GATE PASSED (warnings present).

**Not in this PR.** Q62 and Q65 clinical calls and the s21 Q8 EN residual (with Astra Pro). Q12/Q42 strip necessity and caption cue, Q23 stem cue and the Q1/Q5/Q10 protocol-in-stem cues (construction list). Q31 FHR axis render. Q37 topic (needs a category change). The answered-matrix overflow is a separate UI-only draft.

**r2 (MAINT-2026-12-24-FB01-W19-S22-MECH).** The independent exact-head review of r1 `81ecaa61193fd460a6f82d401ad23fed76c2de4a` (relayed by Luke 2026-12-24 03:58Z) ACCEPTED the six other records and the four Q47 deletions, and RETURNED one same-class residual in Q47.
- The [r2 patch](scripts/patches/2026-12-24-fb01-w19-s22-mech-r2-gpt.ts) replaces `gpt_case_svc_syndrome_01_bowtie.rationale.byChoice[refId=cond_heart_failure].en` and `.zh` with the reviewer's text verbatim. The old text asserted "no crackles or lower-extremity edema", which the stem never gives. Key and tokens are unchanged.
- The branch also merges main `a1e2480` (#205, CSS only); no bank, ledger or census overlap.
- History-check rerun: identical to r1 (Q47's fingerprint unchanged). Render `r2-gpt_case_svc_syndrome_01_bowtie.png` shows the new EN and ZH after submit.

## MAINT-2026-12-24-FB01-S22-Q65Q62 — s22 priority clinical repairs (Q65 ACE inhibitor cough/angioedema, Q62 decerebrate posturing)

**Source.** Astra Pro's independent adjudication at `530422c` (`Project-Shrimp-S22-Independent-Adjudication-2026-12-23.md`, SHA-256 `69332f347780d7c5d5dea57701638ab590a29beee31de0f4b060190248085c3d`), relayed by Luke 2026-12-24 04:13Z. Luke asked for these two records only, using the report's preferred repairs. Same stable keys, ID order and scoring mechanism. No standalone rekey, and no retroactive regrade. Text is the report's, verbatim, with one exception. In Q65 r3 ZH feedback, 无上述危险征象 becomes 无这些危险征象 ("these", matching the EN "these warning signs"), because `audit:references` fails 上述 as positional language. Base `2623a5c`. [Patch](scripts/patches/2026-12-24-fb01-s22-q65-q62-gemini.ts), 45 field ops.

- **Q65 `gemini_b2_07`** (matrix, single per row):
  - Changed in EN and ZH: the stem; rows r1–r4; `rationale.correct`; feedback r1–r5; `testTakingStrategy`.
  - r4 "Often resolves by switching to an ARB" is replaced by the delayed-onset row "Can first appear after months of uneventful ACE inhibitor use". The ARB-switch teaching is gone.
  - r1 and r2 no longer echo the column names: r2 is now the intestinal angioedema row. r3 is scoped to emergency airway assessment.
  - Kept: r5 text, the columns (display order c3, c1, c2), the key c1, c2, c2, c3, c3, the glossary and the metadata.
- **Q62 `gemini_b10_06`** (select_all):
  - Option text for stored A (display C) and stored C (display D) is replaced by the report's two distractors: abnormal flexion, and purposeful localization.
  - Also changed: `rationale.correct` (no longer says "more severe brainstem damage"); all six feedback entries; `testTakingStrategy`; and glossary[0] `decerebrate posturing` `defZh`, which no longer localizes the lesion.
  - Kept: the stem, B/D/E/F option text, the order E, D, A, C, F, B, the key B, D, E, the maximum of 3, and the pronation glossary.

**History.** Stored attempts keep their captured score, and nothing is regraded.
- Both fingerprints change, exactly as the report predicted: Q65 `fc48c8be7a9f653e` → `4ebdc5b1398d6d59` and Q62 `09fc5aa1c2167de5` → `241018eb4daf342c`.
- Completed history on either record is marked changed, and an in-progress set goes to recovery.
- Old A/C selections on Q62, and old r4 selections on Q65, must not be read as answers to the new text.

**Evidence** in `docs/evidence/MAINT-2026-12-24-FB01-S22-Q65Q62/`:
- history-check ALL PASS. It covers all 243 Q65 matrices and all 63 Q62 subsets, which score identically on the old and new record. Keys and ID order are unchanged.
- Before/after records in both languages.
- Renders before and after submit.

**Not in this PR.** Q12/Q42 ECG and s21 Q8 D1 are separate drafts. Still held: the Q23 redesign (owner decision), the Q37 category, Q1/Q5/Q10 (pending Pro's addendum) and Q31's axis.

## MAINT-2026-12-24-FB01-S22-ECG — s22 ECG construction and teaching repairs (Q12 complete heart block, Q42 asystole)

**Source.** The text is from Astra Pro's independent adjudication at `530422c` (SHA-256 `69332f34…085c3d`), relayed by Luke at 2026-12-24 04:13Z. It is used verbatim. Luke asked for no rekey: qualify permanent pacing and the adult CPR, epinephrine and lead-verification teaching, and remove a strip only where appropriate. Base `2623a5c`.

**Text.** The [text patch](scripts/patches/2026-12-24-fb01-s22-ecg-text-visual.ts) has 32 ops.
- **Q12 `ekg_b3_mc_09`**: EN and ZH changes to the stem, `rationale.correct`, all four feedback entries and the strategy.
  - The stem now says adult, persistent and acquired, with reversible and physiologic causes excluded.
  - The universal atropine and calcium claims and "restore conduction" are removed.
  - Options, the key `C` and the order `C,A,D,B` are kept.
- **Q42 `ekg_b4_sata_09`**: EN and ZH changes to the stem (adult, apparent asystole, initial management), options B, C and F, `rationale.correct`, feedback A, E and F, and the strategy.
  - CPR now includes ventilation and minimizes interruptions.
  - Epinephrine 1 mg is given IV, or IO when IV access is delayed or infeasible.
  - Lead verification happens at the scheduled rhythm check without delaying CPR.
  - "Damages the myocardium" is removed.
  - Option D, feedback B, C and D, the key `B,C,D,F` and the order `A,E,B,D,F,C` are kept.

**Strips.** The [strip patch](scripts/patches/2026-12-24-fb01-s22-ecg-strips-visual.ts) is a separate commit that removes both `visual` objects.
- Q12's caption "requiring pacing" / 需要起搏, which is also its accessible name, named the keyed treatment.
- Q42's strip only repeated the stem's asystole and is dispensable for a management task. Pro: "Remove it if converting to text-only."
- Visual pins are now 192 total, 188 question-level and 43 rhythm strips. Rebaseline receipt: `audit/visual-parity-rebaseline-2026-12-24T04-23-45-570Z/`. It removes 2 snapshots, changes none and leaves 192 unchanged; the removed hashes match the report.
- The parity test and survey pins are updated and the survey manifest is regenerated. The census is regenerated (194 → 192, rhythm_strip 45 → 43).
- If the reviewer wants Q42's strip kept, drop that op and restore 193/189/44.

**History.** Both fingerprints change exactly as the report predicted: Q12 `ea4917923fe412d1` → `a2a23cfcb15e8e46`, Q42 `778342f6414a757b` → `3f271207b162ceed`. Stored scores are kept, completed history is marked changed, and an in-progress set goes to recovery. Nothing is regraded.

**Evidence.** `docs/evidence/MAINT-2026-12-24-FB01-S22-ECG/`.

**Not in this PR.** Q65/Q62 (separate draft), s21 Q8 D1 (separate draft), the Q23 redesign, the Q37 category, Q1/Q5/Q10, and the Q31 axis.

## MAINT-2026-12-24-FB01-S21-Q8-D1 — s21 Q8 dysphagia D1 feedback (EN/ZH)

**Source.** This is the separate s21 follow-up in Astra Pro's s22 independent adjudication at `530422c` (SHA-256 `69332f34…085c3d`). Luke relayed it on 2026-12-24 at 04:13Z and asked for a low-risk change to D1 feedback only. Base `2623a5c`. [Patch](scripts/patches/2026-12-24-fb01-s21-q8-d1-gemini.ts): 2 ops.

- **Q8 `gemini_jun05_b_cloze_dysphagia_19`**: `rationale.byChoice[refId=1].en` and `.zh` are replaced with the report's text, verbatim.
  - The old text claimed that fully upright is "optimal" and that gravity guides food past the larynx. The ZH said 在重力作用下.
  - The new text says upright positioning as planned may reduce aspiration risk, and that during a normal swallow the larynx closes as food passes through the pharynx into the esophagus.
- Unchanged: cloze text, choices, main rationale, D2 feedback, strategy, glossary, keys (`1:o1`, `2:o1`), option order and 2-point scoring.

**History.** The fingerprint is unchanged (`306f849288cb78d3`). Completed history still matches and pairs with the new explanation, and nothing is regraded.

**Evidence.** `docs/evidence/MAINT-2026-12-24-FB01-S21-Q8-D1/`.

## MAINT-2026-12-24-FB01-S22-Q1Q5 — s22 construction repairs (Q1 enteral tube declogging order, Q5 combined-pill eligibility)

**Source.** Astra Pro's s22 addendum (`Project-Shrimp-S22-Addendum-Q1-Q5-Q10.md`, SHA-256 `a306c3fe…f8dec8`), relayed by Luke 2026-12-24 04:32Z. Luke ruled: Q1 REPAIR, Q5 REPAIR, Q10 ACCEPT with no edit. The text below is used verbatim. Base `9405ac3`. [Patch](scripts/patches/2026-12-24-fb01-s22-q1-q5-gpt.ts): 14 field ops.

- **Q1 `gpt_format9c_enteral_tube_occlusion`** (ordered_response):
  - Changed: the EN/ZH stem, which now states persistent blockage after each attempt and confirmed authorization; option C, which drops "If water fails" / 若水冲洗无效; and option D, which drops "If patency is still not restored" / 若仍未恢复通畅.
  - Kept: options A and B, all feedback, the key A, B, C, D, and the stored order A, C, B, D.
- **Q5 `gpt_2026_09_12_0609_t1_03`** (highlight):
  - The EN/ZH stem now makes each criterion independently sufficient.
  - Segments s2 and s4 now describe clinician-confirmed findings without the diagnosis labels: a reversible focal visual symptom, and a deep-vein clot with no trigger, after completed treatment, with no current anticoagulant.
  - The s2 feedback is aligned to the new wording.
  - Kept: the s1, s3 and s5 text, the other feedback, the key s2, s4, and the segment order.
- **Q10 `gpt_format9c_pn_peripheral_central_access`**: accepted with no edit. The optional stem clarification was not applied.

**History.** All 82 complete responses score identically, as the addendum states.
- Fingerprints change exactly as predicted: Q1 `f2f44aa5001c5f67` → `771c8ed09ea85899`, and Q5 `ac1ad0e3ffd3f9f7` → `16e73d9a862fbc94`.
- Stored scores are kept, completed history is marked changed, and an in-progress set goes to recovery. Nothing is regraded.

**Evidence.** `docs/evidence/MAINT-2026-12-24-FB01-S22-Q1Q5/`.

## MAINT-2026-12-24-FB01-W20-S24-MECH — s24 mechanical batch (5 records, keys unchanged)

Source: Gemini finder run `fb01-w20-gagent-s24` (credited 57/57 at `49e3d10`), dispositions `triage/wave-20/GAGENT-S24-DISPOSITIONS.md` §B. Luke asked for bounded proposed repair PRs on 2026-12-24 19:44Z. Base: live `49e3d10beb5b77719345be1f41ca416fc0590583`. Producer: Claude. It needs an independent non-Claude exact-head review before Luke's merge clearance.

- **Q30 `gpt_u6_matrix_cloze_2026_06_09_matrix_shift_report_priority_14`** (gpt): the stem said "four clients" (四名患者) but the matrix lists five. Now "five clients" / 五名患者. Rows, columns and key unchanged.
- **Q17 `gemini_ppt_ngn_2026_06_22_q5`** (gemini, highlight): the main rationale cited internal segment IDs (s2–s6) that learners never see. Removed them in EN and ZH; "Blood pressure (s5)" now gives the value shown, 112/68 mmHg. Per-choice feedback, segments and key unchanged.
- **Q56 `gemini_jun05_a_sata_preeclampsia_31`** (gemini): strategy "pathopharmacology" → "pathophysiology"; ZH 病理药理生理学 → 病理生理学.
- **Q45 `gemini_b1_08`** (gemini): topic-only move within Physiological Adaptation, Renal & Gastrointestinal Disorders → Endocrine & Neurological Disorders (Addison disease).
- **Q52 `gpt_case_overdue_preventive_screening_01_bowtie`** (gpt): case-derived residue in a standalone item. The stem's "the Stage 3 follow-up visit" (第 3 阶段的随访) becomes "a follow-up visit" (本次随访); action token bt_a3 "the Stage 3 teach-back" (阶段 3 回授) becomes "today's teach-back" (本次回授); bt_c3 feedback no longer cites vital signs and labs the item never gives; a stray space in the ZH main rationale is removed. Token IDs and the key (bt_c1; bt_a1, bt_a2; bt_p1, bt_p2) unchanged.

Patches: [gpt](scripts/patches/2026-12-24-fb01-w20-s24-mech-gpt.ts) (9 ops), [gemini](scripts/patches/2026-12-24-fb01-w20-s24-mech-gemini.ts) (5 ops).

**Evidence** in `docs/evidence/MAINT-2026-12-24-FB01-W20-S24-MECH/`: history-check ALL PASS. Fingerprints change only for Q30 (`41ce3504da18a495` → `42336fb762510c96`) and Q52 (`0662afad51411f55` → `4f24342f3721a457`); stored scores are kept, completed entries are classed changed, and nothing is regraded. r1 Preview Lab renders (ZH revealed) covered Q30 pre/post, Q52 pre/post, and Q17 and Q56 post-submit only; there was no Q45 capture (correction recorded at r2; the r1 PNGs are replaced by the r2 set).

**Census** regenerated (Q45 topic count only). Gate: `tsc -b`, validate-bank on all canonicals, the `npm run -s test:*` suite, `test-visuals`, and `npm run -s audit`.

**Not in this PR.** Q11 and Q37 strip necessity, Q21 RACE, Q25 protocol-in-stem and Q33 labelled injection-site layer go to the independent list. Q32 PCA pump topic needs a category change (Luke). Q52's "limited health literacy" condition, which the stem never establishes, goes to the reviewer.

**r2 (MAINT-2026-12-24-FB01-W20-S24-MECH).** Astra Pro's independent exact-head review of r1 `f3965bf6fd43eb2db47dcf3c5b0a7134d962cbc0` (report `Project-Shrimp-PR211-Independent-Review-2026-12-24.md`, SHA-256 `32158acc012bd3b47569080120c515b2863730b0c3f5dc62a003615f1a0bdb6d`, relayed by Luke 2026-12-24 20:31Z) ACCEPTED Q30, Q17 and Q45, RETURNED Q56 and HELD Q52.
- **Q52 removed from this PR.** `gpt_case_overdue_preventive_screening_01_bowtie` is restored byte-for-byte to base; its residue and condition construct wait for Luke's decision and a separate scoped repair. The r1 patch files are deleted and replaced by [r2 gpt](scripts/patches/2026-12-24-fb01-w20-s24-mech-r2-gpt.ts) (Q30, 2 ops) and [r2 gemini](scripts/patches/2026-12-24-fb01-w20-s24-mech-r2-gemini.ts) (Q17 2, Q56 4, Q45 1), each generated against base `49e3d10`.
- **Q56 `gemini_jun05_a_sata_preeclampsia_31`:** `testTakingStrategy.en/zh` and `rationale.byChoice[refId=A].en/zh` now use the reviewer's text verbatim ("Look for warning signs of worsening preeclampsia…" / "注意子痫前期加重的警示表现…"; "A severe, persistent headache is a neurologic warning sign requiring urgent assessment. It does not establish cerebral edema or predict when a seizure will occur." / "持续剧烈头痛是须立即评估的神经系统警示表现。仅凭头痛无法确定是否存在脑水肿，也无法预测何时会发生抽搐。"). Options, key and the other feedback unchanged; the reviewer's further B/C/D/E concerns are left for clinical review.
- Changed records versus base: exactly Q30 (gpt) and Q17, Q56, Q45 (gemini). Census: Q45 topic counts only.
- **Evidence (r2):** history-check ALL PASS on the 4 records; exhaustive response sets Q30 32/32, Q17 31/31, Q56 31/31, Q45 81/81 score identically. Only Q30's fingerprint changes (`41ce3504da18a495` → `42336fb762510c96`). The bowtie identity limitation the reviewer noted no longer applies, since no bowtie record is in scope. Captures `r2-<id>-pre.png` and `r2-<id>.png` (card only, sticky header hidden, ZH revealed) for all four records: Q30 five clients, 5 of 5; Q17 no segment IDs, BP 112/68, 3 of 3; Q56 new strategy and A feedback EN/ZH, old wording absent, 4 of 4; Q45 new topic visible pre-submit, 4 of 4.


## MAINT-2026-12-24-FB01-S24-Q21Q25 — s24 Q21 fire-response cue and Q25 refeeding order disclosure (2 records, keys unchanged)

Source: Neon's independent read-only adjudication of the seven s24 holds at `c9c00cb` (relayed by Luke 2026-12-24 23:02Z, with Workasaurus's review caveats). Neon cleared Q21 and Q25 for a narrow repair with no key, category or visual change. Base: live `c9c00cbcc9428eaa22dced9b0358d6c2456da388`. Producer: Claude, using Neon's text adjusted for the Workasaurus caveats. It needs an independent non-Claude exact-head review before Luke's merge clearance.

**Review history.** r1 (`b5c74dbc`) got a Workasaurus RETURN on 2026-12-24 (23:14Z): both records directionally good, no key concern, three bounded corrections. r2 applies them and replaces the r1 patch pair with a single regenerated pair against `c9c00cb`.

- **Q21 `gen_sic_batch1_09`** (gemini, ordered response):
  - **Stem.** "…in the correct order based on the RACE acronym" (根据 RACE 缩写) becomes "…in the correct priority order" (按正确的优先顺序). The stem had named the answer pattern.
  - **Option A.** Now "…if it can be done safely" (在能确保安全的情况下).
  - **Option D (r2).** "Extinguish a small fire only if trained and authorized, with the right extinguisher and a clear exit; otherwise evacuate." It now requires an appropriate extinguisher and is shorter.
  - **Rationale and strategy (r2).** RACE is an institutional mnemonic, not law, and the facility's written fire plan governs. The OSHA 29 CFR 1910.157 wording is conditional: (g)(1) education where extinguishers are provided for general employee use, (g)(3) training for employees the plan designates, and (b)(2) evacuation for other staff when the plan limits use to designated employees. Rescue only if safe, sound the alarm promptly, and confine only when safe (C feedback). D feedback says to evacuate if conditions become unsafe, with no unconditional requirement to stay until confinement.
  - **Glossary.** "acronym" is replaced by "mnemonic" (记忆口诀).
  - **Unchanged:** option C text, option IDs and their stored order, and the key A,B,C,D.
- **Q25 `gpt_2026_09_12_0609_t2_04`** (gpt, bowtie):
  - **Stem (r2).** The sentence that disclosed both keyed actions becomes "The provider and nutrition support team have been notified of these findings." (医生和营养支持团队已获知上述结果。) The task line asks for "two treatment orders the nurse should anticipate" (护士应预期的两项治疗医嘱).
  - **Action tokens (r2).** All four are parallel, noun-based and carry no prescriptive cue specific to the keyed tokens: a_increase "Rapid increase in calories to correct weakness" (ZH already matched, unchanged), a_reduce "Temporary reduction in PN dextrose", a_replace "Electrolyte replacement", a_diurese "Loop diuretic before electrolyte replacement".
  - **Rationale (r2).** Computed drops (about 65%, 28% and 42%). The nurse anticipates the orders, then gives the replacement and implements the reduction as the prescriber or nutrition support team orders. ASPEN consensus (Table 6): reduce calories or dextrose by about 50% when levels fall precipitously or are difficult to correct; the team may consider pausing nutrition support if levels are severely or life-threateningly low or falling precipitously. Not a universal rule. Magnesium monitoring and thiamine as ordered. The a_replace and a_reduce feedback keep prescriber authorization in EN and ZH.
  - **Unchanged:** the condition, the parameter tokens, the a_increase and a_diurese feedback, the token IDs and their order, and the key (c_refeed; a_replace, a_reduce; p_phos, p_k).

Patches: [gemini](scripts/patches/2026-12-24-fb01-s24-q21-q25-r2-gemini.ts) (19 ops), [gpt](scripts/patches/2026-12-24-fb01-s24-q21-q25-r2-gpt.ts) (15 ops), both generated against base `c9c00cb`. The r1 patch pair is removed.

**Evidence** in `docs/evidence/MAINT-2026-12-24-FB01-S24-Q21Q25/` (refreshed for r2):
- `history-check.ts` reports ALL PASS (30 checks).
- Exhaustive response sets score identically on old and new records: Q21 24/24 permutations, Q25 300/300 bowtie sets.
- Both fingerprints change (Q21 `3e2cb8c56f3f29a9` → `eeacfd6c4414b171`; Q25 `8f04d8716a421ed7` → `3ddde9e17989d69f`). Stored scores are kept, completed entries are classed as changed, and nothing is regraded.
- Captures cover pre- and post-submit with ZH revealed.

**Sources.** OSHA 1910.157 read at osha.gov. ASPEN Table 6 (Da Silva et al., Nutr Clin Pract 2020, doi:10.1002/ncp.10474) was confirmed by the reviewer; the article page refused fetches from this environment.

**Not in this PR.** The other s24 holds (Q11, Q37, Q52, Q33 with its injection-site siblings, Q32) are staged for Luke's decisions. The injection-site `_01` bleb rationale is a separate draft.

## MAINT-2026-12-24-FB01-S24-INJ01-BLEB — injection_site `_01` rationale claims a bleb the diagram does not show (1 record, key unchanged)

Source: s24 Q33 sibling review. Neon cleared the injection-site siblings as guided, and Workasaurus asked that the rendered `_01` be inspected before the false bleb claim is repaired (Luke relay, 2026-12-24 23:02Z), then that it go as a separate isolated draft (23:14Z). Base: live `c9c00cbcc9428eaa22dced9b0358d6c2456da388`. Producer: Claude. It needs an independent non-Claude exact-head review before Luke's merge clearance.

**Render evidence.** The `injection_site` renderer (`src/visuals/kinds/injection_site/index.ts`, `renderInjectionSite`) draws only the layer bands, an optional blood channel (intravenous only), the needle, the syringe barrel and a 3.5-unit tip dot. It has no bleb or wheal element. The live capture of `_01` (intradermal) in this folder shows the tip in the dermis and no raised skin surface.

- **`gpt_injection_smoke_2026_06_15_mc_intradermal_01`** (gpt, single best answer):
  - **Rationale.correct.** "…with the tip in the dermis and a small bleb is consistent with intradermal administration" (并出现小皮丘) becomes "A shallow needle angle with the tip in the dermis, just below the epidermis, is consistent with intradermal administration." (针头角度很浅，针尖位于表皮下方的真皮层，符合皮内给药。)
  - **Glossary.** The "Bleb / 皮丘" entry is removed, since the term no longer appears in the item.
  - **Unchanged:** stem, options, option order, per-choice feedback, strategy, visual spec and the key (A, Intradermal).

Patch: [gpt](scripts/patches/2026-12-24-fb01-s24-inj01-bleb-gpt.ts) (3 ops), generated against `c9c00cb`.

**Evidence** in `docs/evidence/MAINT-2026-12-24-FB01-S24-INJ01-BLEB/`: history check ALL PASS (exhaustive 4/4 response sets score identically; the fingerprint `8a0d7c2cd259d7b5` is unchanged because only rationale and glossary text changed). Pre- and post-submit captures with ZH shown confirm the new text and that no "bleb" or 皮丘 appears.

**Not in this PR.** Siblings `_02` and `_05` (redesign held for Luke, D4), and the other s24 holds.

## MAINT-2026-12-25-FB01-S28-ROUTINE — s28 key-safe wording, ZH and topic fixes (28 records, 48 ops, keys unchanged)

Source: Clanker run `fb01-w22-claude-s28` (build `8c0fbdd`, credited 58/58), lane A of the s28 triage. Luke (2026-12-25 01:33Z) authorized drafting only clearly key-safe routine fixes, with no new clinical interpretations and no ambiguous construct or key changes, and no merge or deploy. Base: live `8c0fbdda083ca6538841fa3cf7ba3d4ed613bc52`. Producer: Claude, and the s28 finder was also Claude, so this PR needs an independent non-Claude exact-head review before Luke's merge clearance.

**In this PR** (s28 sequence numbers):
- **ZH wording (A1):** Q6 fluoride in local drinking water (EN gains "fluoride" too); Q12 离床报警器; Q15 机械软食 (stem and glossary); Q16 每日大量饮酒, 最提示, 癫痫发作, C feedback; Q18 常诱发; Q21 一次吃大餐 and risers under the bed legs; Q28 转院所需的全部病历资料; Q32 HIPAA glossary 健康保险流通与责任法案; Q34 当班负责护士 (role only); Q37 and Q54 认可 in place of 验证, Q54 患者 in place of 客户; Q47 进行该操作; Q50 口咽通气道.
- **English wording (A2):** Q4 nausea feedback and strategy; Q11 q7_a3 and q7_p1 feedback; Q14 "correct abbreviation"; Q18 strategy; Q22 strategy; Q23 s6 feedback; Q39 stem "this tracing" (render-checked: the strip sits above the stem); Q48 names NICE NG31; Q57 option D word order (meaning and ZH unchanged); Q58 s8 "reassuring finding".
- **Internal conflicts (A3):** Q3 a3 feedback now rebuts the option as written (documenting before calling delays escalation); Q7 strategy puts forceps under distance; Q9 removes the doubled "atrioventricular … AV"; Q44 stem "three clients" (render-checked: three are described).
- **Topics (A4), licensed in the same category:** Q28 gemini_d5_02 → Discharge Planning & Handoff; Q49 lithium toxicity → Psychotropic Medications; Q53 mammography screening → Adult Health & Wellness.

**Unchanged:** every key, option, row, column, token and segment ID and its stored order. No grader, renderer or schema change.

Patches: [gemini](scripts/patches/2026-12-25-fb01-s28-routine-gemini.ts) (20 ops), [gpt](scripts/patches/2026-12-25-fb01-s28-routine-gpt.ts) (22 ops), [visual](scripts/patches/2026-12-25-fb01-s28-routine-visual.ts) (6 ops), generated against `8c0fbdd`.

**Evidence** in `docs/evidence/MAINT-2026-12-25-FB01-S28-ROUTINE/`: history check ALL PASS on all 28 records (canonical and partial answers score the same on old and new records; exhaustive response sets score identically; keys and ID order unchanged). 11 fingerprints change because stem or option text changed, so saved attempts on those items are kept and classed "changed".

**Not in this PR (held):** Q30 (HIPAA, in the clinical packet), Q33 (doffing family), Q51 and Q52 (clinical calls), Q11#3 (needs new reasoning), Q46 topic (no licensed RRP assessment topic; may need a category change), the matrix "Finding" column header (an App-level default, engineering lane), Q41 MAR legend and wrap (renderer), and all lane C and D items.

## MAINT-2026-12-25-FB01-S28-SAFETY — s28 safety group: Q12 restraints, Q27 lithium, Q52 thermal therapy, Q15 dysphagia (4 records, 24 ops, keys unchanged)

**Source:** the Astra 6.3 Pro independent adjudication of s28, which returned these four items as RETURN. The full report is ASTRA-PRO-S28-INDEPENDENT-ADJUDICATION-2026-12-25.md (Drive root, sha256 0081832d…cb26). Luke relayed it at 2026-12-25 02:15Z and asked for bounded drafts only, with no merge, and with the #218 changes kept where items overlap.

**Base and producer:** the base is #218 head `198e93660f3923b4b0f3a4cf2cbce8edfb36a1cc`, so the #218 Q12 and Q15 text is the starting point. The producer is Claude. The Astra wording was used as candidate text, not copied wholesale; differences are noted below. A non-Claude review of the exact head is required.

- **Q12 `gemini_sic_ngn_2026_06_21_q7`** (highlight; key s2, s3, s6):
  - **Stem:** now states the hospital policy of reassessment at least every 2 hours. I used Astra's alternative here, so that s6 ("every 4 hours") stays a real distractor rather than an obvious one.
  - **s2:** now reads "without determining whether less restrictive measures could keep the client safe". It no longer implies that every alternative must be tried.
  - **s5:** now an order obtained *before* application, from the provider responsible for the client's care. It is still a correct action.
  - **Rationale:** now teaches the CMS timing (order before application; in an emergency, during or immediately after; the 1-hour rule is the face-to-face evaluation).
  - **s3 and s4 feedback:** the bed-frame and quick-release statements are made less absolute.
  - **Strategy:** rewritten to match.
  - **Sources:** 42 CFR 482.13(e) and CMS SOM Appendix A, A-0164, A-0168 and A-0175.
- **Q27 `gpt_deepen_2026_06_22_bow_04`** (bowtie; key c1 / a1, a2 / p1, p2):
  - **a4:** now reads "Restrict fluid intake to lower the serum lithium level", which makes the wrong purpose explicit.
  - **a2:** now "Immediately notify…".
  - **a4 feedback and correct rationale:** rewritten. The lithium PI (§§5, 10) and NHS SPS were cited by the adjudicator.
  - **Not done:** the weak vancomycin and Snellen distractors are left for the construction lane.
- **Q52 `gap_50_bcc_08`** (matrix; key r1 c1, r2 c2, r3 c2, r4 c1):
  - **r1:** now "after stopping the infusion and assessing… checking the infusate and facility protocol before choosing a dry warm or cold pack", which is Appropriate. The unsupported warm *moist* compress and the 外渗 mistranslation are both removed.
  - **Rationale and strategy:** no longer state universal heat rules or rupture causality.
  - **Glossary:** 静脉输液渗出, with the duplicated 周围 removed. The rationale's 涂 becomes 敷.
  - **Sources:** INS 2024 Standard 44, and WS/T 433—2023 §§3.7–3.8 for 渗出 vs 外渗.
- **Q15 `gemini_d3_08`** (MC; key C):
  - **Option C:** now "Apple juice thickened to a honey-thick consistency". I chose this over Astra's "prepared and checked to the prescribed…", which echoes the stem.
  - **Rationale and C feedback:** now say that adding thickener alone doesn't guarantee thickness.
  - **B feedback:** the "two swallowing mechanisms" claim is removed.
  - **Sources:** ASHA Adult Dysphagia; NHS thickened-fluids instructions.

**Unchanged:** every stored key, every option, segment, row, column and token ID, and their order. No grader, renderer or schema change.

**Patches:** [gemini](scripts/patches/2026-12-25-fb01-s28-safety-gemini.ts) (20 ops) and [gpt](scripts/patches/2026-12-25-fb01-s28-safety-gpt.ts) (4 ops), generated against `198e9366`.

**Evidence** is in `docs/evidence/MAINT-2026-12-25-FB01-S28-SAFETY/`. The history check passed on all 4 items:
- Exhaustive response sets score identically: 31, 300, 16 and 4.
- All 4 fingerprints change, so saved attempts are kept, classed "changed", and in-progress resumes go to recovery.

### R2 (2026-12-25), on the Workasaurus return at `d4e4b170` (WORKASAURUS-PR219-REVIEW-2026-12-25.md, sha256 e7983354…b3db)
Q12 and Q27 were accepted. The return asked for narrow changes on Q52 and Q15. Nothing outside these three records changed.

- **Q52, stem:** "Classify each of the following actions related to heat or cold therapy as Appropriate or Inappropriate." (请将以下与冷热敷疗法相关的各项措施分类为…)
- **Q52, r1:** "…check the infusate and facility protocol before deciding **whether** a dry warm or cold pack is indicated" (…再判断是否需要使用…). The r1 key is still c1.
- **Q15, option C:** Pro's exact "Apple juice prepared and checked to the prescribed honey-thick consistency."
- **Q15, rationale:** states that thickened liquids do not eliminate aspiration risk.
- **Q15, C feedback:** aligned to the new option C.
- **Q15, B feedback:** "liquid and solid pieces" (no thin-liquid claim).
- **Q12, strategy (optional consistency fix, taken):** "quick-release tie or fastener".
- **Q27 evidence:** pre-submit and review captures were added.

Patch: [gemini r2](scripts/patches/2026-12-25-fb01-s28-safety-r2-gemini.ts), 8 ops, generated against `d4e4b170`. Re-running the history check against `198e9366` passes on all 4 items (31 + 300 + 16 + 4 exhaustive response sets).


## MAINT-2026-12-25-FB01-S28-PRIVACY — s28 privacy group: Q30 directory opt-out, Q32 family disclosure (2 records, 12 ops, keys unchanged)

**Source:** Astra 6.3 Pro's independent adjudication of s28 marked both items RETURN (ASTRA-PRO-S28-INDEPENDENT-ADJUDICATION-2026-12-25.md, sha256 0081832d…cb26). Luke relayed it at 2026-12-25 02:15Z, asking for bounded drafts with no merge. Base: #218 head `198e9366`. Producer: Claude, so a non-Claude exact-head review is required. Both items are among the seven process-provisional s28 units. This repair does not change their coverage status, and the sealed recheck packet still pins their `8c0fbdd` content.

- **Q30 `gemini_hl_moc_hipaa_03`** (highlight; key s4):
  - **s1** (unselectable) now states that the client opted out of the hospital directory and has not authorized media disclosure. Without that fact, confirming a location to a reporter asking by name could be a permitted directory disclosure (45 CFR 164.510(a); HHS media FAQ).
  - **s5** is now a *verified* proxy who is *currently authorized* to make decisions.
  - The **rationale** drops "only … those directly involved in care or authorized by the client" and lists permitted disclosures (45 CFR 164.502(g), 164.512(a)).
  - The **s4 feedback** now names the client's location within the hospital despite the opt-out, which also settles the #218-held "facility location" wording.
  - The **s5 feedback and strategy** are rewritten.
- **Q32 `trad_batchB_07`** (MC; key D):
  - The **stem** now establishes a capable client who expressly objected, and a spouse who is not the personal representative. The old "has not given permission" did not on its own bar disclosure under 45 CFR 164.510(b).
  - **D** is now "I can't discuss those results with you. I can take a message for the client."
  - The **rationale** and the **D and C feedback** are rewritten.
  - The **strategy** drops "Privacy is absolute unless authorization is present".

**Unchanged:** stored keys (s4; D), all segment and option IDs and their order.

**Patch:** [gemini](scripts/patches/2026-12-25-fb01-s28-privacy-gemini.ts) (12 ops), generated against `198e9366`.

**Evidence** is in `docs/evidence/MAINT-2026-12-25-FB01-S28-PRIVACY/`. The history check passes on both items: every exhaustive response set scores identically (15/15 and 4/4). Both fingerprints change.

## MAINT-2026-12-25-FB01-S28-TEACHING — s28 teaching and source group: Q37 ECT, Q35 OCD, Q53 mammography, Q58 ICI colitis (4 records, 16 ops, keys unchanged)

**Source:** Astra 6.3 Pro independent adjudication of s28 (ASTRA-PRO-S28-INDEPENDENT-ADJUDICATION-2026-12-25.md, sha256 0081832d…cb26), items returned as RETURN. Luke (2026-12-25 02:32Z) asked for this group as a bounded draft if included usage remained; no merge.

**Base and producer:** #218 head `198e93660f3923b4b0f3a4cf2cbce8edfb36a1cc`. Producer is Claude. Astra's EN/ZH is used verbatim wherever it supplied text (following the #219 review, which preferred the adjudicator's exact wording). Where Astra asked for alignment without text, the Claude-written text is marked **(Claude text)** below. A non-Claude review of the exact head is required.

- **Q37 `gemini_d4_09`** (MC; key A, unchanged option text):
  - **Correct rationale (Astra verbatim):** confusion right after ECT usually clears within minutes to hours. Memory difficulties may improve over weeks, but some gaps in memories of past events can persist. The "weeks to months for both" claim is removed.
  - **C feedback (Astra verbatim).**
  - **Sources:** WA Chief Psychiatrist ECT guidelines v2.4 (Feb 2026); RCPsych ECT page.
- **Q35 `gen_psi_batch2_10`** (MC; key C):
  - **Option C (Astra verbatim):** "Work with the client to protect injured skin and gradually reduce ritual washing as part of the treatment plan." This replaces "Allow… rituals but set limits".
  - **Correct rationale and B feedback (Astra verbatim):** B now states that giving medication is a nursing intervention.
  - **C feedback and strategy (Claude text):** aligned to the new C and the response-prevention approach.
  - **Sources:** NICE CG31; NIMH OCD.
- **Q53 `gpt_gap_2026_06_10_b_fib_mammography_screening_06`** (FIB; b1 40, b2 2, tolerances, units and acceptable lists unchanged):
  - **Stem and b2 prompt (Astra verbatim):** now name USPSTF.
  - **Both blank explanations:** prefixed "Under the USPSTF recommendation". The b2 explanation now says "women" to match the stem.
  - **Topic:** already Adult Health & Wellness, so not moved.
  - **Sources:** USPSTF 2024; ACS, contrasted.
- **Q58 `gpt_format8c_ici_colitis_escalation`** (highlight; key s2–s6):
  - **Encounter:** changed to an in-person follow-up, so the s8 guarding/rebound exam has a source.
  - **Astra verbatim:** the stem's opening sentence, s0, and the s8 and s1 feedback. The rest of the stem (thresholds) is unchanged.
  - **Sources:** ASCO 2021 irAE table; SITC; HHS telehealth exam guidance.

**Unchanged:** all keys and all option, blank and segment IDs and their order. No grader, renderer or schema change.

**Patches:** [gemini](scripts/patches/2026-12-25-fb01-s28-teaching-gemini.ts) (7 ops) and [gpt](scripts/patches/2026-12-25-fb01-s28-teaching-gpt.ts) (9 ops), generated against `198e9366`.

**Evidence:** `docs/evidence/MAINT-2026-12-25-FB01-S28-TEACHING/`. The history check is ALL PASS: response sets score identically (4, 4 and 255 exhaustive, plus FIB canonical/partial). 3 fingerprints change, so saved attempts are kept and classed "changed", and in-progress resumes go to recovery.

## MAINT-2026-12-25-FB01-S28-PPE — s28 PPE family: Q5 doffing protocol, Q33 CDC Example 1 (2 records, 7 ops, keys unchanged); Q40 held

**Source:** Astra 6.3 Pro independent adjudication of s28 (sha256 0081832d…cb26), section 4. Luke (2026-12-25 02:32Z) asked for this as a bounded draft, holding Q40 if it can't be repaired without a giveaway.

**Base and producer:** #218 head `198e93660f3923b4b0f3a4cf2cbce8edfb36a1cc`. Producer is Claude. Astra's EN/ZH is used verbatim; the one Claude-written string is marked. A non-Claude exact-head review is required.

- **Q5 `gpt_fresh_2026_06_22_sic_04`** (ordered_response; key A,B,C,D,E,F):
  - The stem now states the unit protocol instead of an unseen "posted doffing sequence": gloves and gown removed separately, and hand hygiene right after the gown and before face protection.
  - Option A text and the correct rationale are rewritten; the rationale notes that other approved protocols differ.
  - Sources: CDC PPE sequence poster; PHAC Routine Practices, Appendix X.
- **Q33 `trad_batchB_18`** (MC; key C):
  - The stem now names CDC Example 1.
  - The A feedback no longer contradicts key C.
  - The correct rationale is rewritten.
  - The strategy no longer gives the alphabetical G-G-G-M mnemonic as universal **(Claude text)**.
- **Q40 `gpt_deepen_2026_06_22_sic_05`: HELD, unchanged.** Astra's candidate stem still supplies gloves → gown ("ungloved hands"), gown → face protection, and the hand-hygiene placement, and option F self-identifies as last. Only shield vs mask remains to reconstruct, and the result would duplicate the revised Q5. It needs an owner construct decision.

**Unchanged:** all keys, all option IDs and their order. No grader, renderer or schema change.

**Patches:** [gpt](scripts/patches/2026-12-25-fb01-s28-ppe-gpt.ts) (3 ops) and [gemini](scripts/patches/2026-12-25-fb01-s28-ppe-gemini.ts) (4 ops), generated against `198e9366`.

**Evidence** is in `docs/evidence/MAINT-2026-12-25-FB01-S28-PPE/`. The history check is ALL PASS, exhaustive on both items: 720 and 4 response sets.

### R2 (2026-12-25), on the Workasaurus return at `991b4359` (WORKASAURUS-PR222-REVIEW-2026-12-25.md, sha256 a82a8239…582c)
Q33 was accepted, and the Q40 hold was confirmed. Q5 option A feedback now uses the reviewer's exact EN/ZH: "Avoid touching the contaminated outside of the gloves with bare skin. When removing the second glove, slide ungloved fingers under its cuff and peel it off inside out." The source is CDC Isolation Precautions Appendix A, PPE removal figure. No other field changed.

Patch: [gpt r2](scripts/patches/2026-12-25-fb01-s28-ppe-r2-gpt.ts), 1 op, generated against `991b4359`. History check vs `198e9366` is ALL PASS: 720 + 4 exhaustive response sets.

## MAINT-2026-12-25-FB01-S31-FEEDBACK — s31 linked-feedback and language group: Q1, Q25, Q31, Q20, Q49, Q59 (6 records, 19 ops, keys unchanged)

**Source:** Astra 6.3 Pro independent adjudication of s31, ASTRA-PRO-S31-INDEPENDENT-ADJUDICATION-2026-12-25.md (52,263 B, sha256 336cffaf…8664). Decisions A1, A3, A4, A6, A7 and A8 are REPAIR. Luke authorized bounded, key-preserving drafts (2026-12-25 04:00Z). No merge.

**Base and producer:** main `8c0fbdda083ca6538841fa3cf7ba3d4ed613bc52`. The producer is Claude. Astra's EN/ZH text is used verbatim, using its corrected stored IDs. Strings written by Claude are marked **(Claude text)**. This needs a non-Claude review of the exact head.

- **Q1 `trad_batchD_02`** (SATA; key A, B, E):
  - Stored option A uses Astra's mechanical minimum: "control range 25–35 seconds" / 对照范围.
  - Astra's preferred clinical repair (a facility target of 60–80 seconds and a baseline hematocrit) needs additional owner scope, so it is **not applied**.
- **Q25 `gemini_jun05_a_sata_bowel_elimination_20`** (SATA; key A, B, D, E):
  - From Astra verbatim: stored C (still unkeyed) now reads "without consulting a healthcare professional"; C feedback allows an individualized stimulant-laxative plan; option A now reads "according to individual needs and any prescribed restrictions"; E feedback replaces the untranslated "and".
  - The correct rationale drops the universal 2–3 L target and the "contraindicated" claim **(Claude text)**.
  - Sources: AGA–ACG CIC guideline 2023; NIDDK.
- **Q31 `trad_pa_01`** (SATA; key A, B, E):
  - From Astra verbatim: D feedback and the matching rationale sentence now say clients are "clinically euvolemic". The strategy replaces the "everything diluted / everything concentrated" mnemonic.
  - Source: European hyponatraemia CPG.
- **Q20 `gemini_gap_hl_hipaa_03`** (highlight; key s2, s4, s5):
  - From Astra verbatim: segments s2 and s5 (s5 now states the client's explicit objection), the correct rationale (internal (sN) codes removed), and s4 and s5 feedback.
  - s2 feedback and strategy are aligned to reasonable safeguards and disclosure authority **(Claude text)**.
  - The PHI glossary definition no longer states a blanket rule against disclosure without authorization **(Claude text)**.
  - Sources: HHS incidental-disclosure and disposal guidance; 45 CFR 164.510(b).
- **Q49 `gemini_hpm_ngn_2026_06_22_q7`** (ordering; key A–E): the strategy no longer calls the 5 As "alphabetical" (Astra verbatim). Source: AHRQ 5 As.
- **Q59 `gen_psi_batch1_7`** (cloze; key 1.o1, 2.o1):
  - Only the ZH text of distractor dropdown 1 o3 changes, to 快感缺失.
  - The classification in dropdown 2 is **HELD** per Astra, pending an owner construct decision.

**Unchanged:** all keys, all option, segment and dropdown IDs, and their order. No grader, renderer or schema change.

**Patch:** [gemini](scripts/patches/2026-12-25-fb01-s31-feedback-gemini.ts), 19 ops.

**Evidence:** `docs/evidence/MAINT-2026-12-25-FB01-S31-FEEDBACK/`. The history check is ALL PASS.

**R2 (MAINT-2026-12-25-FB01-S31-FEEDBACK).** Workasaurus reviewed r1 `fa4fcde8fd5d55cde6f2d8612a1c68bb64d92d56` at its exact head, independently. Receipt: `WORKASAURUS-PR223-226-REVIEW-2026-12-25.md`, sha256 `f66e5692dff865db02b5a6ee4aea7e7bed23897838af1404b6dd490586039151`.

- **Accepted:** Q31, Q49 and Q59 (translation only). Q1 is accepted as a terminology change only; the preferred therapeutic-target and Hct-baseline repair is still an explicit owner hold.
- **Returned:** two fields. R2 applies the reviewer's exact EN/ZH to both:
  - **Q25 `gemini_jun05_a_sata_bowel_elimination_20`, strategy.** The old line said to avoid any option suggesting daily stimulant dependence, which contradicted the individualized-treatment wording. It now says daily stimulant laxatives belong only in an individualized treatment plan and are not automatically recommended. Source: AGA–ACG CIC guideline.
  - **Q20 `gemini_gap_hl_hipaa_03`, visible segment s4.** It now reads "a paper medication list containing a client's name", so the identifiable-information premise the feedback relies on is shown to the learner. Source: HHS disposal FAQ.
- **Unchanged:** s4 keeps its ID, its selectable flag and its keyed status (key s2, s4, s5).
- **Patch:** [gemini r2](scripts/patches/2026-12-25-fb01-s31-feedback-r2-gemini.ts), 2 ops, generated against r1.
- **History check (`history-check-r2.txt`):** ALL PASS, 31/31 and 31/31 exhaustive.
- **Captures:** `cap-r2-q25-*` and `cap-r2-q20-*`.
- **Remaining:** this still needs Luke's clearance and a fresh integrated union before any merge.

## MAINT-2026-12-25-FB01-S31-BOWTIE — s31 emergency bowties: Q52 adrenal crisis, Q45 postpartum severe hypertension (2 records, 14 ops, keys unchanged)

**Source:** Astra 6.3 Pro s31 adjudication (sha256 336cffaf…8664), decisions C5 and C4 (REPAIR). Luke authorized bounded drafts on 2026-12-25 04:00Z and gave Q52's concurrent symptomatic hypoglycemia as the priority. No merge.

**Base and producer:** main `8c0fbdda083ca6538841fa3cf7ba3d4ed613bc52`. Claude produced this; Astra's EN/ZH is used verbatim, and **(Claude text)** marks the rest. A non-Claude review of the exact head is required.

- **Q52 `gpt_deepen_2026_06_23_bow_08`** (key `q08_c_addisonian`, `q08_a_fluids` + `q08_a_hydrocortisone`, `q08_p_bp_glucose` + `q08_p_na_k`):
  - **Stem:** the "item protocol" answer rule is replaced. The team is now already giving IV dextrose for the hypoglycemia and evaluating the hyperkalemia, and the learner picks two *additional* actions. All observations and labs are unchanged.
  - **Astra verbatim:** the correct rationale (adrenal crisis; concurrent hypoglycemia and hyperkalemia treatment), the `q08_p_bp_glucose` token (orthostatic symptoms replaced by mental status), and the insulin-infusion feedback (insulin with glucose under protocol vs indiscriminate infusion).
  - **(Claude text):** the condition, fluid, BP/glucose parameter and T3/T4 feedback no longer refer to "the stem's rule/protocol".
  - **Sources:** Endocrine Society PAI guideline Table 3; UK Kidney Association hyperkalaemia guideline.
- **Q45 `gpt_format10a_postpartum_preeclampsia_severe_features`** (key q4c1, q4a1 + q4a2, q4p1 + q4p2):
  - **Astra verbatim:** the stem task sentence no longer names the "maternal severe-hypertension pathway"; tokens q4a1 (obstetric emergency response + rapid-acting antihypertensive) and q4a2 (seizure precautions + magnesium sulfate) drop the "pathway" echo; the correct rationale gains the hypoxemia/respiratory-support sentence.
  - **(Claude text):** q4a1 and q4a2 feedback aligned.
  - **No clinical numbers changed.**
  - **Sources:** AIM postpartum severe hypertension guide 2026; ACOG CO 767.

**Unchanged:** all keys, token IDs and order. No grader, renderer or schema change.

**Patch:** [gpt](scripts/patches/2026-12-25-fb01-s31-bowtie-gpt.ts), 14 ops.

**Evidence** is in `docs/evidence/MAINT-2026-12-25-FB01-S31-BOWTIE/`. The history check passes on all 900 + 500 exhaustive response sets.

## MAINT-2026-12-25-FB01-S31-CUES — s31 cue removal: Q18 IV potassium, Q28 OSA, Q29 metformin/contrast (3 records, 16 ops, keys unchanged)

**Source:** Astra 6.3 Pro s31 adjudication (sha256 336cffaf…8664), decisions C1–C3, all REPAIR. Luke authorized bounded drafts at 2026-12-25 04:00Z. No merge is authorized.

**Base and producer:** main `8c0fbdda083ca6538841fa3cf7ba3d4ed613bc52`. Claude produced this. Astra's EN/ZH is used verbatim; text marked **(Claude text)** is Claude's. A non-Claude review of the exact head is required.

- **Q18 `gemini_ppt_ngn_2026_06_22_q2`** (key `cond_extravasation`; `act_pump` + `act_verify_patency`; `param_site` + `param_ecg`)
  - **Astra verbatim:**
    - The stem no longer names the pump or ECG monitoring. It states that the rate was verified against the unit's protocol.
    - Condition prompt: "Most relevant risk listed" / "所列风险中最相关的一项".
    - `act_filter` feedback: filter use depends on the formulation and policy.
    - `act_verify_patency` feedback.
  - **(Claude text):** the correct rationale. It drops the blanket "filters are not required" claim and keeps controlled-rate administration, ECG and repeat K⁺ checks, site surveillance and the IV-push prohibition.
  - **Source:** DailyMed concentrated KCl label.
- **Q28 `gpt_deepen_2026_06_23_bcc_08`** (key `bcc08_cond_osa`; `act_cpap` + `act_position`; `param_oxygen` + `param_daytime`)
  - **Astra verbatim:**
    - The order-set sentence is replaced by a sleep-study sentence (airflow pauses despite respiratory effort) and the statement that a nighttime respiratory treatment is prescribed. Symptoms, BMI, BP and SpO₂ are unchanged.
    - `bcc08_act_cpap` feedback.
    - `bcc08_param_daytime` token: "tolerance of the prescribed treatment".
  - **(Claude text):** `bcc08_param_daytime` feedback, aligned to the new token.
  - **Sources:** AASM PAP guideline; NHLBI.
- **Q29 `gpt_deepen_2026_06_22_bow_10`** (key `action` → a1, `parameter` → p1)
  - **Astra verbatim:**
    - The stem gives a stable eGFR of 50 and no AKI, IV iodinated contrast today, and states that the unit follows FDA-approved metformin labeling.
    - Option a1: "withhold the scheduled metformin dose".
    - The correct rationale (withhold at or before contrast; reassess eGFR at 48 h).
    - The strategy.
  - **(Claude text):** a1–a3 feedback. The stale stem-protocol references are removed, as Astra directed.
  - **Source:** metformin PI §2.5. ACR 2026 differs, which is why the stem names the governing standard.

**Unchanged:** all keys, token and option IDs, and the order of options. No change to the grader, renderer or schema.

**Patches:**
- [gemini](scripts/patches/2026-12-25-fb01-s31-cues-gemini.ts), 5 ops
- [gpt](scripts/patches/2026-12-25-fb01-s31-cues-gpt.ts), 11 ops

**Evidence:** `docs/evidence/MAINT-2026-12-25-FB01-S31-CUES/`. The history check is ALL PASS on exhaustive response sets.

## MAINT-2026-12-25-FB01-S31-TRIAGE — s31 ESI triage Q16 and lisinopril Q14 (2 records, 11 ops, keys unchanged)

**Source:** Astra 6.3 Pro s31 adjudication (sha256 336cffaf…8664), decisions B1 + A2 (Q16) and B3 (Q14), both REPAIR with no rekey. Luke authorized bounded drafts at 2026-12-25 04:00Z. This entry does not authorize a merge.

**Producer:** Claude, on base main `8c0fbdda083ca6538841fa3cf7ba3d4ed613bc52`. Astra's EN/ZH is used verbatim; **(Claude text)** marks Claude's own wording. Needs a non-Claude exact-head review.

- **Q16 `gemini_c9_02`** (key A,C,D; option IDs and order unchanged)
  - **Astra verbatim:**
    - Stem: "triaged at ESI Level 1 or Level 2 based on the findings provided". This separates the two levels instead of conflating them as "immediate intervention".
    - Option E is replaced. The hip fracture with 8/10 pain, for which ESI 2 is defensible, becomes ENA Table 5-2's ESI 3 example: unilateral leg pain after travel, normal vital signs, labs and ultrasound anticipated.
    - E feedback.
    - Option B is replaced. Postprandial epigastric pain, which can be an anginal equivalent, becomes a minor abrasion with controlled bleeding.
    - Correct rationale: the 高敏锐度 mistranslation is removed, and the claim that every keyed client is ESI 2 is dropped.
  - **(Claude text):**
    - B feedback: ESI 4 or 5.
    - D feedback: emphasizes work of breathing and rapid deterioration, and notes ESI 1 when immediate lifesaving intervention is needed.
- **Q14 `trad_ppt_22`** (key A,B,D; option IDs and order unchanged)
  - **Astra verbatim:**
    - Stem: "characteristic adverse effects of lisinopril", replacing "report", which made E arguable.
    - B feedback: stop and seek emergency care.
    - E feedback: rapid weight gain warrants assessment but is not a direct lisinopril effect.
    - Strategy: ACE inhibitors raise K⁺. This replaces the misleading symptom-vs-lab contrast.
  - **Sources:** lisinopril PI; AHA heart-failure warning signs.

**Unchanged:** all keys. No grader, renderer or schema change.

**Patch:** [gemini](scripts/patches/2026-12-25-fb01-s31-triage-gemini.ts), 11 ops.

**Evidence:** `docs/evidence/MAINT-2026-12-25-FB01-S31-TRIAGE/`. History check ALL PASS (31 + 31 exhaustive response sets).

## MAINT-2026-12-25-FB01-S31-CAPNOGRAM — s31 Q41 esophageal-intubation capnogram: bedside giveaways removed, distractor strengthened (1 record, 11 ops, key unchanged)

**Source:** Astra 6.3 Pro s31 adjudication (sha256 336cffaf…8664), decisions C6 + A5, REPAIR. Luke authorized bounded drafts on 2026-12-25 04:00Z, with Q41 drafted only if a combined visual-necessity check holds. That check holds; see `VISUAL-NECESSITY-CHECK.md`. No merge.

**Base:** main `8c0fbdda083ca6538841fa3cf7ba3d4ed613bc52`. **Producer:** Claude. Astra's EN/ZH is used verbatim except where marked **(Claude text)**. A non-Claude exact-head review is required, including of the necessity check.

- **`cap_gpt_2026_07_02_t01_002`** (key A,B,E; option IDs, order and the flat capnography payload are unchanged).
- **Astra verbatim:**
  - **Stem.** It now describes an adult with a pulse, straightforward mask ventilation, a functioning capnograph and no leak. The three bedside giveaways are gone: no chest rise, epigastric gurgling and absent breath sounds.
  - **Stored C.** It now reads "Continue ventilating through the tube while checking its depth and securing it". This replaces the condensation-confirms-placement strawman.
  - **Correct rationale.** It follows the PUMA consensus order: exclude an equipment fault, remove the tube, rescue with bag-mask and 100% O₂, then prepare another attempt. This also fixes the old ordering contradiction.
  - **Feedback for B, C and D.** "bag-mask" and "esophageal ventilation" are translated in ZH.
  - **Strategy.**
  - **Glossary defZh** for endotracheal and esophageal intubation. Untranslated English words are removed.
- **(Claude text):** `meta.stem_disambiguators` and `meta.visual_justification`, rewritten to match the new stem as Astra directed.
- **Not changed:** A and E feedback.
- **Sources:** PUMA airway consensus (Anaesthesia 2022); AHA 2025 ALS.

**Unchanged:** key, visual payload, renderer, grader and schema.

**Patch:** [gpt](scripts/patches/2026-12-25-fb01-s31-capnogram-gpt.ts), 11 ops.

**Evidence:** `docs/evidence/MAINT-2026-12-25-FB01-S31-CAPNOGRAM/`.

## MAINT-2026-12-25-FB01-S26-SAFETY — s26 safety group: Q12 insulin/potassium, Q57 shingles, Q1 hypoglycemia, Q5 digoxin, Q16 apixaban, Q48 RRT (6 records, 13 ops, keys unchanged)

**Source:** Astra Pro independent s26 adjudication (ASTRA-PRO-S26-INDEPENDENT-ADJUDICATION-2026-12-25.md, sha256 ff25364d…f6f7), items R1, R2, R7, R8.1–R8.3 and M2. Luke (2026-12-25 07:43Z) allowed separate bounded draft PRs for independent-review-supported, key-preserving safety and routine edits while s27 runs; no merge or deploy.

**Base and producer:** main `1b6bef19c346fb70b35d770e7f41b85a3682b3b8`. Producer is Claude. Every string is Pro's exact EN/ZH; there is no Claude text in this entry. A non-Claude exact-head review is required.

- **Q12 `gpt_u6_matrix_cloze_2026_06_09_matrix_potassium_shift_insulin_15`** (R1; matrix r1→c2, r2→c1, r3→c2, r4→c1, r5→c2): r1 and r5 feedback now say notify, hold per the IV insulin protocol, replace and recheck K before resuming; rationale and strategy replaced. The severe-hyperglycemia scope is kept; the DKA-specific stem is an owner option and is not used.
- **Q57 `gap_50_sic_03`** (R2; r1→c1, r2→c4, r3→c2, r4→c3): strategy now follows CDC Appendix A for localized vs disseminated or immunocompromised zoster.
- **Q1 `gpt_deepen_2026_06_22_b_pharm_05`** (R7; b1 = 15, tolerance 0, acceptable list unchanged): the stem no longer states the protocol interval; rationale, b1 feedback and strategy now teach the 15–15 rule.
- **Q5 `gemini_d2_digoxin_02`** (R8.1; key C): stored B (magnesium) feedback says 1.8 mg/dL is within common adult reference intervals.
- **Q16 `gpt_pharm_easy_medium_2026_06_21_b_highlight_apixaban_bleeding_rec_07`** (R8.2; key s3, s4, s5): s3 feedback no longer says "chronic".
- **Q48 `gpt_deepen_2026_06_22_b_moc1_01`** (R8.3 + M2; bowtie key unchanged): c_rrt_postop_bleeding feedback names the three stated criteria met; p_dressing_bleeding EN "load-bearing cue" → "key cue".

**Unchanged:** all keys, IDs and their order; acceptable-answer lists; categories and topics. No grader, renderer or schema change.

**Patches:** [gpt](scripts/patches/2026-12-25-fb01-s26-safety-gpt.ts) (11 ops) and [gemini](scripts/patches/2026-12-25-fb01-s26-safety-gemini.ts) (2 ops), generated against `1b6bef19`.

**Evidence:** `docs/evidence/MAINT-2026-12-25-FB01-S26-SAFETY/`. History check ALL PASS, exhaustive on every record (32, 256, 15 FIB probes, 4, 31, 450). Only Q1's fingerprint changes (stem), so its saved attempts are kept and classed "changed".

## MAINT-2026-12-25-FB01-S26-CONSTRUCT — s26 construct group: Q44 fetal bradycardia, Q45 febrile neutropenia, Q61 colorectal screening, Q46 insulin teaching (4 records, 17 ops, keys unchanged)

**Source:** Astra Pro independent s26 adjudication (sha256 ff25364d…f6f7), items C2, C3, C5 and C8. Luke (2026-12-25 07:43Z) allowed separate bounded draft PRs while s27 runs; no merge or deploy.

**Base and producer:** main `1b6bef19c346fb70b35d770e7f41b85a3682b3b8`. Producer is Claude. Pro's exact EN/ZH is used where Pro supplied it; the strings marked **(Claude text)** are linked-field reconciliations Pro asked for without exact wording. A non-Claude exact-head review is required.

- **Q44 `gpt_balance6a_2026_07_16_hl_intrapartum_fetal_monitoring_15`** (C2; key q15_s_help, q15_s_event, q15_s_stop, q15_s_position, q15_s_prepare):
  - Stem: NICE is expanded and the 3-minute threshold sentence is replaced with Pro's source phrase. The closing "this pathway"/该流程 becomes "this guidance"/该指导 **(Claude text, antecedent fix)**.
  - Keyed q15_s_prepare now says begin preparing for urgent birth at 3 minutes (NICE NG229 §1.5.9), no longer conditional on persistence.
  - Distractor q15_s_auto now says operative delivery solely because 3 minutes was reached.
  - q15_s_stop and q15_s_prepare feedback and the rationale are Pro's; q15_s_auto feedback **(Claude text)** explains expediting as a separate decision. Strategy kept.
- **Q45 `gpt_u6_matrix_cloze_2026_06_09_cloze_febrile_neutropenia_10`** (C3; 1→o1, 2→o1, 3→o1): cloze frame, dropdown 2 o1 and dropdown 3 o1 are Pro's. The rationale and dropdown 2/3 feedback **(Claude text)** drop the universal protective-isolation claim and the "if it does not delay" cue.
- **Q61 `mc_colonoscopy_screening_009`** (C5; key D): stored A becomes "Wait until age 60…" with Pro's feedback (USPSTF age 45).
- **Q46 `gemini_d2_insulin_04`** (C8; key A, C, D, E): stem widened to safe insulin therapy and related self-care. Nothing else changed.

**Unchanged:** all keys, IDs and their order. No grader, renderer or schema change.

**Patches:** [gpt](scripts/patches/2026-12-25-fb01-s26-construct-gpt.ts) (16 ops) and [gemini](scripts/patches/2026-12-25-fb01-s26-construct-gemini.ts) (1 op), generated against `1b6bef19`.

**Evidence:** `docs/evidence/MAINT-2026-12-25-FB01-S26-CONSTRUCT/`. History check ALL PASS, exhaustive (255, 27, 4, 31). All 4 fingerprints change, so saved attempts are kept and classed "changed".

**R2 (2026-12-25, Q45 only):** Workasaurus/Astra exact-head review of `babeb3ec` returned Q45 (reviewer corrects its own earlier ZH). Two ZH ops with the reviewer's exact text: `clozeStem.zh` = "该患者当前最主要的紧急风险是{{1}}。护士应预计需要{{2}}。同时，{{3}}。" and dropdown 2 `o1.zh` = "在首次给予经验性广谱抗生素前及时从适当部位采集血培养标本，但不得因此延误抗生素治疗". [R2 patch](scripts/patches/2026-12-25-fb01-s26-construct-r2-gpt.ts). English and all other fields/records unchanged. History check ALL PASS (27/27); fingerprint now `fnv1a64-v1:044fb7ea02a15d4f`.

## MAINT-2026-12-25-FB01-S26-LANGUAGE — s26 wording and ZH group: Q3, Q41, Q9, Q22, Q36, Q47, Q50, Q58 (8 records, 10 ops, keys unchanged)

**Source:** Astra Pro independent s26 adjudication (sha256 ff25364d…f6f7), items M1, M4, M7, M8, M11, M12, M13 and M14. M2 travels with Q48 in MAINT-2026-12-25-FB01-S26-SAFETY. M3, M5, M6, M9 and M10 stay held with their constructs.

**Base and producer:** main `1b6bef19c346fb70b35d770e7f41b85a3682b3b8`. Producer is Claude. Every string is Pro's exact wording; there is no Claude text. A non-Claude exact-head review is required.

- **Q3 `gpt_balance5_2026_07_16_bt_perioperative_care_17`** (M1): action token q17_a1 EN/ZH and q17_c3 feedback EN/ZH. The token drops Pro's closing period/。 so it matches the sibling tokens, none of which end in punctuation; a period on one keyed token would be a cue.
- **Q41 `gpt_u3_labtrend_2026_06_09_b_fib_creatinine_increase_10`** (M4): EN "receiving IV contrast" → "who received IV contrast". ZH kept. U9 legend issue is separate.
- **Q9 `gpt_canonical_cloze_mania_safety_115`** (M7): dropdown 1 feedback ZH.
- **Q22 `gen_bcc_batch1_2`** (M8): strategy EN/ZH names whole grains, legumes, fruits and vegetables.
- **Q36 `gemini_d8_07`** (M11): rationale ZH taping sentence.
- **Q47 `easy_med_safety_01`** (M12): stem ZH 给药.
- **Q50 `gemini_p8_03`** (M13): stem ZH 执业实用护士（LPN） and stored B ZH.
- **Q58 `gpt_canonical_sata_preeclampsia_031`** (M14): C feedback ZH 下垂性踝部水肿. Option C itself unchanged.

**Unchanged:** all keys, IDs and their order; numeric value, tolerance and acceptable list on Q41. No grader, renderer or schema change.

**Patches:** [gpt](scripts/patches/2026-12-25-fb01-s26-language-gpt.ts) (4 ops), [gemini](scripts/patches/2026-12-25-fb01-s26-language-gemini.ts) (5 ops) and [lab](scripts/patches/2026-12-25-fb01-s26-language-lab.ts) (1 op), generated against `1b6bef19`.

**Evidence:** `docs/evidence/MAINT-2026-12-25-FB01-S26-LANGUAGE/`. History check ALL PASS, exhaustive on every record. Fingerprints change for Q3, Q41, Q47 and Q50 (token or stem text).
