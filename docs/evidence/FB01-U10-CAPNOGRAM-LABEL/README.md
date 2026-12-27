# FB01 U10: capnogram label band

Owner docket v4 display fix **U10**, approved by Luke in the #20 housekeeping bundle (2026-12-27; "display fixes U1–U10, each as its own PR"). Source finding: s26 Q59 `cap_03`, render-confirmed in CLAUDE-S26-DISPOSITIONS ("value label overlapped by the trace, tiny type").

**Change (renderer only, `src/visuals/kinds/capnography/index.ts`):** a 30 px white label band above the grid holds the "EtCO2: … mmHg" value label (right) and the mmHg axis unit (left, 9 → 12 px). The trace area, its scale (3 px/mmHg), zero baseline, axis numbers and every selfCheck are unchanged; the SVG is 30 px taller. No bank, key or schema change.

**Before/after:** `cap_03-before.png` (label crosses the post-ROSC plateau at 45 mmHg) and `cap_03-after.png`.

**Parity:** commit 1 is the renderer change alone; commit 2 is the rebaseline, `audit/visual-parity-rebaseline-2026-12-27T02-49-35-441Z` (scope capnography, renderer cause, 25 changed, 0 added/removed). `scripts/tests/capnography.ts` snapshot hash updated for the band. `npm run test-visuals` passes; full local gate GATE_RC=0.
