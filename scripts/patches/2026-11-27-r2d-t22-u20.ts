import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    "id": "gpt_format10c_occupational_sharps_hiv_pep_sequence",
    "path": [
      "stem",
      "zh"
    ],
    "before": "一名护士被刚用于患者静脉的空心针深度刺伤。来源患者的 HIV 状态未知，护士未使用 PrEP。在紧急职业健康评估中，临床人员判定需要 HIV PEP。请按顺序排列暴露护士的暴露后照护措施。",
    "after": "一名护士被一枚刚用于患者静脉的空心针深深刺伤。该患者的 HIV 感染状况不明，护士未使用 HIV 暴露前预防用药（PrEP）。紧急职业健康评估时，临床人员判定该护士有 HIV 暴露后预防（PEP）的指征。请按先后顺序排列该护士暴露后的处置措施。"
  }),
]);
