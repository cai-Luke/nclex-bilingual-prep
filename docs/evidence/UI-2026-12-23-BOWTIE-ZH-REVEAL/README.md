# Bowtie 需要中文 reveal (E1), UI-only

Item: `gemini_backfill_bt_psych_04` in Preview Lab. Script: `bowtie-zh-reveal-check.mjs` (Playwright, Chromium).

| Build | Result |
|---|---|
| live main 78a6503 (before) | 35/42; the 7 failures reproduce E1 |
| fix 4525560 | 42/42 |

Covered: Tap ZH, EN/ZH and EN modes; mouse click, keyboard Enter/Space and touch tap (390 px, hasTouch); reveal in pool tokens, placed tokens, tokens in a full zone, filled slots before submit and answered slots after submit; placing and clearing by click, keyboard and tap; that a reveal never places or clears; post-submit clicks do not clear; full (5/5), partial (1/5) and 4/5 scores unchanged; no button nested in a button; no page errors.

Before: answered slots after submit, placed tokens and tokens in a full zone sat inside a disabled button, so their reveal did nothing, and 4 buttons were nested in buttons.

Compare PNGs: live build on the left, fix on the right.
