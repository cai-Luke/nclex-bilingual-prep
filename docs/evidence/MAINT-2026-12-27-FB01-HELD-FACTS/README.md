# MAINT-2026-12-27-FB01-HELD-FACTS

Batch 2 of the held-item owner dispositions Luke approved on 2026-12-26/27: **#13 add the missing facts** and the **first batch of #16 (cue rule: a stem may give numbers the learner can't know, but not the tested actions or their order)**. Base `604054b50c32ad17529adc5f7d6183faaca1160a`. Producer: Claude (transcription from Astra Pro reports plus flagged new wording). Needs a non-Claude exact-head review; Luke clears any merge. Keys unchanged on all 6 records.

| Record | Source of wording | Disposition |
|---|---|---|
| gpt_deepen_2026_06_22_esc_06 (s27 Q3, DNI) | Astra S27 Q3 proposed complete field values | cue rule: remove the stated answers |
| gemini_sic_ngn_2026_06_21_q13 (s27 Q43, cane) | Astra S27 Q43 proposed values | cue rule: stem states the prescribed pattern and affected side; dropdown labels lose "(affected)/(unaffected)"; byChoice[2] already equal from #233 |
| gpt_deepen_2026_06_23_bcc_01 (s26 Q25, refeeding) | Astra S26 C1 stem + phrase replacements | cue rule: protocol sentence removed; baseline electrolytes stated (new case fact Astra marked for owner approval) |
| gpt_deepen_2026_06_22_bow_03 (s27 Q17, clozapine) | Astra S27 Q17 stem + rationale.correct | add facts (standard-ANC pathway); strategy already equal from #233 |
| gpt_deepen_2026_06_23_bow_01 (s26 Q51, COPD) | Astra S26 M5 | add the rising-PaCO₂ fact; NIV feedback safeguard |
| trad_batchD_02 (s31 Q1, heparin) | Astra S31 A1 preferred clinical repair + new wording | add facility target 60–80 s; aPTT value raised |

## For the reviewer (new wording or judgement calls)
1. **Heparin aPTT value (reviewer sets the number).** Option A is now "aPTT of 130 seconds." / "aPTT为130秒。" Astra's form kept the original 90 s; Luke doubted anyone acts on 90 s against a 60–80 s target, and the coordinator proposed a clearly reportable ~130 s. Please set the value; rationale.correct and byChoice A follow it.
2. **Heparin rationale.correct (first and last sentences), byChoice A and byChoice E** are Claude's wording to match the added target and Astra's option E. Platelet sentence unchanged.
3. **Refeeding bcc01_act_restrict_fluids feedback:** Astra asked to remove the claim that the protocol describes the emergency but gave no sentence. New: "Fluid restriction alone misses the electrolyte emergency shown by the laboratory values." / "单纯限液会漏掉实验室结果所显示的电解质急症。"
4. **COPD:** the stem keeps "Acute respiratory acidosis" as the keyed condition and "acute respiratory acidosis" in rationale.correct. Astra noted one gas can't fully separate acute from acute-on-chronic; say if you want that softened.
5. **Refeeding stem** carries Astra's new owner-approved fact (pre-feeding phosphorus, potassium and magnesium were within reference intervals).

## Evidence
- `field-delta-check.txt` / `field-delta.json`: exactly these 6 records, 58 leaves; ID order unchanged; no key, answer-ID or item-type leaf changed.
- `history-check.txt`: exhaustive old-vs-new scoring identical on all 6 (ALL PASS); all 6 fingerprints change, so in-progress sets holding them open the designed recovery screen.
- `gen2.py` (+ `ap.py`): every Astra value is read from the named report at generation time; the flagged new wording is literal in the script with a NEW WORDING note in each patch op.
- Local full gate GATE_RC=0.
