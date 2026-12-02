import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    "id": "gpt_deepen_2026_06_23_bow_06",
    "path": [
      "rationale",
      "byChoice",
      1,
      "zh"
    ],
    "before": "血钙正常，线索是钾相关心电图改变，而不是手足搐搦或 Chvostek/Trousseau 征阳性。",
    "after": "血钙正常。这里的线索是血钾异常引起的心电图改变，并非手足搐搦，也不是面神经叩击征（Chvostek 征）或束臂试验（Trousseau 征）阳性。"
  }),
  setValue({
    "id": "gpt_deepen_2026_06_23_bow_06",
    "path": [
      "stem",
      "zh"
    ],
    "before": "一名慢性肾病患者诉乏力和心悸。遥测显示高尖 T 波和 QRS 增宽。血钾 6.9 mEq/L，钙 9.1 mg/dL，镁 2.0 mg/dL，钠 138 mEq/L。本题流程规定：血钾 ≥ 6.5 mEq/L 且有心电图改变属于急症，需要心电监护、升级处理，并按医嘱用钙稳定心肌。完成 bowtie。",
    "after": "一名慢性肾病患者诉乏力和心悸。遥测显示高尖 T 波和 QRS 增宽。血钾 6.9 mEq/L，钙 9.1 mg/dL，镁 2.0 mg/dL，钠 138 mEq/L。本题流程规定：血钾 ≥ 6.5 mEq/L 且有心电图改变属于急症，需要心电监护、升级处理，并按医嘱用钙稳定心肌。请完成蝴蝶结题。"
  }),
]);
