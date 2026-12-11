# MAINT-2026-12-11-SCC r2 render evidence

## Identity

- **Rendered revision:** git HEAD `7e655b90aa29d0b71015c0c393605fd3fefabce0`, the r2 bank commit.
- **Bank:** `banks/hard-cases-canonical.json`, sha256 `6f9e7bc2c5b2858ed345b8542250b709369c3e738e92cc97fc92f22a5c80faf0`.
- **Build:** produced by `npm run build` at that HEAD. The buildId is `7e655b90aa29d0b71015c0c393605fd3fefabce0-2026-12-11T18:45:12.406Z`. `dist/index.html` sha256 is `18d86c383405b0080e2223841826c519fd4572d0528ef41a025cbcb700fc59a2`.

## Procedure

The script is `render-check-r2.mjs`. It is Codex's r1 script with these changes:

- output goes to an r2 folder;
- it adds a 1→6→1 path, because P1 is reachable from P6 before Submit;
- the card-forbidden list now holds the old P6 stem phrase ("persistent spinal cord dysfunction" / 持续的脊髓功能障碍), the old column labels, and the old P4 `opt_b` wording;
- it checks that the new P6 column labels and the new P4 `opt_b` are present;
- it records the git, bank and dist identity.

The check opens file:// in Preview Lab with Live answer selected. It asserts that "Show all stages" is unchecked.

## Results

The full results are in `render-results.json`.

```
EN 1→6→1 P1:0,P6:3[true,true],P1:0
EN 1→2→3→4→5→6 P1:0,P2:1,P3:1,P4:2[true],P5:2,P6:3[true,true]
EN 6→5→4→3→2→1 P6:3[true,true],P5:2,P4:2[true],P3:1,P2:1,P1:0
EN 3→2→1 P3:1,P2:1,P1:0
EN/ZH 1→6→1 P1:0,P6:3[true,true],P1:0
EN/ZH 1→2→3→4→5→6 P1:0,P2:1,P3:1,P4:2[true],P5:2,P6:3[true,true]
EN/ZH 6→5→4→3→2→1 P6:3[true,true],P5:2,P4:2[true],P3:1,P2:1,P1:0
EN/ZH 3→2→1 P3:1,P2:1,P1:0
EN P1ok 12 of 12 points; P2ok 12 of 12 points; P3ok 12 of 12 points; P4ok 12 of 12 points; P5ok 12 of 12 points; P6ok 12 of 12 points
EN/ZH P1ok 12 of 12 points; P2ok 12 of 12 points; P3ok 12 of 12 points; P4ok 12 of 12 points; P5ok 12 of 12 points; P6ok 12 of 12 points
```

`[true,true]` means both new P6 column labels were present, and `[true]` means the new P4 `opt_b` was present.

- Every visit matched its gate.
- No visit had a forbidden hit in the chart pane or on the card.
- After the keyed Submit, every part's rationale and per-choice feedback rendered in EN and ZH.

Screenshots:

- `pre-EN-ZH-161.png`: P1 after 1→6→1, before Submit.
- `post-EN-ZH-p6.png`: P6 after Submit.
- `post-EN-ZH-p2.png` and `post-EN-ZH-p5.png`.
