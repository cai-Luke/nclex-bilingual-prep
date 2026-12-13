# MAINT-2026-12-13-FB01-CAPNO-AXIS r2: grid anchored to the trace zero

Workasaurus found that at r1 the tick levels sat off the heavy grid lines. In the rebreathing example zero was at y=168 and 10 mmHg at y=138, but the nearest heavy lines were at y=120 and 150, because the horizontal grid started at the ECG origin. In r2 the capnogram draws its own horizontal grid, anchored to `data-baseline-y`: a minor line every 2 mmHg and a heavy line every 10 mmHg. The vertical (time) lines are drawn exactly as the shared `renderGrid` draws them. Other renderers, `renderGrid` itself, the trace and the scale geometry are untouched.

- `rebreathing-full-svg.png`: the bare SVG at 2×. The dashed zero, 0/10/…/60 ticks and heavy lines coincide, and the inspiratory baseline (8 mmHg) sits just below the 10 line, above zero.
- `rebreathing-detail.png`: an in-app crop of `cap_gpt_2026_07_02_t03_004`.
- `pr-cap_gpt_2026_07_02_t03_004.png`, `pr-cap_02.png`: full Preview Lab renders (keyed submit; "mmHg" and "EtCO2: 46 mmHg" present).

Checks:
- **New regression in `scripts/tests/capnography.ts`.** It covers flat, normal and rebreathing traces and asserts three things: the zero line is at `data-baseline-y`; a heavy horizontal line sits on zero and under every tick label; heavy lines are exactly 10 mmHg apart. It fails on the r1 renderer ("flat: a heavy horizontal grid line must sit on zero") and passes on r2.
- **Bank scan of all 25 capnography visuals, r1 renderer vs r2:** `{ total: 25, polylineSame: 25, polylineDiff: 0, ticksOnHeavyLines: 25 }`.
- **Parity:** [receipt](../../../../audit/visual-parity-rebaseline-2026-12-13T18-45-35-781Z/receipt.json), scope capnography, before-ref `f5a64ab` (r1 with main merged). 25 changed, all renderer-caused; 174 unchanged.
- test-visuals passes in full.
