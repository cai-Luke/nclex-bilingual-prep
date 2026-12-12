import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gemini_p1_10",
    path: ["stem"],
    before: {"en": "A 50-year-old client who has no significant health history asks the nurse about the pneumococcal vaccine. Which information should the nurse provide?", "zh": "一位 50 岁且无重大病史的患者向护士询问肺炎球菌疫苗。护士应提供哪些信息？"},
    after: {"en": "A 50-year-old client who has no significant health history and has never received a pneumococcal vaccine asks the nurse about the pneumococcal vaccine. Which information should the nurse provide?", "zh": "一位 50 岁、无重大病史且从未接种过肺炎球菌疫苗的患者向护士询问肺炎球菌疫苗。护士应提供哪些信息？"},
    note: "MAINT-2026-12-12-FB01-MAINT r2 p1_10 (Sol + GPT): PCV recommendation depends on prior conjugate-vaccine history. Stem now states no prior pneumococcal vaccine; rationale/strategy scope the regimen to adults with no prior or unknown PCV history. Key B unchanged.",
  }),
  setValue({
    id: "gemini_p1_10",
    path: ["rationale", "correct"],
    before: {"en": "In 2024, CDC (ACIP) lowered the age for routine pneumococcal vaccination to 50, so all adults 50 and older should be vaccinated with a pneumococcal conjugate vaccine (PCV15, PCV20 or PCV21; after PCV15, PPSV23 follows a year later). Previously, the routine age was 65. Health promotion for this age group also includes the annual flu vaccine and the shingles vaccine (starting at 50). A single dose of RSV vaccine is recommended for adults 50 to 74 who are at increased risk of severe RSV and for all adults 75 and older.", "zh": "2024 年，CDC (ACIP) 将常规肺炎球菌疫苗接种年龄降至 50 岁，因此所有 50 岁及以上成人都应接种肺炎球菌结合疫苗（PCV15、PCV20 或 PCV21；若接种 PCV15，一年后再接种 PPSV23）。此前常规接种年龄为 65 岁。该年龄段的健康促进还包括每年接种流感疫苗和带状疱疹疫苗（从 50 岁开始）。对于 50 至 74 岁、患重症 RSV 风险增加的成人以及所有 75 岁及以上成人，建议接种一剂 RSV 疫苗。"},
    after: {"en": "In 2024, CDC (ACIP) lowered the age for routine pneumococcal vaccination to 50, so adults 50 and older who have never received a pneumococcal conjugate vaccine, or whose vaccination history is unknown, should receive one (PCV15, PCV20 or PCV21; after PCV15, PPSV23 follows a year later). Adults who already received pneumococcal vaccines follow catch-up guidance based on what they received. Previously, the routine age was 65. Health promotion for this age group also includes the annual flu vaccine and the shingles vaccine (starting at 50). A single dose of RSV vaccine is recommended for adults 50 to 74 who are at increased risk of severe RSV and for all adults 75 and older.", "zh": "2024 年，CDC (ACIP) 将常规肺炎球菌疫苗接种年龄降至 50 岁，因此从未接种过肺炎球菌结合疫苗或接种史不明的 50 岁及以上成人，应接种一剂（PCV15、PCV20 或 PCV21；若接种 PCV15，一年后再接种 PPSV23）。已接种过肺炎球菌疫苗的成人，则根据既往接种情况按补种指南执行。此前常规接种年龄为 65 岁。该年龄段的健康促进还包括每年接种流感疫苗和带状疱疹疫苗（从 50 岁开始）。对于 50 至 74 岁、患重症 RSV 风险增加的成人以及所有 75 岁及以上成人，建议接种一剂 RSV 疫苗。"},
    note: "MAINT-2026-12-12-FB01-MAINT r2",
  }),
  setValue({
    id: "gemini_p1_10",
    path: ["testTakingStrategy"],
    before: {"en": "Know current adult vaccine ages: pneumococcal conjugate vaccine for all adults 50 and older, shingles from 50, and RSV for adults 50 to 74 at increased risk and everyone 75 and older.", "zh": "掌握当前成人疫苗的接种年龄：所有 50 岁及以上成人接种肺炎球菌结合疫苗，带状疱疹疫苗从 50 岁开始，RSV 疫苗适用于风险增加的 50 至 74 岁成人及所有 75 岁及以上成人。"},
    after: {"en": "Know current adult vaccine ages: pneumococcal conjugate vaccine for adults 50 and older with no prior or unknown conjugate-vaccine history, shingles from 50, and RSV for adults 50 to 74 at increased risk and everyone 75 and older.", "zh": "掌握当前成人疫苗的接种年龄：既往未接种或接种史不明的 50 岁及以上成人接种肺炎球菌结合疫苗，带状疱疹疫苗从 50 岁开始，RSV 疫苗适用于风险增加的 50 至 74 岁成人及所有 75 岁及以上成人。"},
    note: "MAINT-2026-12-12-FB01-MAINT r2",
  }),
  setValue({
    id: "gemini_ppt_ngn_2026_06_22_q8",
    path: ["options"],
    before: [{"id": "E", "en": "Limit alcohol and avoid binge drinking, because alcohol can alter warfarin's effect.", "zh": "限制饮酒并避免酗酒，因为酒精会改变华法林的作用。"}, {"id": "A", "en": "Keep intake of green leafy vegetables containing vitamin K consistent.", "zh": "保持含有维生素 K 的绿叶蔬菜的摄入量稳定。"}, {"id": "D", "en": "Report any dark, tarry stools or unexplained bruising immediately.", "zh": "立即汇报任何黑色柏油样便或不明原因的瘀斑。"}, {"id": "C", "en": "Take aspirin or ibuprofen for mild headache or joint pain.", "zh": "出现轻度头痛或关节痛时可服用阿司匹林或布洛芬。"}, {"id": "F", "en": "Stop taking the warfarin if any bleeding occurs and resume when it resolves.", "zh": "如果发生任何出血，应停止服用华法林，并在出血解决后恢复。"}, {"id": "B", "en": "Use a soft-bristled toothbrush to prevent bleeding gums.", "zh": "使用软毛牙刷以防止牙龈出血。"}],
    after: [{"id": "E", "en": "Avoid binge drinking and keep alcohol within the limit the provider advises, because alcohol can alter warfarin's effect.", "zh": "避免酗酒，并将饮酒量控制在医生建议的范围内，因为酒精会改变华法林的作用。"}, {"id": "A", "en": "Keep intake of green leafy vegetables containing vitamin K consistent.", "zh": "保持含有维生素 K 的绿叶蔬菜的摄入量稳定。"}, {"id": "D", "en": "Report any dark, tarry stools or unexplained bruising immediately.", "zh": "立即汇报任何黑色柏油样便或不明原因的瘀斑。"}, {"id": "C", "en": "Take aspirin or ibuprofen for mild headache or joint pain.", "zh": "出现轻度头痛或关节痛时可服用阿司匹林或布洛芬。"}, {"id": "F", "en": "Stop taking the warfarin if any bleeding occurs and resume when it resolves.", "zh": "如果发生任何出血，应停止服用华法林，并在出血解决后恢复。"}, {"id": "B", "en": "Use a soft-bristled toothbrush to prevent bleeding gums.", "zh": "使用软毛牙刷以防止牙龈出血。"}],
    note: "MAINT-2026-12-12-FB01-MAINT r2 warfarin q8 (Sol): alcohol limit individualized by the provider; NSAID/aspirin authorization exception carried into the strategy. Key unchanged.",
  }),
  setValue({
    id: "gemini_ppt_ngn_2026_06_22_q8",
    path: ["testTakingStrategy"],
    before: {"en": "Remember the dietary rule for warfarin: 'consistency' of Vitamin K, not elimination. Avoid NSAIDs/aspirin, and look for signs of abnormal bleeding.", "zh": "记住华法林的饮食规则：维生素 K 的“摄入量一致”，而非完全不吃。避免非甾体抗炎药（NSAIDs）/阿司匹林，并寻找异常出血的迹象。"},
    after: {"en": "Remember the dietary rule for warfarin: 'consistency' of vitamin K, not elimination. Avoid NSAIDs and aspirin unless the provider prescribes them, keep alcohol within the limit the provider advises and avoid binge drinking, and look for signs of abnormal bleeding.", "zh": "记住华法林的饮食规则：维生素 K 的“摄入量一致”，而非完全不吃。除非医生开具，否则避免使用非甾体抗炎药（NSAIDs）和阿司匹林；饮酒量控制在医生建议的范围内并避免酗酒；并注意异常出血的迹象。"},
    note: "MAINT-2026-12-12-FB01-MAINT r2",
  }),
  setValue({
    id: "gemini_d1_09_matrix_hhs_neuro",
    path: ["rationale", "byChoice", {"refId": "r4"}],
    before: {"refId": "r4", "en": "In HHS, enough insulin is present to prevent fat breakdown into ketones.", "zh": "在 HHS 中，存在足够的胰岛素以防止脂肪分解为酮体。"},
    after: {"refId": "r4", "en": "In HHS, enough insulin is usually present to limit ketone production, so ketones are absent or only mild. Marked ketosis points to DKA, and some clients have features of both.", "zh": "HHS 时通常仍有足够的胰岛素限制酮体生成，因此酮体缺如或仅轻度升高。明显的酮症提示 DKA，部分患者可兼具两者的特征。"},
    note: "MAINT-2026-12-12-FB01-MAINT r2 HHS row r4 feedback (Sol): allow mild ketonemia and overlap. Key unchanged.",
  }),
]);
