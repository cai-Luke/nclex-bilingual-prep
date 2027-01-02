# MAINT-2027-01-02-FB01-S32-TEXT

Shard 32 (`604054b`) was adjudicated by Astra Pro (`Project-Shrimp-S32-Independent-Adjudication-604054b.md`). On 2027-01-01 Luke approved the picks listed in `S32-RECONCILIATION-AND-OWNER-DECISIONS-2026-12-27.md`. This change applies the reviewer's exact English and Chinese to 11 questions. All 11 records were identical at `604054b` and at the base, `dec70ef`.

| Question | Shard 32 pick | Change |
|---|---|---|
| gpt_2026_07_03_2114_t3_post_thyroidectomy_hypocalcemia_highlight_03 (Q2) | B1 | Chinese stem and s6 feedback |
| vit_gpt_2026_07_02_t02_001 (Q12) | B3 | Chinese stem |
| cap_gpt_2026_07_02_t03_003 (Q18) | B4 | glossary definition (Chinese) |
| gemini_gap_bt_hepatic_encephalopathy_01 (Q37) | B5, C7 | stem adds alert and passed swallow screen; action a3 is now "Restrict dietary protein until the confusion resolves" (still wrong); rationale, feedback c2/a2/a3/a4, strategy |
| gemini_b9_08 (Q15) | B6 | oxygen supports combustion but does not itself burn; 激励性肺量计 |
| gemini_b7_02 (Q54) | B7 | burn time, no fluid given yet, prescribed formula and infusion window stated |
| gpt_deepen_2026_06_23_bow_07 (Q56) | B8, C8 | "item rule" removed; lactulose by a safe route; parameter is stool frequency and consistency, no ammonia trend |
| cap_05 (Q61) | B9, C9 | key option B no longer says the waveform rules out bronchospasm; rationale, feedback, strategy, meta |
| gemini_c6_04 (Q31) | C1 | CDC N95 ensemble named; five corrected milestones, rationale, feedback, strategy |
| gemini_d2_insulin_02 (Q52) | C4 | NovoLog named; D is 5 to 10 minutes after the injection |
| gemini_d8_01 (Q39) | C5 | columns are pause versus proceed with specified precautions; rows, feedback, glossary |

The ninth text pick (B2, trach suctioning Q9) is superseded by the safe-versus-unsafe conversion in `MAINT-2027-01-02-FB01-S32-CONVERT`.

## What did not change
Keys, answer IDs, option/row/column order, item types, point maxima, accepted numeric answers and record order.

## For the reviewer
- Every learner-facing string is the reviewer's. Claude applied it mechanically.
- One metadata string is Claude's: `cap_05` `meta.skill_signature` went from `cap:normal/rule-out-bronchospasm` to `cap:normal/describe-expiratory-morphology`, because the old value named the claim being removed. Learners never see it.
- Q31: the reviewer kept the five answer IDs and their order while correcting what each step says. Please confirm the order A, B, C, D, E still holds for the named CDC N95 ensemble.
- Q52: the key is still D. Its interval moved from "within 5 to 15 minutes" to "5 to 10 minutes after the injection", which is the NovoLog label interval.
- Astra wrote this text, so the exact-head review should come from someone else (Neon or Workasaurus).

## Evidence
- `field-delta-check.txt` / `field-delta.json`: 11 records, 136 leaves, no key, ID or type change.
- `history-check.txt`: ALL PASS. Old and new records score every tested answer identically. Ten fingerprints change, so an in-progress set holding one of them opens the recovery screen. Q18 changes only its glossary and keeps its fingerprint.
- Full local Promotion Gate steps, strict `validate-bank` on every bank, `test:grading` and `test:glossary-match`: all passed. No screenshots were taken; this is text only.
