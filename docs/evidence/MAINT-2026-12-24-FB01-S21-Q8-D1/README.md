# MAINT-2026-12-24-FB01-S21-Q8-D1 evidence

The base is `2623a5c56d56cdf1ba097c5ae249c4f68f78fd90`. The text comes verbatim from the separate s21 Q8 follow-up in Astra Pro's s22 independent adjudication (SHA-256 `69332f34…085c3d`).

- `before-*.json` and `after-*.json` hold the full bilingual record for `gemini_jun05_b_cloze_dysphagia_19`. Only `rationale.byChoice[refId=1].en/.zh` changes.
- `history-check.txt` is ALL PASS.
  - The fingerprint `306f849288cb78d3` is unchanged, as the report predicted, so completed history still matches.
  - All 9 response sets score the same on the old and new record.
  - The key (`1:o1`, `2:o1`) and the option order are unchanged.
- `render-check.mjs` and `r1-*.png` show the record before and after the keyed answer, with ZH revealed.
  - Before submit, no feedback is visible.
  - After submit, the result is full marks and the new EN and ZH D1 feedback is shown.
  - "allow gravity to guide food", 在重力作用下 and "optimal posture" are absent.
