# FB01 U1: MAR status legend and word-boundary wrap

Owner docket v4 display fix **U1**, approved by Luke in the #20 housekeeping bundle (2026-12-27; "display fixes U1–U10, each as its own PR"). Sources: s28 Q41 ("protocol" breaks with no hyphen; × and — have no legend) and s30 Q12 ("q8h PRN an xiety"). This unblocks docket item 16 (s28 Q41) and T9 Q12/Q48, which still need their own content decisions.

**Change (renderer only, `src/visuals/kinds/mar/index.ts`; no bank, key or schema change):**
- **Legend:** a 26-unit band under the table names the status glyphs that MAR actually shows, in a fixed order: ✓ Given, H Held, — Due, × Missed, L Late, NG Not given. A MAR with no statuses gets no band.
- **Word-boundary wrap:** a word (the whitespace or hyphen piece wrapText already breaks at) that cannot fit its column now gets up to half a column of extra width, taken from columns with room. No individual donor cell gains a line; headers, routes and glyphs that fit on one line at the default still do; time labels that fit on one line at the default keep their full width (r2 wording; see below). Canvas width (600) and the fraction total are unchanged. MARs whose words already fit keep the exact default layout. If the room is not there (synthetic stress tokens), the old hard break applies, so the existing metric tests are untouched.
- The legend is English only, like the MAR's other in-SVG labels (Medication, Dose, Route, Freq). The bilingual caption is unchanged.

**Affected:** all 11 promoted MARs get the legend. Column widths change only on the 4 that broke words: mar_opioid_benzodiazepine_due_05, mar_missed_antibiotic_followup_07, gpt_fresh_2026_06_22_vis_05 and vis_06.

**Evidence:** before/after PNGs for vis_05, opioid_05 and missed_antibiotic_07. `scripts/tests/mar.ts` gains checks: the legend lists exactly the statuses shown; no promoted MAR breaks inside a word; fraction totals are kept; the default layout holds when words fit; no band appears without statuses. Parity: commit 1 is the renderer alone, and commit 2 is the rebaseline `audit/visual-parity-rebaseline-2026-12-27T02-59-07-825Z` (scope mar, renderer cause). `npm run test-visuals` and the full local gate pass (GATE_RC=0).

## r2 (independent RETURN on b71dab9)

The allocator (`resolveMarColumnFractions`) is rewritten in integer hundredths of a fraction. Only the allocator, its tests, the MAR rebaseline and this evidence change.

1. **Per-cell donors.** A donor's floor is now checked cell by cell against that cell's own default line count, not the column's largest. `vis_06`: "Heparin Infusion" stays on one line (r1 wrapped it while "Heparin Discontinue Order" masked the change); "continuous" now fits on one line. Fractions 1.96 / 1.47 / 0.89 / 1.38 / 0.95.
2. **Bounded rounding.** A slot step counts once per time column; the donor share is split by largest remainder within each donor's spare room; any small overshoot from slot steps goes only to recipients within the 0.50 cap. The final integers are checked against every guarantee (recipient need, per-cell donor lines, single-line headers/routes/glyphs, time labels, cap, exact total), and the defaults are kept if any check fails.
3. **Whole time labels.** A time label that fits on one line at the default keeps its full estimated width at the 11-unit header font; a pre-wrapped label gains no lines.
4. **Fixtures.** A (`0830/1230/2030`): methylprednisolone on one line, "per protocol" breaks at the space. B (`6 AM … 12 PM`): all four labels on one line, header 32. C (four slots): the medication gets its full width. Results match the reviewer's feasible values within one hundredth.
5. **Tests.** `scripts/tests/mar.ts` computes the default layout independently and checks, for every promoted MAR, vis_06, fixtures A–C and 315 synthetic MARs: exact weighted total, whole hundredths, equal slot widths, growth cap, no cell gaining lines, no time label gaining lines. The legend is checked as ordered glyph/label pairs (plus a six-status out-of-order control), so a swapped caption fails.
6. **Parity.** Commit 3 is the allocator and tests; commit 4 is the rebaseline `audit/visual-parity-rebaseline-2026-12-27T04-58-17-335Z` (scope mar, renderer cause, before-ref b71dab9): 2 changed (vis_06, mar_opioid_benzodiazepine_due_05), 190 unchanged, 0 added/removed. vis_05 and missed_antibiotic_07 render the same as r1. New PNGs: vis_06 before/after; opioid_05 after refreshed (`png-r2.mjs`).

**Header contract, corrected:** previously fitting time headers stay on one line. Pre-existing splits are kept, not fixed: the five-slot `mar_acetaminophen_duplicate_products_04` shows `060`/`0` and `100`/`0` at base and here (default layout, outside this PR).
