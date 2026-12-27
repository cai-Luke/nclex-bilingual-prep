# FB01 U7: show a numeric blank's unit once when the prompt is only the unit

Owner docket v4 display fix **U7**, approved by Luke in the #20 housekeeping bundle (2026-12-27; "display fixes U1–U10, each as its own PR"). Display only: no bank, key, grading or accepted-answer change.

**Defect:** 83 numeric blanks (standalone and case parts) have a prompt that is just the unit (for example prompt "mL/hr" with unit "mL/hr", "tablet(s)" with "tablets", "Pack-years" with "pack-years"). The control printed it twice: once as the label above the input and again beside it.

**Change:** `promptRepeatsUnit(prompt.en, unit)` in `src/numericUnitLabels.ts` compares the two after lower-casing, dropping "(s)", punctuation and spaces, and one trailing "s". When they match, `FillInBlankControl` drops the beside-input unit; the prompt (bilingual, as before) stays and remains the input's label. Prompts that add any words ("Enter mL/hr.", "mL per dose", "Total intake (mL)") keep the unit beside the input.

**Tests:**
- `test:numeric-unit-labels` asserts the rule on 8 examples and reports the count (83).
- `numeric-unit-labels-browser.mjs` now expects no beside-input label on those blanks: PASS, 603 views (150 standalone numeric items × 4 runs + 3 saved-set views).
- Screenshots: `u7-before.png` / `u7-after.png` (medlbl_heparin_infusion_rate_001: "mL/hr" once).
- Full local gate GATE_RC=0.

**For the reviewer:** the rule is literal on purpose. Near matches such as prompt "minutes remaining" with unit "min" keep both, because the prompt says what to count.
