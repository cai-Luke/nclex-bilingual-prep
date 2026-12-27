# FB01 U1: MAR status legend and word-boundary wrap

Owner docket v4 display fix **U1**, approved by Luke in the #20 housekeeping bundle (2026-12-27; "display fixes U1–U10, each as its own PR"). Sources: s28 Q41 ("protocol" breaks with no hyphen; × and — have no legend) and s30 Q12 ("q8h PRN an xiety"). This unblocks docket item 16 (s28 Q41) and T9 Q12/Q48, which still need their own content decisions.

**Change (renderer only, `src/visuals/kinds/mar/index.ts`; no bank, key or schema change):**
- **Legend:** a 26-unit band under the table names the status glyphs that MAR actually shows, in a fixed order: ✓ Given, H Held, — Due, × Missed, L Late, NG Not given. A MAR with no statuses gets no band.
- **Word-boundary wrap:** a word (the whitespace or hyphen piece wrapText already breaks at) that cannot fit its column now gets up to half a column of extra width, taken from columns with room. Donor columns never gain a line, and headers, routes and glyphs stay on one line. Canvas width (600) and the fraction total are unchanged. MARs whose words already fit keep the exact default layout. If the room is not there (synthetic stress tokens), the old hard break applies, so the existing metric tests are untouched.
- The legend is English only, like the MAR's other in-SVG labels (Medication, Dose, Route, Freq). The bilingual caption is unchanged.

**Affected:** all 11 promoted MARs get the legend. Column widths change only on the 4 that broke words: mar_opioid_benzodiazepine_due_05, mar_missed_antibiotic_followup_07, gpt_fresh_2026_06_22_vis_05 and vis_06.

**Evidence:** before/after PNGs for vis_05, opioid_05 and missed_antibiotic_07. `scripts/tests/mar.ts` gains checks: the legend lists exactly the statuses shown; no promoted MAR breaks inside a word; fraction totals are kept; the default layout holds when words fit; no band appears without statuses. Parity: commit 1 is the renderer alone, and commit 2 is the rebaseline `audit/visual-parity-rebaseline-2026-12-27T02-59-07-825Z` (scope mar, renderer cause). `npm run test-visuals` and the full local gate pass (GATE_RC=0).
