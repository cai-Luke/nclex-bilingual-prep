import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    "id": "gpt_case_variceal_hemorrhage_cirrhosis_2026_06_16_01_bowtie",
    "path": [
      "rationale",
      "byChoice",
      4,
      "zh"
    ],
    "before": "正确：腹水中性粒细胞484 cells/µL达到本病例SBP阈值；SBP可加重脑病并诱发肾衰竭，因此需要及时升级处理。",
    "after": "正确：腹水中性粒细胞计数为484 cells/µL，达到本病例中自发性细菌性腹膜炎（SBP）的判定阈值；SBP可加重脑病并诱发肾衰竭，因此需要及时升级处理。"
  }),
  setValue({
    "id": "gpt_case_variceal_hemorrhage_cirrhosis_2026_06_16_01_bowtie",
    "path": [
      "stem",
      "zh"
    ],
    "before": "一名55岁失代偿性肝硬化患者因急性食管静脉曲张出血入院。内镜套扎已成功止血，血红蛋白稳定在7.6 g/dL且无再次呕血。12至24小时后，他出现意识混乱和嗜睡，有扑翼样震颤，氨升至124 µmol/L，肌酐升至1.8 mg/dL且尿量15 mL/hr，诊断性腹腔穿刺显示腹水中性粒细胞484 cells/µL。请完成蝴蝶结题：选择最可能的状况、两个优先护理行动以及两个需要监测的参数。",
    "after": "一名55岁男性失代偿性肝硬化患者因急性食管静脉曲张出血入院。内镜套扎已成功止血，血红蛋白稳定在7.6 g/dL且无再次呕血。12至24小时后，他出现意识混乱和嗜睡，有扑翼样震颤，血氨升至124 µmol/L，肌酐升至1.8 mg/dL且尿量15 mL/hr，诊断性腹腔穿刺显示腹水中性粒细胞计数为484 cells/µL。请完成蝴蝶结题：选择最可能的状况、两项优先护理措施以及两个需要监测的参数。"
  }),
]);
