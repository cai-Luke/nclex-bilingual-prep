import { pathToFileURL } from "node:url";
import { runPatch, setValue, type PatchOp } from "../patch-raw";

const id = "gpt_case_lateral_incivility_01";

export const ops: PatchOp[] = [
  setValue({
    id,
    path: ["caseStudy","exhibits",{"id":"baseline_client_record"},"content","zh"],
    before: "入院 2 天，原因是高血压急症；到达急诊时 BP 218/114。病史：CKD 3b 期，基线肌酐 1.5 mg/dL/eGFR 37 mL/min；射血分数保留型心力衰竭；2 型糖尿病。1400 更新医嘱：氨氯地平 10 mg PO 每日一次，因 BP 趋势 168-174/92-96 由 5 mg 增量；赖诺普利 20 mg PO 每日一次；二甲双胍 500 mg PO 每日两次，因药房肾功能剂量提醒暂停，等待复查实验室结果；按流程使用滑动比例胰岛素。已使用遥测监护。计划：观察氨氯地平增量后 24 小时内 BP 反应，再考虑出院。",
    after: "入院 2 天，原因是高血压亚急症；到达急诊时 BP 218/114。病史：CKD 3b 期，基线肌酐 1.5 mg/dL/eGFR 37 mL/min；射血分数保留型心力衰竭；2 型糖尿病。1400 更新医嘱：氨氯地平 10 mg PO 每日一次，因 BP 趋势 168-174/92-96 由 5 mg 增量；赖诺普利 20 mg PO 每日一次；二甲双胍 500 mg PO 每日两次，因药房肾功能剂量提醒暂停，等待复查实验室结果；按流程使用滑动比例胰岛素。已使用遥测监护。计划：观察氨氯地平增量后 24 小时内 BP 反应，再考虑出院。",
  }),
  setValue({
    id,
    path: ["caseStudy","questions",{"id":"gpt_case_lateral_incivility_01_q2"},"matrix","rows",{"id":"r2"},"zh"],
    before: "Priya 询问药物变更时，在患者面前明显翻白眼",
    after: "普里娅询问药物变更时，在患者面前明显翻白眼",
  }),
  setValue({
    id,
    path: ["caseStudy","questions",{"id":"gpt_case_lateral_incivility_01_q2"},"matrix","rows",{"id":"r3"},"en"],
    before: "Hallway comment that Priya will call every five minutes to \"hold her hand\"",
    after: "In the hallway, Renee says Priya will call every five minutes for someone to “hold her hand.”",
  }),
  setValue({
    id,
    path: ["caseStudy","questions",{"id":"gpt_case_lateral_incivility_01_q2"},"matrix","rows",{"id":"r3"},"zh"],
    before: "在走廊说 Priya 每五分钟就要叫人“手把手地帮她”",
    after: "蕾妮在走廊里说，普里娅每五分钟就要叫人手把手地帮她。",
  }),
  setValue({
    id,
    path: ["caseStudy","stages",{"id":"stage_2"},"exhibits",{"id":"stage_2_bp_spike"},"content","en"],
    before: "Priya has been taking vitals on the routine q8h schedule. At 2200: T 36.9 C, HR 92, BP 186/102, RR 18, SpO2 96%. Mrs. Vega reports a mild headache 3/10. She is alert and oriented x4, with no visual changes, chest pain, or shortness of breath. Telemetry shows normal sinus rhythm at 92, no ST changes. Priya finds the 1400 hospitalist note: 'Monitor BP q4h x 24 hours to assess response to dose increase; call if SBP > 180 or < 110, or if symptomatic hypotension.' The 1800 q4h check was missed. No PRN antihypertensive is ordered.",
    after: "Priya has been taking vitals on the routine q8h schedule. At 2200: T 36.9 C, HR 92, BP 186/102, RR 18, SpO2 96%. Mrs. Vega reports a mild headache 3/10. She is alert and oriented x4, with no visual changes, chest pain, or shortness of breath. Telemetry shows normal sinus rhythm at 92, no ST changes. Priya finds the 1400 hospitalist note: 'Check BP at 2100, four hours after the increased dose, then q4h for the rest of the 24-hour monitoring period; call if SBP > 180 or < 110, or if symptomatic hypotension.' The 2100 BP check was missed. No PRN antihypertensive is ordered.",
  }),
  setValue({
    id,
    path: ["caseStudy","stages",{"id":"stage_2"},"exhibits",{"id":"stage_2_bp_spike"},"content","zh"],
    before: "Priya 一直按常规每 8 小时测生命体征。2200：T 36.9 C，HR 92，BP 186/102，RR 18，SpO2 96%。Vega 太太报告轻度头痛 3/10。她意识清楚，4 个方面的定向力均正常，无视物改变、胸痛或气短。心电遥测显示正常窦性心律 92 次/分，无 ST 改变。Priya 找到 1400 住院诊疗医师记录：“为评估剂量增加后的反应，24 小时内每 4 小时监测 BP；若 SBP > 180 或 < 110，或出现症状性低血压则通知。” 1800 的每 4 小时检查已漏做。未开立 PRN 降压药。",
    after: "Priya 一直按常规每 8 小时测生命体征。2200：T 36.9 C，HR 92，BP 186/102，RR 18，SpO2 96%。Vega 太太报告轻度头痛 3/10。她意识清楚，4 个方面的定向力均正常，无视物改变、胸痛或气短。心电遥测显示正常窦性心律 92 次/分，无 ST 改变。Priya 找到 1400 住院诊疗医师记录：“为评估加量后的反应，须在给药后 4 小时（2100）测 BP，此后每 4 小时测一次，直至 24 小时监测期结束；若 SBP > 180 或 < 110，或出现症状性低血压则通知。” 2100 的血压检查已漏做。未开立 PRN 降压药。",
  }),
  setValue({
    id,
    path: ["caseStudy","questions",{"id":"gpt_case_lateral_incivility_01_q3"},"stem","en"],
    before: "Stage 2: Priya reports that Mrs. Vega's BP is 186/102 with a headache, the amlodipine dose change was not communicated, and the 1800 q4h BP check was missed. What is the priority problem for Marcus to address?",
    after: "Stage 2: Priya reports that Mrs. Vega's BP is 186/102 with a headache, the amlodipine dose change was not communicated, and the scheduled 2100 BP check was missed. What is the priority problem for Marcus to address?",
  }),
  setValue({
    id,
    path: ["caseStudy","questions",{"id":"gpt_case_lateral_incivility_01_q3"},"stem","zh"],
    before: "第 2 阶段：Priya 报告 Vega 太太 BP 为 186/102，并有头痛；氨氯地平剂量变更未被交代，1800 的每 4 小时 BP 检查也漏做。Marcus 优先要处理的问题是什么？",
    after: "第 2 阶段：Priya 报告 Vega 太太 BP 为 186/102，并有头痛；氨氯地平剂量变更未被交代，原定于 2100 进行的 BP 检查也漏做。Marcus 优先要处理的问题是什么？",
  }),
  setValue({
    id,
    path: ["caseStudy","stages",{"id":"stage_1"},"exhibits",{"id":"stage_1_handoff"},"content","en"],
    before: "Marcus hears Renee rapidly state: 'Vega, room 312, hypertension, CKD, the usual. Vitals have been fine. Meds are on the MAR — you can read.' When Priya asks about medication changes, Renee visibly rolls her eyes in front of Mrs. Vega and says, 'I just told you, it's on the MAR. I'm not going to spoon-feed you.' Renee leaves without allowing questions and does not mention the amlodipine dose increase or q4h BP monitoring instruction. In the hallway, Renee says loudly enough for staff to hear: 'Good luck tonight — she'll be calling you every five minutes to hold her hand.' Priya looks shaken and does not pursue clarification.",
    after: "Marcus hears Renee rapidly state: 'Vega, room 312, hypertension, CKD, the usual. Vitals have been fine. Meds are on the MAR — you can read.' When Priya asks about medication changes, Renee visibly rolls her eyes in front of Mrs. Vega and says, 'I just told you, it's on the MAR. I'm not going to spoon-feed you.' Renee leaves without allowing questions and does not mention the amlodipine dose increase or q4h BP monitoring instruction. In the hallway, Renee says loudly enough for staff to hear: 'Good luck tonight — Priya will be calling you every five minutes to hold her hand.' Priya looks shaken and does not pursue clarification.",
  }),
  setValue({
    id,
    path: ["caseStudy","stages",{"id":"stage_1"},"exhibits",{"id":"stage_1_handoff"},"content","zh"],
    before: "Marcus 听到 Renee 快速说：“Vega，312 房，高血压、CKD，老样子。生命体征都还好。药物在 MAR 上——你自己会看。” Priya 询问药物是否有变更时，Renee 在 Vega 太太面前明显翻白眼，并说：“我刚说了，在 MAR 上。别指望我什么都掰开了讲给你听。” Renee 未留下提问时间就离开，也没有说明氨氯地平加量或每 4 小时 BP 监测医嘱。走廊里，Renee 用附近员工能听见的音量说：“祝你今晚好运——她每五分钟都会叫你手把手地帮她。” Priya 看起来受到影响，没有继续澄清。",
    after: "Marcus 听到 Renee 快速说：“Vega，312 房，高血压、CKD，老样子。生命体征都还好。药物在 MAR 上——你自己会看。” Priya 询问药物是否有变更时，Renee 在 Vega 太太面前明显翻白眼，并说：“我刚说了，在 MAR 上。别指望我什么都掰开了讲给你听。” Renee 未留下提问时间就离开，也没有说明氨氯地平加量或每 4 小时 BP 监测医嘱。走廊里，Renee 用附近员工能听见的音量说：“祝你今晚好运——Priya 每五分钟都会叫你手把手地帮她。” Priya 看起来受到影响，没有继续澄清。",
  }),
  setValue({
    id,
    path: ["caseStudy","questions",{"id":"gpt_case_lateral_incivility_01_q1"},"highlight","segments",{"id":"s9"},"en"],
    before: "In the hallway Renee says, \"She'll be calling you every five minutes to hold her hand.\"",
    after: "In the hallway Renee says, \"Priya will be calling you every five minutes to hold her hand.\"",
  }),
  setValue({
    id,
    path: ["caseStudy","questions",{"id":"gpt_case_lateral_incivility_01_q1"},"highlight","segments",{"id":"s9"},"zh"],
    before: "Renee 在走廊说：“她每五分钟就得叫你去手把手地帮她。”",
    after: "Renee 在走廊说：“Priya 每五分钟就得叫你去手把手地帮她。”",
  }),
];

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  runPatch(ops);
}
