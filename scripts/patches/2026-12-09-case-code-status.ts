import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "opus2_case_code_status_01",
    path: ["caseStudy", "summary", "zh"],
    before: "Harold Jeffries 先生是一位 55 岁的男性，五天前因转移性非小细胞肺癌（IV期）继发的进行性呼吸困难和右侧胸腔积液收治于内外科病房。他正在接受以卡铂为基础的姑息性化疗。目前的医嘱包括通过鼻导管吸氧以维持 SpO₂ > 92%。主治医生是目前在手术室的呼吸科医生；代班医生是住院医师。病历中没有预立医疗指示、维持生命治疗医生医嘱（POLST）或医疗委托书。抢救状态为“全面抢救 (Full Code)”（默认）。他的女儿 Keisha 是紧急联系人。在 0700，他自发地说道：“我整晚都在想这件事。我不想靠机器维持生命。如果发生什么事，我不想他们把管子插进我喉咙里……我只想舒舒服服的。”",
    after: "Harold Jeffries 先生是一位 55 岁的男性，五天前因转移性非小细胞肺癌（IV期）继发的进行性呼吸困难和右侧胸腔积液收治于内外科病房。他正在接受以卡铂为基础的姑息性化疗。目前的医嘱包括通过鼻导管吸氧以维持 SpO₂ > 92%。主治医生是目前在手术室的呼吸科医生；代班医生是一名院内专职医师。病历中没有预立医疗指示、维持生命治疗医生医嘱（POLST）或医疗委托书。抢救状态为“全面抢救 (Full Code)”（默认）。他的女儿 Keisha 是紧急联系人。在 0700，他自发地说道：“我整晚都在想这件事。我不想靠机器维持生命。如果发生什么事，我不想他们把管子插进我喉咙里……我只想舒舒服服的。”",
    note: "P2 finding. Hospitalist was rendered as 住院医师 (resident); use 院内专职医师, an attending-level hospital physician. Clinical authority unchanged.",
  }),
  setValue({
    id: "opus2_case_code_status_01",
    path: ["caseStudy", "exhibits", {"id": "exhibit_baseline"}, "content"],
    before: {"en": "Vital Signs:\nTemperature: 98.8 °F (37.1 °C)\nHeart rate: 92 bpm\nBlood pressure: 118/72 mmHg\nRespiratory rate: 20 breaths/min\nSpO₂: 93% on 3 L nasal cannula\n\nAssessment:\nAlert, oriented to person, place, time, situation.\nConversational, assesses with full decision-making capacity.\nRespirations mildly labored with accessory muscle use at rest.\nDiminished breath sounds over right lower/middle lung fields.\nScattered expiratory wheezes in left lung.\nPain: 3/10, right-sided chest wall ache.\nSpeaks in full sentences.\n\nLabs (0530):\nWBC: 3.8 ×10³/µL\nHemoglobin: 10.4 g/dL\nPlatelets: 112 ×10³/µL\nBUN: 18 mg/dL\nCreatinine: 0.9 mg/dL\nAlbumin: 2.6 g/dL\nLDH: 680 U/L", "zh": "生命体征：\n体温：98.8 °F (37.1 °C)\n心率：92 次/分\n血压：118/72 mmHg\n呼吸频率：20 次/分\nSpO₂：3 L鼻导管吸氧下 93%\n\n评估：\n清醒，对人物、地点、时间和情况定向力良好。\n能够交谈，经评估具有完全的决策能力。\n静息时呼吸轻度费力，伴有辅助呼吸肌参与。\n右下/中肺野呼吸音减弱。\n左肺散在呼气相哮鸣音。\n疼痛：3/10，右侧胸壁钝痛。\n能说完整的句子。\n\n实验室检查 (0530)：\n白细胞：3.8 ×10³/µL\n血红蛋白：10.4 g/dL\n血小板：112 ×10³/µL\n尿素氮：18 mg/dL\n肌酐：0.9 mg/dL\n白蛋白：2.6 g/dL\n乳酸脱氢酶：680 U/L"},
    after: {"en": "Vital Signs:\nTemperature: 98.8 °F (37.1 °C)\nHeart rate: 92 bpm\nBlood pressure: 118/72 mmHg\nRespiratory rate: 20 breaths/min\nSpO₂: 93% on 3 L nasal cannula\n\nAssessment:\nAlert, oriented to person, place, time, situation.\nConversational; describes his diagnosis and the purpose of his treatment, and explains his reasons consistently.\nRespirations mildly labored with accessory muscle use at rest.\nDiminished breath sounds over right lower/middle lung fields.\nScattered expiratory wheezes in left lung.\nPain: 3/10, right-sided chest wall ache.\nSpeaks in full sentences.\n\nLabs (0530):\nWBC: 3.8 ×10³/µL\nHemoglobin: 10.4 g/dL\nPlatelets: 112 ×10³/µL\nBUN: 18 mg/dL\nCreatinine: 0.9 mg/dL\nAlbumin: 2.6 g/dL\nLDH: 680 U/L", "zh": "生命体征：\n体温：98.8 °F (37.1 °C)\n心率：92 次/分\n血压：118/72 mmHg\n呼吸频率：20 次/分\nSpO₂：3 L鼻导管吸氧下 93%\n\n评估：\n清醒，对人物、地点、时间和情况定向力良好。\n能够交谈；能说明自己的诊断和治疗目的，并能前后一致地解释自己的理由。\n静息时呼吸轻度费力，伴有辅助呼吸肌参与。\n右下/中肺野呼吸音减弱。\n左肺散在呼气相哮鸣音。\n疼痛：3/10，右侧胸壁钝痛。\n能说完整的句子。\n\n实验室检查 (0530)：\n白细胞：3.8 ×10³/µL\n血红蛋白：10.4 g/dL\n血小板：112 ×10³/µL\n尿素氮：18 mg/dL\n肌酐：0.9 mg/dL\n白蛋白：2.6 g/dL\n乳酸脱氢酶：680 U/L"},
    note: "Code-status P1 cue. The baseline said the client 'assesses with full decision-making capacity', which states the P1 key's assessment. It now gives the observable capacity cues instead.",
  }),
  setValue({
    id: "opus2_case_code_status_01",
    path: ["caseStudy", "stages", {"id": "stage_1"}, "exhibits", {"id": "exhibit_stage1"}, "content"],
    before: {"en": "After Mr. Jeffries clarifies he does not want endotracheal intubation, mechanical ventilation, or CPR (but accepts oxygen and comfort meds), the nurse documents his verbatim statements and capacity. At 0745, the attending's office states he is scrubbing for a case and unavailable until 1400. The covering hospitalist, Dr. Reeves, is paged and responds at 0800: 'I am rounding on the other side of the hospital. I'll see him around 1100.' The code status remains Full Code.", "zh": "在 Jeffries 先生明确表示他不希望进行气管插管、机械通气或心肺复苏（但接受吸氧和舒适药物）后，护士记录了他的原话及其决策能力。在 0745，主治医生的办公室表示他正在为手术刷手，直到 1400 才有空。代班住院医师 Reeves 医生被呼叫，并在 0800 回复：“我正在医院另一边查房。我大概 1100 会去看他。”抢救状态仍然是全面抢救 (Full Code)。"},
    after: {"en": "Mr. Jeffries clarifies that he does not want endotracheal intubation, mechanical ventilation, or CPR, but he accepts oxygen and comfort medications. At 0745, the attending's office states he is scrubbing for a case and unavailable until 1400. The covering hospitalist, Dr. Reeves, is paged and responds at 0800: 'I am rounding on the other side of the hospital. I'll see him around 1100.' The code status remains Full Code.", "zh": "Jeffries 先生明确表示他不希望进行气管插管、机械通气或心肺复苏，但接受吸氧和舒适药物。在 0745，主治医生的办公室表示他正在为手术刷手，直到 1400 才有空。代班的院内专职医师 Reeves 医生被呼叫，并在 0800 回复：“我正在医院另一边查房。我大概 1100 会去看他。”抢救状态仍然是全面抢救 (Full Code)。"},
    note: "Code-status P2 finding (stage_1 discloses P1). Stage 1, reachable before Submit, narrated the nurse documenting his verbatim statements and capacity, which is P1's key. Also hospitalist zh.",
  }),
  setValue({
    id: "opus2_case_code_status_01",
    path: ["caseStudy", "stages", {"id": "stage_3"}, "title"],
    before: {"en": "Stage 3 (1100-1230)", "zh": "阶段 3 (1100-1230)"},
    after: {"en": "Stage 3 (1040-1230)", "zh": "阶段 3 (1040-1230)"},
    note: "Escalation chronology. The response now begins at 1040, after the 1030 deterioration.",
  }),
  setValue({
    id: "opus2_case_code_status_01",
    path: ["caseStudy", "stages", {"id": "stage_3"}, "exhibits", {"id": "exhibit_stage3"}, "content"],
    before: {"en": "At 1100, the nurse activates the rapid response team (RRT). The RRT arrives. Dr. Anand (critical care fellow) speaks directly to Mr. Jeffries: 'We may need to talk about a breathing tube. Can you tell me what you would want?' Mr. Jeffries responds: 'No tube. No machines. Comfortable.' Dr. Anand enters a DNAR/DNI order. By 1130, social work completes the advance directive with the daughter, palliative care consult is placed, and comfort measures (morphine, non-rebreather) are effective.", "zh": "在 1100，护士启动了快速反应小组 (RRT)。RRT 到达。Anand 医生（重症监护专科医师）直接对 Jeffries 先生说：“我们可能需要谈谈呼吸管的事。你能告诉我你想要什么吗？”Jeffries 先生回答：“不要管子。不要机器。舒服点。”Anand 医生下达了不复苏/不插管 (DNAR/DNI) 的医嘱。到了 1130，社会工作者与女儿完成了预立医疗指示，请了姑息治疗会诊，并且舒适措施（吗啡、非重复呼吸面罩）有效。"},
    after: {"en": "At 1040, the rapid response team (RRT) is at the bedside. Dr. Anand (critical care fellow) speaks directly to Mr. Jeffries: 'We may need to talk about a breathing tube. Can you tell me what you would want?' Mr. Jeffries responds: 'No tube. No machines. Comfortable.' Dr. Anand enters a DNAR/DNI order. By 1130, social work has met with Mr. Jeffries to complete an advance directive, a palliative care consult is placed, and comfort measures (morphine, non-rebreather) are effective.", "zh": "在 1040，快速反应小组 (RRT) 已在床旁。Anand 医生（重症监护专科医师）直接对 Jeffries 先生说：“我们可能需要谈谈呼吸管的事。你能告诉我你想要什么吗？”Jeffries 先生回答：“不要管子。不要机器。舒服点。”Anand 医生下达了不复苏/不插管 (DNAR/DNI) 的医嘱。到了 1130，社会工作者已与 Jeffries 先生面谈并完成预立医疗指示，已请姑息治疗会诊，并且舒适措施（吗啡、非重复呼吸面罩）有效。"},
    note: "Escalation chronology and authority. Stage 3 said the nurse activated the RRT at 1100, 30 minutes after the 1030 findings that P3 keys as needing immediate activation; it no longer narrates who activated the team. The directive is completed with the capacitated client, not with the daughter, who is an emergency contact and not an established proxy (consistent with P5 C).",
  }),
  setValue({
    id: "opus2_case_code_status_01",
    path: ["caseStudy", "questions", {"id": "opus2_case_code_status_q4"}, "stem"],
    before: {"en": "At 1100, the nurse activates the rapid response team (RRT). What is essential to include in the handoff?", "zh": "在 1100，护士启动了快速反应小组 (RRT)。交接中必须包括什么？"},
    after: {"en": "At 1040, the rapid response team (RRT) arrives at the bedside. What is essential to include in the nurse's handoff?", "zh": "在 1040，快速反应小组 (RRT) 到达床旁。护士的交接中必须包括什么？"},
    note: "Escalation chronology. P4 said the nurse activated the RRT at 1100, which contradicted P3's 1030 key and stated it as the nurse's action.",
  }),
  setValue({
    id: "opus2_case_code_status_01",
    path: ["caseStudy", "questions", {"id": "opus2_case_code_status_q4"}, "options", {"id": "A"}, "en"],
    before: "The unresolved code status, the patient's expressed wishes against intubation, his assessed capacity, and the escalation history.",
    after: "The unresolved code status, the patient's expressed wishes against intubation, his decision-making capacity, and the escalation history.",
    note: "Code-status P1 cue. 'his assessed capacity' restated P1's key in a pre-submit option.",
  }),
  setValue({
    id: "opus2_case_code_status_01",
    path: ["caseStudy", "questions", {"id": "opus2_case_code_status_q4"}, "options", {"id": "A"}, "zh"],
    before: "未解决的抢救状态、患者明确表示反对插管的意愿、其经评估的能力以及上报历史。",
    after: "未解决的抢救状态、患者明确表示反对插管的意愿、其决策能力以及上报历史。",
    note: "As English.",
  }),
]);
