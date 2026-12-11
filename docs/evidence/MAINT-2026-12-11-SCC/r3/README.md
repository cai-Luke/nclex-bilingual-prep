# MAINT-2026-12-11-SCC r3 render evidence

## Identity

- **Rendered revision:** git HEAD `2d680aa49043261ef51208a34e42b2d8d7b3c780`, the r3 bank commit.
- **Bank:** `banks/hard-cases-canonical.json`, sha256 `23ff7123ea0804ad4564f5c16dcaf59b21fe07626e43a9a4efc60df6a89ab44f`.
- **Build:** buildId `2d680aa49043261ef51208a34e42b2d8d7b3c780-2026-12-11T19:31:07.777Z`. The `dist/index.html` sha256 is `6aa821da1ae6431b3be829081b617050e33b43163cdd5096efcf3d0fa1ab5249`.

## What changed in r3

r3 is one op: the P6 correct rationale in EN and ZH. The old clause "upper motor neuron signs and sacral function often recover last, if at all" (ZH 上运动神经元体征和骶段功能通常恢复最晚，也可能无法恢复) is gone. The bank now has 0 occurrences of it. The rationale now ends with the day-1 observation.

The fingerprint is unchanged at `9cd2c9fad6d66c51`, because rationale text is not part of the fingerprint.

## Procedure

The procedure is the same as r2. `render-check-r3.mjs` is the r2 script with only the output folder changed.

## Results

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

After Submit, every part's correct rationale and per-choice feedback is asserted present in EN and ZH. That includes the revised P6 rationale.
