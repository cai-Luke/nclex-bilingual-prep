# MAINT-2026-12-25-FB01-S28-SAFETY evidence

- **`history-check.ts` / `history-check.txt`:** run as `npx tsx docs/evidence/MAINT-2026-12-25-FB01-S28-SAFETY/history-check.ts 198e93660f3923b4b0f3a4cf2cbce8edfb36a1cc <bank:id>…`. Result: ALL PASS.
- **`cap-*.png`:** Preview Lab captures from this branch, with Chinese shown. The score each submit earned is not asserted here.
  - **Q12** (`gemini_sic_ngn_2026_06_21_q7`): captured after a submit selecting s2, s3 and s6. It shows the 2-hour policy in the stem and the order timing ("immediately afterward"). The old "within 1 hour of emergency application" text is absent.
  - **Q52** (`gap_50_bcc_08`): captured before submit. It shows the new r1 row in EN and ZH (静脉输液渗出部位). "moist" is absent.
  - **Q15** (`gemini_d3_08`): captured after a submit choosing C. It shows the new option C in EN and ZH. The "two different swallowing mechanisms" claim is absent.
- **Review range:** the PR targets `main` so that CI runs. Its commits sit on top of #218, so review `198e9366..head` for this group alone.
