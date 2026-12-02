import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    "id": "gpt_case_premium_next_case_rehab_pressure_bowel_02",
    "path": [
      "caseStudy",
      "exhibits",
      1,
      "content",
      "zh"
    ],
    "before": "Braden风险因素：活动受限、偶有尿液渗漏导致潮湿、营养尚可、翻身需要协助。骶尾部发粉红色，按压后褪色缓慢。上次排便为4天前。患者报告因工作人员进行非紧急操作而被叫醒，夜间只睡3到4小时。",
    "after": "Braden量表评估所见的风险因素包括活动受限、皮肤偶因漏尿而潮湿、营养状况一般，以及变换体位时需要协助。骶部皮肤呈粉红色，按压时褪色缓慢。上次排便是4天前。患者说，工作人员为处理非紧急事务将其叫醒，因此只睡了3到4小时。"
  }),
]);
