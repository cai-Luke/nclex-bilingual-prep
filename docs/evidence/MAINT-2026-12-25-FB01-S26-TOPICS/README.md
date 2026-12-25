# MAINT-2026-12-25-FB01-S26-TOPICS: evidence

Base is main `1b6bef19c346fb70b35d770e7f41b85a3682b3b8`. Review range `1b6bef19..HEAD`.

- **`history-check.txt`**: ALL PASS. The 3 fingerprints are unchanged (topic is excluded), and exhaustive scoring is identical: 4, 63 and 63 sets.
- BANK-CENSUS.md and census.json were regenerated. Only the three topic counts move.
- Captures show the new topic in the card header: Q11 `cap-trad_ppt_12.png` (Psychotropic Medications), Q58 `cap-gpt_canonical_sata_preeclampsia_031.png` (Maternal-Newborn Care & Teaching) and Q60 `cap-claude_a_sata_cultural_eol_38.png` (Therapeutic Communication; "Suicide & Crisis Intervention" is absent).

Captures come from a production build (`vite build`, Preview Lab, live answer) of `1b6bef1` plus the bank diffs of all four s26 drafts (safety, construct, language, topics). No record is touched by two drafts except Q58 (language edits its C feedback ZH; topics edits its topic), so each captured record matches this branch. Each capture is after a keyed submit with every 需要中文 reveal opened. The history check is the scoring evidence.
