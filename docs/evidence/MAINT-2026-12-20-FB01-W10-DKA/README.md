# MAINT-2026-12-20-FB01-W10-DKA evidence

Item `gpt_u3_labtrend_2026_06_09_b_matrix_dka_potassium_glucose_04` (lab-canonical; s05 Q6 of `fb01-w10-gptdot-s05`). Base `3a4f98730767c64e322e68de876eff45e1ee859d`.

- `grader-check.txt`: output of `grader-check.ts` (run with `BASE_LAB` pointing at the base `banks/lab-canonical.json`). It compares the base and candidate banks: same ID order, only this record changed, non-text structure identical (row/column IDs and order, keys, visual, meta, stem, strategy, glossary), `questionFingerprint` changed, and `scoreStandaloneQuestion` gives identical results for the key (4/4), r2 wrong (3/4), r4 wrong (3/4), all c1 (3/4) and all c2 (1/4).
- `render-key.png`, `render-r2-wrong.png`: local `file://` build at the candidate, Preview Lab, live answer mode, after Submit, with every "需要中文" reveal opened. The key scores Correct; r2 marked "Not supported" scores 3/4. Chart and table unchanged (K⁺ 4.6 / 3.7 / 3.1 mEq/L). Every changed EN and ZH string was found in the rendered canvas (`render-check.mjs`).
