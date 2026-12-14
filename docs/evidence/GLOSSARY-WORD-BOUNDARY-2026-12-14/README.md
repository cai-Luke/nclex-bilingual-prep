# Glossary help no longer matches inside words (FB01 Gemini s08 row 7)

Finding: on `gpt_2026_07_03_1344_t1_06`, the glossary term "ECT" became a glossary button inside "electroconvulsive" and "expected" after Submit. `GlossaryText` split text on a case-insensitive alternation with no word boundaries, so any short term matched mid-word.

The fix is in `src/glossaryMatch.ts`:
- Every term must now start at a word boundary.
- If a term's last word is an abbreviation (three characters or fewer, or a capital after the first letter), the term must also end at a boundary. Only a plural "s" or a digit may follow, as in NSAIDs or PaCO₂35.
- Ordinary words still take suffixes, as in "restraints" or "late decelerations".
- Matching stays case-insensitive.

Bank survey: 11,080 matches existed before and 11,016 remain, with no new ones. Of the 64 removed, 63 began inside a word. The 64th was a false trailing-boundary match: "troponin I" inside "troponin in a patient" (`opus_icit_case_01`). Examples are "dic" in "indicates", "iv" in "deliver", "cauti" in "Precautions", "STEMI" in "NSTEMI", "hydration" in "dehydration" and "dermis" in "epidermis". No wanted highlight is lost (independently confirmed by Workasaurus at r1). `scripts/tests/glossary-match.ts` (`npm run test:glossary-match`) pins the cases and re-checks every canonical bank.

Render: the item was built from this branch and opened from `dist/index.html` over `file://` in Preview Lab (`?dev=1`, Newest). Every matrix row was answered, then Submit was pressed. The script is `glossary-check.mjs`.

| | Glossary buttons after Submit | Inside a longer word |
|---|---|---|
| main ([before](before-gpt_2026_07_03_1344_t1_06.png)) | 7 | el[ect]roconvulsive, exp[ect]ed, Exp[ect]ed |
| this branch ([after](after-gpt_2026_07_03_1344_t1_06.png)) | 4 | none |
