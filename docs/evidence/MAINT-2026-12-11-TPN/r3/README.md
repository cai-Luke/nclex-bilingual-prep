# MAINT-2026-12-11-TPN r3 render evidence

This packet adds evidence only. It changes no wording in the bank.

## Identity
- **Rendered revision:** git HEAD `135f71218fe3b3448233fc076506764db0d21ad4`, the r3 bank commit. This packet is committed on top of it and touches only `docs/` and the ledger.
- **Bank:** `banks/hard-cases-canonical.json`, sha256 `bb32e37473dd34a92ab29915b2b0089a10f4799d2ea80c285a3a718334ec5f76`.
- **Build:** `npm run build` at that HEAD.
  - `dist/build-info.json` buildId: `135f71218fe3b3448233fc076506764db0d21ad4-2026-12-11T18:41:37.755Z`
  - `dist/index.html` sha256: `46feb793e5b94f22e9174bd3328123cae092741255f2033e3a13990319548780`
  - These values are also recorded in `render-results.json`.

## Procedure
- **Script:** `render-check-r3.mjs`, Codex's r2 script with these changes:
  - the output folder is r3;
  - the P2→P3→P2 path is added;
  - the r3 removed strings are added to the pre-Submit forbidden lists;
  - a pre-Submit check confirms the new P2 `opt_A` (EN, and ZH in EN/ZH) is present;
  - git, bank and dist identity are recorded.
- **Run with:** `PLAYWRIGHT_MODULE=<playwright> node docs/evidence/MAINT-2026-12-11-TPN/r3/render-check-r3.mjs` against `file://…/dist/index.html?dev=1`. Preview Lab, Live answer.
- **"Show all stages":** asserted unchecked on every setup.

## Results
Full results are in `render-results.json`; the console log is `render-log.txt`.

**Walks.** Visible-stage counts per part:
```
EN 2→3→2 P2:1,P3:2,P2:1
EN 1→2→3→4→5→6 P1:1,P2:1,P3:2,P4:2,P5:3,P6:3
EN 6→5→4→3→2→1 P6:3,P5:3,P4:2,P3:2,P2:1,P1:1
EN 3→2→1 P3:2,P2:1,P1:1
EN/ZH 2→3→2 P2:1,P3:2,P2:1
EN/ZH 1→2→3→4→5→6 P1:1,P2:1,P3:2,P4:2,P5:3,P6:3
EN/ZH 6→5→4→3→2→1 P6:3,P5:3,P4:2,P3:2,P2:1,P1:1
EN/ZH 3→2→1 P3:2,P2:1,P1:1
```
- Every visit matched its gate. The chart-pane and card forbidden lists produced zero hits on every visit.
- The chart-pane list covers the removed Stage 2 clauses: "sliding scale is inadequate", "to decrease the dextrose load", 不足以控制 and 以减少葡萄糖负荷.
- The card list covers the old P2 `opt_A` (EN and ZH) and the old rationale sentence.
- The new `opt_A` was present on every P2 visit.

**Post-Submit (keyed).**
```
EN P1ok 13 of 13 points; P2ok 13 of 13 points; P3ok 13 of 13 points; P4ok 13 of 13 points; P5ok 13 of 13 points; P6ok 13 of 13 points
EN/ZH P1ok 13 of 13 points; P2ok 13 of 13 points; P3ok 13 of 13 points; P4ok 13 of 13 points; P5ok 13 of 13 points; P6ok 13 of 13 points
```
Every part's correct rationale and per-choice feedback rendered (EN, plus ZH in EN/ZH), with ZH reveals clicked through `card.evaluate`.

**Screenshots:**
- `pre-EN-ZH-232.png`: P2 after the P2→P3→P2 walk, before Submit.
- `post-EN-ZH-p2.png`, `p5` and `p6`: after Submit.
