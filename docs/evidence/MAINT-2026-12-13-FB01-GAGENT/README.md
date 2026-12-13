# MAINT-2026-12-13-FB01-GAGENT render check

`dist/` built from this branch (on main `1636c98`), `file://…/dist/index.html?dev=1`, Preview Lab → Newest → Live answer, 1280×900, using `render-check.mjs` (copied from MAINT-2026-12-12-FB01-MAINT). MC/SATA/dropdown items were answered with their key and submitted; ordered-response, matrix and fill-in items were checked before Submit for the changed option, row, stem or topic label. "Show full Chinese" was expanded. No page errors.

```
trad_ppt_16 | result: Correct answer | expected strings: [["呋塞米会排钾",true],["呋塞米不影响白细胞计数",true],["迈之灵 absent",true],["力尿 absent",true]]
gemini_p8_10 | result:  | expected strings: [["浸有消毒液的棉球",true]]
gemini_c8_09 | result:  | expected strings: [["用皮肤消毒液（如氯己定）",true]]
trad_batchD_10 | result: Correct answer | expected strings: [["用消毒剂擦拭通路端口",true],["防腐 absent",true]]
gen_bcc_batch1_6 | result: Full marks this attempt · Removed from Needs review | expected strings: [["不需要使用消毒溶液",true],["防腐 absent",true]]
gen_rrp_batch2_02 | result: Correct answer | expected strings: [["确保皮肤消毒剂到达",true],["防腐 absent",true]]
gemini_sic_ngn_2026_06_21_q4 | result: Correct answer | expected strings: [["可以使用消毒剂",true],["防腐 absent",true]]
gpt_canonical_mc_sterile_field_048 | result: Correct answer | expected strings: [["防腐 absent",true]]
gemini_d1_03_matrix_hypercalcemia | result:  | expected strings: [["（袢利尿剂）",true],["Electrolyte Imbalances",true],["回路 absent",true]]
gemini_p9_or_03 | result:  | expected strings: [["扶着家具行走（扶走）",true],["巡航 absent",true]]
claude_a_matrix_neonatal_assessment_46 | result:  | expected strings: [["颅缝重叠",true]]
gap_50_bcc_05 | result:  | expected strings: [["立即冲向厕所以避免意外尿失禁",true]]
gap_50_mc_02 | result:  | expected strings: [["归类到相应的文件下",true]]
gpt_format10c_ect_continuation_maintenance_plan | result: Full marks this attempt · Removed from Needs review | expected strings: [["急性期首轮 ECT 疗程",true],["急性期首轮疗程",true],["原始首轮疗程",true],["原首轮疗程的同意书",true],["指数 absent",true]]
opus_bcc_rehab_2026_06_10_04 | result:  | expected strings: [["Nutritional & Fluid Support",true]]
gpt_u6_matrix_cloze_2026_06_09_matrix_vancomycin_monitoring_01 | result:  | expected strings: [["Medication Safety & Admin",true]]
gemini_c10_06 | result:  | expected strings: [["Respiratory & Infectious Disorders",true],["Physiological Adaptation",true]]
```

Checked in the bank instead of the browser (case rationales only show after every part is submitted; glossary and strategy text after Submit):

- `gemini_gap_case_chronic_hf_05` Part 1 byChoice D: "does not rule out coronary ischemia" / "并不能排除冠状动脉缺血" present; "rules out coronary ischemia but" / "无胸痛排除了" absent.
- `gen_hpm_batch1_5` strategy: "the mnemonic 'I Am PerPlexed'" present; "pneumonic" absent.
- `gemini_d1_03_matrix_hypercalcemia`: 袢利尿剂 in rationale, byChoice r2 and strategy; strategy reads 噻嗪类 = "留住"钙; 回路 and 带走 absent.
- `gap_50_mc_02` strategy: 静态意愿的文件（生前遗嘱）; bare 档 absent.
- `gemini_p9_or_03` glossary termZh 扶走; `claude_a_matrix_neonatal_assessment_46` glossary termZh 颅骨塑形（颅缝重叠）; `gpt_format10c_ect_continuation_maintenance_plan` glossary termZh 首轮 ECT 疗程 (no 指数 left in the item); `gen_rrp_batch2_02` glossary termZh 皮肤消毒剂.
- Bank-wide, 防腐 now appears only in `trad_batchD_21`, where it is correct (sodium as a food preservative).
