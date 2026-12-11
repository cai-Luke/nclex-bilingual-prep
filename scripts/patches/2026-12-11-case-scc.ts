import { runPatch, setValue } from "../patch-raw";
runPatch([
setValue({
  "id": "opus_scc_case_01",
  "path": [
    "caseStudy",
    "title"
  ],
  "before": {
    "en": "Spinal cord compression from metastatic cancer",
    "zh": "转移性癌症引起的脊髓压迫"
  },
  "after": {
    "en": "Age 61: oncology admission and postoperative assessment",
    "zh": "61 岁患者：肿瘤科入院与术后评估"
  },
  "note": "MAINT-2026-12-11-SCC #118 removes diagnostic title; summary contains baseline history and symptoms only, retained."
}),
setValue({
  "id": "opus_scc_case_01",
  "path": [
    "caseStudy",
    "stages",
    {
      "id": "stage_1"
    },
    "exhibits",
    {
      "id": "exh_stage1"
    },
    "content"
  ],
  "before": {
    "en": "The MRI results return and confirm an epidural mass at T7 with significant spinal cord compression. The tumor is arising from the known T6 and T8 vertebral body metastases and is causing greater than 50 percent canal narrowing with cord edema and signal change on T2-weighted images. There is no evidence of spinal instability or fracture-dislocation. The oncologist and neurosurgeon are notified. The provider orders an immediate increase of dexamethasone to 10 mg IV bolus now, followed by 4 mg IV every 6 hours (urgent MSCC dexamethasone protocol). The nurse reassesses the patient after the MRI and finds the following changes: pain has increased to 9 out of 10 despite receiving oxycodone 10 mg PO one hour ago. Lower extremity motor strength has declined to 3 out of 5 bilaterally in hip flexors and quadriceps and 3 minus out of 5 in ankle dorsiflexors. She can no longer lift her legs against gravity with sustained resistance and has noticeable foot drop on the left. Sensory level has risen slightly, with diminished sensation now beginning at the T7 dermatome. She reports new numbness in her perineal area. A repeat bladder scan, performed because the patient has not voided despite adequate fluid intake over 3 hours, shows 420 mL. Vital signs: temperature 99 °F (37.2 °C), heart rate 98, blood pressure 142/86, respiratory rate 20, SpO₂ 95% on room air. She is increasingly anxious, tearful, and asking, \"Am I going to be paralyzed?\"",
    "zh": "MRI结果返回，证实T7处有一个硬膜外肿块，伴有明显的脊髓压迫。肿瘤起源于已知的T6和T8椎体转移灶，导致超过50%的椎管狭窄，在T2加权图像上可见脊髓水肿和信号改变。没有脊柱不稳或骨折脱位的证据。已通知肿瘤科医生和神经外科医生。医生下达医嘱，立即将地塞米松增加至10 mg静脉推注（即刻），随后每6小时静脉注射4 mg（紧急MSCC地塞米松方案）。护士在MRI检查后重新评估患者，发现以下变化：尽管一小时前口服了10 mg羟考酮，疼痛已加剧至9/10。双侧下肢髋屈肌和股四头肌肌力下降至3/5级，踝背屈肌力下降至3-/5级。她不再能在持续阻力下抬起双腿抗重力，且左侧有明显的足下垂。感觉平面略有上升，感觉减退现在从T7皮节开始。她报告会阴区新出现麻木感。由于患者在过去3小时内摄入了充足的液体但仍未排尿，再次进行了膀胱扫描，结果显示为420 mL。生命体征：体温99 °F (37.2 °C)，心率98次/分，血压142/86 mmHg，呼吸频率20次/分，室内空气下SpO₂ 95%。她越来越焦虑、流泪，并问道：“我会瘫痪吗？”"
  },
  "after": {
    "en": "MRI report: epidural mass at T7. The tumor is arising from the known T6 and T8 vertebral body metastases and is causing greater than 50 percent canal narrowing with cord edema and signal change on T2-weighted images. There is no evidence of spinal instability or fracture-dislocation. The provider orders an immediate increase of dexamethasone to 10 mg IV bolus now, followed by 4 mg IV every 6 hours. Assessment after MRI: pain has increased to 9 out of 10 despite receiving oxycodone 10 mg PO one hour ago. Lower extremity motor strength has declined to 3 out of 5 bilaterally in hip flexors and quadriceps and 3 minus out of 5 in ankle dorsiflexors. She can no longer lift her legs against gravity with sustained resistance and has noticeable foot drop on the left. Sensory level has risen slightly, with diminished sensation now beginning at the T7 dermatome. She reports new numbness in her perineal area. A repeat bladder scan, performed because the patient has not voided despite adequate fluid intake over 3 hours, shows 420 mL. Vital signs: temperature 99 °F (37.2 °C), heart rate 98, blood pressure 142/86, respiratory rate 20, SpO₂ 95% on room air. She is increasingly anxious, tearful, and asking, \"Am I going to be paralyzed?\"",
    "zh": "MRI 报告：T7 处有硬膜外肿块。肿瘤起源于已知的T6和T8椎体转移灶，导致超过50%的椎管狭窄，在T2加权图像上可见脊髓水肿和信号改变。没有脊柱不稳或骨折脱位的证据。医生下达医嘱，立即将地塞米松增加至10 mg静脉推注（即刻），随后每6小时静脉注射4 mg。MRI 后评估：尽管一小时前口服了10 mg羟考酮，疼痛已加剧至9/10。双侧下肢髋屈肌和股四头肌肌力下降至3/5级，踝背屈肌力下降至3-/5级。她不再能在持续阻力下抬起双腿抗重力，且左侧有明显的足下垂。感觉平面略有上升，感觉减退现在从T7皮节开始。她报告会阴区新出现麻木感。由于患者在过去3小时内摄入了充足的液体但仍未排尿，再次进行了膀胱扫描，结果显示为420 mL。生命体征：体温99 °F (37.2 °C)，心率98次/分，血压142/86 mmHg，呼吸频率20次/分，室内空气下SpO₂ 95%。她越来越焦虑、流泪，并问道：“我会瘫痪吗？”"
  },
  "note": "MAINT-2026-12-11-SCC P1/P2/P3 removes named confirmation, notification and reassessment narration; retains imaging, prescription and bladder observations. NICE NG234 §1.8 https://www.nice.org.uk/guidance/ng234/chapter/recommendations ."
}),
setValue({
  "id": "opus_scc_case_01",
  "path": [
    "caseStudy",
    "stages",
    {
      "id": "stage_2"
    },
    "exhibits",
    {
      "id": "exh_stage2"
    },
    "content"
  ],
  "before": {
    "en": "The dexamethasone bolus was administered and the scheduled doses are running. A radiation oncology consult has been placed, and a neurosurgical consult is evaluating the patient for possible surgical decompression versus emergent radiation. The nurse has obtained an order for and placed an indwelling urinary catheter, which drained 550 mL of clear yellow urine on insertion. Pain management has been escalated: the provider has ordered a hydromorphone PCA pump (0.2 mg demand dose, 6-minute lockout, no basal rate). The patient's pain is now 6 out of 10 on the PCA, improved from 9 out of 10. However, the neurological examination continues to worsen: lower extremity motor strength is now 2 out of 5 bilaterally — she can only move her legs with gravity eliminated. Ankle dorsiflexion is 1 out of 5 on the left and 2 out of 5 on the right. She cannot wiggle her left toes on command. Deep tendon reflexes at the patellar tendons are now 4+ with clonus (3 beats) at both ankles. Babinski sign is clearly positive (upgoing) bilaterally. Sensory level has risen to approximately T6; she reports she cannot feel the nurse's touch below her nipple line on the left and only vaguely on the right. Perineal sensation is absent. Rectal tone, when re-evaluated by the provider, is now absent. Vital signs: temperature 99.7 °F (37.6 °C), heart rate 86 beats/min; lower than prior after improved pain control and reduced anxiety. Blood pressure 136/80 mmHg, respiratory rate 18, SpO₂ 96% on room air. Blood glucose check is 186 mg/dL (steroid-induced hyperglycemia). Repeat calcium (corrected) is 10.8 mg/dL — trending upward. The neurosurgeon recommends emergent surgical decompression (posterior laminectomy at T6–T8) given the rapid neurological decline, to be followed by postoperative radiation. Surgery is scheduled for this evening. The patient and her family are distressed; her adult daughter asks the nurse whether surgery will make her mother walk again.",
    "zh": "地塞米松推注已给药，计划剂量正在执行。已安排放射肿瘤科会诊，神经外科会诊正在评估患者以决定是进行手术减压还是紧急放疗。护士已获得医嘱并留置了导尿管，插入时引流出550 mL清澈黄色尿液。疼痛管理已升级：医生下达了氢吗啡酮PCA泵医嘱（需求剂量0.2 mg，锁定时间6分钟，无基础率）。患者在使用PCA后疼痛现为6/10，较之前的9/10有所改善。然而，神经系统检查结果继续恶化：双侧下肢肌力现在为2/5级——她只能在消除重力的情况下移动双腿。左侧踝背屈肌力为1/5级，右侧为2/5级。她无法按指令扭动左脚趾。双侧髌腱深反射现在为4+，双侧踝关节均有阵挛（3次）。双侧巴宾斯基征呈明显阳性（上翘）。感觉平面已上升至约T6；她报告说无法感觉到护士触摸左侧乳头线以下，右侧感觉也很模糊。会阴感觉缺失。医生再次评估时，直肠括约肌张力现已缺失。生命体征：体温99.7 °F (37.6 °C)，心率86次/分（较前降低，在疼痛控制改善和焦虑减轻后），血压136/80 mmHg，呼吸频率18次/分，室内空气下SpO₂ 96%。血糖检查为186 mg/dL（类固醇诱导的高血糖）。复查校正钙为10.8 mg/dL——呈上升趋势。鉴于神经功能迅速下降，神经外科医生建议进行紧急手术减压（T6–T8后路椎板切除术），随后进行术后放疗。手术安排在今晚进行。患者及其家属十分悲痛；她的成年女儿问护士手术是否能让她母亲再次行走。"
  },
  "after": {
    "en": "A radiation oncology consult has been placed, and a neurosurgical consult is evaluating the patient for possible surgical decompression versus emergent radiation. An indwelling urinary catheter is present; initial drainage was 550 mL of clear yellow urine. Pain management has been escalated: the provider has ordered a hydromorphone PCA pump (0.2 mg demand dose, 6-minute lockout, no basal rate). The patient's pain is now 6 out of 10 on the PCA, improved from 9 out of 10. However, the neurological examination continues to worsen: lower extremity motor strength is now 2 out of 5 bilaterally — she can only move her legs with gravity eliminated. Ankle dorsiflexion is 1 out of 5 on the left and 2 out of 5 on the right. She cannot wiggle her left toes on command. Deep tendon reflexes at the patellar tendons are now 4+ with clonus (3 beats) at both ankles. Babinski sign is clearly positive (upgoing) bilaterally. Sensory level has risen to approximately T6; she reports she cannot feel the nurse's touch below her nipple line on the left and only vaguely on the right. Perineal sensation is absent. Rectal tone, when re-evaluated by the provider, is now absent. Vital signs: temperature 99.7 °F (37.6 °C), heart rate 86 beats/min; lower than prior after improved pain control and reduced anxiety. Blood pressure 136/80 mmHg, respiratory rate 18, SpO₂ 96% on room air. Blood glucose check is 186 mg/dL (steroid-induced hyperglycemia). Repeat calcium (corrected) is 10.8 mg/dL — trending upward. The neurosurgeon recommends emergent surgical decompression (posterior laminectomy at T6–T8) given the rapid neurological decline, to be followed by postoperative radiation. Surgery is scheduled for this evening. The patient and her family are distressed; her adult daughter asks the nurse whether surgery will make her mother walk again.",
    "zh": "已安排放射肿瘤科会诊，神经外科会诊正在评估患者以决定是进行手术减压还是紧急放疗。留置导尿管在位；初始引流出 550 mL 清澈黄色尿液。疼痛管理已升级：医生下达了氢吗啡酮PCA泵医嘱（需求剂量0.2 mg，锁定时间6分钟，无基础率）。患者在使用PCA后疼痛现为6/10，较之前的9/10有所改善。然而，神经系统检查结果继续恶化：双侧下肢肌力现在为2/5级——她只能在消除重力的情况下移动双腿。左侧踝背屈肌力为1/5级，右侧为2/5级。她无法按指令扭动左脚趾。双侧髌腱深反射现在为4+，双侧踝关节均有阵挛（3次）。双侧巴宾斯基征呈明显阳性（上翘）。感觉平面已上升至约T6；她报告说无法感觉到护士触摸左侧乳头线以下，右侧感觉也很模糊。会阴感觉缺失。医生再次评估时，直肠括约肌张力现已缺失。生命体征：体温99.7 °F (37.6 °C)，心率86次/分（较前降低，在疼痛控制改善和焦虑减轻后），血压136/80 mmHg，呼吸频率18次/分，室内空气下SpO₂ 96%。血糖检查为186 mg/dL（类固醇诱导的高血糖）。复查校正钙为10.8 mg/dL——呈上升趋势。鉴于神经功能迅速下降，神经外科医生建议进行紧急手术减压（T6–T8后路椎板切除术），随后进行术后放疗。手术安排在今晚进行。患者及其家属十分悲痛；她的成年女儿问护士手术是否能让她母亲再次行走。"
  },
  "note": "MAINT-2026-12-11-SCC Removes completed P2 medication action; retains neutral device/output data and surgical recommendation as residual hints."
}),
setValue({
  "id": "opus_scc_case_01",
  "path": [
    "caseStudy",
    "stages",
    {
      "id": "stage_3"
    },
    "exhibits",
    {
      "id": "exh_stage3"
    },
    "content"
  ],
  "before": {
    "en": "Approximately 30 hours after admission (roughly 18 hours after posterior laminectomy): The patient is transferred back to the oncology unit from the PACU. She is awake, alert, and oriented. Surgical site dressing at the posterior thoracic spine is clean, dry, and intact with a Jackson-Pratt drain in place with 40 mL of serosanguineous output over the past 8 hours. Vital signs: temperature 100 °F (37.8 °C), heart rate 78, blood pressure 124/74, respiratory rate 16, SpO₂ 97% on 2 L nasal cannula. Pain is 5 out of 10 at the surgical site, managed on IV hydromorphone. On neurological reassessment: lower extremity motor strength is now 3 out of 5 bilaterally in hip flexors and quadriceps — improved from the 2 out of 5 seen preoperatively. Ankle dorsiflexion is 2 out of 5 bilaterally (improved on the left from 1 out of 5). She can wiggle all toes weakly on command. Deep tendon reflexes remain hyperreflexic (3+) but clonus is no longer sustained — only 1 beat at the left ankle, absent on the right. Babinski sign remains positive bilaterally. Sensory level has improved: she now perceives light touch beginning at T8 and pinprick at T9. Perineal sensation remains absent. The indwelling urinary catheter remains in place, draining clear yellow urine at 60 mL per hour. Blood glucose is 210 mg/dL; a sliding-scale insulin order is in place. Repeat labs: hemoglobin 9.6 g/dL (dropped from 10.8, expected surgical loss), creatinine 0.9 mg/dL (stable), corrected calcium 10.4 mg/dL (slightly improved from 10.8, bisphosphonate and steroids helping), alkaline phosphatase 298 U/L (stable). The dexamethasone is continued at 4 mg IV every 6 hours with a planned taper over the coming weeks. Radiation oncology plans to initiate adjuvant radiation to the T6–T8 field in 10 to 14 days once the surgical wound has begun to heal. The patient's mood is cautiously hopeful. She asks the nurse, \"Will I need to learn to use a wheelchair?\"",
    "zh": "入院后约30小时（后路椎板切除术后约18小时）：患者从PACU转回肿瘤科病房。她神志清醒，定向力正常。胸椎后部手术部位敷料清洁、干燥、完好，留置的Jackson-Pratt引流管在过去8小时内引流出40 mL血清血液性液体。生命体征：体温100 °F (37.8 °C)，心率78次/分，血压124/74 mmHg，呼吸频率16次/分，鼻导管2 L吸氧下SpO₂ 97%。手术部位疼痛为5/10，通过静脉注射氢吗啡酮控制。在神经系统重新评估中：双侧下肢髋屈肌和股四头肌肌力现为3/5级——较术前的2/5级有所改善。双侧踝背屈肌力为2/5级（左侧从1/5级改善）。她能按指令微弱地扭动所有脚趾。深反射仍亢进（3+），但阵挛不再持续——左侧踝关节仅有1次搏动，右侧无。双侧巴宾斯基征仍呈阳性。感觉平面已改善：她现在能感知T8开始的轻触觉和T9开始的痛觉。会阴感觉仍缺失。留置导尿管继续使用，以60 mL/小时的速度引流出清澈黄色尿液。血糖为210 mg/dL；已下达滑动胰岛素医嘱。复查实验室数据：血红蛋白9.6 g/dL（从10.8下降，符合预期的手术丢失），肌酐0.9 mg/dL（稳定），校正钙10.4 mg/dL（从10.8略有改善，双膦酸盐和类固醇起效），碱性磷酸酶298 U/L（稳定）。地塞米松以4 mg每6小时静脉注射继续使用，计划在未来几周内逐渐减量。放射肿瘤科计划在手术伤口开始愈合后的10到14天内对T6–T8区域启动辅助放疗。患者的情绪谨慎乐观。她问护士：“我需要学习使用轮椅吗？”"
  },
  "after": {
    "en": "Approximately 30 hours after admission (roughly 18 hours after posterior laminectomy): The patient is back on the oncology unit. She is awake, alert, and oriented. The posterior thoracic dressing is clean, dry, and intact. A Jackson-Pratt drain contains 40 mL of serosanguineous output over the past 8 hours. Vital signs: temperature 100 °F (37.8 °C), heart rate 78, blood pressure 124/74, respiratory rate 16, SpO₂ 97% on 2 L nasal cannula. Surgical-site pain is 5 out of 10. Current medication record lists IV hydromorphone and dexamethasone 4 mg IV every 6 hours. Assessment: hip flexor and quadriceps strength 3 out of 5 bilaterally; ankle dorsiflexion 2 out of 5 bilaterally. She wiggles all toes weakly on command. Deep tendon reflexes are 3+; clonus is 1 beat at the left ankle and absent on the right. Babinski sign is positive bilaterally. Light touch is perceived beginning at T8 and pinprick at T9. Perineal sensation is absent. An indwelling urinary catheter drains clear yellow urine at 60 mL/hr. Blood glucose is 210 mg/dL; a correctional insulin order is present. Labs: hemoglobin 9.6 g/dL, creatinine 0.9 mg/dL, corrected calcium 10.4 mg/dL, alkaline phosphatase 298 U/L. She asks, \"Will I need to learn to use a wheelchair?\"",
    "zh": "入院后约 30 小时（后路椎板切除术后约 18 小时）：患者已回到肿瘤科病房。她神志清醒，定向力正常。胸椎后部敷料清洁、干燥、完好。Jackson-Pratt 引流管在过去 8 小时内引流出 40 mL 血清血液性液体。生命体征：体温 100 °F (37.8 °C)，心率 78 次/分，血压 124/74 mmHg，呼吸频率 16 次/分，鼻导管 2 L 吸氧下 SpO₂ 97%。手术部位疼痛 5/10。当前用药记录列有静脉氢吗啡酮及地塞米松 4 mg 每 6 小时静脉给药。评估：双侧髋屈肌和股四头肌肌力 3/5 级；双侧踝背屈肌力 2/5 级。她能按指令微弱地扭动所有脚趾。深腱反射 3+；左踝阵挛 1 次，右踝无阵挛。双侧巴宾斯基征阳性。从 T8 开始能感知轻触觉，从 T9 开始能感知痛觉。会阴感觉缺失。留置导尿管每小时引流 60 mL 清澈黄色尿液。血糖 210 mg/dL；有纠正性胰岛素医嘱。实验室：血红蛋白 9.6 g/dL，肌酐 0.9 mg/dL，校正钙 10.4 mg/dL，碱性磷酸酶 298 U/L。她问：“我需要学习使用轮椅吗？”"
  },
  "note": "MAINT-2026-12-11-SCC #117 removes improvement labels, causal lab interpretation, future treatment/taper plans; no completed prep or prognosis statement. Objective postoperative findings retained for P6; NICE NG234."
}),
setValue({
  "id": "opus_scc_case_01",
  "path": [
    "caseStudy",
    "questions",
    {
      "id": "opus_scc_case_01_q6"
    },
    "answerableAfterStageId"
  ],
  "before": "stage_2",
  "after": "stage_3",
  "note": "MAINT-2026-12-11-SCC #117 P6 now sees postoperative chart."
}),
setValue({
  "id": "opus_scc_case_01",
  "path": [
    "caseStudy",
    "questions",
    {
      "id": "opus_scc_case_01_q6"
    },
    "stem"
  ],
  "before": {
    "en": "At Stage 3 (postoperative day 1), the nurse evaluates the patient's neurological response to surgery. For each assessment finding, specify whether it indicates an improvement from the preoperative baseline or indicates persistent spinal cord dysfunction.",
    "zh": "在阶段3（术后第1天），护士评估患者对手术的神经系统反应。针对以下每项评估发现，请指明它是表明较术前基线有所改善，还是表明存在持续的脊髓功能障碍。"
  },
  "after": {
    "en": "At Stage 3 (postoperative day 1), compare each neurological finding with Stage 2 immediately before surgery. Specify whether it shows improvement from that preoperative status or persistent spinal cord dysfunction.",
    "zh": "在阶段 3（术后第 1 天），将每项神经系统发现与阶段 2 即刻术前状态比较。请判断其表明较该术前状态改善，还是持续的脊髓功能障碍。"
  },
  "note": "MAINT-2026-12-11-SCC Clarifies comparison to Stage 2, rather than admission baseline; keys unchanged."
}),
setValue({
  "id": "opus_scc_case_01",
  "path": [
    "caseStudy",
    "questions",
    {
      "id": "opus_scc_case_01_q4"
    },
    "options",
    {
      "id": "opt_b"
    }
  ],
  "before": {
    "id": "opt_b",
    "en": "Hold the scheduled enoxaparin dose and communicate this to the surgical team.",
    "zh": "暂停预定的依诺肝素剂量，并将此情况传达给手术团队。"
  },
  "after": {
    "id": "opt_b",
    "en": "Verify the last enoxaparin dose and the perioperative anticoagulant plan with the surgical team according to protocol.",
    "zh": "按方案与手术团队核实依诺肝素的末次给药时间及围手术期抗凝计划。"
  },
  "note": "MAINT-2026-12-11-SCC #119 verifies plan rather than assuming hold order; UKCPA Enoxaparin https://periop-handbook.ukclinicalpharmacy.org/drug/enoxaparin/ (dose/timing and emergency surgery advice). No key change."
}),
setValue({
  "id": "opus_scc_case_01",
  "path": [
    "caseStudy",
    "questions",
    {
      "id": "opus_scc_case_01_q4"
    },
    "rationale",
    "correct"
  ],
  "before": {
    "en": "Preparing a patient for emergent spinal decompression requires verifying informed consent, ensuring safety (holding anticoagulation), preparing necessary preoperative data (labs, imaging, type and screen), and continuing to monitor the rapid neurological decline. Holding the enoxaparin is critical to prevent epidural hematoma. The nurse's role in consent is to verify it was obtained by the provider, not to explain surgical risks or prognosticate.",
    "zh": "为患者进行紧急脊髓减压术做准备需要核实知情同意、确保安全（暂停抗凝治疗）、准备必要的术前数据（实验室检查、影像学、血型和抗体筛查），并继续监测迅速下降的神经功能。暂停依诺肝素对于预防硬膜外血肿至关重要。护士在知情同意中的作用是核实医生已获得同意，而不是解释手术风险或预测预后。"
  },
  "after": {
    "en": "Preparation includes verifying informed consent, current laboratory/imaging and type-and-screen availability, the perioperative anticoagulant plan, and serial neurological findings. Enoxaparin increases perioperative bleeding risk; timing depends on the last dose, dose intensity, renal function and urgency. Verify the last dose and obtain the surgical team’s plan per protocol rather than assume an undocumented hold order. The surgeon discusses surgical risks and individualized prognosis.",
    "zh": "术前准备包括核实知情同意、最新实验室与影像资料及血型和抗体筛查、围手术期抗凝计划，以及连续神经系统评估结果。依诺肝素增加围手术期出血风险；处理时机取决于末次剂量、剂量强度、肾功能及手术紧迫性。应按方案核实末次给药时间并明确手术团队的计划，而非假定存在未记录的暂停医嘱。手术风险与个体预后由外科医生讨论。"
  },
  "note": "MAINT-2026-12-11-SCC #119 feedback matches verification action; UKCPA Enoxaparin."
}),
setValue({
  "id": "opus_scc_case_01",
  "path": [
    "caseStudy",
    "questions",
    {
      "id": "opus_scc_case_01_q4"
    },
    "rationale",
    "byChoice",
    {
      "refId": "opt_b"
    }
  ],
  "before": {
    "refId": "opt_b",
    "en": "Administering anticoagulation (enoxaparin) immediately before spinal surgery increases the risk of catastrophic bleeding and epidural hematoma. It must be held.",
    "zh": "在脊柱手术前立即给予抗凝治疗（依诺肝素）会增加灾难性出血和硬膜外血肿的风险。必须暂停。"
  },
  "after": {
    "refId": "opt_b",
    "en": "Enoxaparin timing matters before surgery. Verify the last dose and the team’s perioperative plan; an emergency may require individualized specialist advice. The chart does not establish a hold order or last-dose time.",
    "zh": "手术前依诺肝素的给药时机很重要。应核实末次给药时间及团队的围手术期计划；紧急情况下可能需要个体化专科意见。病历未列出暂停医嘱或末次给药时间。"
  },
  "note": "MAINT-2026-12-11-SCC #119 UKCPA Enoxaparin; avoids unconditional hold claim."
}),
setValue({
  "id": "opus_scc_case_01",
  "path": [
    "caseStudy",
    "questions",
    {
      "id": "opus_scc_case_01_q4"
    },
    "testTakingStrategy"
  ],
  "before": {
    "en": "Differentiate between nursing responsibilities (verifying consent, holding contraindicated medications, monitoring) and provider responsibilities (obtaining informed consent, prognosticating).",
    "zh": "区分护理职责（核实知情同意、停用有禁忌的药物、监测）和医生职责（获取知情同意、预测预后）。"
  },
  "after": {
    "en": "Identify nursing safety checks: verify consent, clarify medication plans and continue focused monitoring. Refer procedural risks and individualized prognosis to the surgeon.",
    "zh": "识别护理安全核查事项：核实知情同意、澄清用药计划并继续重点监测。手术风险和个体预后应交由外科医生讨论。"
  },
  "note": "MAINT-2026-12-11-SCC Matches revised option."
})
]);
