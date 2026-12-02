import { runPatch, type PatchOp } from "../patch-raw";

const ops: PatchOp[] = [
  {
    "kind": "setValue",
    "id": "gpt_2026_07_03_2114_t2_05_palliative_dyspnea_dropdown",
    "path": [
      "dropdowns",
      1,
      "options",
      0,
      "zh"
    ],
    "before": "给予医嘱的 morphine，并解释其用途是缓解呼吸困难",
    "after": "按医嘱给予吗啡，并说明其用途是缓解呼吸困难"
  },
  {
    "kind": "setValue",
    "id": "gpt_2026_07_03_2114_t2_05_palliative_dyspnea_dropdown",
    "path": [
      "dropdowns",
      1,
      "options",
      1,
      "zh"
    ],
    "before": "告诉家属 morphine 只在预计数分钟内死亡时使用",
    "after": "告诉家属，只有预计患者会在数分钟内死亡时才使用吗啡"
  },
  {
    "kind": "setValue",
    "id": "gpt_2026_07_03_2114_t2_05_palliative_dyspnea_dropdown",
    "path": [
      "dropdowns",
      1,
      "options",
      2,
      "zh"
    ],
    "before": "等氧饱和度升至 94% 以上后再给予 morphine",
    "after": "暂缓给予吗啡，直到氧饱和度超过 94%"
  },
  {
    "kind": "setValue",
    "id": "gpt_2026_07_03_2114_t2_05_palliative_dyspnea_dropdown",
    "path": [
      "rationale",
      "correct",
      "zh"
    ],
    "before": "题干中的护理计划明确优先缓解呼吸困难，而不是追求氧饱和度数字。医嘱的低剂量 morphine 可用于临终期 dyspnea，护士同时解释舒适目标并监测患者反应。",
    "after": "护理计划将缓解呼吸困难放在达到目标氧饱和度之前。可按医嘱给予低剂量吗啡缓解临终期呼吸困难，同时向家属解释用药是为了让患者舒适，并监测患者的反应。"
  },
  {
    "kind": "setValue",
    "id": "gpt_2026_07_03_2114_t2_05_palliative_dyspnea_dropdown",
    "path": [
      "stem",
      "zh"
    ],
    "before": "一名终末期肺病患者正在接受以舒适为目标的护理。护理计划写明：优先缓解 dyspnea，而不是追求目标氧饱和度。已有 PRN 医嘱：morphine 口服液 2 mg，每 1 小时按需用于 dyspnea。患者端坐、焦虑，并说：“我喘不上气。”呼吸 28 次/分，在平时氧流量下氧饱和度 85%。家属询问使用 morphine 是否表示护士“放弃治疗”。",
    "after": "一名终末期肺病患者正在接受以舒适为目标的护理。护理计划要求优先缓解呼吸困难，即使氧饱和度尚未达到目标。已有按需医嘱：吗啡口服液 2 mg，每 1 小时可按需给药以缓解呼吸困难。患者坐直，感到焦虑，说：“我喘不上气。”呼吸 28 次/分，按平时的氧流量吸氧时氧饱和度为 85%。家属询问，使用吗啡是否表示护士已经“放弃了”。"
  }
];

runPatch(ops);
