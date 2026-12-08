/**
 * BL-06 U081 (R3F-0046 K, R3F-0044 Z, X2C-10 C) plus case stage-gating authoring.
 * Rewrites stage_1 to data plus the charge nurse's response, moves the 2100
 * supervisor call from stage_2 to stage_3 (after the last gate), fixes the
 * stage_3 flowsheet column time, replaces every 排班 with patient-assignment
 * wording, removes the Latin-only form cue in P5's matrix, and gates parts.
 */

import { pathToFileURL } from "node:url";
import { removeArrayItem, runPatch, setValue, type PatchOp } from "../patch-raw";

const id = "gpt_case_unsafe_assignment_01";

export const ops: PatchOp[] = [
  setValue({
    id,
    path: ["caseStudy", "stages", {"id": "stage_1"}, "exhibits", {"id": "stage_1_interaction"}, "content", "en"],
    before: "Nurse Okonkwo reviews the titration protocols in the binder and realizes she does not know how to zero and level an arterial line transducer, or how to titrate norepinephrine or nicardipine according to the unit's protocols. She also reviews the post-carotid-endarterectomy neuro assessment form and finds that it includes a grading scale and specific escalation criteria that differ from the general neuro checks she performs on her home unit.\n\nShe approaches the charge nurse, Marcus, and says: \"I've looked at the assignment. I'm comfortable with Client C — her care is within my documented competencies. But I've never been validated for vasoactive drip titration or arterial line management, and I haven't been trained on your post-carotid neuro protocol. I'm concerned about patient safety if I'm independently managing Clients A and B.\"\n\nMarcus responds: \"Everyone's stretched tonight. I can't rearrange the whole assignment. The drips are already set — just don't change them. If something goes wrong, call me and I'll come help.\"",
    after: "Nurse Okonkwo reviews the unit's titration protocols and the post-carotid-endarterectomy neuro assessment form. The neuro form uses a grading scale and escalation criteria that differ from the general neuro checks performed on her home unit.\n\nShe approaches the charge nurse, Marcus, and tells him that she has patient-safety concerns about her assignment.\n\nMarcus responds: \"Everyone's stretched tonight. I can't rearrange the whole assignment. The drips are already set — just don't change them. If something goes wrong, call me and I'll come help.\"",
    note: "Stage-split: keep the protocol-form data and Marcus's response (data for P2 and P4); remove the nurse's modeled statement, which names P1's three keyed gaps and models P5's appropriate statements and P4's keep-Client-C action.",
  }),
  setValue({
    id,
    path: ["caseStudy", "stages", {"id": "stage_1"}, "exhibits", {"id": "stage_1_interaction"}, "content", "zh"],
    before: "Okonkwo护士查阅了活页夹中的滴定方案，发现自己不知道如何给动脉测压传感器调零、调平，也不知道如何根据病房方案滴定去甲肾上腺素或尼卡地平。她还查看了颈动脉内膜剥脱术后神经评估表，发现其中包含了与她在原科室进行的常规神经检查不同的分级量表和特定的升级标准。\n\n她找到值班主管护士Marcus，说道：“我看过患者分工了。照顾患者C我有把握，她所需的护理在我已验证并记录在案的胜任力范围内。但我从未通过血管活性药物滴定或动脉导管管理的胜任力验证，也没有接受过你们颈动脉术后神经方案的培训。如果我独立管理患者A和B，我担心患者安全。”\n\nMarcus回答说：“今晚大家都很忙。我不能把所有患者重新分配一遍。滴注已经设置好了——别去动它们。如果出问题，叫我，我会来帮忙。”",
    after: "Okonkwo护士查阅了病房的滴定方案和颈动脉内膜剥脱术后神经评估表。这份神经评估表使用的分级量表和升级标准，与她在原科室进行的常规神经检查不同。\n\n她找到值班主管护士Marcus，告诉他自己对这次的患者分工存在患者安全方面的顾虑。\n\nMarcus回答说：“今晚大家都很忙。我不能把所有患者重新分配一遍。滴注已经设置好了——别去动它们。如果出问题，叫我，我会来帮忙。”",
    note: "zh parity with the rewritten stage_1 content.",
  }),
  setValue({
    id,
    path: ["caseStudy", "stages", {"id": "stage_2"}, "exhibits", {"id": "stage_2_deterioration"}, "content", "en"],
    before: "At 2000, Nurse Okonkwo rechecks Client A. His arterial line BP reads 88/53 (MAP 64). The norepinephrine is still at 4 mcg/min. Chest tube output has increased to 50 mL over the past hour. Heart rate is 102.\nShe notifies Marcus immediately: \"Client A's MAP has dropped to 64, right at the threshold. His chest tube output has increased and the drainage is darker. His heart rate is up to 102. I need someone validated to assess whether the norepinephrine needs to be titrated and to evaluate the chest tube output trend.\"\nMarcus comes to the bedside, assesses the patient, and increases the norepinephrine to 6 mcg/min per the titration protocol. He tells Nurse Okonkwo: \"See, I just bumped it up. You could do that.\" He returns to his own three-patient assignment.\n\nAt 2030, Nurse Okonkwo assesses Client B. Her BP has risen to 156/82 (above the 150 protocol limit). The nicardipine is still at 5 mg/hr. Nurse Okonkwo also notes that Client B's speech seems slightly slurred compared to 1915, but she is unsure how to grade it on the unfamiliar unit protocol.\nShe pages Marcus. He does not arrive for twelve minutes because he is caring for one of his own patients. When he arrives, he increases the nicardipine to 7.5 mg/hr per protocol. He briefly asks Client B her name and says to Nurse Okonkwo, \"Her speech sounds fine to me. Just keep charting it as unchanged.\"\n\nAt 2100, Nurse Okonkwo calls the nursing supervisor, Supervisor Huang.",
    after: "At 2000, Nurse Okonkwo rechecks Client A. His arterial line BP reads 88/53 (MAP 64). The norepinephrine is still at 4 mcg/min. Chest tube output has increased to 50 mL over the past hour. Heart rate is 102.\nShe notifies Marcus immediately: \"Client A's MAP has dropped to 64, right at the threshold. His chest tube output has increased and the drainage is darker. His heart rate is up to 102. I need someone validated to assess whether the norepinephrine needs to be titrated and to evaluate the chest tube output trend.\"\nMarcus comes to the bedside, assesses the patient, and increases the norepinephrine to 6 mcg/min per the titration protocol. He tells Nurse Okonkwo: \"See, I just bumped it up. You could do that.\" He returns to his own three-patient assignment.\n\nAt 2030, Nurse Okonkwo assesses Client B. Her BP has risen to 156/82 (above the 150 protocol limit). The nicardipine is still at 5 mg/hr. Nurse Okonkwo also notes that Client B's speech seems slightly slurred compared to 1915, but she is unsure how to grade it on the unfamiliar unit protocol.\nShe pages Marcus. He does not arrive for twelve minutes because he is caring for one of his own patients. When he arrives, he increases the nicardipine to 7.5 mg/hr per protocol. He briefly asks Client B her name and says to Nurse Okonkwo, \"Her speech sounds fine to me. Just keep charting it as unchanged.\"",
    note: "Stage-split: the 2100 call to the nursing supervisor (P4 key, P3 cue) moves to stage_3, which no part reveals before Submit.",
  }),
  setValue({
    id,
    path: ["caseStudy", "stages", {"id": "stage_2"}, "exhibits", {"id": "stage_2_deterioration"}, "content", "zh"],
    before: "在2000，Okonkwo护士重新检查了患者A。他的动脉导管血压读数为88/53 (MAP 64)。去甲肾上腺素仍为4 mcg/min。过去一小时胸腔引流管引流量增加至50 mL。心率为102。\n她立即通知Marcus：“患者A的MAP已降至64，正好在临界值。他的胸腔引流管引流量增加，引流液颜色变暗。他的心率上升到102。我需要有资质的人来评估是否需要滴定去甲肾上腺素，并评估胸腔引流管的引流趋势。”\nMarcus来到床边评估了患者，并根据滴定方案将去甲肾上腺素增加到6 mcg/min。他告诉Okonkwo护士：“看，我刚调高了它。你也可以这么做。”他回到了自己负责的三名患者身边。\n\n在2030，Okonkwo护士评估了患者B。她的血压已升至156/82（高于方案限制的150）。尼卡地平仍为5 mg/hr。Okonkwo护士还注意到，与1915相比，患者B的言语似乎有些含糊，但她不确定如何在不熟悉的病房方案中对其进行分级。\n她呼叫了Marcus。他因为在照顾自己的一位患者，等了十二分钟才来。他到达后，根据方案将尼卡地平增加到7.5 mg/hr。他简短地问了患者B的名字，并对Okonkwo护士说：“我听她的言语没问题。就继续记录为无变化。”\n\n在2100，Okonkwo护士打电话给护理主管Huang。",
    after: "在2000，Okonkwo护士重新检查了患者A。他的动脉导管血压读数为88/53 (MAP 64)。去甲肾上腺素仍为4 mcg/min。过去一小时胸腔引流管引流量增加至50 mL。心率为102。\n她立即通知Marcus：“患者A的MAP已降至64，正好在临界值。他的胸腔引流管引流量增加，引流液颜色变暗。他的心率上升到102。我需要有资质的人来评估是否需要滴定去甲肾上腺素，并评估胸腔引流管的引流趋势。”\nMarcus来到床边评估了患者，并根据滴定方案将去甲肾上腺素增加到6 mcg/min。他告诉Okonkwo护士：“看，我刚调高了它。你也可以这么做。”他回到了自己负责的三名患者身边。\n\n在2030，Okonkwo护士评估了患者B。她的血压已升至156/82（高于方案限制的150）。尼卡地平仍为5 mg/hr。Okonkwo护士还注意到，与1915相比，患者B的言语似乎有些含糊，但她不确定如何在不熟悉的病房方案中对其进行分级。\n她呼叫了Marcus。他因为在照顾自己的一位患者，等了十二分钟才来。他到达后，根据方案将尼卡地平增加到7.5 mg/hr。他简短地问了患者B的名字，并对Okonkwo护士说：“我听她的言语没问题。就继续记录为无变化。”",
    note: "zh parity: same move.",
  }),
  setValue({
    id,
    path: ["caseStudy", "stages", {"id": "stage_3"}, "exhibits", {"id": "stage_3_resolution"}, "content", "en"],
    before: "At 2115, Supervisor Huang arrives on the unit. She reviews the assignment board, confirms Nurse Okonkwo's competency file does not include vasoactive titration or step-down neuro protocols, and restructures the assignments: a step-down-validated nurse, Keisha Williams, RN, takes over primary responsibility for Clients A and B. Nurse Okonkwo retains Client C and picks up a fourth patient — a stable post-operative cholecystectomy patient whose care needs are within Nurse Okonkwo's validated competencies.\n\nAt 2130, Nurse Okonkwo gives a bedside handoff report to Keisha for Clients A and B.\n\nAt 2145, Keisha reassesses Client B. She notes that Client B's speech now has a definite slurring quality compared to the immediate post-operative baseline documented in the recovery room note. Systolic blood pressure is 148 after the nicardipine increase. Keisha immediately notifies the surgeon per the post-carotid protocol and a STAT CT of the head is ordered.\n\nAt 2200, Nurse Okonkwo documents the events of the evening in a factual, objective manner according to the facility's assignment-objection and incident-reporting policies.\n\nAt 2230, Nurse Okonkwo completes an incident report per facility policy.",
    after: "At 2100, Nurse Okonkwo calls the nursing supervisor, Supervisor Huang.\n\nAt 2115, Supervisor Huang arrives on the unit. She reviews the assignment board, confirms Nurse Okonkwo's competency file does not include vasoactive titration or step-down neuro protocols, and restructures the assignments: a step-down-validated nurse, Keisha Williams, RN, takes over primary responsibility for Clients A and B. Nurse Okonkwo retains Client C and picks up a fourth patient — a stable post-operative cholecystectomy patient whose care needs are within Nurse Okonkwo's validated competencies.\n\nAt 2130, Nurse Okonkwo gives a bedside handoff report to Keisha for Clients A and B.\n\nAt 2145, Keisha reassesses Client B. She notes that Client B's speech now has a definite slurring quality compared to the immediate post-operative baseline documented in the recovery room note. Systolic blood pressure is 148 after the nicardipine increase. Keisha immediately notifies the surgeon per the post-carotid protocol and a STAT CT of the head is ordered.\n\nAt 2200, Nurse Okonkwo documents the events of the evening in a factual, objective manner according to the facility's assignment-objection and incident-reporting policies.\n\nAt 2230, Nurse Okonkwo completes an incident report per facility policy.",
    note: "Receives the 2100 supervisor call moved from stage_2 (stage_3 stays after the last gate).",
  }),
  setValue({
    id,
    path: ["caseStudy", "stages", {"id": "stage_3"}, "exhibits", {"id": "stage_3_resolution"}, "content", "zh"],
    before: "在2115，主管Huang到达病房。她查看了患者分工表，确认了Okonkwo护士的胜任力档案不包括血管活性药物滴定或过渡监护病房神经方案，并重新分配了护理任务：由具备过渡监护病房资格的护士Keisha Williams (RN) 接管患者A和B的主要责任。Okonkwo护士继续负责患者C，并接手了第四名患者——一名病情稳定的胆囊切除术后患者，其护理需求在Okonkwo护士已验证的胜任力范围内。\n\n在2130，Okonkwo护士在床边向Keisha进行了患者A和B的交接报告。\n\n在2145，Keisha重新评估了患者B。她注意到，与复苏室记录中的即刻术后基线相比，患者B的言语现在有明显的含糊不清。增加尼卡地平后收缩压为148。Keisha根据颈动脉术后方案立即通知了外科医生，随后接到立即行头颅 CT 检查的医嘱。\n\n在2200，Okonkwo护士根据机构的护理任务分配异议和事件报告政策，以事实和客观的方式记录了当晚的事件。\n\n在2230，Okonkwo护士根据机构政策完成了一份事件报告。",
    after: "在2100，Okonkwo护士打电话给护理主管Huang。\n\n在2115，主管Huang到达病房。她查看了患者分工表，确认了Okonkwo护士的胜任力档案不包括血管活性药物滴定或过渡监护病房神经方案，并重新分配了护理任务：由具备过渡监护病房资格的护士Keisha Williams (RN) 接管患者A和B的主要责任。Okonkwo护士继续负责患者C，并接手了第四名患者——一名病情稳定的胆囊切除术后患者，其护理需求在Okonkwo护士已验证的胜任力范围内。\n\n在2130，Okonkwo护士在床边向Keisha进行了患者A和B的交接报告。\n\n在2145，Keisha重新评估了患者B。她注意到，与复苏室记录中的即刻术后基线相比，患者B的言语现在有明显的含糊不清。增加尼卡地平后收缩压为148。Keisha根据颈动脉术后方案立即通知了外科医生，随后接到立即行头颅 CT 检查的医嘱。\n\n在2200，Okonkwo护士根据机构的护理任务分配异议和事件报告政策，以事实和客观的方式记录了当晚的事件。\n\n在2230，Okonkwo护士根据机构政策完成了一份事件报告。",
    note: "zh parity: same move.",
  }),
  setValue({
    id,
    path: ["caseStudy", "stages", {"id": "stage_3"}, "exhibits", {"id": "stage_3_resolution"}, "structuredMeasurements", "panels", 0, "columns", 0, "label", "en"],
    before: "2115",
    after: "2145",
    note: "R3F-0046 (K): the SBP 148 reading is Keisha's 2145 reassessment per the exhibit narrative; the column was labelled 2115 (the supervisor's arrival).",
  }),
  setValue({
    id,
    path: ["caseStudy", "stages", {"id": "stage_3"}, "exhibits", {"id": "stage_3_resolution"}, "structuredMeasurements", "panels", 0, "columns", 0, "label", "zh"],
    before: "2115",
    after: "2145",
    note: "R3F-0046 zh parity.",
  }),
  setValue({
    id,
    path: ["caseStudy", "title", "zh"],
    before: "内外科护士被调配至超出其已验证胜任力范围的不安全排班",
    after: "被调配的内外科护士接受超出其已验证胜任力范围的不安全护理任务分配",
    note: "R3F-0044 (Z): 排班 means shift scheduling; the English is a patient assignment.",
  }),
  setValue({
    id,
    path: ["caseStudy", "exhibits", {"id": "baseline_assignment"}, "title", "zh"],
    before: "初始排班 (1900)",
    after: "初始护理任务分配 (1900)",
    note: "R3F-0044 (Z).",
  }),
  setValue({
    id,
    path: ["caseStudy", "questions", {"id": "gpt_case_unsafe_assignment_01_q1"}, "rationale", "byChoice", {"refId": "q1_o3"}, "zh"],
    before: "错误。患者C没有使用持续被动运动机器（排班记录说明她正在走动），且她的护理属于一般内外科疾病的护理程度。",
    after: "错误。患者C没有使用持续被动运动机器（护理任务分配中注明她正在行走），且她的护理属于一般内外科疾病的护理程度。",
    note: "R3F-0044 (Z).",
  }),
  setValue({
    id,
    path: ["caseStudy", "questions", {"id": "gpt_case_unsafe_assignment_01_q2"}, "options", {"id": "q2_o2"}, "zh"],
    before: "值班主管护士无权更改总值班主管所做的排班。",
    after: "值班主管护士无权更改总值班主管所做的护理任务分配。",
    note: "R3F-0044 (Z).",
  }),
  setValue({
    id,
    path: ["caseStudy", "questions", {"id": "gpt_case_unsafe_assignment_01_q2"}, "rationale", "byChoice", {"refId": "q2_o2"}, "zh"],
    before: "错误。值班主管护士有权力和责任调整科室级别的排班，以确保患者安全。",
    after: "错误。值班主管护士有权力和责任调整科室内的护理任务分配，以确保患者安全。",
    note: "R3F-0044 (Z).",
  }),
  setValue({
    id,
    path: ["caseStudy", "questions", {"id": "gpt_case_unsafe_assignment_01_q3"}, "options", {"id": "q3_o3"}, "zh"],
    before: "让未经资格验证的护士担任主要护理人员的不安全排班结构。",
    after: "让未经资格验证的护士担任主要护理人员的不安全护理任务分配结构。",
    note: "R3F-0044 (Z).",
  }),
  setValue({
    id,
    path: ["caseStudy", "questions", {"id": "gpt_case_unsafe_assignment_01_q3"}, "rationale", "correct", "zh"],
    before: "首要问题是不安全的排班结构本身，而不是任何单一患者当前的生命体征。个别临床事件是潜在问题的症状：将患者分配给缺乏必要胜任力的护士，导致被动和延迟的护理模式。",
    after: "首要问题是不安全的护理任务分配结构本身，而不是任何单一患者当前的生命体征。个别临床事件是潜在问题的症状：将患者分配给缺乏必要胜任力的护士，导致被动和延迟的护理模式。",
    note: "R3F-0044 (Z).",
  }),
  setValue({
    id,
    path: ["caseStudy", "questions", {"id": "gpt_case_unsafe_assignment_01_q3"}, "rationale", "byChoice", {"refId": "q3_o2"}, "zh"],
    before: "错误。虽然在神经学上很紧急，但疑似神经系统变化仍需要基于方案的、能胜任的重新评估和上报。护士不得不依赖迟到的主管护士（且只提供了草率的评估），这一事实证明该排班从根本上是不安全的，不能以被动的方式进行管理。",
    after: "错误。虽然在神经学上很紧急，但疑似神经系统变化仍需要基于方案的、能胜任的重新评估和上报。护士不得不依赖迟到的主管护士（且只提供了草率的评估），这一事实证明该护理任务分配从根本上是不安全的，不能以被动的方式进行管理。",
    note: "R3F-0044 (Z).",
  }),
  setValue({
    id,
    path: ["caseStudy", "questions", {"id": "gpt_case_unsafe_assignment_01_q3"}, "rationale", "byChoice", {"refId": "q3_o3"}, "zh"],
    before: "正确。在针对具体的即刻患者问题寻求合格的专业评估后，护理管理的首要重点应放在不安全的排班结构上，这种结构导致了被动且延迟的护理模式。",
    after: "正确。在针对具体的即刻患者问题寻求合格的专业评估后，护理管理的首要重点应放在不安全的护理任务分配结构上，这种结构导致了被动且延迟的护理模式。",
    note: "R3F-0044 (Z).",
  }),
  setValue({
    id,
    path: ["caseStudy", "questions", {"id": "gpt_case_unsafe_assignment_01_q4"}, "rationale", "correct", "zh"],
    before: "恰当的行动解决了两项相互冲突的义务：在胜任力范围内继续护理，同时上报结构性问题。护士应继续护理患者C以避免遗弃患者，提出安全的重新排班替代方案，并通过护理指挥链（上报机制）上报未解决的隐患。",
    after: "恰当的行动解决了两项相互冲突的义务：在胜任力范围内继续护理，同时上报结构性问题。护士应继续护理患者C以避免遗弃患者，提出重新分配患者的安全替代方案，并通过护理指挥链（上报机制）上报未解决的隐患。",
    note: "R3F-0044 (Z).",
  }),
  setValue({
    id,
    path: ["caseStudy", "questions", {"id": "gpt_case_unsafe_assignment_01_q4"}, "rationale", "byChoice", {"refId": "q4_o5"}, "zh"],
    before: "正确。提供解决方案（如安排胜任力匹配的搭档或重新排班）有助于问题的解决。",
    after: "正确。提供解决方案（如安排胜任力匹配的搭档或重新分配患者）有助于问题的解决。",
    note: "R3F-0044 (Z).",
  }),
  setValue({
    id,
    path: ["caseStudy", "questions", {"id": "gpt_case_unsafe_assignment_01_q6"}, "options", {"id": "q6_o1"}, "zh"],
    before: "在患者病历中记录针对不安全排班已提交事件报告。",
    after: "在患者病历中记录已就不安全的护理任务分配提交事件报告。",
    note: "R3F-0044 (Z).",
  }),
  setValue({
    id,
    path: ["caseStudy", "questions", {"id": "gpt_case_unsafe_assignment_01_q5"}, "matrix", "rows", {"id": "row_2"}, "zh"],
    before: "“Marcus态度敷衍又懒惰，因为他不想调整患者分工。”",
    after: "“值班主管护士态度敷衍又懒惰，因为他不想调整患者分工。”",
    note: "X2C-10 (C): the one Inappropriate row was the only row with Latin script (Marcus); name the same person by role so every row is Han-only.",
  }),
  setValue({
    id,
    path: ["rationale", "correct", "zh"],
    before: "调配护士经常面临超出其记录的胜任力的工作分配。首要任务是识别一项排班任务需要护士所缺乏的特定已验证胜任力时（例如，血管活性药物滴定、高级神经方案）。护士有责任拒绝排班中不安全的部分，同时继续护理其能力范围内的患者。通过指挥链（上报机制）逐级上报结构性隐患可确保患者安全，而客观的记录则能保护护士和患者。",
    after: "调配护士经常面临超出其记录的胜任力的工作分配。首要任务是识别何时一项护理任务分配需要护士所缺乏的特定已验证胜任力时（例如，血管活性药物滴定、高级神经方案）。护士有责任拒绝任务分配中不安全的部分，同时继续护理其能力范围内的患者。通过指挥链（上报机制）逐级上报结构性隐患可确保患者安全，而客观的记录则能保护护士和患者。",
    note: "R3F-0044 (Z): both occurrences in the case rationale.",
  }),
  setValue({
    id,
    path: ["caseStudy", "questions", {"id": "gpt_case_unsafe_assignment_01_q2"}, "answerableAfterStageId"],
    before: {"kind": "baseline"},
    after: "stage_1",
    note: "Gate at stage_1, the stage whose data this part needs.",
  }),
  setValue({
    id,
    path: ["caseStudy", "questions", {"id": "gpt_case_unsafe_assignment_01_q3"}, "answerableAfterStageId"],
    before: {"kind": "baseline"},
    after: "stage_2",
    note: "Gate at stage_2, the stage whose data this part needs.",
  }),
  setValue({
    id,
    path: ["caseStudy", "questions", {"id": "gpt_case_unsafe_assignment_01_q4"}, "answerableAfterStageId"],
    before: {"kind": "baseline"},
    after: "stage_1",
    note: "Gate at stage_1, the stage whose data this part needs.",
  }),
  setValue({
    id,
    path: ["caseStudy", "questions", {"id": "gpt_case_unsafe_assignment_01_q5"}, "answerableAfterStageId"],
    before: {"kind": "baseline"},
    after: "stage_2",
    note: "Gate at stage_2, the stage whose data this part needs.",
  }),
  setValue({
    id,
    path: ["caseStudy", "questions", {"id": "gpt_case_unsafe_assignment_01_q6"}, "answerableAfterStageId"],
    before: {"kind": "baseline"},
    after: "stage_2",
    note: "Gate at stage_2, the stage whose data this part needs.",
  }),
];

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  runPatch(ops);
}
