# FB01 U10: capnogram label band

Owner docket v4 display fix **U10**, approved by Luke in the #20 housekeeping bundle (2026-12-27; "display fixes U1–U10, each as its own PR"). Source finding: s26 Q59 `cap_03`, render-confirmed in CLAUDE-S26-DISPOSITIONS ("value label overlapped by the trace, tiny type").

**Change (renderer only, `src/visuals/kinds/capnography/index.ts`):** a white label band above the grid holds the "EtCO2: … mmHg" value label (right) and the mmHg axis unit (left, 9 → 12 px). The 30-unit white label band uses 10 units of the previous upper margin. Overall SVG height increases by 20 units. The plot origin, zero baseline and pressure ticks move downward by 20 units. Width, time and pressure calibration, waveform generation and bottom margin remain unchanged. The first commit includes the renderer and its focused snapshot hash. The second commit contains the scoped capnography rebaseline and evidence. No bank, key or schema change.

**Before/after:** `cap_03-before.png` (label crosses the post-ROSC plateau at 45 mmHg) and `cap_03-after.png`.

**Parity:** commit 1 is the renderer change alone; commit 2 is the rebaseline, `audit/visual-parity-rebaseline-2026-12-27T02-49-35-441Z` (scope capnography, renderer cause, 25 changed, 0 added/removed). `scripts/tests/capnography.ts` snapshot hash updated for the band. `npm run test-visuals` passes; full local gate GATE_RC=0.

## r2 (independent RETURN on 455304d)

- **R1 corner clipping.** The display frame has an 8 px radius and shows the SVG at 576 px minimum width, so on long strips the band labels fell into the rounded corners (synthetic 40 s strip: 7% of the right label clipped at r1). Both band labels now sit `labelInset = max(rightPadding, ceil(width / 72))` from the side edges (unit label at `x = labelInset`, value label at `x = width - labelInset`); anchors, vertical positions, band, dimensions and waveform generation are unchanged.
- **Regression.** `scripts/tests/capnography.ts` asserts both labels clear the `width / 72` corner for 10–60 s strips and stay well apart; the focused snapshot hash is updated. `corner-check-r2.mjs` (Chromium, real 8 px / 1 px frame at 576 px) reports 28/28 promoted and synthetic strips clear at r2 (1/10 of the earlier sample at r1).
- **Commits.** r2 adds two commits: the renderer inset with its focused hash, then the scoped rebaseline `audit/visual-parity-rebaseline-2026-12-27T04-54-42-042Z` (scope capnography, renderer cause, before-ref 455304d, 25 changed, 0 added/removed, 167 unchanged). Only the two label x coordinates differ from r1.
- Out of scope, noted by the reviewer: at 576 px the `cap_03` value text is about 3 CSS px tall (pre-existing readability limit of a 20 s strip scaled to the frame).
