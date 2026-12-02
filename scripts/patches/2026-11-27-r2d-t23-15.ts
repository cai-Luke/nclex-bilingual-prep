import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    "id": "gpt_pharm_easy_medium_2026_06_21_a_bowtie_opioid_sedation_05",
    "path": [
      "stem",
      "zh"
    ],
    "before": "一名术后患者 30 分钟前接受 IV morphine。现在患者难以唤醒，呼吸 6 次/分，室内空气 SpO₂ 86%，瞳孔针尖样。完成蝴蝶结题。",
    "after": "30 分钟前，一名术后患者经静脉使用了吗啡（morphine）。现在患者难以唤醒，呼吸 6 次/分，室内空气 SpO₂ 86%，瞳孔针尖样。完成蝴蝶结题。"
  }),
  setValue({
    "id": "gpt_pharm_easy_medium_2026_06_21_a_bowtie_opioid_sedation_05",
    "path": [
      "rationale",
      "correct",
      "zh"
    ],
    "before": "IV morphine 后出现重度镇静、呼吸 6 次/分、低氧和针尖样瞳孔，提示阿片类药物导致的呼吸抑制。护士应暂停后续阿片暴露、呼叫帮助，并按医嘱/流程给予纳洛酮，同时严密监测呼吸、镇静程度、SpO₂ 和气道。继续给吗啡或给口服液体都不安全。",
    "after": "静脉给予吗啡后出现重度镇静、呼吸 6 次/分、低氧和针尖样瞳孔，提示阿片类药物导致的呼吸抑制。护士应暂停后续阿片暴露、呼叫帮助，并按医嘱/流程给予纳洛酮，同时严密监测呼吸、镇静程度、SpO₂ 和气道。继续给吗啡或给口服液体都不安全。"
  }),
]);
