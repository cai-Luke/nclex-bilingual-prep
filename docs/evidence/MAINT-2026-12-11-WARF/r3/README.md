# MAINT-2026-12-11-WARF r3 render evidence

## Identity
- **Rendered revision:** git HEAD `a9a1b7dd723af80980aeafaf68a3ebdb73b20f28`, the r3 bank commit.
- **Bank:** `banks/gpt-canonical.json`, sha256 `a267966356daeda19a4c59e9d539047ba67957e98739a0bb4693bc9ffe7fa3b7`.
- **Build:** buildId `a9a1b7dd723af80980aeafaf68a3ebdb73b20f28-2026-12-11T19:33:45.470Z`. The `dist/index.html` sha256 is `216240c1fd58a68e4849bd17cfdfb597a58ccc69e6137a11495d4e8434991f91`.

## Procedure
`render-check-r3.mjs` is the r2 script with three changes:
1. It writes to an r3 output folder.
2. The new-text probes are the 0700 transfuse order, "INR at 0830: 1.4" and "INR at 1100 is 1.5", in EN and ZH.
3. The card-forbidden list adds the removed r2 phrases ("documented as given by 0800", "the first INR since the reversal doses", and their ZH) and the old P6 B wording ("close enough to the target range" / 已足够接近目标范围).

## Results
```
EN 5→6→5 P5:4{order},P6:5{order+inr0830+inr1100},P5:4{order}
EN 1→2→3→4→5→6 P1:0{-},P2:0{-},P3:1{-},P4:3{-},P5:4{order},P6:5{order+inr0830+inr1100}
EN 6→5→4→3→2→1 P6:5{order+inr0830+inr1100},P5:4{order},P4:3{-},P3:1{-},P2:0{-},P1:0{-}
EN 3→2→1 P3:1{-},P2:0{-},P1:0{-}
EN/ZH 5→6→5 P5:4{order+orderZh},P6:5{order+inr0830+inr1100+orderZh+inr0830Zh+inr1100Zh},P5:4{order+orderZh}
EN/ZH 1→2→3→4→5→6 P1:0{-},P2:0{-},P3:1{-},P4:3{-},P5:4{order+orderZh},P6:5{order+inr0830+inr1100+orderZh+inr0830Zh+inr1100Zh}
EN/ZH 6→5→4→3→2→1 P6:5{order+inr0830+inr1100+orderZh+inr0830Zh+inr1100Zh},P5:4{order+orderZh},P4:3{-},P3:1{-},P2:0{-},P1:0{-}
EN/ZH 3→2→1 P3:1{-},P2:0{-},P1:0{-}
EN P1ok 19 of 19 points; P2ok 19 of 19 points; P3ok 19 of 19 points; P4ok 19 of 19 points; P5ok 19 of 19 points; P6ok 19 of 19 points
EN/ZH P1ok 19 of 19 points; P2ok 19 of 19 points; P3ok 19 of 19 points; P4ok 19 of 19 points; P5ok 19 of 19 points; P6ok 19 of 19 points
```
- Every visit matched its gate.
- No visit had a forbidden hit in the chart pane or on the card. That includes the 5→6→5 path, where the r2 "by 0800" and "first INR" phrases no longer appear.
- The new INR values appear only on P6.
- After a keyed Submit, every part's feedback renders and scores 19/19, including the new P6 rationale and B feedback (`post-EN-ZH-p6.png`).
- The structured INR row changes from 3.8 to 1.5. This was verified in the bank diff.
