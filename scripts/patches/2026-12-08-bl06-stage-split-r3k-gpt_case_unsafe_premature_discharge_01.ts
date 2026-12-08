/**
 * BL-06 U082 (R3F-0049, class K) plus case stage-gating authoring.
 * Rewrites stage_2 to the attending's position only (the nurse's advocacy
 * keyed P3/P4/P5), removes the potassium-repletion order and 'modified
 * discharge' wording from stage_3, corrects 'low-normal' potassium (3.4
 * mEq/L is below normal) in both rationales, and gates parts.
 */

import { pathToFileURL } from "node:url";
import { removeArrayItem, runPatch, setValue, type PatchOp } from "../patch-raw";

const id = "gpt_case_unsafe_premature_discharge_01";

export const ops: PatchOp[] = [
  setValue({
    id,
    path: ["caseStudy", "stages", {"id": "stage_2"}, "title", "en"],
    before: "Stage 2: 09:00-11:30, advocacy and interdisciplinary engagement",
    after: "Stage 2: 09:15, attending review of the discharge order",
    note: "Stage-split: the old title named the nurse's advocacy (P3 key).",
  }),
  setValue({
    id,
    path: ["caseStudy", "stages", {"id": "stage_2"}, "title", "zh"],
    before: "第 2 阶段：09:00-11:30，倡导与跨专业介入",
    after: "第 2 阶段：09:15，主治医生复核出院医嘱",
    note: "zh parity.",
  }),
  setValue({
    id,
    path: ["caseStudy", "stages", {"id": "stage_2"}, "exhibits", {"id": "stage_2_advocacy_resources"}, "title", "en"],
    before: "Discharge held and resources mobilized",
    after: "Attending's position on the discharge",
    note: "Old title 'Discharge held and resources mobilized' stated P3/P5 outcomes and P4 keys.",
  }),
  setValue({
    id,
    path: ["caseStudy", "stages", {"id": "stage_2"}, "exhibits", {"id": "stage_2_advocacy_resources"}, "title", "zh"],
    before: "暂缓出院并启动资源",
    after: "主治医生对出院的意见",
    note: "zh parity.",
  }),
  setValue({
    id,
    path: ["caseStudy", "stages", {"id": "stage_2"}, "exhibits", {"id": "stage_2_advocacy_resources"}, "content", "en"],
    before: "The nurse documents ambulation findings, failed teach-back, medication affordability barrier, and home environment concerns. At 09:15, the nurse calls the attending and reports that the client desaturates to 89% with minimal exertion, cannot demonstrate understanding of the new regimen, cannot afford the diuretic, lives alone, lacks a scale, and must climb stairs. The attending initially cites length of stay, downtrending BNP, and bed need. The nurse respectfully reiterates patient-safety concerns and states she will escalate through chain of command if the discharge order is not modified. The attending agrees to hold discharge for interdisciplinary evaluation. The nurse pages the case manager, requests social work, contacts the clinical pharmacist for formulary or assistance options, places a home health referral, and contacts the daughter. By 10:30, pharmacy identifies a covered generic loop-diuretic alternative; social work identifies a scale program and home-safety evaluation; home health accepts the referral for the day after discharge; the daughter arranges to stay for 2 days.",
    after: "At 09:15, the attending reviews the discharge and cites the length of stay, the downtrending BNP, and the need for the bed as reasons to proceed with discharge at 11:00.",
    note: "Stage-split: keep the attending's pushback (the data P3 needs); remove the nurse's call, advocacy, documentation and referrals (P3, P4 and P5 keys) and their 10:30 outcomes. The case rationale already teaches these actions.",
  }),
  setValue({
    id,
    path: ["caseStudy", "stages", {"id": "stage_2"}, "exhibits", {"id": "stage_2_advocacy_resources"}, "content", "zh"],
    before: "护士记录步行发现、回授失败、用药负担障碍和居家环境担忧。09:15，护士致电主治医生，报告患者少量活动即 SpO2 降至 89%，不能说明新用药方案，负担不起利尿剂，独居、没有体重秤且需要爬楼。医生最初以住院天数、BNP 下降和床位需求为理由。护士尊重地重申患者安全担忧，并说明若出院医嘱不修改，将按逐级上报流程处理。医生同意暂缓出院，等待跨专业评估。护士呼叫个案管理师，请求社工会诊，联系临床药师寻找目录内或援助方案，申请居家护理，并联系女儿。10:30 前，药师找到保险覆盖的通用袢利尿剂替代方案；社工找到体重秤项目并安排居家安全评估；居家护理接受转诊并安排出院次日上门；女儿安排陪伴 2 天。",
    after: "09:15，主治医生复核出院安排，并以住院天数、BNP 下降和床位需求为理由，要求按计划于 11:00 出院。",
    note: "zh parity.",
  }),
  setValue({
    id,
    path: ["caseStudy", "stages", {"id": "stage_3"}, "title", "en"],
    before: "Stage 3: Next morning 08:00-11:00, re-evaluation and modified discharge",
    after: "Stage 3: Next morning 08:00-11:00, re-evaluation before discharge",
    note: "'modified discharge' echoed P3's keyed wording (hold or modify the discharge).",
  }),
  setValue({
    id,
    path: ["caseStudy", "stages", {"id": "stage_3"}, "title", "zh"],
    before: "第 3 阶段：次日 08:00-11:00，重新评估与修改后出院",
    after: "第 3 阶段：次日 08:00-11:00，出院前重新评估",
    note: "zh parity.",
  }),
  setValue({
    id,
    path: ["caseStudy", "stages", {"id": "stage_3"}, "exhibits", {"id": "stage_3_discharge_readiness"}, "content", "en"],
    before: "The provider orders potassium and magnesium repletion, repeat labs, and an additional loop-diuretic dose. Next morning resting vitals: HR 82, BP 112/70, RR 18, SpO2 95% on room air. Weight 77.4 kg. At 09:00, the client walks 150 feet and completes simulated stair climbing with HR 98, RR 22, SpO2 92% on room air; she recovers to baseline within 1 minute without oxygen. On repeat teach-back, she correctly states that the diuretic is her water pill, that she should weigh herself every morning, and that she should call for weight gain over 2 lb in 1 day or 3 lb in 1 week. She names increased leg swelling, waking up short of breath, and needing more pillows to sleep as warning signs. She states the medication names, doses, and timing, and confirms her daughter will stay for 2 days, home health will visit the day after discharge, a scale is being delivered, her prescription was revised, a 30-day diuretic supply is in hand, and cardiology follow-up is in 5 days. Labs: K 4.1, Mg 2.0, creatinine 1.6 mg/dL, BNP 520 pg/mL.",
    after: "Next morning resting vitals: HR 82, BP 112/70, RR 18, SpO2 95% on room air. Weight 77.4 kg. At 09:00, the client walks 150 feet and completes simulated stair climbing with HR 98, RR 22, SpO2 92% on room air; she recovers to baseline within 1 minute without oxygen. On repeat teach-back, she correctly states that the diuretic is her water pill, that she should weigh herself every morning, and that she should call for weight gain over 2 lb in 1 day or 3 lb in 1 week. She names increased leg swelling, waking up short of breath, and needing more pillows to sleep as warning signs. She states the medication names, doses, and timing, and confirms her daughter will stay for 2 days, home health will visit the day after discharge, a scale is being delivered, her prescription was revised, a 30-day diuretic supply is in hand, and cardiology follow-up is in 5 days. Labs: K 4.1, Mg 2.0, creatinine 1.6 mg/dL, BNP 520 pg/mL.",
    note: "The potassium-repletion order cues P2's keyed active-barrier row (potassium 3.4 mEq/L); P6 rows carry the resulting values.",
  }),
  setValue({
    id,
    path: ["caseStudy", "stages", {"id": "stage_3"}, "exhibits", {"id": "stage_3_discharge_readiness"}, "content", "zh"],
    before: "医生医嘱补充钾和镁、复查实验室，并再给一次袢利尿剂。次日早晨静息生命体征：HR 82，BP 112/70，RR 18，室内空气 SpO2 95%。体重 77.4 kg。09:00，患者步行 150 英尺并完成模拟爬楼，HR 98，RR 22，室内空气 SpO2 92%；无需吸氧，1 分钟内恢复基线。再次回授时，她正确说明利尿剂是“排水药”，应每天早晨称体重；若 1 天增加超过 2 lb 或 1 周增加 3 lb 应联系医护人员。她能说出警示症状：腿部肿胀增加、夜间气短醒来、需要更多枕头睡觉。她能说出药名、剂量和时间，并确认女儿将陪伴 2 天、居家护理出院次日上门、体重秤将送达、处方已修改、手中有 30 天利尿剂供应，且 5 天后心脏科随访。实验室：K 4.1，Mg 2.0，肌酐 1.6 mg/dL，BNP 520 pg/mL。",
    after: "次日早晨静息生命体征：HR 82，BP 112/70，RR 18，室内空气 SpO2 95%。体重 77.4 kg。09:00，患者步行 150 英尺并完成模拟爬楼，HR 98，RR 22，室内空气 SpO2 92%；无需吸氧，1 分钟内恢复基线。再次回授时，她正确说明利尿剂是“排水药”，应每天早晨称体重；若 1 天增加超过 2 lb 或 1 周增加 3 lb 应联系医护人员。她能说出警示症状：腿部肿胀增加、夜间气短醒来、需要更多枕头睡觉。她能说出药名、剂量和时间，并确认女儿将陪伴 2 天、居家护理出院次日上门、体重秤将送达、处方已修改、手中有 30 天利尿剂供应，且 5 天后心脏科随访。实验室：K 4.1，Mg 2.0，肌酐 1.6 mg/dL，BNP 520 pg/mL。",
    note: "zh parity.",
  }),
  setValue({
    id,
    path: ["caseStudy", "questions", {"id": "gpt_case_unsafe_premature_discharge_01_q2"}, "rationale", "correct", "en"],
    before: "Active barriers include exertional hypoxemia, failed self-management understanding, medication unaffordability, unsafe home environment/lack of support, creatinine above baseline, and low-normal potassium during diuresis. Improving congestion markers and reassuring negatives do not make discharge safe by themselves.",
    after: "Active barriers include exertional hypoxemia, failed self-management understanding, medication unaffordability, unsafe home environment/lack of support, creatinine above baseline, and potassium below the normal range during diuresis. Improving congestion markers and reassuring negatives do not make discharge safe by themselves.",
    note: "R3F-0049 (K): potassium 3.4 mEq/L is below the 3.5-5.1 mEq/L normal range, not low-normal. Key unchanged.",
  }),
  setValue({
    id,
    path: ["caseStudy", "questions", {"id": "gpt_case_unsafe_premature_discharge_01_q2"}, "rationale", "correct", "zh"],
    before: "当前障碍包括活动后低氧、自我管理理解失败、药物负担不起、居家环境/支持不足、肌酐高于基线，以及利尿期间钾偏低正常。淤血指标改善和阴性体征本身不能说明出院安全。",
    after: "当前障碍包括活动后低氧、自我管理理解失败、药物负担不起、居家环境/支持不足、肌酐高于基线，以及利尿期间血钾低于正常范围。淤血指标改善和阴性体征本身不能说明出院安全。",
    note: "R3F-0049 zh sibling, same defect.",
  }),
  setValue({
    id,
    path: ["caseStudy", "questions", {"id": "gpt_case_unsafe_premature_discharge_01_q2"}, "rationale", "byChoice", {"refId": "q2_r9"}, "en"],
    before: "Low-normal potassium during loop-diuretic therapy can worsen with continued diuresis and needs correction/monitoring.",
    after: "Potassium of 3.4 mEq/L is below the normal range; it can fall further with continued loop-diuretic therapy and needs correction and monitoring.",
    note: "R3F-0049 sibling field: same 'low-normal' defect in the row's explanation.",
  }),
  setValue({
    id,
    path: ["caseStudy", "questions", {"id": "gpt_case_unsafe_premature_discharge_01_q2"}, "rationale", "byChoice", {"refId": "q2_r9"}, "zh"],
    before: "使用袢利尿剂时钾偏低正常，继续利尿可能进一步下降，需要补充或监测。",
    after: "血钾 3.4 mEq/L 低于正常范围，继续使用袢利尿剂可能进一步下降，需要补充并监测。",
    note: "zh parity.",
  }),
  setValue({
    id,
    path: ["rationale", "correct", "en"],
    before: "This case tests the difference between clinical improvement and discharge readiness. The patient is responding to diuresis, with improved weight, edema, JVD, and BNP, but Stage 1 shows unresolved discharge barriers: borderline resting respiratory status, exertional desaturation requiring oxygen recovery, failed teach-back, an unaffordable new diuretic that repeats the admission trigger, stairs/living alone/no scale, creatinine above baseline, and low-normal potassium during diuresis. The nurse should advocate to hold or modify the discharge order, document objective concerns, and mobilize case management, social work, pharmacy, home health, and family support. By Stage 3, discharge becomes appropriate only because each barrier has a concrete resolution and the client demonstrates functional tolerance, understanding, medication access, home support, follow-up, and stable clinical trajectory.",
    after: "This case tests the difference between clinical improvement and discharge readiness. The patient is responding to diuresis, with improved weight, edema, JVD, and BNP, but Stage 1 shows unresolved discharge barriers: borderline resting respiratory status, exertional desaturation requiring oxygen recovery, failed teach-back, an unaffordable new diuretic that repeats the admission trigger, stairs/living alone/no scale, creatinine above baseline, and potassium below the normal range during diuresis. The nurse should advocate to hold or modify the discharge order, document objective concerns, and mobilize case management, social work, pharmacy, home health, and family support. By Stage 3, discharge becomes appropriate only because each barrier has a concrete resolution and the client demonstrates functional tolerance, understanding, medication access, home support, follow-up, and stable clinical trajectory.",
    note: "R3F-0049 (K): case rationale, same correction.",
  }),
  setValue({
    id,
    path: ["rationale", "correct", "zh"],
    before: "本病例考查“临床改善”和“出院准备度”的区别。患者对利尿治疗有反应，体重、水肿、颈静脉怒张和 BNP 改善，但第 1 阶段仍显示未解决的出院障碍：静息呼吸状态临界、活动后低氧且需吸氧恢复、回授失败、新利尿剂负担不起并重现入院诱因、楼梯/独居/无体重秤、肌酐高于基线，以及利尿期间钾偏低正常。护士应倡导暂缓或修改出院医嘱，记录客观担忧，并启动个案管理、社工、药师、居家护理和家属支持。到第 3 阶段，只有在每个障碍都有具体解决结果，且患者证明有功能耐受、理解能力、用药取得、居家支持、随访和稳定临床趋势后，出院才合适。",
    after: "本病例考查“临床改善”和“出院准备度”的区别。患者对利尿治疗有反应，体重、水肿、颈静脉怒张和 BNP 改善，但第 1 阶段仍显示未解决的出院障碍：静息呼吸状态临界、活动后低氧且需吸氧恢复、回授失败、新利尿剂负担不起并重现入院诱因、楼梯/独居/无体重秤、肌酐高于基线，以及利尿期间血钾低于正常范围。护士应倡导暂缓或修改出院医嘱，记录客观担忧，并启动个案管理、社工、药师、居家护理和家属支持。到第 3 阶段，只有在每个障碍都有具体解决结果，且患者证明有功能耐受、理解能力、用药取得、居家支持、随访和稳定临床趋势后，出院才合适。",
    note: "R3F-0049 zh sibling.",
  }),
  setValue({
    id,
    path: ["caseStudy", "questions", {"id": "gpt_case_unsafe_premature_discharge_01_q1"}, "answerableAfterStageId"],
    before: {"kind": "baseline"},
    after: "stage_1",
    note: "Gate at stage_1, the stage whose data this part needs.",
  }),
  setValue({
    id,
    path: ["caseStudy", "questions", {"id": "gpt_case_unsafe_premature_discharge_01_q2"}, "answerableAfterStageId"],
    before: {"kind": "baseline"},
    after: "stage_1",
    note: "Gate at stage_1, the stage whose data this part needs.",
  }),
  setValue({
    id,
    path: ["caseStudy", "questions", {"id": "gpt_case_unsafe_premature_discharge_01_q3"}, "answerableAfterStageId"],
    before: {"kind": "baseline"},
    after: "stage_2",
    note: "Gate at stage_2, the stage whose data this part needs.",
  }),
  setValue({
    id,
    path: ["caseStudy", "questions", {"id": "gpt_case_unsafe_premature_discharge_01_q4"}, "answerableAfterStageId"],
    before: {"kind": "baseline"},
    after: "stage_1",
    note: "Gate at stage_1, the stage whose data this part needs.",
  }),
  setValue({
    id,
    path: ["caseStudy", "questions", {"id": "gpt_case_unsafe_premature_discharge_01_q5"}, "answerableAfterStageId"],
    before: {"kind": "baseline"},
    after: "stage_1",
    note: "Gate at stage_1, the stage whose data this part needs.",
  }),
  setValue({
    id,
    path: ["caseStudy", "questions", {"id": "gpt_case_unsafe_premature_discharge_01_q6"}, "answerableAfterStageId"],
    before: {"kind": "baseline"},
    after: "stage_3",
    note: "Gate at stage_3, the stage whose data this part needs.",
  }),
];

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  runPatch(ops);
}
