/**
 * BL-06 U089 (X2B-02, class B) plus case stage-gating authoring. Removes the
 * stage 1 outcome exhibit and the stage 3 provider-orders exhibit (moved to
 * the case rationale), trims the premedication line from stage 2, rewrites the
 * P2 and P6 stems that named the split stages, names P2's blanks by content,
 * and gates parts.
 */

import { pathToFileURL } from "node:url";
import { removeArrayItem, runPatch, setValue, type PatchOp } from "../patch-raw";

const id = "opus_vanco_case_01";

export const ops: PatchOp[] = [
  setValue({
    id,
    path: ["caseStudy", "stages", {"id": "stage_1_infusion_reaction"}, "title", "en"],
    before: "Stage 1: 1445 infusion reaction",
    after: "Stage 1: 1445 new symptoms during the loading dose",
    note: "Stage title named the reaction category that P2's first blank asks the learner to choose.",
  }),
  setValue({
    id,
    path: ["caseStudy", "stages", {"id": "stage_1_infusion_reaction"}, "title", "zh"],
    before: "阶段 1：1445 输注反应",
    after: "阶段 1：1445 负荷剂量输注期间出现新症状",
    note: "zh parity.",
  }),
  removeArrayItem({
    id,
    path: ["caseStudy", "stages", {"id": "stage_1_infusion_reaction"}, "exhibits"],
    match: { id: "stage_1_outcome" },
    before: {"id": "stage_1_outcome", "title": {"en": "Stage 1 response after intervention", "zh": "阶段 1 干预后的反应"}, "content": {"en": "The infusion is stopped, the IV is kept patent with normal saline, the client is positioned supine with legs slightly elevated, vital signs are repeated, and the provider is notified. Diphenhydramine 25 mg IV and acetaminophen 650 mg PO are administered as ordered. Symptoms improve after 30 minutes. The provider orders vancomycin to restart at half the original rate. The remaining dose completes without recurrent symptoms. The event is documented as an infusion-related adverse drug reaction rather than a drug allergy.", "zh": "停止输注，用生理盐水保持静脉通路通畅，使患者仰卧并轻度抬高双腿，复测生命体征，并通知医嘱者。按医嘱给予苯海拉明 25 mg IV 和对乙酰氨基酚 650 mg PO。30 分钟后症状改善。医嘱者要求以原速度一半重新开始万古霉素。剩余剂量完成后未再出现症状。该事件记录为输注相关不良药物反应，而不是药物过敏。"}},
    reason: "Stage-split: this exhibit narrated P1's keyed first actions and stated P2's keyed documentation ('infusion-related adverse drug reaction'). P1's rationale teaches the actions; P2's stem keeps the resolved course without them.",
  }),
  setValue({
    id,
    path: ["caseStudy", "stages", {"id": "stage_2_trough_monitoring"}, "exhibits", {"id": "stage_2_data"}, "content", "en"],
    before: "The client has received three maintenance doses of vancomycin 1,250 mg IV every 12 hours without recurrent flushing; each dose was premedicated with diphenhydramine and infused over at least 2 hours. The trough drawn at 0730 before the fourth maintenance dose returns at 0830: 22.4 mcg/mL. Institutional trough-surrogate protocol flags this as supratherapeutic.\nPharmacist recommendation being communicated to the infectious disease provider: reduce vancomycin to 1,000 mg IV every 12 hours, recheck the trough before the third dose on the new regimen, and increase monitoring for nephrotoxicity and ototoxicity.\nMorning labs: WBC 12.2 ×10³/µL, creatinine 1.7 mg/dL, BUN 28 mg/dL, potassium 4.4 mEq/L, lactate 1.4 mmol/L, glucose 164 mg/dL. Urine output previous 24 hours: 1,440 mL.",
    after: "The client has received three maintenance doses of vancomycin 1,250 mg IV every 12 hours. The trough drawn at 0730 before the fourth maintenance dose returns at 0830: 22.4 mcg/mL. Institutional trough-surrogate protocol flags this as supratherapeutic.\nPharmacist recommendation being communicated to the infectious disease provider: reduce vancomycin to 1,000 mg IV every 12 hours, recheck the trough before the third dose on the new regimen, and increase monitoring for nephrotoxicity and ototoxicity.\nMorning labs: WBC 12.2 ×10³/µL, creatinine 1.7 mg/dL, BUN 28 mg/dL, potassium 4.4 mEq/L, lactate 1.4 mmol/L, glucose 164 mg/dL. Urine output previous 24 hours: 1,440 mL.",
    note: "Stage-split: the premedication-and-slow-infusion line narrated P2's keyed future-dose plan.",
  }),
  setValue({
    id,
    path: ["caseStudy", "stages", {"id": "stage_2_trough_monitoring"}, "exhibits", {"id": "stage_2_data"}, "content", "zh"],
    before: "患者已接受三次万古霉素维持剂量 1,250 mg IV 每 12 小时一次，未再出现潮红；每次均先给予苯海拉明预处理，并至少输注 2 小时。0730 于第 4 次维持剂量前抽取的谷浓度在 0830 返回：22.4 mcg/mL。机构谷浓度替代方案将其标记为超治疗范围。\n药师正向感染科医嘱者传达建议：将万古霉素减量为 1,000 mg IV 每 12 小时一次，在新方案第 3 次剂量前复查谷浓度，并加强肾毒性和耳毒性监测。\n晨间化验：WBC 12.2 ×10³/µL，肌酐 1.7 mg/dL，BUN 28 mg/dL，钾 4.4 mEq/L，乳酸 1.4 mmol/L，血糖 164 mg/dL。过去 24 小时尿量：1,440 mL。",
    after: "患者已接受三次万古霉素维持剂量 1,250 mg IV 每 12 小时一次。0730 于第 4 次维持剂量前抽取的谷浓度在 0830 返回：22.4 mcg/mL。机构谷浓度替代方案将其标记为超治疗范围。\n药师正向感染科医嘱者传达建议：将万古霉素减量为 1,000 mg IV 每 12 小时一次，在新方案第 3 次剂量前复查谷浓度，并加强肾毒性和耳毒性监测。\n晨间化验：WBC 12.2 ×10³/µL，肌酐 1.7 mg/dL，BUN 28 mg/dL，钾 4.4 mEq/L，乳酸 1.4 mmol/L，血糖 164 mg/dL。过去 24 小时尿量：1,440 mL。",
    note: "zh parity.",
  }),
  removeArrayItem({
    id,
    path: ["caseStudy", "stages", {"id": "stage_3_aki_tinnitus"}, "exhibits"],
    match: { id: "stage_3_new_orders" },
    before: {"id": "stage_3_new_orders", "title": {"en": "0815 provider response", "zh": "0815 医嘱者回应"}, "content": {"en": "The infectious disease provider orders: hold vancomycin; obtain a stat vancomycin level; switch to renally dosed daptomycin 6 mg/kg IV every 48 hours; hold lisinopril; obtain a renal ultrasound; request nephrology consult. The stat vancomycin level later returns at 24.1 mcg/mL.", "zh": "感染科医嘱者下达医嘱：暂停万古霉素；立即抽取万古霉素水平；改用按肾功能调整剂量的达托霉素 6 mg/kg IV 每 48 小时一次；暂停赖诺普利；做肾脏超声；请肾内科会诊。之后立即抽取的万古霉素水平返回为 24.1 mcg/mL。"}},
    reason: "Stage-split: the 0815 provider orders (hold vancomycin, hold lisinopril) key P6 and cue P5. Moved into the post-submit case rationale.",
  }),
  setValue({
    id,
    path: ["rationale", "correct", "en"],
    before: "The case tests recognition of a rate-related vancomycin infusion reaction, safe documentation that preserves future treatment options, dose clarification when troughs are supratherapeutic, individualized ototoxicity screening, and escalation when acute kidney injury and tinnitus emerge despite a trough that appears within the institutional target range.",
    after: "The case tests recognition of a rate-related vancomycin infusion reaction, safe documentation that preserves future treatment options, dose clarification when troughs are supratherapeutic, individualized ototoxicity screening, and escalation when acute kidney injury and tinnitus emerge despite a trough that appears within the institutional target range. In this case, the infectious disease provider responded at 0815 by holding vancomycin, ordering a stat vancomycin level (24.1 mcg/mL), switching to renally dosed daptomycin, holding lisinopril, and requesting a renal ultrasound and nephrology consult.",
    note: "Receives the 0815 provider response moved out of stage 3 (post-submit).",
  }),
  setValue({
    id,
    path: ["rationale", "correct", "zh"],
    before: "本案例考查识别与输注速度相关的万古霉素反应、安全记录以保留未来治疗选择、在谷浓度超治疗范围时进行给药澄清、个体化耳毒性筛查，以及即使谷浓度看似在机构目标范围内，出现急性肾损伤和耳鸣时仍需升级处理。",
    after: "本案例考查识别与输注速度相关的万古霉素反应、安全记录以保留未来治疗选择、在谷浓度超治疗范围时进行给药澄清、个体化耳毒性筛查，以及即使谷浓度看似在机构目标范围内，出现急性肾损伤和耳鸣时仍需升级处理。本案例中，感染科医嘱者于 0815 暂停万古霉素，立即抽取万古霉素水平（24.1 mcg/mL），改用按肾功能调整剂量的达托霉素，暂停赖诺普利，并安排肾脏超声和肾内科会诊。",
    note: "zh parity.",
  }),
  setValue({
    id,
    path: ["caseStudy", "questions", {"id": "opus_vanco_case_01_q2_documentation_cloze"}, "stem", "en"],
    before: "Stage 1: The flushing and itching resolve after the infusion is stopped and diphenhydramine is administered. The provider restarts the remaining dose at a slower rate without recurrence of symptoms. Complete the nursing documentation and handoff statement.",
    after: "Stage 1, later that afternoon: The flushing and itching resolve with treatment that includes IV diphenhydramine as ordered, and the remaining loading dose is completed at a slower rate without recurrence of symptoms. Complete the nursing documentation and handoff statement.",
    note: "Stem names split stage 1: 'after the infusion is stopped' stated part of P1's key; the resolved course P2 needs is kept.",
  }),
  setValue({
    id,
    path: ["caseStudy", "questions", {"id": "opus_vanco_case_01_q2_documentation_cloze"}, "stem", "zh"],
    before: "阶段 1：停止输注并给予苯海拉明后，潮红和瘙痒缓解。医嘱者以较慢速度重新开始剩余剂量，症状未复发。完成护士记录和交接说明。",
    after: "阶段 1，当天下午稍后：经包括按医嘱静脉给予苯海拉明在内的处理后，潮红和瘙痒缓解；剩余负荷剂量以较慢速度输完，症状未复发。完成护士记录和交接说明。",
    note: "zh parity.",
  }),
  setValue({
    id,
    path: ["caseStudy", "questions", {"id": "opus_vanco_case_01_q6_lisinopril_aki"}, "stem", "en"],
    before: "Stage 3: Vancomycin has been held and the antibiotic plan is being changed because of acute kidney injury and new tinnitus. The nurse reviews the medication administration record and sees that lisinopril 10 mg daily is still active and the morning dose has not been given. Potassium is 5.1 mEq/L. What should the nurse do?",
    after: "Stage 3: The nurse reviews the medication administration record and sees that lisinopril 10 mg daily is still active and the morning dose has not been given. Potassium is 5.1 mEq/L. What should the nurse do?",
    note: "Stem names split stage 3: the removed sentence (vancomycin held because of AKI and new tinnitus) stated P5's priority-toxicity classification; stage 3 now supplies the AKI data.",
  }),
  setValue({
    id,
    path: ["caseStudy", "questions", {"id": "opus_vanco_case_01_q6_lisinopril_aki"}, "stem", "zh"],
    before: "阶段 3：因急性肾损伤和新的耳鸣，万古霉素已被暂停，抗生素方案正在更改。护士查看给药记录，发现赖诺普利 10 mg 每日一次仍为有效医嘱，晨间剂量尚未给予。钾为 5.1 mEq/L。护士应怎么做？",
    after: "阶段 3：护士查看给药记录，发现赖诺普利 10 mg 每日一次仍为有效医嘱，晨间剂量尚未给予。钾为 5.1 mEq/L。护士应怎么做？",
    note: "zh parity.",
  }),
  setValue({
    id,
    path: ["caseStudy", "questions", {"id": "opus_vanco_case_01_q2_documentation_cloze"}, "rationale", "byChoice", {"refId": "1"}, "en"],
    before: "Dropdown 1: The event belongs in adverse-reaction documentation with detail, not as an allergy or anaphylaxis label.",
    after: "The event belongs in adverse-reaction documentation with detail, not as an allergy or anaphylaxis label.",
    note: "X2B-02 (B): drop the 'Dropdown 1:' index reference.",
  }),
  setValue({
    id,
    path: ["caseStudy", "questions", {"id": "opus_vanco_case_01_q2_documentation_cloze"}, "rationale", "byChoice", {"refId": "1"}, "zh"],
    before: "下拉 1：该事件应作为有详细说明的不良反应记录，而不是标记为过敏或过敏性休克。",
    after: "该事件应作为有详细说明的不良反应记录，而不是标记为过敏或过敏性休克。",
    note: "zh parity (drops 下拉 1).",
  }),
  setValue({
    id,
    path: ["caseStudy", "questions", {"id": "opus_vanco_case_01_q2_documentation_cloze"}, "rationale", "byChoice", {"refId": "2"}, "en"],
    before: "Dropdown 2: Future doses can generally be given more slowly with ordered premedication; routine epinephrine or permanent avoidance is not indicated by this presentation.",
    after: "Future doses can generally be given more slowly with ordered premedication; routine epinephrine or permanent avoidance is not indicated by this presentation.",
    note: "X2B-02 (B): drop the 'Dropdown 2:' index reference.",
  }),
  setValue({
    id,
    path: ["caseStudy", "questions", {"id": "opus_vanco_case_01_q2_documentation_cloze"}, "rationale", "byChoice", {"refId": "2"}, "zh"],
    before: "下拉 2：以后通常可在按医嘱预处理后以较慢速度给药；本表现不支持常规肾上腺素或永久避免用药。",
    after: "以后通常可在按医嘱预处理后以较慢速度给药；本表现不支持常规肾上腺素或永久避免用药。",
    note: "zh parity (drops 下拉 2).",
  }),
  setValue({
    id,
    path: ["caseStudy", "questions", {"id": "opus_vanco_case_01_q1_infusion_reaction"}, "answerableAfterStageId"],
    before: {"kind": "baseline"},
    after: "stage_1_infusion_reaction",
    note: "Gate at stage_1_infusion_reaction, the stage whose data this part needs.",
  }),
  setValue({
    id,
    path: ["caseStudy", "questions", {"id": "opus_vanco_case_01_q2_documentation_cloze"}, "answerableAfterStageId"],
    before: {"kind": "baseline"},
    after: "stage_1_infusion_reaction",
    note: "Gate at stage_1_infusion_reaction, the stage whose data this part needs.",
  }),
  setValue({
    id,
    path: ["caseStudy", "questions", {"id": "opus_vanco_case_01_q3_supratherapeutic_trough_order"}, "answerableAfterStageId"],
    before: {"kind": "baseline"},
    after: "stage_2_trough_monitoring",
    note: "Gate at stage_2_trough_monitoring, the stage whose data this part needs.",
  }),
  setValue({
    id,
    path: ["caseStudy", "questions", {"id": "opus_vanco_case_01_q4_ototoxicity_screening"}, "answerableAfterStageId"],
    before: {"kind": "baseline"},
    after: "stage_2_trough_monitoring",
    note: "Gate at stage_2_trough_monitoring, the stage whose data this part needs.",
  }),
  setValue({
    id,
    path: ["caseStudy", "questions", {"id": "opus_vanco_case_01_q5_aki_cue_matrix"}, "answerableAfterStageId"],
    before: {"kind": "baseline"},
    after: "stage_3_aki_tinnitus",
    note: "Gate at stage_3_aki_tinnitus, the stage whose data this part needs.",
  }),
  setValue({
    id,
    path: ["caseStudy", "questions", {"id": "opus_vanco_case_01_q6_lisinopril_aki"}, "answerableAfterStageId"],
    before: {"kind": "baseline"},
    after: "stage_3_aki_tinnitus",
    note: "Gate at stage_3_aki_tinnitus, the stage whose data this part needs.",
  }),
];

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  runPatch(ops);
}
