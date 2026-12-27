# MAINT-2026-12-27-FB01-HELD-ORDER-S28

Batch 4b of the held-item owner dispositions: **#14 ordering family** (Luke 2026-12-27: "Approved on new wording for all."). Three s28 ordering items whose steps can be done in more than one safe order are converted as Astra Pro recommended. Base `604054b50c32ad17529adc5f7d6183faaca1160a`. Producer: Claude. Needs a non-Claude exact-head clinical and bilingual review; Luke clears any merge.

| Record | Astra S28 direction | Change | Scoring |
|---|---|---|---|
| gpt_canonical_or_enteral_feeding_046 (s28 Q45) | preferred redesign: single best answer on initial placement | ordered_response → multiple_choice | key A (x-ray confirmation), max 1 |
| gpt_fresh_2026_06_22_moc_08 (s28 Q34) | convert to select-all/matrix with Astra's stem | ordered_response → select_all | key A,B,C,D (original actions, text unchanged); distractors G, H |
| gemini_d5_02 (s28 Q28) | readiness assessment with Astra's stem | ordered_response → select_all | key A,B,C,D,E; distractor F |

## For the reviewer
- **Astra's exact EN/ZH:** the Q45 stem (plus one added clause, flagged below), the Q34 question sentence, the Q28 stem. Everything else is new Claude wording, except Q34 options A–D, which keep their original text.
- **Q45:** I added "placed blindly at the bedside in an adult client" / "为成年患者在床旁盲插的", because Astra said to name a blindly inserted adult tube if the key is x-ray confirmation.
- **Q34:** the select-all format allows 5–6 options, so original E (receive arrivals through triage) and F (ongoing incident-command updates) were removed rather than kept as correct options. Distractors: holding discharges, skipping disaster triage.
- **Q28:** Astra found that original D combined reconciling with sending the list; it is now D (reconciled) and E (reconciled list sent). A, B, C keep their meaning, reworded as completed states to fit "verify have been completed". Distractor: the admission home list sent as current.
- The rationales state that these steps overlap and have no fixed order (Q28 notes the one real dependency: reconcile before sending).

## Evidence
- `field-delta-check.txt` / `field-delta.json`: exactly these 3 records; ID order unchanged; type and key change only on these three (intended conversions).
- `history-check.txt`: same-type and same-score checks FAIL by design (ordered_response → multiple_choice / select_all); fingerprints change, and both canonical and partial in-progress resumes open the designed recovery screen (6 PASS).
- Census regenerated. Local full gate GATE_RC=0. Learner-UI captures not included in this draft.

## r2 (Astra Pro RETURN at f0792a4)
- **Q45 gpt_canonical_or_enteral_feeding_046**: byChoice D replaced with Astra's exact EN/ZH (a misplaced tube may cause coughing during insertion or none at all; no "late sign" claim).
- **Q34 gpt_fresh_2026_06_22_moc_08**: Astra's activation context inserted before the question sentence (expected to exceed current capacity; policy designates the charge nurse to initiate the response), EN/ZH exact. Distractors G and H now end with "." / "。" like the four keyed options, so punctuation no longer separates key from distractors.
- **Q28 gemini_d5_02**: accepted; the optional F wording was not applied.
- Keys unchanged (Q45 A, Q34 A,B,C,D, Q28 A,B,C,D,E). Patch `2026-12-27-fb01-held-order-s28-r2-gpt.ts` (4 ops), generator `gen5r2.py`.
- `history-check.txt` (r2 conversion-aware checker): ALL PASS. All three records run as owner-approved conversions: stored scores kept, completed entries classed "changed", resumes recover, new keys score full. r1 reported 19 FAILs from unchanged-key assertions; they were not scoring defects. No browser recovery observation was run. Legacy pre-fingerprint drafts remain a known limitation.
- Gates: every Promotion Gate workflow step run locally plus tsc, strict validate-bank on all 13 banks and 8 extra suites.
