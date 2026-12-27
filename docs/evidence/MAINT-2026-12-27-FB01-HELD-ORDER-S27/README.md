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

## r2 (Astra Pro RETURN at e8231f2)
Every value is Astra's exact EN/ZH (patches `2026-12-27-fb01-held-order-s27-r2-{gemini,gpt}.ts`, 2 + 3 ops; generator `gen6r2.py`). Conversions, keys, display orders and maxima unchanged.
- **Q18 gemini_d5_05**: keyed option A now "assess affected clients for possible medication-related harm and promptly report the specific discrepancies" (no unestablished pain or analgesic).
- **Q32 gpt_gap_2026_06_10_b_or_dementia_caregiver_strain_02**: rationale.correct and byChoice A replaced (a denial alone does not establish safety; assess both people). Correction to the r1 description: not every option names a risk; B and D concern support planning.
- **Q20 gpt_fresh_2026_06_22_moc_10**: byChoice C (no "already watched the video") and D (a leaking pouch needs prompt replacement; no 已为时较晚).
- **Q27 gemini_jun05_b_or_seizure_29**: distractors E and F reworded with terminal punctuation, so punctuation no longer separates the four keyed options.
- **Q8 gpt_format7b_ambulatory_withdrawal_transfer**: recheck_before_deciding, repeat_assessment and private_vehicle normalized to full stops; support_during_transfer now ends "until the transport team takes over".
- Fingerprints after r2 match Astra's predictions: Q20 01807c4b18217517 and Q32 46a102e04300e13c (unchanged from r1), Q27 60682ae8e8a40cdf, Q8 60603b73432755f0, Q18 e31a3b898c9c84fd.
- `history-check.txt` (r2 conversion-aware checker): ALL PASS (14 intended changes). All five run as owner-approved conversions: stored scores kept, completed entries classed "changed", resumes recover, new keys score full, one full-credit set each. r1 reported these as 30 FAILs from unchanged-key assertions.
- Legacy limitation (recorded, not fixed here): for pre-fingerprint sessions, Q27, Q8 and Q18 keep overlapping option IDs, so all 72 old ordering permutations across those three pass the ID-only compatibility check; Q20 and Q32 reject them because E was removed. Current sessions fingerprint every item. Q8 `meta.skill_signature` still begins `order:` (provenance only, unchanged). No learner captures in this PR.
- Census, ledger: reconcile against the merge base at integration.
- Gates: every Promotion Gate workflow step run locally plus tsc, strict validate-bank on all 13 banks and 8 extra suites.
