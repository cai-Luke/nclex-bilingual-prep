import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    "id": "gpt_format8b_doxorubicin_extravasation",
    "path": [
      "stem",
      "zh"
    ],
    "before": "外周静脉输注多柔比星时，患者诉静脉部位灼痛并出现肿胀。机构采用 eviQ 的 SLAP 流程及多柔比星处理方案：完成评估后，冷敷 15–20 分钟，并开始医嘱中的 99% DMSO 方案。请按顺序排列。不要冲洗管路。",
    "after": "外周静脉输注多柔比星时，患者诉静脉部位灼痛并出现肿胀。本机构采用 eviQ 指南中的 SLAP 流程及多柔比星处理方案：完成评估后，冷敷 15–20 分钟，并开始医嘱规定的 99% 二甲基亚砜（DMSO）方案。请按顺序排列。不要冲洗管路。"
  }),
  setValue({
    "id": "gpt_format8b_doxorubicin_extravasation",
    "path": [
      "rationale",
      "correct",
      "zh"
    ],
    "before": "eviQ 的首要顺序为 STOP（停止）、LEAVE（保留）、ASPIRATE（抽吸）、PLAN（计划）。抽吸后评估、标记并拍照，再执行题干所指定的多柔比星冷敷与 DMSO 方案。在抽吸前拔除或冲洗通路可能使残留发疱剂扩散，或失去抽吸通道。",
    "after": "eviQ 指南规定的初步处理顺序为 STOP（停止）、LEAVE（保留）、ASPIRATE（抽吸）、PLAN（计划）。抽吸后评估、标记并拍照，再执行题干所指定的多柔比星外渗的冷敷与二甲基亚砜（DMSO）处理方案。在抽吸前拔除或冲洗通路可能使残留发疱剂扩散，或失去抽吸通道。"
  }),
]);
