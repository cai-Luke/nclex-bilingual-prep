# MAINT-2026-12-11-PINUT r2 render packet

Case: `gpt_gap_2026_06_12_nonmcq_balanced_case_pressure_injury_nutrition_03` (5 parts; gates s1, s1, baseline, s2, s3).

**Build identity.** `render-results.json` records the git head the build was made from (`6dfd8fe`, the r2 bank commit), the sha256 of `banks/gpt-canonical.json` and `dist/index.html`, and `dist/build-info.json`. To reproduce, check out that commit, run `npm ci && npm run build`, then run:

```
PLAYWRIGHT_MODULE=<path to playwright/index.mjs> node docs/evidence/MAINT-2026-12-11-PINUT/r2/render-check-r2.mjs
```

**Setup.** file:// build, Preview Lab (`?dev=1`), Newest, Live answer, unsubmitted, Show all stages off (asserted).

**Pre-Submit walks** in EN and EN/ZH, with every ZH reveal opened in EN/ZH. The paths are:
- forward 1→2→3→4→5;
- reverse 5→4→3→2→1;
- 3→4→3, 1→5→1 and 2→4→5→2.

On each step the script asserts three things:
- The chart shows exactly the stages up to that part's gate. P3 is baseline, so it shows no stage.
- The chart contains none of the r0 Stage 2 or Stage 3 wording: "Care plan update", "Interventions under review", the dietitian, heel-protector and barrier availability, the oral supplement, the 4 × 3 Stage 1 size, and the ZH of each.
- The card contains none of the old wording: the "Increases risk" column, the old P1 stem, the r1 P3 option C ("Change gloves, apply moisture barrier…"), the r1 main rationale clause and the r1 C feedback, in EN and ZH.

**Post-Submit**, EN and EN/ZH:
- The script answers every part with the key, putting P3 in key order with Move up. It submits and asserts 13 of 13 points.
- Every part's correct rationale and per-choice feedback render, in both locales in EN/ZH.
- The revised P3 option C renders in EN and ZH.

**Result:** `render-log.txt` ends in PASS. Screenshots:
- `pre-EN-ZH-p3.png`
- `post-EN-ZH-p1.png`
- `post-EN-ZH-p3.png`: the new option C, main rationale and C feedback (badge B in the deranged display) in EN and ZH.
