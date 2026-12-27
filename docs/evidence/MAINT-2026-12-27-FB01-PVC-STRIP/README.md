# MAINT-2026-12-27-FB01-PVC-STRIP

Held item **s26 Q40 ekg_b4_mc_02** (Luke 2026-12-27, disposition #9): "draw a new strip … and make any other amendments. Harder question is fine as long as it's fair." Fix the U6 renderer timing (2–3 clearly early PVCs), remove the PVC name from the stem and caption so the strip must be read, keep the potassium key; the fix also corrects opus26_case_refeeding_syndrome_01. Base `604054b50c32ad17529adc5f7d6183faaca1160a`. Producer: Claude. Needs a non-Claude review (renderer, visual certification and the new item wording) and Luke's merge clearance.

## Commits (renderer and content split, as the parity tool requires)
1. `rhythm_strip` renderer: PVC timing fix plus optional `ectopicCount` (admitted in `src/allowedKeys.ts` by a follow-up commit) (pvc only, integer 1–3, default 1), validation codes, selfCheck timing gates, fixtures, unit tests, schema doc.
2. Parity rebaseline, **renderer cause**: exactly the 3 pvc strips changed (ekg_b4_mc_01, ekg_b4_mc_02, refeeding q3); 189 unchanged. `contact-sheet-renderer.png` (before/after pairs).
3. Bank patch: ekg_b4_mc_02 (visual ectopicCount 2 + neutral caption, stem, rationale.correct, strategy); refeeding q3 visual ectopicCount 2 (spec only, no text).
4. Parity rebaseline, **content cause**: exactly those 2 strips; 190 unchanged. `contact-sheet-content.png`.

## Renderer defect fixed
- Old: one ectopic beat at the strip midpoint, with nearby sinus beats deleted. Depending on rate it fell on or after the expected sinus time (refeeding at 64 bpm: R-R before it 1.31 s against a sinus R-R of 0.94 s, so it was *late*), with no true compensatory pause.
- Old: sinus beats in pvc strips took the PVC QRS default (0.16 s), so the "normal" beats were wide too (ekg_b4_mc_01, ekg_b4_mc_02). The refeeding spec's `qrsSec: 0.08` made its PVC narrow.
- New: each PVC replaces one sinus slot, fires at 60% of the sinus R-R after the preceding sinus beat, has a fixed wide QRS (0.16 s) with a discordant T, and the next sinus beat stays on schedule (full compensatory pause). Sinus beats keep `qrsSec ?? 0.08`. PVCs are isolated and spread across the strip.
- r1 put the count/timing gate in `selfCheck`; r2 moved it into the kind validator (see below).

## For the reviewer
- **New wording (Claude):** ekg_b4_mc_02 stem, rationale.correct, testTakingStrategy, caption ("Lead II telemetry strip"). The stem no longer names PVCs or "6 per minute"; the learner must read two early, wide complexes to reach potassium. Options, key D and per-option feedback unchanged.
- ekg_b4_mc_01 (identify-the-rhythm item) keeps one PVC (default); its strip is redrawn by the renderer fix only. Its caption "Sinus rhythm with ectopic beat" is unchanged (not in Luke's scope; possible cue, flagged only).
- Refeeding q3 (Claude-produced case): spec-only change so the strip shows the "new PVCs" (plural) that **option A** names (the Q3 stem does not name them). No text change.
- **Schema note:** `ectopicCount` is a new optional field on an existing kind, documented in NCLEX-Question-Schema.md, with no schema-version floor (like the other optional rhythm fields). Please confirm that's acceptable.
- Visual certification: the parity receipts mark `certificationRequired`; both contact sheets are in this folder.

## Evidence
- `field-delta-check.txt` / `field-delta.json`: 2 records, 10 leaves; no key, answer-ID or type change; ID order unchanged.
- `history-check.txt`: 43 passing assertions plus the final ALL PASS line, r2 case-aware checker (production `getCorrectAnswer`, recursive part keys/order, per-part exhaustive scoring). The r1 log ended with `Error: no canonical answer for case_study` after 16 PASS lines; the earlier "all PASS (16)" claim was wrong.
- `npm run test-visuals` passes after the rebaselines. Local full gate GATE_RC=0.
- Pre-existing, not from this PR: `npm run test:rhythm-strip-audit` already fails at base 604054b (expects 44 rows, finds 40, after earlier strip removals). It isn't in the gate; left alone.

## r2 (Astra Pro RETURN at 0c105f5: R1–R4)
Renderer, tests and evidence only. No bank change; the three accepted strips, keys and text are unchanged; promoted parity unchanged (192/192 snapshots match).
- **R1 feasible three-PVC layouts.** `pvcSlotIndexes` keeps the even-spread greedy pick whenever it succeeds (so every promoted strip renders byte-identically) and otherwise searches every non-adjacent set for the one nearest the even-spread targets. 75/6/3 now renders PVCs at 1.230, 2.830 and 4.430 s; 70/6/3 is still rejected. Test: exhaustive over rates 20–120, durations 3–12 s, counts 1–3 against an independent feasibility count: 0 false rejections, 0 false accepts.
- **R2 morphology.** `rateBpm` ≤ 120 on PVC strips (`pvc_rate_unsupported`; the sampled checks below fail from 124 bpm and a few rates near 200 pass only by coincidental overlap, so the ceiling is explicit). Underlying sinus `qrsSec` ≤ 0.10 s (`pvc_sinus_qrs_not_narrow`). The validator samples the drawn trace (`traceMvAt`, the same sum the renderer draws): PVC T ≤ −0.10 mV (`pvc_discordant_t_lost`), next sinus P ≥ 0.08 mV (`pvc_next_p_obscured`), preceding sinus T ≥ 0.15 mV (`pvc_on_preceding_t`). Rhythm-strip tests read the SVG polyline for the three promoted specs and 75/6/3: R > 0.8 mV, T < −0.1 mV, no rise ≥ 0.03 mV between the preceding T and the PVC QRS (no P), next P > 0.08 mV, preceding T > 0.15 mV. 300/3/1 and 168/6/1 are rejected.
- **R3 carriers.** The PVC checks now run in `validateRhythmStrip`, which `validateVisual` applies to question visuals, rationale visuals, case exhibits and stage exhibits; `selfCheck` is a no-op for PVC strips. `rhythm: "pvc"` with a `pacer` is rejected (`pvc_pacer_unsupported`); pacer checks for other rhythms are unchanged. Tests inject the impossible 70/6/3 spec (and 20 bpm/3 s) into each carrier, including full `validateBankObject` runs on copies of the hard-cases and visual banks.
- **R4 history evidence.** `history-check.ts` r2 (shared with the other r2 PRs): production `getCorrectAnswer`, case-aware partial answers, recursive key/order checks and per-part exhaustive scoring. Output: 43 passing assertions plus ALL PASS. MC01 fingerprint unchanged; Q40 and the refeeding case changed, completed entries classed "changed", stored scores kept, resumes recover, every response set scores identically old vs new.
- Optional Q40 rationale refinement: not applied (accepted wording kept).
- Gates: every Promotion Gate workflow step run locally (build, topic population/license/vocabulary + export drift, test-visuals, audit, validate-sweep, non-mcq-bias, schema-bank, flowsheet-gate, structured-measurements + applicator, numeric-fib, coverage-report, numeric-unit-labels, census:check, decisions-format, conform:decisions) plus tsc, strict validate-bank on all 13 banks and 8 extra suites: all pass. (r1 local gate omitted several workflow steps; this run does not.)

## r3 (Astra R2 return on ccc0d76; R3/R4 closed)

- **R1 end margin.** `pvcSlotIndexes` now compares `slotSec + rrSec <= durationSec - PVC_END_MARGIN_SEC + 1e-9`. At 100 bpm the last eligible slot accumulates to 3.1500000000000004 against a 3.15 limit, which wrongly rejected 100/3.35/2 and 100/4.55/3. Both now pass; 3.34/2 and 4.54/3 still reject. New centisecond sweep (integer-ms reference, 3.00–8.00 s) has 0 mismatches.
- **R2 preceding T.** `pvc_on_preceding_t` now also fires when the preceding sinus T center is not before the PVC QRS onset (`before.tSec >= pvc.rSec - pvc.qrsSec / 2`), not only on low sampled amplitude. 120 bpm QT 0.52 and 0.70 now reject. A rate/QT sweep checks every accepted strip keeps that T before the QRS and drawn upright (> 0.15 mV).
- No bank, key, fingerprint or snapshot change: promoted parity 192/192 without rebaselining; the three promoted strips render byte-identically to r2.
- Count cleanup: the history receipt is 43 passing assertions plus the final ALL PASS line (README said 44; the PR body's old "16" is withdrawn).
