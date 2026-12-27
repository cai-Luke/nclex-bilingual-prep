# MAINT-2026-12-27-FB01-CUE-REST

Held item **#16, cue rule** (Luke 2026-12-27): "a stem may give numbers the learner can't know, not the tested actions or their order." Luke's approval covers held-queue **A5, A6 and B1**; these had no reviewer wording, so **all text here is new (Claude)**. Luke asked that these be "checked one at a time with non-Claude review": please rule on each record separately; any one can be dropped from the PR without affecting the others. Base `604054b50c32ad17529adc5f7d6183faaca1160a`. Keys, IDs and scoring unchanged.

| Item | Record | Cue | Change |
|---|---|---|---|
| A6 / s29 Q39 | gemini_b7_10 | keyed option said "suspected perforation"; other options plainly unsafe | B → "notify … of the change in the client's condition"; D (cancel surgery) → plausible trap "document the pain relief and continue routine monitoring"; rationale, B/D/A feedback, strategy |
| A6 / s29 Q17 | gpt_u6_matrix_cloze_…_theophylline_toxicity_16 | unrelated distractors gave away all three blanks | six distractors replaced with plausible ones; feedback explains them |
| A6 / s29 Q25 | gpt_format15_transfusion_anaphylaxis_cues_highlight | "respiratory or cardiovascular" restriction named the keyed segments | stem drops the restriction (ZH 严重过敏反应 already fixed earlier) |
| A5 / s21 Q52 | gpt_stroke_…_warfarin_01_bowtie | "nicardipine is being titrated to the … systolic BP target" echoed a keyed action and parameter | last sentence → "The client is intubated, and emergency medication orders are in place." (keeps an order basis, as Astra did for s30 Q38) |
| B1 / s22 Q23 | gpt_case_gbs_respiratory_compromise_01_bowtie | stem said "confirmed Guillain-Barré syndrome" (the condition slot) | diagnosis replaced by its findings: ascending symmetric weakness over 5 days, areflexia, 2 weeks after Campylobacter enteritis |

## For the reviewer
- B1: Pro earlier suggested a fuller assessment redesign; this is the minimal version under Luke's rule. Please check the condition is still clearly inferable over myasthenic crisis and transverse myelitis.
- A5: confirm the keyed actions (q15 neuro checks; titrate nicardipine per order to the prescribed target) still read as fair with only "emergency medication orders are in place".
- s29 Q17: check that none of the new distractors is defensible (e.g. allergy to the antibiotic).

## Evidence
- `field-delta-check.txt` / `field-delta.json`: 5 records; no key, answer-ID or type change.
- `history-check.txt`: all PASS.
- Local full gate GATE_RC=0.

## r2 (Astra Pro RETURN at b943262)
Q39 appendicitis and Q25 transfusion anaphylaxis were accepted at b943262 and are untouched. Patches `2026-12-27-fb01-cue-rest-r2-{gpt,hard-cases}.ts` (1 + 7 ops; generator `gen12r2.py`). Every value is the reviewer's exact EN/ZH. IDs, keys, token order and maxima unchanged.
- **S29 Q17 theophylline** (required): D1 feedback (refId 1). The antibiotic is unspecified, and the allergy exclusion no longer says a reaction must bring rash or airway symptoms.
- **S21 Q52 post-thrombectomy hemorrhage** (required): stem now gives the first-2-hour window, initial alertness, persistent hypertension and the actual IV nicardipine order (individualized goal and dosing limits; no target in the stem). A2 and P1 no longer name the drug. Recommended A1 feedback (q15 checks in the first 2 hours) also applied.
- **S22 Q23 GBS** (required): steroid distractor A1 no longer names GBS, and all three condition explanations are now probability-based with no "confirmed GBS". Recommended A2 (gag reflex "on one side") and P3 (dangerous swings) feedback applied. Optional EN stem alignment applied: "Campylobacter jejuni enteritis", matching ZH 空肠弯曲杆菌.
- `history-check.txt` (r2 checker): ALL PASS. Keys, types and complete-set scores unchanged; fingerprints change, so saved sessions recover.
- `field-delta-check.txt`: 5 records, 56 leaves.
- Residual construction weaknesses the reviewer noted and did not require changing: Q52 correct tokens still sit first in each zone, and its action and monitoring choices overlap.
- Gates: every Promotion Gate workflow step run locally plus tsc, strict validate-bank on all banks and 8 extra suites.
