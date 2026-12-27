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

## r2 (independent RETURN on fe91dc0)

- **Input name.** Fill-in rows are now a `div`, not a `label`, so the prompt's 需要中文 reveal button can no longer be the label's first labelable descendant (inherited from base). Each input gets an explicit `aria-label` from `blankAccessibleName`: the EN prompt, plus "(unit)" when the unit is shown beside the input; " / ZH" is added only in Always mode, so the name is the same before and after an On tap reveal and never contains the reveal caption. Two CSS rules keep the old label look at the same specificity and order (`div:where(.blank-row)` = `label`, `div:where(.blank-row) span` = `label span`).
- **Unit matching.** `promptRepeatsUnit` is now exact trimmed equality plus three reviewed spellings (tablet(s)/tablets, Pack-years/pack-years, mm Hg/mmHg). No lower-casing, punctuation removal or plural stripping, so cm² ≠ cm, µL ≠ L, µg/day ≠ g/day, m ≠ ms. The affected set is unchanged: the same 83 blanks (70 standalone + 13 case parts), now pinned in `scripts/tests/fixtures/u7-unit-once-ids.json`.
- **Tests.** `numeric-unit-labels.ts` asserts 19 positive/negative unit pairs, the exact 83 IDs, and the accessible-name rule. The browser test now takes expected omissions from the fixture (not the production predicate), checks every input by accessible role and name before and after an On tap prompt reveal, after submit, and in the saved attempt; checks a prompt reveal keeps the typed value and doesn't focus the input; checks no blank row overflows horizontally; and adds every case part with a unit blank (26 parts in 25 cases, all 13 matched parts) by real parent ID in Off / On tap / Always on phone and Always on desktop. Result: `PASS ... 603 views ..., 104 case-part views (25 cases × 4 runs)`.
- **No layout change.** `style-parity-r2.mjs` compares computed styles and box geometry of every element in the fill-in list, fe91dc0 vs r2, for all 197 fill-in items on phone and desktop in all three modes: 1182/1182 identical.
- Grading, banks, keys, fingerprints and saved data are untouched.
