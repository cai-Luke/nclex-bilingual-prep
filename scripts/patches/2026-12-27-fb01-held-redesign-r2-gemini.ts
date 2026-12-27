// MAINT-2026-12-27-FB01-HELD-REDESIGN r2 · Astra Pro #242 RETURN R1-R3 (gemini-canonical)
// Preconditions from 19ac54e (bank content as 56007ff)
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gen_sic_batch1_07",
    path: ["stem"],
    before: {"en": "A client is in bilateral soft wrist restraints for violent behavior that endangered staff. During a scheduled check, the nurse finds the client's right hand cool and pale, with a capillary refill time of 4 seconds, and the client reports numbness in the fingers. The left hand is warm and pink. What is the nurse's priority action?", "zh": "一名患者因危及工作人员的暴力行为而使用双侧软质腕部约束带。定时检查时，护士发现患者右手发凉、苍白，毛细血管再充盈时间为 4 秒，患者诉手指麻木。左手温暖、红润。护士应优先采取哪项措施？"},
    after: {"en": "A client is in bilateral wrist restraints for violent behavior that endangered staff. Trained staff are at the bedside to assist. During a scheduled check, the nurse finds the client's right hand cool and pale, with a capillary refill time of 4 seconds, and the client reports numbness in the fingers. The left hand is warm and pink. What is the nurse's priority action?", "zh": "一名患者因危及工作人员的暴力行为而使用双侧腕部约束带。受过培训的工作人员已在床旁协助。定时检查时，护士发现患者右手发凉、苍白，毛细血管再充盈时间为4秒，患者诉手指麻木。左手温暖、红润。护士应优先采取哪项措施？"},
    note: "Astra Pro #242 RETURN at 56007ff, R1 stem exact.",
  }),
  setValue({
    id: "gen_sic_batch1_07",
    path: ["options"],
    before: [{"id": "B", "en": "Document the findings and recheck the hand at the next scheduled check", "zh": "记录这些发现，并在下一次定时检查时再评估该手"}, {"id": "D", "en": "Request an order to change to a different restraint before adjusting the wrist restraint", "zh": "在调整腕部约束带之前，先申请改用其他约束方式的医嘱"}, {"id": "A", "en": "With enough staff present for safety, release the right wrist restraint and reassess circulation in the hand", "zh": "在有足够人员保障安全的情况下，松开右腕约束带，并重新评估该手的血液循环"}, {"id": "C", "en": "Elevate the right hand on a pillow and leave the restraint as applied", "zh": "保持约束带原样，将右手垫枕抬高"}],
    after: [{"id": "B", "en": "Document the findings and recheck the hand at the next scheduled check", "zh": "记录这些发现，并在下一次定时检查时再评估该手"}, {"id": "D", "en": "Request an order to change to a different restraint before adjusting the wrist restraint", "zh": "在调整腕部约束带之前，先申请改用其他约束方式的医嘱"}, {"id": "A", "en": "Immediately release the right wrist restraint with staff assisting and reassess circulation, sensation and movement in the hand.", "zh": "在其他工作人员协助下，立即解开右腕约束带，并重新评估右手的血液循环、感觉和运动功能。"}, {"id": "C", "en": "Elevate the right hand on a pillow and leave the restraint as applied", "zh": "保持约束带原样，将右手垫枕抬高"}],
    note: "Astra Pro #242 RETURN at 56007ff, R1 options[A] exact; order B,D,A,C and key A kept.",
  }),
  setValue({
    id: "gen_sic_batch1_07",
    path: ["rationale"],
    before: {"correct": {"en": "A cool, pale hand with slow capillary refill and numbness distal to a restraint shows compromised neurovascular status, most likely from a restraint that is too tight. The nurse relieves the cause at once: with enough staff present to keep the client and staff safe, release the restraint and reassess the hand. Reapply only if a restraint is still needed, correctly fitted so that two fingers fit under it. Then notify the provider and document the findings, actions and the client's response.", "zh": "约束部位远端的手发凉、苍白、毛细血管再充盈缓慢并伴麻木，提示神经血管状态受损，最可能是约束带过紧所致。护士应立即解除原因：在有足够人员保障患者和工作人员安全的情况下，松开约束带并重新评估该手。仅在仍需约束时重新使用，并调整到可容纳两指的松紧度。随后通知医生，并记录所见、所采取的措施及患者的反应。"}, "byChoice": [{"refId": "A", "en": "Releasing the restraint removes the likely cause of the impaired circulation, and having enough staff present keeps the release safe.", "zh": "松开约束带可去除循环受损的可能原因；有足够人员在场可确保松开过程安全。"}, {"refId": "B", "en": "Waiting until the next check leaves a hand with impaired circulation at risk of injury. Documentation follows action.", "zh": "等到下一次检查会使循环受损的手面临损伤风险。应先处理，再记录。"}, {"refId": "C", "en": "Elevation does not relieve compression from a tight restraint, so the cause remains.", "zh": "抬高不能解除过紧约束带造成的压迫，病因仍然存在。"}, {"refId": "D", "en": "Seeking a different restraint order delays relief of the compression; the hand needs attention now.", "zh": "申请其他约束医嘱会延误解除压迫；该手需要立即处理。"}]},
    after: {"correct": {"en": "The cool, pale hand, delayed capillary refill and numbness suggest neurovascular compromise from compression. Release the right restraint immediately while trained staff maintain safety. Reassess the hand and have a colleague notify the provider promptly. Escalate urgently if abnormalities persist. Document the findings, actions and response. If restraint remains necessary, follow applicable orders, facility policy and device-specific fitting instructions, and verify adequate circulation.", "zh": "右手发凉、苍白、毛细血管再充盈延迟及麻木提示受压可能导致神经血管功能受损。在受过培训的工作人员协助保障安全的同时，立即解开右腕约束带。重新评估右手，并请同事及时通知医生。如异常持续，应立即升级处理。记录评估结果、所采取的措施及患者反应。如仍需约束，应遵守相关医嘱、机构规定及该装置的佩戴说明，并确认血液循环良好。"}, "byChoice": [{"refId": "A", "en": "Releasing the restraint removes the likely cause of the impaired circulation, and having enough staff present keeps the release safe.", "zh": "松开约束带可去除循环受损的可能原因；有足够人员在场有助于保障解除约束时的安全。"}, {"refId": "B", "en": "Waiting until the next check leaves a hand with impaired circulation at risk of injury. Documentation follows action.", "zh": "等到下一次检查会使循环受损的手面临损伤风险。应先处理，再记录。"}, {"refId": "C", "en": "Elevation does not relieve compression from a tight restraint, so the cause remains.", "zh": "抬高不能解除过紧约束带造成的压迫，病因仍然存在。"}, {"refId": "D", "en": "Seeking a different restraint order delays relief of the compression; the hand needs attention now.", "zh": "申请其他约束医嘱会延误解除压迫；该手需要立即处理。"}]},
    note: "Astra Pro #242 RETURN at 56007ff, R1 rationale.correct exact; byChoice A ZH 可确保… -> 有助于保障解除约束时的安全 (reviewer preference).",
  }),
  setValue({
    id: "gen_sic_batch1_07",
    path: ["testTakingStrategy"],
    before: {"en": "When a device such as a restraint causes signs of impaired circulation, remove the cause first. Documentation, notification and order changes come after the limb is safe.", "zh": "当约束带等器具导致循环受损征象时，应先去除原因。记录、通知和更改医嘱都应在肢体安全之后进行。"},
    after: {"en": "Relieve suspected device-related compression immediately, reassess neurovascular status and arrange prompt clinical escalation.", "zh": "怀疑器具造成压迫时，应立即解除压迫，重新评估神经血管功能，并及时寻求进一步临床处理。"},
    note: "Astra Pro #242 RETURN at 56007ff, R1 strategy exact.",
  }),
  setValue({
    id: "gen_psi_batch1_7",
    path: ["stem"],
    before: {"en": "A client with schizophrenia is mute and holds an unusual fixed posture for long periods. When the nurse repositions the client's arm, there is slight, even resistance and the arm stays where it is placed ('waxy flexibility').", "zh": "一名精神分裂症患者缄默不语，长时间保持一种异常的固定姿势。护士改变其手臂位置时，可感到轻微而均匀的阻力，手臂随后停留在被摆放的位置（“蜡样屈曲”）。"},
    after: {"en": "A client with schizophrenia has been mute for several hours and spontaneously maintains an unusual posture against gravity. When the nurse gently repositions the client's arm, the nurse feels slight, even resistance (waxy flexibility).", "zh": "一名精神分裂症患者已缄默数小时，并自发地维持一种对抗重力的异常姿势。护士轻轻改变患者手臂的位置时，可感到轻微而均匀的阻力（蜡样屈曲）。"},
    note: "Astra Pro #242 RETURN at 56007ff, R2 stem exact.",
  }),
  setValue({
    id: "gen_psi_batch1_7",
    path: ["clozeStem"],
    before: {"en": "The nurse identifies this as {{1}}, a disturbance mainly in the {{2}} symptom domain.", "zh": "护士将其识别为 {{1}}，主要属于 {{2}} 症状领域的障碍。"},
    after: {"en": "These findings suggest {{1}}, with symptoms primarily in the {{2}} domain.", "zh": "这些表现提示 {{1}}，其症状主要属于 {{2}} 领域。"},
    note: "Astra Pro #242 RETURN at 56007ff, R2 clozeStem exact; dropdown IDs, options and key {1:o1, 2:o1} kept.",
  }),
  setValue({
    id: "gen_psi_batch1_7",
    path: ["rationale", "correct"],
    before: {"en": "Mutism, sustained abnormal posturing and waxy flexibility are signs of catatonia; the diagnosis usually needs at least three such signs, and all three are present. Current classifications such as ICD-11 place catatonia among psychomotor disturbances, separate from the positive and negative symptom dimensions. Some older textbooks grouped catatonia with positive symptoms, but that label is no longer used.", "zh": "缄默、持续异常姿势和蜡样屈曲都是紧张症的表现；诊断通常需要至少三项此类表现，本例三项均具备。ICD-11 等现行分类将紧张症归入精神运动障碍，与阳性和阴性症状维度相区分。部分较早的教材曾把紧张症归为阳性症状，但这一归类已不再使用。"},
    after: {"en": "Mutism, spontaneous posturing and waxy flexibility suggest catatonia. The diagnostic sign-count criterion is at least three catatonic signs, and diagnosis requires clinical assessment. Some older teaching frameworks group catatonic behavior with positive symptoms. ICD-11 describes these findings in the psychomotor symptom domain and recognizes the full syndrome of catatonia separately.", "zh": "缄默、自发维持异常姿势和蜡样屈曲提示紧张症。诊断要求至少具备三项紧张症表现，并需结合临床评估。部分较早的教学分类将紧张性行为归入阳性症状。ICD-11将这些表现归入精神运动症状维度，并将符合完整诊断要求的紧张症单独列为诊断。"},
    note: "Astra Pro #242 RETURN at 56007ff, R2 rationale.correct exact.",
  }),
  setValue({
    id: "gen_psi_batch1_7",
    path: ["glossary", 0, "defZh"],
    before: "一种患者的肢体可像蜡一样被随意摆布并长时间保持在被摆布姿势的状态。",
    after: "检查者轻轻改变患者肢体位置时，可感到轻微而均匀的阻力。",
    note: "Astra Pro #242 RETURN at 56007ff, R2 glossary[0].defZh exact.",
  }),
  setValue({
    id: "gap_50_bcc_12",
    path: ["stem"],
    before: {"en": "A postoperative adult has been unable to void for the past 6 hours and reports suprapubic pain. The bladder scan shows 350 mL. This unit calls for intermittent catheterization at a bladder volume of at least 300 mL with symptoms or at least 500 mL without symptoms. Which action follows the protocol?", "zh": "一名术后成人患者已连续 6 小时无法排尿，并诉耻骨上区疼痛。膀胱扫描显示尿量为 350 mL。本病区规定，有症状时膀胱尿量达到 300 mL、无症状时达到 500 mL，应进行间歇导尿。哪项措施符合该规程？"},
    after: {"en": "A postoperative adult has been unable to void for the past 6 hours and reports suprapubic pain. A bladder scan shows 350 mL. The unit's nurse-driven urinary retention protocol authorizes intervention at a bladder volume of at least 300 mL with symptoms or at least 500 mL without symptoms. The client has no indication for ongoing bladder drainage. Which initial action is most appropriate?", "zh": "一名术后成人患者已连续6小时无法排尿，并诉耻骨上区疼痛。膀胱扫描显示膀胱内尿量为350 mL。本病区的护士主导尿潴留处理规程规定，有症状时膀胱内尿量达到300 mL、无症状时达到500 mL，即可实施干预。患者无持续膀胱引流的指征。护士首先应采取哪项措施？"},
    note: "Astra Pro #242 RETURN at 56007ff, R3 stem exact.",
  }),
  setValue({
    id: "gap_50_bcc_12",
    path: ["options"],
    before: [{"id": "C", "en": "Repeat the bladder scan in 2 hours, because the volume is below 500 mL", "zh": "2 小时后复查膀胱扫描，因为尿量低于 500 mL"}, {"id": "A", "en": "Perform intermittent catheterization per protocol", "zh": "按规程进行间歇导尿"}, {"id": "D", "en": "Encourage oral fluids and reassess in 4 hours", "zh": "鼓励经口饮水，4 小时后再评估"}, {"id": "B", "en": "Insert an indwelling urinary catheter and leave it in place", "zh": "留置导尿管并保留"}],
    after: [{"id": "C", "en": "Repeat the bladder scan in 2 hours, because the volume is below 500 mL", "zh": "2 小时后复查膀胱扫描，因为尿量低于 500 mL"}, {"id": "A", "en": "Perform intermittent urinary catheterization.", "zh": "进行间歇导尿。"}, {"id": "D", "en": "Encourage oral fluids and reassess in 4 hours", "zh": "鼓励经口饮水，4 小时后再评估"}, {"id": "B", "en": "Insert an indwelling urinary catheter and leave it in place", "zh": "留置导尿管并保留"}],
    note: "Astra Pro #242 RETURN at 56007ff, R3 options[A] exact; order C,A,D,B and key A kept.",
  }),
  setValue({
    id: "gap_50_bcc_12",
    path: ["rationale"],
    before: {"correct": {"en": "The client has symptoms of urinary retention (suprapubic pain), so the unit's 300 mL threshold for symptomatic clients applies, and 350 mL meets it. The protocol calls for intermittent catheterization, which relieves retention with less infection risk than leaving an indwelling catheter in place. The 500 mL threshold applies only to clients without symptoms.", "zh": "患者有尿潴留症状（耻骨上区疼痛），因此适用本病区针对有症状患者的 300 mL 阈值，350 mL 已达到该标准。规程要求进行间歇导尿，与留置导尿管相比，间歇导尿既能解除尿潴留，感染风险也更低。500 mL 阈值仅适用于无症状的患者。"}, "byChoice": [{"refId": "A", "en": "Symptomatic retention at 350 mL meets the 300 mL threshold, and the protocol specifies intermittent catheterization.", "zh": "有症状且尿量 350 mL，达到 300 mL 阈值，规程规定进行间歇导尿。"}, {"refId": "B", "en": "The protocol calls for intermittent catheterization; leaving an indwelling catheter in place adds infection risk without an indication.", "zh": "规程要求间歇导尿；无指征留置导尿管会增加感染风险。"}, {"refId": "C", "en": "The 500 mL threshold is for clients without symptoms. This client has suprapubic pain, so 300 mL applies and action is due now.", "zh": "500 mL 阈值适用于无症状患者。该患者有耻骨上区疼痛，适用 300 mL 阈值，应立即处理。"}, {"refId": "D", "en": "More fluid adds to a bladder that cannot empty and delays the protocol action the client now meets.", "zh": "在膀胱无法排空时增加饮水会加重充盈，并延误患者已符合的规程措施。"}]},
    after: {"correct": {"en": "Suprapubic pain makes this client symptomatic. The bladder volume of 350 mL meets the unit's 300 mL intervention threshold. Intermittent catheterization relieves the retention while avoiding unnecessary indwelling catheter exposure. The 500 mL threshold applies to clients without symptoms.", "zh": "耻骨上区疼痛表明患者存在尿潴留症状。膀胱内尿量350 mL已达到本病区针对有症状患者规定的300 mL干预阈值。间歇导尿可解除尿潴留，并避免不必要的导尿管留置。500 mL阈值适用于无症状患者。"}, "byChoice": [{"refId": "A", "en": "The symptomatic threshold is met. Intermittent catheterization provides initial drainage without leaving a catheter in place.", "zh": "患者已达到有症状时的干预阈值。间歇导尿可进行初次引流，无需留置导尿管。"}, {"refId": "B", "en": "The client has no indication for continued drainage. An indwelling catheter would introduce unnecessary exposure to catheter-associated complications.", "zh": "患者无持续引流指征。留置导尿管会带来不必要的导尿管相关并发症风险。"}, {"refId": "C", "en": "The 500 mL threshold is for clients without symptoms. This client has suprapubic pain, so 300 mL applies and action is due now.", "zh": "500 mL 阈值适用于无症状患者。该患者有耻骨上区疼痛，适用 300 mL 阈值，应立即处理。"}, {"refId": "D", "en": "More fluid adds to a bladder that cannot empty and delays the protocol action the client now meets.", "zh": "在膀胱无法排空时增加饮水会加重充盈，并延误患者已符合的规程措施。"}]},
    note: "Astra Pro #242 RETURN at 56007ff, R3 rationale.correct and byChoice A/B exact; C/D kept.",
  }),
]);
