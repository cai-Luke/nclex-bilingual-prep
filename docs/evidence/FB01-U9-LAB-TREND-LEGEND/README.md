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

## r2 (Astra Pro RETURN at 94a1a42)
The reviewer accepted the nine percentage charts, raw values and scoring, and returned two presentation defects. Both fixes use the reviewer's suggested code. No bank, model, plotted coordinate, SVG or parity snapshot changes.
- **Accessible legend names.** The legend button name now starts with the visible legend and keeps the measured unit, for example "K⁺ (% change) — emphasize trend / 突出显示百分比变化趋势 — measured values / 实测值 K⁺ (mEq/L)". It is built by the new exported `normalizedLegendAccessibleName` in `index.ts` and used by `LabTrendInteractive.tsx`.
- **Focus ring.** `src/styles.css` adds an inset 2px outline (offset −2px) for `.lab-trend-epic-legend-button:focus-visible` only. Timepoint buttons keep the existing 3px outer ring.
- **Regression test** (`scripts/tests/lab-trend.ts`): for all 18 legend buttons on the nine promoted two-series charts, the visible legend text is drawn in the SVG, the accessible name starts with it, and the name keeps the unit label.
- **Browser check** (`r2/legend-focus-browser.mjs` → `r2/legend-focus-browser.txt`, built app in Preview Lab, Chromium): every legend button on all nine charts was focused with the keyboard at 320 px (SVG 256 px) and 1280 px (SVG 382 px). Each one checked :focus-visible, the accessible name, the computed ring (2px solid, offset −2px) and that the button's bottom edge, and so its inset ring, ends above the note text. Result: 36/36 PASS.
- Screenshots at 320 px: `r2/dka-narrow-focus-legend-1.png` and `-2.png`, with each DKA legend focused and the ring clear of the note.
- Unchanged and confirmed by test-visuals: the nine presentation SVG hashes in `lab-trend-dual-series.json`, all models, and the 192 registered parity snapshots.
- Gates: every Promotion Gate workflow step run locally plus tsc, strict validate-bank on all banks and 8 extra suites.
