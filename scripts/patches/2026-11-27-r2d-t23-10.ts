import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    "id": "gpt_format9a_npwt_escalation",
    "path": [
      "stem",
      "zh"
    ],
    "before": "一名患者在腹部伤口清创后使用 3M/Solventum V.A.C. Therapy 装置。护理计划遵循当前 V.A.C. 安全说明：管路/储液罐内出现鲜红色血液、全身性或进展性感染，以及治疗中断超过 2 小时均需立即升级处理。仅标出符合这些升级规则的随访发现。",
    "after": "一名患者在腹部伤口清创后使用 3M/Solventum 的 V.A.C. Therapy 负压伤口治疗装置。护理计划遵循当前 V.A.C. 安全说明：管路/储液罐内出现鲜红色血液、全身性或进展性感染，以及治疗中断超过 2 小时均需立即升级处理。仅标出符合这些升级规则的随访发现。"
  }),
]);
