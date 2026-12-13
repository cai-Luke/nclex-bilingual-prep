# MAINT-2026-12-13-FB01-CAPNO-AXIS render check

The capnography renderer now draws a dashed zero baseline and labels the 10-mmHg major grid lines on the left edge, with a "mmHg" unit mark. Before this change the tracing had no zero reference. The grid starts 18 px above the trace's zero, so a rebreathing baseline of 8 mmHg looked like an ordinary return to zero (s07 #5, `cap_gpt_2026_07_02_t03_004`).

`dist/` built from this branch (on main `e81c2d0`), `file://…/dist/index.html?dev=1`, Preview Lab → Newest → Live answer, 1280×900, `render-check.mjs`. No page errors.

```
cap_gpt_2026_07_02_t03_004 | result: Correct answer | expected strings: [["mmHg",true],["EtCO2: 46 mmHg",true]]
cap_02 | result: Correct answer | expected strings: [["mmHg",true]]
```

`rebreathing-detail.png` is an enlarged crop of the rebreathing item: the inspiratory baseline sits at the 10 line, clearly above the dashed 0. `pr-cap_02.png` shows a flat trace lying on the zero line.

Visual parity: [receipt](../../../audit/visual-parity-rebaseline-2026-12-13T18-32-17-704Z/receipt.json), scope capnography. All 25 capnography visuals changed, every one renderer-caused (the renderer was committed alone first, then rebaselined against `e81c2d0`). No bank change. The normal-capnogram snapshot hash in `scripts/tests/capnography.ts` is updated. The morphology tests read the trace through `data-baseline-y` and `data-px-per-mmhg`, which are unchanged, and they pass.
