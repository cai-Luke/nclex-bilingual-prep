import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gemini_gapfill_case_2026_06_10_case_bowel_06",
    path: ["caseStudy", "exhibits"],
    before: [{"id": "history", "title": {"en": "Nursing Assessment", "zh": "护理评估"}, "content": {"en": "Client reports abdominal fullness and no bowel movement for 4 days. Bowel sounds are hypoactive in all quadrants. She is taking oral hydrocodone-acetaminophen for pain. She is on strict bed rest except for physical therapy. Fluid intake is 800 mL/day.", "zh": "患者自述腹部饱胀，已有4天未排便。所有象限肠鸣音减弱。她正在口服氢可酮-对乙酰氨基酚止痛。除物理治疗外，她需严格卧床休息。液体摄入量为800毫升/天。"}}],
    after: [{"id": "history", "title": {"en": "Nursing Assessment", "zh": "护理评估"}, "content": {"en": "Client reports abdominal fullness and no bowel movement for 4 days. Bowel sounds are hypoactive in all quadrants. She is taking oral hydrocodone-acetaminophen for pain. Activity: out of bed only with assistance; she walks short distances with a walker during physical therapy. Fluid intake is 800 mL/day.", "zh": "患者自述腹部饱胀，已有4天未排便。所有象限肠鸣音减弱。她正在口服氢可酮-对乙酰氨基酚止痛。活动：仅可在协助下下床；物理治疗时借助助行器短距离行走。液体摄入量为800毫升/天。"}}],
    note: "MAINT-2026-12-10-CSB4B #35: 'strict bed rest except physical therapy' conflicted with the keyed P3 commode transfer. Activity is now assisted out-of-bed only, which keeps decreased mobility (P1) and permits an assisted commode transfer without naming it.",
  }),
  setValue({
    id: "gemini_gapfill_case_2026_06_10_case_bowel_06",
    path: ["caseStudy", "questions", {"id": "gemini_gapfill_case_2026_06_10_case_bowel_06_q2"}, "matrix"],
    before: {"rows": [{"id": "r1", "en": "Encourage fluid intake of 2000-3000 mL/day (if not contraindicated).", "zh": "鼓励每天摄入2000-3000毫升液体（如无禁忌）。"}, {"id": "r2", "en": "Administer a prescribed daily stimulant laxative long-term.", "zh": "长期给予处方的每日刺激性泻药。"}, {"id": "r3", "en": "Provide high-fiber snacks like prunes or bran.", "zh": "提供高纤维零食，如西梅干或麸皮。"}, {"id": "r4", "en": "Administer docusate sodium daily as prescribed.", "zh": "按医嘱每天给予多库酯钠(docusate sodium)。"}], "columns": [{"id": "c2", "en": "Question", "zh": "质疑"}, {"id": "c1", "en": "Implement", "zh": "执行"}], "selectionMode": "single_per_row"},
    after: {"rows": [{"id": "r1", "en": "Encourage fluid intake of 2000-3000 mL/day (if not contraindicated).", "zh": "鼓励每天摄入2000-3000毫升液体（如无禁忌）。"}, {"id": "r2", "en": "Administer the prescribed oral mineral oil every night at bedtime.", "zh": "每晚睡前按医嘱口服矿物油。"}, {"id": "r3", "en": "Provide high-fiber snacks like prunes or bran.", "zh": "提供高纤维零食，如西梅干或麸皮。"}, {"id": "r4", "en": "Administer docusate sodium daily as prescribed.", "zh": "按医嘱每天给予多库酯钠(docusate sodium)。"}], "columns": [{"id": "c2", "en": "Question", "zh": "质疑"}, {"id": "c1", "en": "Implement", "zh": "执行"}], "selectionMode": "single_per_row"},
    note: "MAINT-2026-12-10-CSB4B #37: the 'question long-term stimulant laxative' row taught inevitable dependence, but scheduled stimulant laxatives are standard for opioid-induced constipation (AGA/ACG 2023; AGA 2019 OIC). Row r2 now tests oral mineral oil in a 70-year-old on limited mobility (aspiration and lipoid pneumonia risk; AGS Beers Criteria 2023: avoid). Row ID and key (Question) unchanged; reviewer decision.",
  }),
  setValue({
    id: "gemini_gapfill_case_2026_06_10_case_bowel_06",
    path: ["caseStudy", "questions", {"id": "gemini_gapfill_case_2026_06_10_case_bowel_06_q2"}, "rationale"],
    before: {"correct": {"en": "Hydration, fiber, and stool softeners (docusate) are first-line treatments. Long-term use of stimulant laxatives causes bowel dependence and should be questioned.", "zh": "补水、纤维和粪便软化剂（多库酯钠）是一线治疗方案。长期使用刺激性泻药会导致肠道依赖，应该提出质疑。"}, "byChoice": [{"refId": "r1", "en": "Adequate fluids keep stool soft.", "zh": "充足的液体能保持粪便柔软。"}, {"refId": "r2", "en": "Stimulant laxatives should be used short-term to avoid dependence.", "zh": "刺激性泻药应短期使用以避免产生依赖性。"}, {"refId": "r3", "en": "Fiber adds bulk, stimulating peristalsis.", "zh": "纤维增加体积，刺激肠道蠕动。"}, {"refId": "r4", "en": "Docusate is a safe, routine stool softener to counteract opioid effects.", "zh": "多库酯钠是一种安全、常规的粪便软化剂，可抵消阿片类药物的影响。"}]},
    after: {"correct": {"en": "Fluids, fiber as tolerated, and a prescribed bowel regimen are appropriate for this client. A stool softener such as docusate keeps stool soft but does little on its own against opioid-slowed motility, so it is usually paired with a stimulant laxative such as senna. Oral mineral oil should be questioned in an older adult with limited mobility, because aspirating it can cause lipoid pneumonia.", "zh": "补充液体、在耐受范围内增加纤维，以及按医嘱的排便方案，都适合该患者。多库酯钠等粪便软化剂可使粪便保持柔软，但单用对阿片类药物导致的肠蠕动减慢作用有限，因此通常与番泻叶等刺激性泻药联用。对于活动受限的老年人，应质疑口服矿物油，因为误吸矿物油可导致类脂性肺炎。"}, "byChoice": [{"refId": "r1", "en": "Adequate fluids keep stool soft.", "zh": "充足的液体能保持粪便柔软。"}, {"refId": "r2", "en": "Oral mineral oil can be aspirated, especially by an older adult who spends long periods lying down, causing lipoid pneumonia; it also reduces absorption of fat-soluble vitamins. Ask the provider about a safer laxative.", "zh": "口服矿物油可能被误吸，尤其是长时间卧位的老年人，可导致类脂性肺炎；它还会减少脂溶性维生素的吸收。应与医生确认改用更安全的泻药。"}, {"refId": "r3", "en": "Fiber adds bulk, stimulating peristalsis.", "zh": "纤维增加体积，刺激肠道蠕动。"}, {"refId": "r4", "en": "Docusate softens stool and is reasonable as prescribed, but it does not counteract opioid slowing of the bowel by itself; a stimulant laxative is usually added.", "zh": "多库酯钠可软化粪便，按医嘱给予是合理的，但它本身不能抵消阿片类药物导致的肠蠕动减慢；通常需加用刺激性泻药。"}]},
    note: "MAINT-2026-12-10-CSB4B #36 (docusate does not counteract opioid effects alone; AGA 2019 OIC, AGA/ACG 2023) and #37 rationale for the new r2.",
  }),
  setValue({
    id: "gemini_gapfill_case_2026_06_10_case_bowel_06",
    path: ["caseStudy", "questions", {"id": "gemini_gapfill_case_2026_06_10_case_bowel_06_q2"}, "testTakingStrategy"],
    before: {"en": "Distinguish between safe, routine bowel regimens and those with long-term risks.", "zh": "区分安全、常规的排便方案和具有长期风险的排便方案。"},
    after: {"en": "Distinguish routine bowel measures from a medication whose risk outweighs its benefit for this client.", "zh": "区分常规的排便措施与对该患者风险大于获益的药物。"},
    note: "MAINT-2026-12-10-CSB4B #37.",
  }),
]);
