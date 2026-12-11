# MAINT-2026-12-11-WARF r2 render evidence

## Identity
- **Rendered revision:** git HEAD `01dd8a280259b707394ddc292b949c2a9f86e4fe`, the r2 bank commit.
- **Bank:** `banks/gpt-canonical.json`, sha256 `b0942f362f5f0576d0192de1601b6fe32b492754200a445865557f546e35f778`.
- **Build:** `npm run build` at that HEAD, buildId `01dd8a280259b707394ddc292b949c2a9f86e4fe-2026-12-11T18:58:43.095Z`. `dist/index.html` sha256 is `3b118a77fe741e1ea38a28a296da9188f7ae7d162c4f82d339397bc07f8bb6d2`.

## Procedure
The script is `render-check-r2.mjs`. It is Codex's r1 script with four changes:
- it writes to an r2 output folder;
- it adds a 5→6→5 path;
- for each visit, it records which of the new r2 chart strings are present;
- it records the git, bank and dist identity.

Runs used file:// in Preview Lab with Live answer, and "Show all stages" was asserted unchecked.

## Results
The full results are in `render-results.json`. The braces list the new strings found in the chart pane on each visit:
- `order`: the 0700 transfuse order (`orderZh` for its Chinese)
- `mar`: the 0800 reversal-dose record (`marZh` for its Chinese)
- `inr`: the first post-reversal INR

```
EN 5→6→5 P5:4{order},P6:5{order+mar+inr},P5:4{order}
EN 1→2→3→4→5→6 P1:0{-},P2:0{-},P3:1{-},P4:3{-},P5:4{order},P6:5{order+mar+inr}
EN 6→5→4→3→2→1 P6:5{order+mar+inr},P5:4{order},P4:3{-},P3:1{-},P2:0{-},P1:0{-}
EN 3→2→1 P3:1{-},P2:0{-},P1:0{-}
EN/ZH 5→6→5 P5:4{order+orderZh},P6:5{order+mar+inr+orderZh+marZh},P5:4{order+orderZh}
EN/ZH 1→2→3→4→5→6 P1:0{-},P2:0{-},P3:1{-},P4:3{-},P5:4{order+orderZh},P6:5{order+mar+inr+orderZh+marZh}
EN/ZH 6→5→4→3→2→1 P6:5{order+mar+inr+orderZh+marZh},P5:4{order+orderZh},P4:3{-},P3:1{-},P2:0{-},P1:0{-}
EN/ZH 3→2→1 P3:1{-},P2:0{-},P1:0{-}
EN P1ok 19 of 19 points; P2ok 19 of 19 points; P3ok 19 of 19 points; P4ok 19 of 19 points; P5ok 19 of 19 points; P6ok 19 of 19 points
EN/ZH P1ok 19 of 19 points; P2ok 19 of 19 points; P3ok 19 of 19 points; P4ok 19 of 19 points; P5ok 19 of 19 points; P6ok 19 of 19 points
```

- Every visit matched its gate.
- The new 1100–1200 records appear only on P6. The new 0700 order line appears from P5 onward.
- None of Codex's r1 forbidden strings appear.
- After the keyed Submit, every part's feedback rendered, scoring 19/19.
