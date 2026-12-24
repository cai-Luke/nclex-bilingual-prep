# MAINT-2026-12-24-FB01-W18-S21-CLINICAL evidence

- `history-check.ts` / `history-check.txt`: saved-attempt handling for all 8 changed records (ALL PASS). This copy also handles matrix and highlight records.
  Run: `npx tsx docs/evidence/MAINT-2026-12-24-FB01-W18-S21-CLINICAL/history-check.ts f8c984ce1b428954b8f8800c1be004d8efb3e56d gemini:gemini_d9_10 gemini:gen_hpm_batch2_1 gemini:gemini_backfill_bt_wellness_09 gpt:gpt_balance6b_2026_07_16_hl_intrapartum_fetal_monitoring_15 gemini:gemini_jun05_a_mc_ibd_diet_46 gpt:gpt_deepen_2026_06_23_cue_09 gemini:gemini_jun05_a_matrix_asthma_exacerbation_07 gpt:gpt_gap_jun11_mc_cultural_beliefs_care_03`
- `render-check.mjs` and `pr-*.png`: offline Preview Lab renders on a local build of this branch. Removed strings (e.g. 静音胸 pre-submit, 热敷, "supplied guideline") are confirmed absent.
