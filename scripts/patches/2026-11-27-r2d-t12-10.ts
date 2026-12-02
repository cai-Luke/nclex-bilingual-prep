import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gpt_pharm_easy_medium_2026_06_21_a_highlight_warfarin_rec_07",
    path: ["highlight", "segments", 1, "zh"],
    before: "患者因房颤每晚服用 warfarin 5 mg。",
    after: "患者因房颤每晚服用华法林 5 mg。",
  }),
  setValue({
    id: "gpt_pharm_easy_medium_2026_06_21_a_highlight_warfarin_rec_07",
    path: ["highlight", "segments", 2, "zh"],
    before: "出院处方包括 trimethoprim-sulfamethoxazole 治疗尿路感染。",
    after: "出院处方中开具了甲氧苄啶与磺胺甲噁唑的复方制剂，用于治疗尿路感染。",
  }),
  setValue({
    id: "gpt_pharm_easy_medium_2026_06_21_a_highlight_warfarin_rec_07",
    path: ["highlight", "segments", 3, "zh"],
    before: "患者因膝痛每天两次服用 naproxen 500 mg。",
    after: "患者因膝痛服用萘普生，每次 500 mg，每日两次。",
  }),
  setValue({
    id: "gpt_pharm_easy_medium_2026_06_21_a_highlight_warfarin_rec_07",
    path: ["highlight", "segments", 4, "zh"],
    before: "患者睡前服用 acetaminophen 650 mg 一次。",
    after: "患者睡前服用一次对乙酰氨基酚，剂量为 650 mg。",
  }),
  setValue({
    id: "gpt_pharm_easy_medium_2026_06_21_a_highlight_warfarin_rec_07",
    path: ["rationale", "byChoice", 0, "zh"],
    before: "Warfarin 本身提示患者有抗凝出血风险。",
    after: "华法林具有抗凝作用，患者用药期间本身就有出血风险。",
  }),
  setValue({
    id: "gpt_pharm_easy_medium_2026_06_21_a_highlight_warfarin_rec_07",
    path: ["rationale", "byChoice", 1, "zh"],
    before: "Trimethoprim-sulfamethoxazole 可与 warfarin 相互作用，需要澄清和监测。",
    after: "甲氧苄啶与磺胺甲噁唑的复方制剂可与华法林发生相互作用，需要核实用药并进行监测。",
  }),
  setValue({
    id: "gpt_pharm_easy_medium_2026_06_21_a_highlight_warfarin_rec_07",
    path: ["rationale", "byChoice", 2, "zh"],
    before: "Naproxen 属 NSAID，与抗凝治疗合用可增加出血风险。",
    after: "萘普生属于非甾体抗炎药，与抗凝药合用可增加出血风险。",
  }),
  setValue({
    id: "gpt_pharm_easy_medium_2026_06_21_a_highlight_warfarin_rec_07",
    path: ["rationale", "byChoice", 3, "zh"],
    before: "这里的 acetaminophen 用法不是本题关键出血风险相互作用。",
    after: "记录中对乙酰氨基酚的这种用法并非需要重点关注的出血风险相互作用。",
  }),
  setValue({
    id: "gpt_pharm_easy_medium_2026_06_21_a_highlight_warfarin_rec_07",
    path: ["rationale", "correct", "zh"],
    before: "Warfarin 是抗凝药。开始使用 trimethoprim-sulfamethoxazole 以及服用 naproxen 均可能增加出血风险，需在用药核对中澄清。睡前单次 acetaminophen 和保留用药清单不是本记录中的出血风险警讯。",
    after: "华法林是一种抗凝药。开始使用甲氧苄啶与磺胺甲噁唑的复方制剂，以及服用萘普生，均可增加出血风险，用药核对时需进一步核实。睡前单次服用对乙酰氨基酚和保留书面用药清单均非这份记录中的出血风险警讯。",
  }),
]);
