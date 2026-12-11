# Celiac repair evidence

This is producer evidence for `MAINT-2026-12-11-CELIAC`, not independent clinical acceptance. GPT and Gemini Neon review is pending. Scope, clinical decisions, sources, residual hints and learner-history impact are recorded in the matching `BANK-REVIEW-LEDGER.md` entry.

- `field-manifest.md` lists every changed field before and after in EN/ZH. `field-manifest.json` is its machine-readable counterpart.
- `verify.ts` compares against the named base (default `origin/main`), restores the manifest paths, checks all remaining fields, IDs and storage order, hashes the two unchanged structured panels, computes `questionFingerprint`, and scores every keyed answer using the application functions. `scope-scoring.json` is its output.
- `patch-replay.txt` records application of the committed patch to a temporary copy of the base bank. `cmp` confirmed that its output is byte-identical to the edited bank.
- `checks.json` records all required commands and final exit codes. Each `*.txt` holds that command's output. Builds use Homebrew Node (`PATH=/opt/homebrew/bin:$PATH`) because the app-bundled Node rejects the native Rollup module's signature. The first audit/build failures were corrected as recorded in the ledger; final outputs all pass.
- `render-check.mjs` enters the learner Preview Lab through Settings and uses Live answer with Show all stages unchecked. Its first selection is repeated to avoid stale preview state. It checks all three requested paths in both modes, reveals Chinese through DOM button clicks, then submits keyed answers and checks all feedback. `render-results.json` records the exact file URL, build identity, stage counts, forbidden-string results, feedback assertions and displayed scores. Four screenshots show P1 before Submit and P2/P5/P6 after Submit in EN/ZH.

Run from the worktree root:

```sh
npx tsx docs/evidence/MAINT-2026-12-11-CELIAC/verify.ts origin/main
PATH=/opt/homebrew/bin:$PATH npm run build
PLAYWRIGHT_MODULE=/absolute/path/to/playwright/index.mjs node docs/evidence/MAINT-2026-12-11-CELIAC/render-check.mjs
```

The browser script uses installed Chrome (`channel: 'chrome'`) and accepts a Playwright module path because Playwright is an external verification tool, not a project dependency.

Clinical source mapping:

- [ACG 2023 celiac guideline, Rubio-Tapia et al., AJG 118:59–76, DOI 10.14309/ajg.0000000000002075](https://pubmed.ncbi.nlm.nih.gov/36602836/): intestinal diagnostic testing, strict gluten-free treatment and follow-up, review of unintentional contamination. The publisher's full text was unavailable through the web tool; the PubMed abstract and official recommendation summary were accessible. No new numerical treatment threshold comes from an inaccessible section.
- [ACG recommendation summary](https://www.guidelinecentral.com/guideline/12960/): multiple duodenal biopsies, follow-up and gluten-free oats recommendations. The working case's existing alternatives and keys remain unchanged.
- [Mayo Clinic Laboratories B12](https://www.mayocliniclabs.com/test-catalog/overview/9154): 180–914 ng/L reference interval, 150–400 borderline interval and functional testing. This is why the repair changes 280 to 480 rather than calling 280 unequivocally normal. pg/mL equals ng/L numerically.
- [NIH ODS B12](https://ods.od.nih.gov/factsheets/VitaminB12-HealthProfessional/): distal ileal absorption and MMA assessment for indeterminate B12 status. Relative sparing does not exclude deficiency.
- [NIDDK dermatitis herpetiformis](https://www.niddk.nih.gov/health-information/professionals/clinical-tools-patient-management/digestive-diseases/dermatitis-herpetiformis): typical rash, perilesional granular IgA confirmation, rapid dapsone symptom relief, and the longer dietary response of the skin disease. Supports retaining P3 A as a working diagnostic hypothesis and removing causal certainty about persistent rash at four weeks.
- [Dapsone prescribing information, DailyMed](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=58e7b363-99fb-4225-8df1-db2114d74928): hematologic and hepatic hazards, warning symptoms, frequent CBCs and the when-feasible first-month/next-six-months/maintenance schedule. Baseline safety results stay in the chart; serial-monitoring teaching stays in feedback.

Open review questions: Is unchanged P3 A acceptable as a best-fitting working skin diagnosis before biopsy confirmation? Does revised P2 r5 clearly support c3 while preserving an appropriate B12 deficiency caveat? Are the retained required orders and unmarked cross-part alternatives acceptable residual hints under the all-stages-reachable rule?

The final rendered build uses implementation commit `a978974e861e0f8921447fad167edee9cad93ef2`; the subsequent commit only refreshes verification records and removes trailing blank lines from evidence. The bank SHA-256 is `edd28a297170a9c5e2d3998fe321c00608dd5ec0fe7e5624ad4f68d23ee84434`.
