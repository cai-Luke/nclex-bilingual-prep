import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gpt_pharm_easy_medium_2026_06_21_b_highlight_gentamicin_toxicity_08",
    path: ["highlight", "segments", 0, "zh"],
    before: "计划 gentamicin 给药前进展记录：",
    after: "按计划给予庆大霉素前的病程记录：",
  }),
  setValue({
    id: "gpt_pharm_easy_medium_2026_06_21_b_highlight_gentamicin_toxicity_08",
    path: ["highlight", "segments", 1, "zh"],
    before: "治疗开始后 serum creatinine 从 0.8 mg/dL 升至 1.6 mg/dL。",
    after: "自开始治疗以来，血清肌酐从 0.8 mg/dL 升至 1.6 mg/dL。",
  }),
  setValue({
    id: "gpt_pharm_easy_medium_2026_06_21_b_highlight_gentamicin_toxicity_08",
    path: ["rationale", "correct", "zh"],
    before: "Gentamicin 属氨基糖苷类，相关风险包括肾毒性和耳毒性。肌酐升高、尿量低和新发耳鸣都需要在下一剂前跟进。白细胞下降可能提示感染改善，单纯轻度恶心不是关键毒性线索。",
    after: "庆大霉素属于氨基糖苷类抗生素，可能引起肾毒性和耳毒性。肌酐升高、尿量减少和新发耳鸣都需要在下一剂给药前进一步评估。白细胞计数下降可能提示感染对治疗有反应，单独出现轻度恶心并非判断这些毒性的关键线索。",
  }),
  setValue({
    id: "gpt_pharm_easy_medium_2026_06_21_b_highlight_gentamicin_toxicity_08",
    path: ["stem", "zh"],
    before: "一名患者正在接受 IV gentamicin。标出下一次计划给药前需要跟进的线索。",
    after: "患者正在静脉使用庆大霉素。请标出下一次按计划给药前需要进一步评估的线索。",
  }),
]);
