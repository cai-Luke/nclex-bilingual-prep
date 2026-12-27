# MAINT-2026-12-27-FB01-HELD-ORDER-EMERG

Batch 4a of the held-item owner dispositions: **#14 ordering family, emergencies first** (Luke 2026-12-27: "those seem like unfair questions. Approved on new wording for all."). Two emergency ordering items whose actions happen at the same time are converted to single-best-answer questions. Base `604054b50c32ad17529adc5f7d6183faaca1160a`. Producer: Claude. Needs a non-Claude exact-head clinical and bilingual review; Luke clears any merge.

| Record | Source | Change | Scoring |
|---|---|---|---|
| gemini_jun05_a_or_chest_tube_disconnection_13 (s31 Q11) | Astra S31 B2 recommended redesign: stem and correct concept, exact EN/ZH | ordered_response (ABCD) → multiple_choice: temporary water seal | key A, max 1 |
| gpt_canonical_or_cord_prolapse_078 (s28 Q51) | Astra S28 Q51 recommended redesign: stem and correct concept, exact EN/ZH | ordered_response (ABCD) → multiple_choice: bedside nurse's manual decompression | key A, max 1 |

## For the reviewer
- **New Claude wording:** distractors B/C/D, all feedback, both main rationales and both strategies. Astra's text is limited to each stem and option A.
- Chest tube: rationale says depth per procedure "(often about 2 cm below the surface)" (Astra: LHSC ≥2 cm, 2–5 cm range), and that prolonged clamping is avoided. Distractor B is clamping; C is dry gauze; D is breath-holding.
- Cord prolapse: rationale states the actions are concurrent, minimal cord handling (vasospasm), knee-chest or head-down left lateral (Astra/RCOG). Distractors: pushing the cord back, high Fowler's, leaving the bedside.
- Glossaries kept (pneumothorax, water seal; umbilical cord prolapse, presenting part, fetal heart rate).
- The rest of the ordering family (s26 Q8, s28 Q45/Q34/Q28/Q40, s27 Q20/Q32/Q27/Q8/Q18, s30 Q50/Q25, s25 Q18) follows in a separate PR. s23 Q2 is Claude-authored, so it goes to a non-Claude producer.

## Evidence
- `field-delta-check.txt` / `field-delta.json`: exactly these 2 records, 56 leaves; ID order unchanged; type and key change only on these two (intended conversions).
- `history-check.txt`: same-type/same-score checks FAIL by design (ordered_response → multiple_choice); fingerprints change and both canonical and partial in-progress resumes open the designed recovery screen (PASS).
- Census regenerated (ordered_response −2, multiple_choice +2). Local full gate GATE_RC=0. Learner-UI captures not included in this draft.
