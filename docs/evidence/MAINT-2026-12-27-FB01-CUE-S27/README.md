# MAINT-2026-12-27-FB01-CUE-S27

Docket v4 **S8** (s27 P2 cue/difficulty family), batched under Luke's held-item **#16 cue rule** (2026-12-27: a stem may give numbers the learner can't know, not the tested actions or their order). Every field is **Astra Pro's exact EN/ZH** from the S27 adjudication P2 REPAIR cards ("Proposed complete field values"; for Q16, "Proposed fields if the timing cue is removed", since the cue rule removes the timing sentence that gave away dropdown 2). Base `604054b50c32ad17529adc5f7d6183faaca1160a`. Producer: Claude (implementation only; no new wording). Keys, IDs and scoring unchanged. Needs a non-Claude exact-head review; Luke clears any merge.

| s27 | Record | Change |
|---|---|---|
| Q13 | gpt_balance5_2026_07_16_hl_intrapartum_fetal_monitoring_18 | stem no longer names the diagnosis or quotes "fetal"; s1 segment, s1 feedback, strategy (urgent review if rates can't be distinguished) |
| Q16 | gpt_2026_07_03_1344_t1_05 (provisional unit) | stem drops the half-in-8-hours-from-injury sentence (dropdown 2's answer); clozeStem, dropdown-2 feedback, strategy; ZH 部分厚度烧伤（Ⅱ度） |
| Q19 | gpt_balance3_2026_07_16_hl_conflict_resolution_07 | each keyed reply gets its own quotation marks (punctuation leaked the grouping) |
| Q22 | gpt_canonical_fib_fundal_height_100 | stem no longer states the weeks-equals-centimetres rule; ±2 band unchanged |
| Q33 | gpt_format15_meningococcemia_cues_highlight | stem no longer names its distractors; rationale, two feedback lines, strategy |
| Q50 | gpt_format11c_microcytic_anemia_localization | two records (not three); stem no longer rules out the final-diagnosis distractor; clozeStem, dropdown-3 options, feedback, rationale, strategy |

Not in this PR: s27 Q50's sibling s30 Q50 (transfusion) is in #246. Q16 remains provisional for coverage credit (a separate, still-held decision).

## Evidence
- `field-delta-check.txt` / `field-delta.json`: 6 records, 50 leaves; no key, answer-ID or type change.
- `history-check.txt`: all PASS.
- Local full gate GATE_RC=0.
