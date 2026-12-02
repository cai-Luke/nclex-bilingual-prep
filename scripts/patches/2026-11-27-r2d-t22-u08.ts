import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    "id": "gpt_deepen_2026_06_23_bow_01",
    "path": [
      "stem",
      "zh"
    ],
    "before": "一名 COPD 急性加重患者逐渐嗜睡。本题流程规定：pH < 7.30、PaCO₂ 升高且意识状态变差时，需要紧急呼吸支持升级。动脉血气：pH 7.28，PaCO₂ 62 mm Hg，HCO₃⁻ 29 mEq/L，鼻导管 2 L/min 时 PaO₂ 58 mm Hg。完成 bowtie。",
    "after": "一名 COPD 急性加重患者逐渐嗜睡。本题流程规定：pH < 7.30、PaCO₂ 持续上升且意识状态恶化时，需紧急升级呼吸支持。动脉血气：pH 7.28，PaCO₂ 62 mm Hg，HCO₃⁻ 29 mEq/L，鼻导管 2 L/min 时 PaO₂ 58 mm Hg。请完成蝴蝶结题。"
  }),
]);
