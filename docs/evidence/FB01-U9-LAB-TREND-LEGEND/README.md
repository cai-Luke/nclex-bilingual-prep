# FB01 U9: lab-trend legend matches its percent axis

Owner docket v4 display fix **U9**, approved by Luke in the #20 housekeeping bundle (2026-12-27; "display fixes U1–U10, each as its own PR"). Source finding: s26 Q41, render-confirmed in CLAUDE-S26-DISPOSITIONS: on two-series lab trends the y-axis is percent change from baseline, but the legend read "Glucose (mg/dL)", "K⁺ (mEq/L)", as if the lines were plotted in those units.

**Change (renderer only, `src/visuals/kinds/lab_trend/index.ts`, normalized presentation only):**
- Legend entries read "<analyte> (% change)".
- One muted note under the legend: "Lines show % change from each first value; measured values are in the table."
- Units are unchanged everywhere else: the readout card, the table under the chart and the legend buttons' accessible names still carry mg/dL etc.
- Single-series and legacy-fallback charts are untouched. The registered visual-parity snapshots (`renderLabTrendSvg`) do not move, so no parity rebaseline is needed.
- The note is English only, like every existing label inside this SVG (axis titles, time labels); the bilingual table under the chart is unchanged. Chinese chart labels are tracked separately (docket T11).

**Affected:** the 9 promoted two-series lab trends (all normalized). `scripts/tests/__snapshots__/lab-trend-dual-series.json`: 9 `svgSha256` values updated; all 9 `modelSha256` unchanged.

**Before/after:** `lab-before.png` / `lab-after.png` (`dka_potassium_glucose_04`). `scripts/tests/lab-trend.ts` and `lab-trend-reference-bands.ts` pass; full local gate GATE_RC=0.
