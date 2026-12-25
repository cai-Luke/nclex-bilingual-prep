# MAINT-2026-12-25-FB01-S28-PPE: evidence

Base is #218 head `198e93660f3923b4b0f3a4cf2cbce8edfb36a1cc`. Review range `198e9366..HEAD`.

- **`history-check.txt`**: ALL PASS. Q5 `gpt_fresh_2026_06_22_sic_04` covers 720/720 orderings, exhaustive; Q33 `trad_batchB_18` covers 4/4. Both fingerprints changed (stem/option text), so saved attempts are kept and classed "changed".
- **`cap-gpt_fresh_2026_06_22_sic_04.png`**: Q5 before submit, ZH revealed. It shows the new stem protocol and option A in EN and ZH. "posted doffing sequence" is absent.
- **`cap-trad_batchB_18.png`**: Q33 after a keyed submit. It shows the CDC Example 1 stem, the corrected A feedback and the new strategy. The alphabetical mnemonic is absent.
- These captures do not assert scores; the history check is the scoring evidence.

**Q40 `gpt_deepen_2026_06_22_sic_05` is held, not edited.** The candidate stem still hands over most of the order:
- "removing the gown with ungloved hands" gives gloves → gown.
- "while face protection remains in place" gives gown → face protection.
- "contamination… immediately after removing the gown" gives the hand-hygiene placement.
- Option F already says "after all PPE is removed".

That leaves only shield vs mask for the learner to work out, so the item still doesn't make the learner reconstruct the sequence. It would also nearly duplicate the revised Q5. Redesign options are listed in the PR body.

## R2 (Workasaurus return, sha a82a8239…)
- Q5 `rationale.byChoice[refId=A]` now uses the reviewer's exact EN/ZH text (contaminated outside of the gloves; second glove peeled off from under the cuff). Nothing else changed.
- `history-check.txt` was re-run against `198e9366`: ALL PASS. Exhaustive checks cover 720/720 and 4/4 response sets.
- `cap-r2-submitted-gpt_fresh_2026_06_22_sic_04.png`: Q5 after a submit of the displayed order, with ZH revealed. It shows the new A feedback in EN and ZH. The submitted order is not keyed, so the screenshot is feedback evidence only, not score evidence.
