# FB01 U2: answer-feedback markers on highlight and matrix items

Owner docket v4 display fix **U2**, approved by Luke in the #20 housekeeping bundle (2026-12-27; "display fixes U1–U10, each as its own PR"). Finding: after Submit, the per-choice feedback list names segments/rows by marker letters (H1, R2 …) that appear nowhere on the item, so a learner cannot match feedback to what they picked. Matrix items also showed an English-only "Finding" column header.

**Change (`src/App.tsx`, `src/styles.css`; no bank, key, grader or schema change):**
- Highlight: after Submit, each selectable segment gets a chip with its marker from `buildChoiceMarkerMap` (the same map the feedback list uses), placed just before the segment. Segment and chip share an inline-flex wrapper so the chip never wraps away from its text.
- Matrix: after Submit, each row header gets its R-chip.
- Chips appear only after Submit (no pre-submit layout change). They also show on items whose feedback is sparse, so the scheme is uniform.
- Accessibility: the EN chip carries the id; each segment button / matrix cell is `aria-describedby` it; ZH duplicates are `aria-hidden`.
- Matrix header "Finding" → bilingual "Item / 项目" through `BilingualText`, so it follows the language setting.

**Evidence:**
- `scripts/tests/feedback-markers-browser.mjs` (new; `npm run test:feedback-markers:browser` against a built `dist/`): every standalone highlight and matrix item in the Preview Lab, on phone (Chinese off / always / on-tap) and desktop-large (always). Asserts no chips before Submit; chips match the feedback map in EN and ZH; ZH copies hidden; describedby and feedback labels resolve; ids unique; no chip overlaps its text; no CJK when Chinese is off; header is "Item", never "Finding". Result on the final build: PASS, 3,160 views over 195 highlight and 200 matrix items.
- Screenshots: `u2-highlight-always.png` (desktop), `u2-highlight-always-phone.png`, `u2-matrix-always-phone-pre.png` (before Submit, no chips) and `u2-matrix-always-phone.png` (after Submit).
- Not covered by the browser test: case-study parts (they use the same controls; spot-checked only).
