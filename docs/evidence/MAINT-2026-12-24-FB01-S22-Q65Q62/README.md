# MAINT-2026-12-24-FB01-S22-Q65Q62 evidence

Base `2623a5c56d56cdf1ba097c5ae249c4f68f78fd90`. Text source: Astra Pro's s22 independent adjudication (SHA-256 `69332f34…085c3d`), preferred repairs, used verbatim.

- `before-*.json` and `after-*.json` hold the full bilingual records for `gemini_b2_07` (Q65) and `gemini_b10_06` (Q62).
- `history-check.ts` / `.txt` report ALL PASS. The run was `npx tsx docs/evidence/MAINT-2026-12-24-FB01-S22-Q65Q62/history-check.ts 2623a5c56d56cdf1ba097c5ae249c4f68f78fd90 gemini:gemini_b2_07 gemini:gemini_b10_06`.
  - Stored keys and ID order are unchanged.
  - Every response set scores identically on the old and new record: all 243 Q65 matrices and all 63 Q62 subsets.
  - The fingerprints match the report's predictions: Q65 `fc48c8be7a9f653e` → `4ebdc5b1398d6d59` and Q62 `09fc5aa1c2167de5` → `241018eb4daf342c`.
  - Old attempts keep their scores and are marked changed. Nothing is regraded.
- `render-check.mjs` renders in the Preview Lab with ZH revealed. A string with a leading `!` must be absent.
  - `r1-*-pre.png`: pre-submit view. New rows and options show, and no feedback text is visible before submit.
  - `r1-*.png`: after the keyed answer. Q65 shows 5 of 5 points and Q62 shows 3/3 with the new feedback. The old ARB-switch, "nuisance", "more severe brainstem damage" and "Characteristic of decorticate posturing." texts are absent.
- One deviation from the report's text: in the Q65 r3 ZH feedback, 上述 is changed to 这些, because `audit:references` fails 上述 as positional language. The meaning matches the EN "these warning signs".
