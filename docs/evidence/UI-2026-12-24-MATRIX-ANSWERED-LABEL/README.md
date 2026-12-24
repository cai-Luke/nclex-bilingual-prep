# Answered-matrix status label fit (UI-only)

Problem: after submit, a matrix cell's button keeps its fixed 2.2rem width, so "Correct" / "Not correct" spills outside the button box (seen on gemini_d9_10 in the 142f7f3 release check).

Fix: CSS only (`src/styles.css`). Answered buttons (`aria-disabled="true"` with a status `<small>`) become an auto-width column flex box with a 2.2rem minimum. Pre-submit buttons, scoring, data and markup are unchanged.

`shot.mjs` drives Preview Lab on gemini_d9_10: row 1 is answered by keyboard (focus + Space), rows 2–3 by click (desktop) or tap (narrow, touch emulation), with one deliberate wrong cell so both labels show. 8 combinations: desktop 1280 / narrow 390 × light / dark × EN / ZH (需要中文 reveals clicked).

| Run | Labelled cells | Labels overflowing their button |
|---|---|---|
| before (main 530422c) | 4 in each of 8 | 4 in each of 8 |
| after | 4 in each of 8 | 0 in each of 8 |

Screenshots: `before-<viewport>-<theme>-<lang>.png`, `after-…png`.
