# MAINT-2026-12-11-WOUND r2 render packet

Case: `gpt_gap_2026_06_12_nonmcq_balanced_b_case_wound_teachback_04` (5 parts; gates s1, s2, s2, s3, s3).

**Build identity.** `render-results.json` records the git head the build was made from (`701959f`, the r2 bank commit), the sha256 of `banks/gpt-canonical.json` and `dist/index.html`, and `dist/build-info.json`. To reproduce, check out that commit, run `npm ci && npm run build`, then run:

```
PLAYWRIGHT_MODULE=<path to playwright/index.mjs> node docs/evidence/MAINT-2026-12-11-WOUND/r2/render-check-r2.mjs
```

**Setup.** file:// build, Preview Lab (`?dev=1`), Newest, Live answer, unsubmitted, **Show all stages off** (asserted).

**Pre-Submit walks** in EN and EN/ZH, with every ZH reveal opened in EN/ZH:
- forward 1→2→3→4→5 and reverse 5→4→3→2→1;
- earlier→P4/P5→earlier: 1→4→1, 2→5→2, 3→4→5→3.

On each step the script asserts that:
- the chart shows exactly the stages up to that part's gate;
- none of the old Stage 3 wording appears in the chart ("Follow-up measurement and revised plan", "re-teaches hand hygiene", "correct return demonstration after coaching", and their ZH);
- none of the old card wording appears ("a failed caregiver teach-back", the old P4 stem, the r1 "overstates", and their ZH).

**Post-Submit**, EN and EN/ZH:
- The script answers every part with the key; P5 is put in key order with Move up, then Keep this order. It submits and asserts 10 of 10 points.
- Every part's correct rationale and per-choice feedback render, in both locales in EN/ZH.
- P4 shows the revised blank prompt ("increase in estimated area, cm²" / "估算面积增加的平方厘米数") and the hedged claim ("can overestimate the true area" / "可能高估不规则伤口").

**Result:** `render-log.txt` ends in PASS. Screenshots: `pre-EN-ZH-p4.png` (P4 reached from P1), `post-EN-ZH-p4.png` and `post-EN-ZH-p5.png`.
