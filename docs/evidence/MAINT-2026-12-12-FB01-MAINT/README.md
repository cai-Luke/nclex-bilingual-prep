# MAINT-2026-12-12-FB01-MAINT render check

`dist/` built from this branch (on main `567eea6`), `file://…/dist/index.html?dev=1`, Preview Lab → Newest → Live answer, 1280×900. Each standalone item was answered with its key, submitted, and shown with "Show full Chinese" expanded. Matrix items were checked before Submit for the changed label or stem. No page errors.

```
gemini_p1_10 | result: Correct answer | expected strings: [["PCV15, PCV20 or PCV21",true],["PCV21",true],["50 to 74 who are at increased risk",true],["50 至 74 岁",true]]
claude_a_mc_alendronate_teaching_49 | result: Correct answer | expected strings: [["until after the first food of the day",true],["直到吃完当天的第一餐",true]]
vit_07 | result: Correct answer | expected strings: [["hemorrhage must still be ruled out",true],["仍须排除出血",true]]
gpt_canonical_mc_staff_assignment_057 | result: Correct answer | expected strings: [["当班主管护士正在",true]]
gemini_c6_01 | result: Correct answer | expected strings: [["清除致伤化学物质（冲洗）",true]]
ekg_b2_mc_07 | result: Correct answer | expected strings: [["characteristic of atrial flutter",true],["将心房率（300）除以心室率（75）",true]]
mc_potassium_preop_notify_021 | result: Correct answer | expected strings: [["Perioperative Care",true]]
gemini_p10_9 | result: Correct answer | expected strings: [["Therapeutic Communication",true]]
gen_hpm_batch1_2 | result: Correct answer | expected strings: [["at least 400 mcg of folic acid",true],["600 mcg dietary folate equivalents",true],["至少400微克叶酸",true],["未重新加热至热气腾腾的熟食肉类",true]]
gemini_ppt_ngn_2026_06_22_q8 | result: Correct answer | expected strings: [["avoided unless the provider prescribes them",true],["限制饮酒并避免酗酒",true]]
sata_prioritize_change_condition_002 | result: Correct answer | expected strings: [["出现喉鸣和颈部肿胀加重",true],["甲状腺术后喉鸣",true]]
gap_50_mc_05 | result: Full marks this attempt · Removed from Needs review | expected strings: [["is asked to sign an AMA form",true],["does not by itself release the hospital",true],["该表单本身并不能免除医院的责任",true]]
gpt_gap_jun12_matrix_pressure_injury_staging_01 | result: (not submitted; label/stem check) | expected strings: [["suspected deep damage, or base not visible",true],["疑似深部损伤或基底不可见",true]]
gpt_gap_2026_06_12_nonmcq_balanced_b_matrix_stroke_rehab_10 | result: (not submitted; label/stem check) | expected strings: [["花蜜状稠度（轻度稠）液体",true]]
```

Case-part rationales and the other post-Submit text were checked against the bank string by string. Present: 胎心监护令人放心, 渗透性利尿和脱水, 提示颅内压增高晚期及即将发生的脑疝, 肠内营养泵以 mL/hr, "mixed DKA/HHS", "should not be softened or removed", "DNR 医嘱的适用范围可避免". Absent: "较为 reassuring", "利尿 and", "晚期 and", and 喘鸣 in sata_prioritize_change_condition_002.
