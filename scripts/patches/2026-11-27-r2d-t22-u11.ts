import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    "id": "gpt_deepen_2026_06_23_bow_05",
    "path": [
      "stem",
      "zh"
    ],
    "before": "一名肺炎患者发热并意识混乱。血压 82/46 mm Hg，MAP 58 mm Hg，心率 128 次/分，呼吸 28 次/分，4 L/min 氧气下 SpO₂ 92%，乳酸 3.4 mmol/L，尿量 15 mL/hr。右肺底有湿啰音；无胸痛。本题脓毒症流程规定：疑似感染加 MAP < 65 或乳酸 ≥ 2，需要采集培养、给予抗生素、液体复苏并升级处理。完成 bowtie。",
    "after": "一名肺炎患者发热并意识混乱。血压 82/46 mm Hg，MAP 58 mm Hg，心率 128 次/分，呼吸 28 次/分，4 L/min 氧气下 SpO₂ 92%，乳酸 3.4 mmol/L，尿量 15 mL/hr。右肺底有湿啰音；无胸痛。本题脓毒症流程规定：疑似感染且符合 MAP < 65 或乳酸 ≥ 2 中任一条件时，需采集标本送培养、给予抗生素、液体复苏并升级处理。请完成蝴蝶结题。"
  }),
]);
