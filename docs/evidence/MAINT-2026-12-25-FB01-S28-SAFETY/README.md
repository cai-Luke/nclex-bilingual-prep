# MAINT-2026-12-25-FB01-S28-SAFETY evidence

- **`history-check.ts` / `history-check.txt`:** run as `npx tsx docs/evidence/MAINT-2026-12-25-FB01-S28-SAFETY/history-check.ts 198e93660f3923b4b0f3a4cf2cbce8edfb36a1cc <bank:id>…`. Result: ALL PASS.
- **`cap-*.png`:** Preview Lab captures from this branch, with Chinese shown. The score each submit earned is not asserted here.
  - **Q12** (`gemini_sic_ngn_2026_06_21_q7`): captured after a submit selecting s2, s3 and s6. It shows the 2-hour policy in the stem and the order timing ("immediately afterward"). The old "within 1 hour of emergency application" text is absent.
  - **Q52** (`gap_50_bcc_08`), R2 capture before submit: the stem now reads "actions related to heat or cold therapy", and r1 reads "…before deciding whether a dry warm or cold pack is indicated" (再判断是否需要…). "moist" is absent.
  - **Q15** (`gemini_d3_08`), R2 capture after a submit choosing C: the screenshot shows the new option C ("prepared and checked to the prescribed honey-thick consistency" / 已按医嘱调制并确认…) and the rationale line "thickened liquids do not eliminate aspiration risk". The B feedback now reads "liquid and solid pieces"; this was checked in the bank record. The page still shows "thin liquid" in D's feedback about plain water, which is unchanged and correct.
  - **Q27** (`gpt_deepen_2026_06_22_bow_04`), added in R2:
    - `cap-…-pre.png` (Live answer, before submit) shows the new a4 token "Restrict fluid intake to lower the serum lithium level" / 限制液体摄入以降低血清锂浓度, and the new a2 token, in EN and ZH.
    - `cap-…-review.png` (Preview Lab Summary/review) shows the a2 token and the rewritten a4 feedback ("Fluid restriction can worsen volume depletion…" / 限制液体摄入可能加重容量不足…). The a4 *token* is not shown in the review view, because unchosen bowtie tokens are not listed after submit (the #215 issue), so its text is evidenced by the pre-submit capture. "unless specifically prescribed" appears in neither.
- **Review range:** the PR targets `main` so that CI runs. Its commits sit on top of #218, so review `198e9366..head` for this group alone.
