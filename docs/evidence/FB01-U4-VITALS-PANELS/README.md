# Vital-sign trend charts: one panel per vital (U4)

Luke approved this design on 2027-01-01: one panel per vital family, fixed ranges, labeled axes. Base `dec70ef94b18f5476906d748c10d38c18931ae64`. Producer: Claude. Display code, plus the decision record. No question, answer key, score or stored data changes.

**This replaces an earlier choice.** `PROJECT-HISTORY.md` records that in July a real-user comparison picked the single unified chart. Finder runs later showed that its one shared axis flattens temperature and SpO₂, so a rise from 37 to 40.8 °C looks almost level.

The change is recorded in `DECISIONS.md` as *P25, Amendment: one vitals panel per family with fixed windows*. It takes effect only if this PR is merged, and Luke still reviews the rendered charts, including their height, before that.

## Review so far
- **r1, head `c85aa15`: RETURN** (Workasaurus, `Project-Shrimp-PR269-271-272-273-Independent-Review-dec70ef.md`). Data, ranges and all 29 live charts passed.
- **r2, head `7ac1be4`: RETURN** (Workasaurus, `Project-Shrimp-PR269-272-R2-Review-78440a1-7ac1be4.md`). The title click, the two reported label cases, the P25 record and all bundled charts passed. One defect remained: near a crowded end, a wide last label could be printed left of an earlier one, above the wrong column. Changes made in r2:
  1. The "BP (mmHg)" title was not a target, so a click on it chose a time. It now emphasizes SBP, DBP and MAP together. When only one pressure entry is shown, the title shares its target.
  2. Crowded time labels collided and a wide last label was cut off in some valid imports. Labels now stay inside the chart, and crowded ones move to a second row. A label that fits in neither row is left out, but its gridline, point, readout and table column stay.
  3. The P25 amendment above was added.
- **r3, this head:** every printed time is centered on its own column and is never moved sideways, so printed times always run in time order across both rows.
  - The plot narrows only as far as the first and last labels need to fit. Points, gridlines, the guide and the tap columns use the same limits.
  - The first and last times always show. Another label is left out if it fits in neither row or sits within 8 units of a neighbor, as 9,900 does beside 10,080. Its point, gridline, readout and table column stay.
  - The first and last tap columns reach 6 units past the plot, so the whole end point can be tapped.
  - See [three imported examples at 360 px](time-labels.png): crowded minutes, a wide first label, and the reported 9,900 and 10,080 case.
- No live chart image changed from r1 or r2: all 58 snapshot hashes are the same.

## What changes
- Learners see stacked panels that share one time axis: HR, BP with MAP, RR, SpO₂, temperature. Only the vitals in the question appear.
- Fixed ranges: HR 40 to 160, BP 40 to 200, RR 0 to 40, SpO₂ 80 to 100, temperature 35 to 41 °C or 95 to 106 °F. If a value falls outside, that panel grows by whole steps and nothing is clipped. Of the 29 charts in the live set, only `vit_05` (HR 38) needs that.
- Narrow screens get a layout drawn for 360 px. Enlarge uses the 600 px layout.
- The hover, tap and keyboard readout, vital focus, value table and spoken description keep working as before.
- The older charts remain in the code, and their parity baselines are unchanged. The unified chart can be seen in Preview Lab with `?dev=1&vitals=epic`.

## Pictures
- [All vitals](all-seven-vitals.png) · [Rising temperature](rising-temperature-vit_10.png) · [Falling SpO₂](falling-spo2-vit_09.png) · [BP and HR](bp-and-hr-vit_01.png) · [Child](child-temperature-hr-vit_08.png) · [Phone](phone.png)

## For the reviewer
- Are the fixed ranges clinically sensible, and does any panel make a normal change look alarming or hide an important one? SpO₂ starts at 80, so a small fall looks larger than it did.
- One set of ranges serves adults and children. Is that fair for the child records?
- Does any panel give away an answer that the table alone would not?
- Chart labels are English in every language mode, as before.

## Checks
- `scripts/tests/vitals-trend.ts`: axis ranges, widening, point positions and a snapshot of every live record. 47 valid time axes in both sizes check that each label sits on its column, in order, inside the chart and without overlap. The r2 code fails this test.
- `scripts/tests/vitals-panels-browser.mjs`: all 28 standalone records at 1280, 390 and 320 px (`IDS=...`; 6 by default), plus eight crowded-label records in both sizes. The same eight also go through Import and the Study view at 1280, 480 and 360 px: a tap in the plot above every printed time, and on the last point, must give the time and value in the table (228 taps). The r2 code fails this on the reported case. No overlapping or cut-off labels, no sideways page scroll, readout equals the table, a click on every drawn title or legend word (by its position) reaches its own family and never a time column, enlarged chart keeps full width, no page errors.
- Looked at by eye: Large text at 390 px and the print layout for the all-vitals record.
- Not tested: a physical phone, or a screen reader.
