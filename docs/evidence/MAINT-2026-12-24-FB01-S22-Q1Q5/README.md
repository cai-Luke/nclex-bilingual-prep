# MAINT-2026-12-24-FB01-S22-Q1Q5 evidence

- **Base:** `9405ac37bde0a3107fee2ded3af8166d9804b522`.
- **Text source:** Astra Pro's s22 addendum, `Project-Shrimp-S22-Addendum-Q1-Q5-Q10.md`, SHA-256 `a306c3feeb64ad04440d6b545c6e8c3f39e73802481c6d9eefe9749be1f8dec8`. All replacement text is used verbatim.

## Files

- **Records:** `before-*.json` / `after-*.json` hold the full bilingual records for Q1 `gpt_format9c_enteral_tube_occlusion` and Q5 `gpt_2026_09_12_0609_t1_03`.
- **History check:** `history-check.txt` is ALL PASS. Q10 `gpt_format9c_pn_peripheral_central_access` is included as an unchanged control.
  - All 82 complete responses (24 + 31 + 27) score identically on the old and new record, and each item has one full-credit response.
  - Keys and ID order are unchanged:
    - Q1: key `A,B,C,D`, stored order `A,C,B,D`.
    - Q5: key `s2,s4`, segment order `intro,s2,s4,s1,s3,s5`.
    - Q10: key `1:o1, 2:o1, 3:o1`.
  - Fingerprints match the addendum's predictions:
    - Q1: `f2f44aa5001c5f67` → `771c8ed09ea85899`.
    - Q5: `ac1ad0e3ffd3f9f7` → `16e73d9a862fbc94`.
    - Q10: `cf24b814c2108256`, unchanged and not edited.
  - Stored scores are kept and history is marked changed. Nothing is regraded.
- **Renders:** `render-check.mjs` renders each record with ZH revealed. A leading `!` marks a string that must be absent.
  - Q1 (`r1-…-pre.png`, before submit): the new stem and options C/D show. "If water fails", "If patency is still not restored", 若水冲洗无效 and 若仍未恢复通畅 are absent. Q1 was checked before submit only, because the ordering cue only matters before submit.
  - Q5 (before and after the keyed highlight): before submit, no feedback is shown. After submit, the keyed result shows with the new s2 feedback in EN and ZH. The old diagnosis-label wording is absent.
