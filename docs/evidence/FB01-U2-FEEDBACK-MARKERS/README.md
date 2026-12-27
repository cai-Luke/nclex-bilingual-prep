# FB01 U2: answer-feedback markers on highlight and matrix items

Owner docket v4 display fix **U2**, approved by Luke in the #20 housekeeping bundle (2026-12-27; "display fixes U1–U10, each as its own PR"). Finding: after Submit, the per-choice feedback list names segments/rows by marker letters (H1, R2 …) that appear nowhere on the item, so a learner cannot match feedback to what they picked. Matrix items also showed an English-only "Finding" column header.

**Change (`src/App.tsx`, `src/styles.css`; no bank, key, grader or schema change):**
- Highlight: after Submit, each selectable segment gets a chip with its marker from `buildChoiceMarkerMap` (the same map the feedback list uses), placed just before the segment. Segment and chip share an inline-flex wrapper so the chip never wraps away from its text.
- Matrix: after Submit, each row header gets its R-chip.
- Chips appear only after Submit (no pre-submit layout change). They also show on items whose feedback is sparse, so the scheme is uniform.
- Accessibility: the EN chip carries the id; each segment button / matrix cell is `aria-describedby` it; ZH duplicates are `aria-hidden`.
- Matrix header "Finding" → bilingual "Item / 项目" through `BilingualText`, so it follows the language setting.

**Evidence:**
- `scripts/tests/feedback-markers-browser.mjs` (new; `npm run test:feedback-markers:browser` against a built `dist/`): every standalone highlight and matrix item in the Preview Lab, on phone (Chinese off / always / on-tap) and desktop-large (always). Asserts no chips before Submit; chips match the feedback map in EN and ZH; ZH copies hidden; describedby and feedback labels resolve; ids unique; no chip overlaps its text; no CJK when Chinese is off; header is "Item", never "Finding". Result on the final build: PASS, 3,160 views over 195 highlight and 200 matrix items (r2: 3,164 including the imported fixtures).
- Screenshots: `u2-highlight-always.png` (desktop), `u2-highlight-always-phone.png`, `u2-matrix-always-phone-pre.png` (before Submit, no chips) and `u2-matrix-always-phone.png` (after Submit).
- Not covered by the browser test: case-study parts (they use the same controls; spot-checked only).

## r2 (independent RETURN on 13aa7a9)

- **Chip ids.** Both chip ids are now `${useId()}-${marker}` (for example `:r5:-H2`, `:r9:-R3`) instead of embedding the bank segment/row id. The schema and the Library import accept local ids with spaces (`s1 extra`), and `aria-describedby` is a space-separated id list, so at r1 such an id split into two references and the button resolved to the wrong marker (H1 for H2). Marker lookup by stored id, feedback references, grading and CSS are unchanged.
- **Browser test.** `feedback-markers-browser.mjs` now:
  - fails if any expected highlight/matrix item is missing from the Preview Lab (was skipped silently);
  - resolves `aria-describedby` as a token list and asserts the exact marker per button, in order, for both EN and ZH highlight lines and every matrix cell (was a pattern match / membership check);
  - imports two fixtures through the learner Library (`Import a bank`) built from `claude_moc_supervision_hl_b04` (segment `s2` renamed `s1 extra`) and `claude_moc_notify_matrix_09` (row `r2` renamed `r1 extra`), practises each as a learner in Always and On tap, and asserts the exact resolved descriptions and Chromium's accessibility-tree descriptions (H1…H6 / R1…R6 per button), no whitespace in any element id, and unique ids. At r1 this fails with `exact resolved descriptions`; at r2 it passes.
- **Pre-submit wording, qualified.** Chips never appear before Submit, but the bilingual "Item / 项目" header can shift matrix column widths by a few pixels before Submit (reviewer saw about 3 px on `gemini_c7_07` at 390 px On tap), and revealing Chinese can reflow rows.
- Known, not changed here: Preview Lab can keep a revealed `项目` header when switching directly between matrix records (learner sessions key the card by question id).
