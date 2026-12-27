# MAINT-2026-12-27-FB01-HELD-ORDER-REST

Batch 4d of the held-item owner dispositions: **#14 ordering family**, last five items (Luke 2026-12-27: "Approved on new wording for all."). Base `604054b50c32ad17529adc5f7d6183faaca1160a`. Producer: Claude. Needs a non-Claude exact-head clinical and bilingual review; Luke clears any merge.

| Record | Reviewer direction used | Change | Scoring |
|---|---|---|---|
| gpt_gap_2026_06_10_or_pressure_injury_prevention_04 (s26 Q8) | Astra S26 C6 (concurrent actions) + M6 A-feedback ZH | ordered → select_all; original A, B, C, E kept; D (teaching) removed; 2 distractors | key A,B,C,E |
| gpt_gap_jun12_or_transfusion_reaction_01 (s30 Q50) | Astra S30 Q50: test the immediate interruption | ordered → multiple_choice: stop the transfusion | key A |
| gpt_canonical_or_suspected_stroke_072 (s30 Q25) | Astra S30 Q25: test urgent stroke activation | ordered → multiple_choice: activate stroke response | key A |
| gen_bcc_batch1_9 (s25 Q18, bed-to-wheelchair) | Astra S25 K1: readiness check preserves the intent | ordered → select_all readiness check | key A,B,C,E |
| gpt_deepen_2026_06_22_sic_05 (s28 Q40, PPE doffing) | Astra S28 Q40: test the response to contamination | ordered → multiple_choice: hand hygiene before touching face protection | key A |

## For the reviewer
- **Exact reviewer text used:** s26 Q8 A-feedback ZH (Astra M6); s28 Q40 stem first two sentences and rationale.correct (Astra). Original first stem sentences kept for s26 Q8, s30 Q50 and s30 Q25; original option text kept for s26 Q8 A/B/C/E and s30 Q25 A. Everything else is new Claude wording.
- s30 Q50 rationale carries Astra's required content (urgent help, ABCs, keep IV access without flushing residual product, recheck identification, notify clinician, charge nurse and transfusion service, keep bag and tubing) and uses Astra's 带班护士 / 输血科 terminology.
- s30 Q25: rationale says glucose, last-known-well and imaging prep run in parallel (Astra/AHA). Distractor C is oral aspirin before imaging.
- s25 Q18 stem is new (Astra's own example was an unkeyed ordered design); A now includes "brakes locked". Distractors: footrests down, chair on the weaker side.
- s28 Q40: this resolves the earlier hold (Astra's stem still cued the order) by asking only the contamination response.
- s26 Q8: removing D (teaching) keeps 4 correct + 2 distractors within the 5–6 option limit.

## Evidence
- `field-delta-check.txt` / `field-delta.json`: exactly these 5 records, 67 leaves; ID order unchanged; type/key changes only on these five (intended conversions).
- `history-check.txt`: same-type and same-score checks FAIL by design; fingerprints change and both canonical and partial in-progress resumes open the designed recovery screen (10 PASS).
- Census regenerated. Local full gate GATE_RC=0. Learner-UI captures not included in this draft.

## r2 (Astra Pro RETURN at 5c7b557)
Q50 transfusion and Q18 wheelchair transfer were accepted at 5c7b557 and are untouched. Patch `2026-12-27-fb01-held-order-rest-r2-gpt.ts` (5 ops; generator `gen7r2.py`), reviewer's exact EN/ZH:
- **Q8 gpt_gap_2026_06_10_or_pressure_injury_prevention_04**: distractors G and H replaced (both now full sentences with terminal punctuation, so punctuation and length no longer mark the key). Key A,B,C,E, display order and max 4 unchanged; G/H feedback still fits.
- **Q25 gpt_canonical_or_suspected_stroke_072**: aspirin distractor ID `C` → `E` in options and byChoice (positions, text and key A unchanged; storage order B,D,A,E). Also the reviewer's optional `rationale.correct` (explicit ABC support and swallow clearance), applied because the record was already returned.
- **Q40 gpt_deepen_2026_06_22_sic_05**: rationale.correct, byChoice A and D, and testTakingStrategy now say both hands, immediately, and soap and water if visibly soiled. Teaching only; fingerprint unchanged from r1 (16bdd390fcf9d40c).
- **Evidence correction**: r1 said option A of Q25 kept the original text. It kept the meaning only: EN final period dropped and ZH 启动卒中响应 became 启动卒中急救响应 without the final 。. The note in the r1 patch and `gen7.py` now says so.
- `legacy-draft-probe.txt` (new, production `answerFitsQuestion`): every legacy full ordering of all five records. At r1, all 24 Q25 orders hydrated without recovery (the reviewer's reproduction). At r2, 0 of 24 do; the other four records were already 0.
- `history-check.txt` (r2 conversion-aware checker, all five run as owner-approved conversions): ALL PASS (15 intended changes). Fingerprints: Q8 and Q25 changed again from r1, Q40 unchanged, all five still differ from base.
- `field-delta-check.txt`: 5 records, 69 leaves (Q25 +2 for the ID change).
- Gates: every Promotion Gate workflow step run locally plus tsc, strict validate-bank on all banks and 8 extra suites.
