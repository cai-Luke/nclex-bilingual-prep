# MAINT-2026-12-11-HIPAA6 r3 render packet

Case: `gpt_case_hipaa_disclosure_breach_01` (6 parts; P1–P5 gated `stage_1`, P6 gated `stage_2`).

**Build identity.** `render-results.json` records the git head the build was made from (`1bfcc06`, the r3 bank commit), the sha256 of `banks/gpt-canonical.json` and `dist/index.html`, and `dist/build-info.json`. To reproduce, check out that commit, run `npm ci && npm run build`, then run:

```
PLAYWRIGHT_MODULE=<path to playwright/index.mjs> node docs/evidence/MAINT-2026-12-11-HIPAA6/r3/render-check-r3.mjs
```

**Setup.** file:// build, Preview Lab (`?dev=1`), Newest, Live answer, unsubmitted, Show all stages off (asserted).

**Pre-Submit walks** in EN and EN/ZH, with every ZH reveal opened in EN/ZH. The paths are:
- forward 1→6;
- reverse 6→1;
- 4→6→4, which is the H1 path;
- 3→6→3 and 1→6→1.

Each step asserts three things:
- The chart shows exactly the stages up to that part's gate.
- None of the r1 Stage 2 wording appears in the chart:
  - the 1445 custody, instructor and incident-report wording;
  - the 1600 receipt and chart-review wording;
  - the old ZH heading 病历信息发布记录;
  - any cloud-check outcome.
- None of the r1 P6 stem, `q6_a`, `q6_c` or `q6_d` wording appears anywhere on the card.
- None of the r2 P6 rationale or `q6_g` feedback wording that r3 replaced appears, before or after Submit: "an open review has not yet decided…", "is decided when that review is completed…", "Together these show…", and the ZH of each.

**Post-Submit**, EN and EN/ZH:
- The script answers every part with the key, submits, and asserts 19 of 19 points.
- Every part's correct rationale and per-choice feedback render, in both locales in EN/ZH. That includes the r3 P6 rationale and `q6_g` feedback ("The records show that the review is open; they do not establish whether a notification decision has been made." / 记录显示审查正在进行，但未说明是否已经作出通知患者与否的决定。).
- The new P6 stem and all six options render in EN and ZH.

**Result:** `render-log.txt` ends in PASS. Screenshots:
- `pre-EN-ZH-p6-from-p4.png`: P6 reached from P4, which is what a P4 learner can see.
- `post-EN-ZH-p4.png`
- `post-EN-ZH-p6.png`
