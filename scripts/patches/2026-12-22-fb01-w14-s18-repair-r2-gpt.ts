// MAINT-2026-12-22-FB01-W14-S18-REPAIR r2 · Neon/Workasaurus RETURN at ac98148 (gpt-canonical)
// Preconditions from 0486cf8 (ac98148 + main 6a49746)
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gpt_deepen_2026_06_23_bcc_09",
    path: ["stem", "en"],
    before: "A client receiving palliative care for metastatic cancer has been taking oral morphine every 4 hours for several days. Pain is 2/10, but the family reports new confusion and seeing insects on the wall. The nurse observes intermittent arm myoclonus, pinpoint pupils, and increased sleepiness. Respiratory rate is 12/min and oxygen saturation is 93% on 2 L/min nasal cannula. Unit policy allows the nurse to hold a scheduled medication that appears unsafe pending prompt provider review. Complete the bowtie.",
    after: "A client receiving palliative care for metastatic cancer has been taking oral morphine every 4 hours for several days. Pain is 2/10, but the family reports new confusion and seeing insects on the wall. The nurse observes intermittent arm myoclonus, pinpoint pupils, and increased sleepiness. Respiratory rate is 12/min and oxygen saturation is 93% on 2 L/min nasal cannula. Complete the bowtie.",
    note: "r2 (Neon independent RETURN 2026-12-22, Workasaurus concurs): policy sentence still telegraphed keyed hold/notify; deleted from both stems.",
  }),
  setValue({
    id: "gpt_deepen_2026_06_23_bcc_09",
    path: ["stem", "zh"],
    before: "一名转移性癌症姑息治疗患者已连续数天每 4 小时口服吗啡。疼痛 2/10，但家属报告患者新出现意识混乱，并说墙上有虫子。护士观察到间歇性上肢肌阵挛、针尖样瞳孔和嗜睡加重。呼吸频率 12 次/分，经鼻导管 2 L/分吸氧时血氧饱和度 93%。病区政策允许护士在按时用药看似不安全时暂缓给药，并尽快请医务人员复核。请完成蝴蝶结题。",
    after: "一名转移性癌症姑息治疗患者已连续数天每 4 小时口服吗啡。疼痛 2/10，但家属报告患者新出现意识混乱，并说墙上有虫子。护士观察到间歇性上肢肌阵挛、针尖样瞳孔和嗜睡加重。呼吸频率 12 次/分，经鼻导管 2 L/分吸氧时血氧饱和度 93%。请完成蝴蝶结题。",
    note: "r2 (Neon independent RETURN 2026-12-22, Workasaurus concurs): policy sentence still telegraphed keyed hold/notify; deleted from both stems.",
  }),
  setValue({
    id: "gpt_deepen_2026_06_23_bow_09",
    path: ["stem", "en"],
    before: "A client with diabetes received 12 units of insulin lispro for lunch, but the meal tray was delayed. The client is awake, can swallow, and now reports shakiness. Skin is cool and diaphoretic. Capillary glucose is 42 mg/dL. The unit has a hypoglycemia protocol. Complete the bowtie.",
    after: "A client with diabetes received 12 units of insulin lispro for lunch, but the meal tray was delayed. The client is awake, can swallow safely, and now reports shakiness. Skin is cool and diaphoretic. Capillary glucose is 42 mg/dL. The unit has a hypoglycemia protocol. Complete the bowtie.",
    note: "r2 (Neon independent RETURN 2026-12-22, Workasaurus concurs; ADA 2026 + ADA severe-hypoglycemia page): neutral protocol wording, explicit safe swallow, mental-status monitoring, NPO + urgent escalation when unsafe to swallow or unresponsive; keyed token no longer presupposes confusion. Keys unchanged.",
  }),
  setValue({
    id: "gpt_deepen_2026_06_23_bow_09",
    path: ["stem", "en"],
    before: "A client with diabetes received 12 units of insulin lispro for lunch, but the meal tray was delayed. The client is awake, can swallow safely, and now reports shakiness. Skin is cool and diaphoretic. Capillary glucose is 42 mg/dL. The unit has a hypoglycemia protocol. Complete the bowtie.",
    after: "A client with diabetes received 12 units of insulin lispro for lunch, but the meal tray was delayed. The client is awake, can swallow safely, and now reports shakiness. Skin is cool and diaphoretic. Capillary glucose is 42 mg/dL. The unit has a glycemic-management protocol. Complete the bowtie.",
    note: "r2 (Neon independent RETURN 2026-12-22, Workasaurus concurs; ADA 2026 + ADA severe-hypoglycemia page): neutral protocol wording, explicit safe swallow, mental-status monitoring, NPO + urgent escalation when unsafe to swallow or unresponsive; keyed token no longer presupposes confusion. Keys unchanged.",
  }),
  setValue({
    id: "gpt_deepen_2026_06_23_bow_09",
    path: ["stem", "zh"],
    before: "一名糖尿病患者午餐前接受赖脯胰岛素 12 单位，但餐盘延迟送达。患者清醒、可吞咽，现在诉发抖。皮肤凉且出汗。指尖血糖 42 mg/dL。本单位有低血糖处理流程。请完成蝴蝶结题。",
    after: "一名糖尿病患者午餐前接受赖脯胰岛素 12 单位，但餐盘延迟送达。患者清醒、可安全吞咽，现在诉发抖。皮肤凉且出汗。指尖血糖 42 mg/dL。本单位有低血糖处理流程。请完成蝴蝶结题。",
    note: "r2 (Neon independent RETURN 2026-12-22, Workasaurus concurs; ADA 2026 + ADA severe-hypoglycemia page): neutral protocol wording, explicit safe swallow, mental-status monitoring, NPO + urgent escalation when unsafe to swallow or unresponsive; keyed token no longer presupposes confusion. Keys unchanged.",
  }),
  setValue({
    id: "gpt_deepen_2026_06_23_bow_09",
    path: ["stem", "zh"],
    before: "一名糖尿病患者午餐前接受赖脯胰岛素 12 单位，但餐盘延迟送达。患者清醒、可安全吞咽，现在诉发抖。皮肤凉且出汗。指尖血糖 42 mg/dL。本单位有低血糖处理流程。请完成蝴蝶结题。",
    after: "一名糖尿病患者午餐前接受赖脯胰岛素 12 单位，但餐盘延迟送达。患者清醒、可安全吞咽，现在诉发抖。皮肤凉且出汗。指尖血糖 42 mg/dL。本单位有血糖管理流程。请完成蝴蝶结题。",
    note: "r2 (Neon independent RETURN 2026-12-22, Workasaurus concurs; ADA 2026 + ADA severe-hypoglycemia page): neutral protocol wording, explicit safe swallow, mental-status monitoring, NPO + urgent escalation when unsafe to swallow or unresponsive; keyed token no longer presupposes confusion. Keys unchanged.",
  }),
  setValue({
    id: "gpt_deepen_2026_06_23_bow_09",
    path: ["rationale", "correct", "en"],
    before: "Rapid-acting insulin was given without timely food, and a glucose of 42 mg/dL with shakiness and diaphoresis indicates insulin-related hypoglycemia. Because the client is awake and can swallow safely, give 15 g of rapid-acting carbohydrate and recheck glucose in 15 minutes, repeating treatment if it is still below 70 mg/dL. Then monitor symptoms, arrange the meal, and address recurrence risk; escalate urgently if the client cannot swallow safely or does not respond.",
    after: "Rapid-acting insulin was given without timely food, and a glucose of 42 mg/dL with shakiness and diaphoresis indicates insulin-related hypoglycemia. Because the client is awake and can swallow safely, give 15 g of rapid-acting carbohydrate and recheck glucose in 15 minutes, repeating treatment if it is still below 70 mg/dL. Then monitor symptoms and mental status for improvement or new confusion, arrange the meal, and address recurrence risk. If the client cannot swallow safely or does not respond, give nothing by mouth and escalate urgently for emergency treatment under facility protocol, such as glucagon or IV dextrose.",
    note: "r2 (Neon independent RETURN 2026-12-22, Workasaurus concurs; ADA 2026 + ADA severe-hypoglycemia page): neutral protocol wording, explicit safe swallow, mental-status monitoring, NPO + urgent escalation when unsafe to swallow or unresponsive; keyed token no longer presupposes confusion. Keys unchanged.",
  }),
  setValue({
    id: "gpt_deepen_2026_06_23_bow_09",
    path: ["rationale", "correct", "zh"],
    before: "速效胰岛素已给但未及时进食，血糖 42 mg/dL 并伴发抖和出汗，提示胰岛素相关低血糖。患者清醒且可安全吞咽，应给予 15 g 快速作用碳水化合物，并在 15 分钟后复查血糖；若仍低于 70 mg/dL，应重复处理。随后监测症状、安排进餐并处理复发风险；如患者无法安全吞咽或无反应，应紧急升级处理。",
    after: "速效胰岛素已给但未及时进食，血糖 42 mg/dL 并伴发抖和出汗，提示胰岛素相关低血糖。患者清醒且可安全吞咽，应给予 15 g 快速作用碳水化合物，并在 15 分钟后复查血糖；若仍低于 70 mg/dL，应重复处理。随后监测症状和意识状态以观察是否缓解或新发意识混乱，安排进餐并处理复发风险。如患者无法安全吞咽或无反应，应禁止经口进食，并紧急升级处理，按机构流程给予急救治疗（如胰高血糖素或静脉葡萄糖）。",
    note: "r2 (Neon independent RETURN 2026-12-22, Workasaurus concurs; ADA 2026 + ADA severe-hypoglycemia page): neutral protocol wording, explicit safe swallow, mental-status monitoring, NPO + urgent escalation when unsafe to swallow or unresponsive; keyed token no longer presupposes confusion. Keys unchanged.",
  }),
  setValue({
    id: "gpt_deepen_2026_06_23_bow_09",
    path: ["bowtie", "parameters", "tokens", {"id": "q09_p_glucose_symptoms"}, "en"],
    before: "Repeat glucose value and resolution of sweating, tremor, and confusion",
    after: "Repeat glucose value, resolution of sweating and tremor, and changes in mental status",
    note: "r2 (Neon independent RETURN 2026-12-22, Workasaurus concurs; ADA 2026 + ADA severe-hypoglycemia page): neutral protocol wording, explicit safe swallow, mental-status monitoring, NPO + urgent escalation when unsafe to swallow or unresponsive; keyed token no longer presupposes confusion. Keys unchanged.",
  }),
  setValue({
    id: "gpt_deepen_2026_06_23_bow_09",
    path: ["bowtie", "parameters", "tokens", {"id": "q09_p_glucose_symptoms"}, "zh"],
    before: "复查血糖值以及出汗、震颤和意识混乱是否缓解",
    after: "复查血糖值、出汗和震颤是否缓解及意识状态变化",
    note: "r2 (Neon independent RETURN 2026-12-22, Workasaurus concurs; ADA 2026 + ADA severe-hypoglycemia page): neutral protocol wording, explicit safe swallow, mental-status monitoring, NPO + urgent escalation when unsafe to swallow or unresponsive; keyed token no longer presupposes confusion. Keys unchanged.",
  }),
]);
