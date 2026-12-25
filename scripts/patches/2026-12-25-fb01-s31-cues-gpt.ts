// MAINT-2026-12-25-FB01-S31-CUES · s31 cue removal (Q18, Q28, Q29) (gpt-canonical)
// Preconditions from 8c0fbdda083ca6538841fa3cf7ba3d4ed613bc52
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gpt_deepen_2026_06_23_bcc_08",
    path: ["stem"],
    before: {"en": "A client reports sleeping 8 hours but waking with morning headaches and feeling sleepy during the day. The partner reports loud snoring and repeated pauses in breathing followed by gasping. Body mass index is 36 kg/m², blood pressure is 154/92 mm Hg, and oxygen saturation drops to 86% during observed sleep. The provider's order set allows the nurse to apply prescribed CPAP at night and avoid sedating sleep medications when obstructive sleep apnea is suspected. Complete the bowtie.", "zh": "一名患者说自己睡了 8 小时，但早晨醒来头痛，白天嗜睡。伴侣描述患者鼾声很大，反复出现呼吸暂停后又喘气。BMI 为 36 kg/m²，血压 154/92 mm Hg，观察睡眠时血氧饱和度降至 86%。医嘱集允许护士在疑似阻塞性睡眠呼吸暂停时夜间使用已开立的 CPAP，并避免使用镇静性睡眠药物。请完成蝴蝶题。"},
    after: {"en": "A client reports sleeping 8 hours but waking with morning headaches and feeling sleepy during the day. The partner reports loud snoring and repeated pauses in breathing followed by gasping. Body mass index is 36 kg/m², blood pressure is 154/92 mm Hg, and oxygen saturation drops to 86% during observed sleep. An overnight sleep study documented repeated pauses in airflow despite continued respiratory effort. A nighttime respiratory treatment has been prescribed. Complete the bowtie.", "zh": "一名患者说自己睡了 8 小时，但早晨醒来头痛，白天嗜睡。伴侣描述患者鼾声很大，反复出现呼吸暂停后又喘气。BMI 为 36 kg/m²，血压 154/92 mm Hg，观察睡眠时血氧饱和度降至 86%。夜间睡眠监测记录到患者在仍有呼吸努力的情况下反复出现气流中断。医生已开立夜间呼吸治疗医嘱。请完成蝴蝶结题。"},
    note: "s31 Q28 C2, Astra Pro independent adjudication 2026-12-25 (REPAIR): key, IDs and order unchanged.",
  }),
  setValue({
    id: "gpt_deepen_2026_06_23_bcc_08",
    path: ["rationale", "byChoice", {"refId": "bcc08_act_cpap"}],
    before: {"refId": "bcc08_act_cpap", "en": "CPAP is prescribed in the stem and helps splint the airway open.", "zh": "题干中已有 CPAP 医嘱，可帮助撑开气道。"},
    after: {"refId": "bcc08_act_cpap", "en": "Prescribed CPAP provides positive airway pressure that helps prevent upper-airway collapse during sleep.", "zh": "遵医嘱使用持续气道正压通气，可帮助防止睡眠期间上气道塌陷。"},
    note: "s31 Q28 C2, Astra Pro independent adjudication 2026-12-25 (REPAIR): key, IDs and order unchanged.",
  }),
  setValue({
    id: "gpt_deepen_2026_06_23_bcc_08",
    path: ["bowtie", "parameters", "tokens", {"id": "bcc08_param_daytime"}],
    before: {"id": "bcc08_param_daytime", "en": "Morning headache, daytime sleepiness, and CPAP tolerance", "zh": "晨起头痛、白天嗜睡和 CPAP 耐受情况"},
    after: {"id": "bcc08_param_daytime", "en": "Morning headaches, daytime sleepiness and tolerance of the prescribed treatment.", "zh": "晨起头痛、白天嗜睡及对所开立治疗的耐受情况。"},
    note: "s31 Q28 C2, Astra Pro independent adjudication 2026-12-25 (REPAIR): key, IDs and order unchanged.",
  }),
  setValue({
    id: "gpt_deepen_2026_06_23_bcc_08",
    path: ["rationale", "byChoice", {"refId": "bcc08_param_daytime"}],
    before: {"refId": "bcc08_param_daytime", "en": "Morning headache, sleepiness, and CPAP tolerance show symptom burden and treatment response.", "zh": "晨起头痛、嗜睡和 CPAP 耐受情况可反映症状负担和治疗反应。"},
    after: {"refId": "bcc08_param_daytime", "en": "Morning headache, sleepiness and tolerance of the prescribed treatment show symptom burden and treatment response.", "zh": "晨起头痛、嗜睡及对所开立治疗的耐受情况可反映症状负担和治疗反应。"},
    note: "s31 Q28 C2, Astra Pro independent adjudication 2026-12-25 (REPAIR): key, IDs and order unchanged.",
  }),
  setValue({
    id: "gpt_deepen_2026_06_22_bow_10",
    path: ["stem"],
    before: {"en": "A client with type 2 diabetes is prescribed metformin. The client is scheduled for a contrast-enhanced CT scan today. The unit protocol states: hold metformin on the day of iodinated contrast administration and restart only when renal function is reassessed and the provider approves.", "zh": "一名2型糖尿病患者有二甲双胍医嘱。患者今天计划进行增强 CT 检查。病区流程规定：使用含碘造影剂当天暂停二甲双胍，只有在重新评估肾功能并经医嘱提供者同意后才可恢复。"},
    after: {"en": "A client taking metformin for type 2 diabetes has a stable eGFR of 50 mL/min/1.73 m² and no acute kidney injury. A CT scan with intravenous iodinated contrast is scheduled today. The unit follows the FDA-approved metformin prescribing information.", "zh": "一名服用二甲双胍的2型糖尿病患者，eGFR稳定在50 mL/min/1.73 m²，无急性肾损伤。患者今天将接受静脉注射含碘对比剂的增强CT检查。本病区遵循美国FDA批准的二甲双胍药品说明书。"},
    note: "s31 Q29 C3, Astra Pro independent adjudication 2026-12-25 (REPAIR): key, IDs and order unchanged.",
  }),
  setValue({
    id: "gpt_deepen_2026_06_22_bow_10",
    path: ["dropdowns", {"id": "action"}, "options", {"id": "a1"}],
    before: {"id": "a1", "en": "hold metformin according to the unit protocol", "zh": "按病区流程暂停二甲双胍"},
    after: {"id": "a1", "en": "withhold the scheduled metformin dose", "zh": "暂停本次二甲双胍给药"},
    note: "s31 Q29 C3, Astra Pro independent adjudication 2026-12-25 (REPAIR): key, IDs and order unchanged.",
  }),
  setValue({
    id: "gpt_deepen_2026_06_22_bow_10",
    path: ["rationale", "correct"],
    before: {"en": "The local protocol directs the nurse to hold metformin for iodinated contrast exposure and to ensure renal function is reassessed before restart. Creatinine/eGFR and blood glucose are relevant monitoring parameters.", "zh": "本地流程要求在使用含碘造影剂时暂停二甲双胍，并在重新开始前确保肾功能已复评。肌酐/eGFR 和血糖是相关监测指标。"},
    after: {"en": "Under the specified FDA labeling, a client with this eGFR should have metformin withheld at or before iodinated contrast administration. Reassess eGFR 48 hours afterward and restart when renal function is stable and treatment is approved. Monitor blood glucose during the interruption.", "zh": "按照题目指定的FDA药品说明书，该患者的eGFR处于需要在使用含碘对比剂时或之前暂停二甲双胍的范围。检查48小时后重新评估eGFR，确认肾功能稳定并获准后再恢复用药。暂停期间监测血糖。"},
    note: "s31 Q29 C3, Astra Pro independent adjudication 2026-12-25 (REPAIR): key, IDs and order unchanged.",
  }),
  setValue({
    id: "gpt_deepen_2026_06_22_bow_10",
    path: ["testTakingStrategy"],
    before: {"en": "When the stem gives a facility protocol, use it as the rule for the item. The safest answer must follow the protocol exactly and monitor the parameters tied to the reason for the hold.", "zh": "当题干给出机构流程时，要把它作为本题规则。最安全的答案必须严格遵循流程，并监测与暂停原因相关的指标。"},
    after: {"en": "Identify the contrast route, kidney function and applicable prescribing guidance before deciding whether to interrupt metformin.", "zh": "判断是否暂停二甲双胍前，应明确对比剂给药途径、肾功能及适用的用药指导。"},
    note: "s31 Q29 C3, Astra Pro independent adjudication 2026-12-25 (REPAIR): key, IDs and order unchanged.",
  }),
  setValue({
    id: "gpt_deepen_2026_06_22_bow_10",
    path: ["rationale", "byChoice", {"refId": "action.a1"}],
    before: {"refId": "action.a1", "en": "Holding metformin follows the stated protocol for iodinated contrast exposure.", "zh": "暂停二甲双胍符合题干中含碘造影剂暴露的流程。"},
    after: {"refId": "action.a1", "en": "Under the specified FDA labeling, metformin is withheld at or before iodinated contrast for a client with this eGFR.", "zh": "按照题目指定的FDA药品说明书，该eGFR范围的患者应在使用含碘对比剂时或之前暂停二甲双胍。"},
    note: "s31 Q29 C3, Astra Pro independent adjudication 2026-12-25 (REPAIR): key, IDs and order unchanged.",
  }),
  setValue({
    id: "gpt_deepen_2026_06_22_bow_10",
    path: ["rationale", "byChoice", {"refId": "action.a2"}],
    before: {"refId": "action.a2", "en": "Administering metformin before transport conflicts with the stated protocol.", "zh": "转运前给予二甲双胍与题干流程相矛盾。"},
    after: {"refId": "action.a2", "en": "Giving metformin immediately before the scan conflicts with the specified labeling for this eGFR.", "zh": "检查前立即给予二甲双胍与该eGFR范围适用的药品说明书相矛盾。"},
    note: "s31 Q29 C3, Astra Pro independent adjudication 2026-12-25 (REPAIR): key, IDs and order unchanged.",
  }),
  setValue({
    id: "gpt_deepen_2026_06_22_bow_10",
    path: ["rationale", "byChoice", {"refId": "action.a3"}],
    before: {"refId": "action.a3", "en": "Restarting without renal reassessment bypasses the condition required in the protocol.", "zh": "未复评肾功能就恢复用药，绕过了流程要求的条件。"},
    after: {"refId": "action.a3", "en": "Restarting without reassessing eGFR after 48 hours bypasses the condition in the specified labeling.", "zh": "未在48小时后重新评估eGFR就恢复用药，绕过了药品说明书规定的条件。"},
    note: "s31 Q29 C3, Astra Pro independent adjudication 2026-12-25 (REPAIR): key, IDs and order unchanged.",
  }),
]);
