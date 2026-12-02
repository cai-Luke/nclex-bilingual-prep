import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gpt_stroke_2026_06_16_case_acute_ischemic_stroke_warfarin_01_bowtie",
    path: ["bowtie", "actions", "tokens", 1, "zh"],
    before: "按医嘱滴定 nicardipine，以维持规定的收缩压目标",
    after: "按医嘱调节尼卡地平输注速度，使收缩压维持在规定目标",
  }),
  setValue({
    id: "gpt_stroke_2026_06_16_case_acute_ischemic_stroke_warfarin_01_bowtie",
    path: ["bowtie", "actions", "tokens", 3, "zh"],
    before: "现在给予 aspirin 或 clopidogrel 进行缺血性卒中二级预防",
    after: "立即给予阿司匹林或氯吡格雷，用于缺血性卒中的二级预防",
  }),
  setValue({
    id: "gpt_stroke_2026_06_16_case_acute_ischemic_stroke_warfarin_01_bowtie",
    path: ["bowtie", "parameters", "tokens", 0, "zh"],
    before: "nicardipine 输注期间的收缩压趋势",
    after: "尼卡地平输注期间收缩压的变化趋势",
  }),
  setValue({
    id: "gpt_stroke_2026_06_16_case_acute_ischemic_stroke_warfarin_01_bowtie",
    path: ["rationale", "byChoice", 8, "zh"],
    before: "收缩压趋势显示医嘱的 nicardipine 策略是否达到目标或需要升级处理。",
    after: "观察收缩压的变化趋势，可判断按医嘱输注尼卡地平是否达到目标，以及是否需要升级处理。",
  }),
  setValue({
    id: "gpt_stroke_2026_06_16_case_acute_ischemic_stroke_warfarin_01_bowtie",
    path: ["stem", "zh"],
    before: "完成此阶段 4 情境的 bow-tie：左侧 MCA 取栓成功后，患者最初改善，随后出现嗜睡、无语言输出，并出现新的左瞳孔对光反应迟钝。急诊 CT 显示左额顶叶脑实质内出血 3 cm，伴水肿和 4 mm 左向右中线移位。患者已插管，已医嘱逆转 warfarin，nicardipine 正在滴定至医师紧急收缩压目标。",
    after: "请根据第 4 阶段的情况完成蝴蝶结图。左侧大脑中动脉取栓成功后，患者起初好转，随后出现嗜睡、不再说话，左侧瞳孔对光反应新近变得迟钝。急诊 CT 显示左侧额顶叶有 3 cm 的脑实质内出血，伴水肿，中线自左向右移位 4 mm。患者已行气管插管。医师已下达逆转华法林抗凝作用的医嘱，目前正在调节尼卡地平输注速度，以达到紧急医嘱规定的收缩压目标。",
  }),
  setValue({
    id: "gpt_stroke_2026_06_16_case_acute_ischemic_stroke_warfarin_01_bowtie",
    path: ["testTakingStrategy", "zh"],
    before: "做 bow-tie 题时，先确定能解释所有线索的病情，再选择能直接降低或发现最高风险并发症的护理措施和监测指标。",
    after: "做蝴蝶结题时，先判断哪种病情能解释所有线索，再针对风险最高的并发症，选择能直接降低其发生风险的护理措施和能发现该并发症的监测指标。",
  }),
]);
