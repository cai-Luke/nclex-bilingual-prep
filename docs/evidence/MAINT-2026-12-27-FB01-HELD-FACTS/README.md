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
- `gen2.py` (+ `ap.py`): most Astra values are read from the named report at generation time, but the S31 wording and some S26 substitutions are embedded in the script as literals (they match the reports; corrected at r2 after review). The flagged new wording is literal with a NEW WORDING note in each patch op. The generator imports a producer-local helper; the committed TypeScript patches are the reproducible route.
- Local full gate GATE_RC=0.

## r2 (Astra Pro RETURN at def19e7)
- **S31 Q1 heparin trad_batchD_02**: aPTT stays 130 s (target 60–80 s). Final question replaced with Astra's exact EN/ZH (results to highlight in an urgent update about the safety of this infusion), and byChoice E replaced (unexpected fall to 32% from a normal baseline; no blanket 37–52% interval). Key A,B,E, max 3 unchanged.
- **S26 Q51 COPD gpt_deepen_2026_06_23_bow_01**: stem sentence three replaced with Astra's exact EN/ZH (the unit classifies the combination as high risk; no longer names the escalation action), and rationale.correct replaced (acute-on-chronic uncertainty; assess, escalate for ventilatory support, reassess). All five keyed tokens and the NIV feedback unchanged.
- Refeeding, clozapine, DNI and cane: accepted unchanged.
- Patches `2026-12-27-fb01-held-facts-r2-{gemini,gpt}.ts` (3 + 3 ops), generator `gen2r2.py`. The gen2.py description above is corrected (it embeds some reviewer text as literals).
- `history-check.txt` (r2 checker): ALL PASS; exhaustive old-vs-new scoring now counts complete responses only (bowtie: exactly the keyed number of actions and parameters): 891/891 identical, matching Astra's independent count. r1 enumerated 2,135 sets including 1,244 incomplete bowtie combinations.
- Gates: every Promotion Gate workflow step run locally plus tsc, strict validate-bank on all 13 banks and 8 extra suites.
