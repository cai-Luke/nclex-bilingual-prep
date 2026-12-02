import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    "id": "iot_furosemide_positive_to_negative_crossover",
    "path": [
      "stem",
      "zh"
    ],
    "before": "一名成人患者正在按计划接受静脉注射 furosemide，以管理容量负荷过多。根据记录，哪项陈述最能说明该患者在此期间液体平衡的变化形态？",
    "after": "一名成人患者正按计划静脉使用呋塞米（furosemide）治疗容量负荷过多。根据记录，哪项陈述最能说明该患者在此期间液体平衡的变化形态？"
  }),
]);
