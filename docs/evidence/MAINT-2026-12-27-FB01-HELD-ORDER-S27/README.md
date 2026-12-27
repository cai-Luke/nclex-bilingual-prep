# MAINT-2026-12-27-FB01-HELD-ORDER-S27

Batch 4c of the held-item owner dispositions: **#14 ordering family** (Luke 2026-12-27: "Approved on new wording for all."). Five s27 ordering items that Astra Pro held because their steps overlap or have no single sequence are converted, using Astra's owner design fragments. Base `604054b50c32ad17529adc5f7d6183faaca1160a`. Producer: Claude. Needs a non-Claude exact-head clinical and bilingual review; Luke clears any merge.

| Record | Astra S27 fragment used | Change | Scoring |
|---|---|---|---|
| gpt_fresh_2026_06_22_moc_10 (s27 Q20, ostomy discharge) | stem, exact | ordered → multiple_choice: prompt team review of an unsafe discharge | key A |
| gpt_gap_2026_06_10_b_or_dementia_caregiver_strain_02 (s27 Q32, caregiver) | stem, exact | ordered → multiple_choice: assess danger to self and client | key A |
| gemini_jun05_b_or_seizure_29 (s27 Q27, seizure first aid) | options A, B and feedback D, exact | ordered → select_all, two unsafe distractors | key A,B,C,D |
| gpt_format7b_ambulatory_withdrawal_transfer (s27 Q8) | stem, exact (+ "Select all that apply.") | ordered → select_all, two delay/unsafe distractors | key: the four original action IDs |
| gemini_d5_05 (s27 Q18, controlled substances) | rationale.correct, exact | ordered → multiple_choice: protect clients and report promptly | key A |

## For the reviewer
- New Claude wording: all distractors and feedback, rationales except Q18's, all strategies, the Q27 and Q18 question sentences, Q27 option C ("Move hard or sharp objects away from the client.") and Q8 option `repeat_assessment` (reworded so it no longer has to come before activating transfer, per Astra).
- Q8 keeps `urgent_transfer`, `support_during_transfer` and `structured_handoff` text unchanged.
- Q20 key A names "the provider and case manager"; Astra asked for "prompt team review of safe discharge arrangements".
- Q32 options all name risks; key A asks about thoughts of harming self or the client.
- Glossary entries kept as they were; some terms (e.g. "Discharge workflow", "Whistleblowing", "ambulatory withdrawal management") may no longer appear in the visible text.

## Evidence
- `field-delta-check.txt` / `field-delta.json`: exactly these 5 records, 67 leaves; ID order unchanged; type/key changes only on these five (intended conversions).
- `history-check.txt`: same-type and same-score checks FAIL by design; fingerprints change, and both canonical and partial in-progress resumes open the designed recovery screen (10 PASS).
- Census regenerated. Local full gate GATE_RC=0. Learner-UI captures not included in this draft.
