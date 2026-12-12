# r2 render and grading check

Fresh build of this branch, `file://…/dist/index.html?dev=1`, Preview Lab → Live answer. Each changed standalone item was submitted with the keyed answer (positive) and with one deliberate error (negative), and the new EN/ZH strings were checked after Submit. [run.sh](run.sh) has the exact inputs. No key changed.

## Browser (positive, then negative)
```
gemini_p1_10 | result: Full marks this attempt · Removed from Needs review | expected strings: [["has never received a pneumococcal vaccine",true],["从未接种过肺炎球菌疫苗",true],["whose vaccination history is unknown",true],["接种史不明",true]]
gemini_p1_10 | result: Not fully correct · Needs review | expected strings: []
claude_a_mc_alendronate_teaching_49 | result: Full marks this attempt · Removed from Needs review | expected strings: [["at least 30 minutes before any food, other drink, or other medicine",true],["服药后至少30分钟内不进食",true],["until after the first food of the day",true]]
claude_a_mc_alendronate_teaching_49 | result: Not fully correct · Needs review | expected strings: []
gemini_ppt_ngn_2026_06_22_q8 | result: Full marks this attempt · Removed from Needs review ; 4 of 4 points | expected strings: [["within the limit the provider advises",true],["控制在医生建议的范围内",true],["unless the provider prescribes them",true],["除非医生开具",true]]
gemini_ppt_ngn_2026_06_22_q8 | result: Not fully correct · Needs review ; 2 of 4 points | expected strings: []
gemini_d1_09_matrix_hhs_neuro | result: Full marks this attempt · Removed from Needs review ; 5 of 5 points | expected strings: [["ketones are absent or only mild",true],["酮体缺如或仅轻度升高",true]]
gemini_d1_09_matrix_hhs_neuro | result: Not fully correct · Needs review ; 4 of 5 points | expected strings: []
gpt_gap_2026_06_12_nonmcq_balanced_b_matrix_stroke_rehab_10 | result: Full marks this attempt · Removed from Needs review ; 5 of 5 points | expected strings: [["花蜜状稠度液体",true]]
gpt_gap_2026_06_12_nonmcq_balanced_b_matrix_stroke_rehab_10 | result: Not fully correct · Needs review ; 4 of 5 points | expected strings: []
ekg_b2_mc_07 | result: Full marks this attempt · Removed from Needs review | expected strings: [["flutter-wave pattern",true]]
ekg_b2_mc_07 | result: Not fully correct · Needs review | expected strings: []
vit_07 | result: Full marks this attempt · Removed from Needs review | expected strings: [["does not always rise",true],["心率并不总是升高",true],["does not always raise the heart rate",true]]
vit_07 | result: Not fully correct · Needs review | expected strings: []
```

## case_dka_01 Part 1 (bank check)
Only the post-Submit rationale changed, and the matrix key is identical to main.
```
case_dka_01_q1 key: [{"rowId": "r1", "columnIds": ["c1"]}, {"rowId": "r2", "columnIds": ["c1"]}, {"rowId": "r3", "columnIds": ["c1"]}]
rationale.correct.en: Kussmaul respirations are the respiratory compensation for metabolic acidosis in DKA, and a fruity breath odor comes from acetone produced by ketosis. High urine specific gravity occurs due to osmotic diuresis and dehydration.
rationale.correct.zh: 库斯莫尔呼吸是 DKA 代谢性酸中毒的呼吸代偿；烂苹果味呼吸则来自酮症产生的丙酮。由于渗透性利尿和脱水，会出现尿比重升高。
```
