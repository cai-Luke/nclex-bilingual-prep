# Bilingual field manifest

## ["caseStudy", "title"]

MAINT-2026-12-11-TPN Neutral setting title removes complication preview; baseline summary retained as history/observations/orders.

Before:
```json
{
  "en": "Severe chemotherapy-induced mucositis with total parenteral nutrition dependence and central line complications",
  "zh": "严重的化疗诱发黏膜炎合并全胃肠外营养依赖及中心静脉导管并发症"
}
```
After:
```json
{
  "en": "Age 58: inpatient oncology course",
  "zh": "58 岁患者：肿瘤科住院病程"
}
```

## ["caseStudy", "stages", {"id": "stage_1"}, "exhibits", {"id": "exhibit_stage1"}, "content"]

MAINT-2026-12-11-TPN Removes completed notification and worsening/glycemic interpretation against P1/P2; retains orders, administration record/time anchor and raw findings.

Before:
```json
{
  "en": "The nurse notifies the provider of the new fever (102 °F (38.9 °C)), hypotension (96/58), tachycardia (112), oliguria, the PICC site erythema, and the lab abnormalities. The provider orders a 500 mL normal saline bolus (given cautiously given the patient's fluid retention), repeat blood cultures from the PICC and a peripheral site, a stat basic metabolic panel, lactate, and blood glucose. The provider also orders potassium chloride 40 mEq IV over 4 hours and magnesium sulfate 2 g IV over 2 hours to correct electrolyte deficits before rechecking levels. The nurse administers the fluid bolus and electrolyte replacements. Two hours later, repeat vitals show temperature 102.6 °F (39.2 °C), heart rate 118, blood pressure 92/54 (worsening despite the bolus), respiratory rate 24, SpO₂ 94% on room air. Urine output is only 30 mL over the 2 hours following the bolus. The stat labs return: potassium 3.0 mEq/L (still low despite replacement), magnesium 1.3 mg/dL (unchanged), creatinine 1.9 mg/dL (rising), blood glucose 324 mg/dL (rising; the TPN dextrose load is outpacing the sliding-scale coverage), lactate 3.6 mmol/L (rising). The nurse notes the TPN infusion rate has not been adjusted and the blood glucose trend is upward. The patient is now shivering with rigors. The PICC site erythema has not changed. The nurse recognizes the clinical picture is worsening and urgently re-contacts the provider.",
  "zh": "护士向医生报告了新发的发热（102 °F (38.9 °C)）、低血压（96/58 mmHg）、心动过速（112 次/分）、少尿、PICC部位红斑以及异常的实验室结果。医生下达医嘱给予 500 mL 生理盐水推注（考虑到患者有体液潴留，推注需谨慎），从PICC和外周重新抽血培养，急查基础代谢指标、乳酸和血糖。医生还医嘱在4小时内静脉输注氯化钾 40 mEq，并在2小时内静脉输注硫酸镁 2 g，以纠正电解质紊乱后复查水平。护士执行了液体推注和电解质补充。2小时后，复查生命体征显示：体温 102.6 °F (39.2 °C)，心率 118 次/分，血压 92/54 mmHg（尽管推注了液体仍在恶化），呼吸频率 24 次/分，室内空气下 SpO₂ 94%。推注后2小时内的尿量仅为 30 mL。急查实验室结果回报：钾 3.0 mEq/L（尽管进行了补充仍偏低），镁 1.3 mg/dL（无变化），肌酐 1.9 mg/dL（升高），血糖 324 mg/dL（升高；TPN的葡萄糖负荷超过了滑动标尺法胰岛素的覆盖范围），乳酸 3.6 mmol/L（升高）。护士注意到TPN输注速率未作调整，且血糖呈上升趋势。患者现在出现寒战。PICC部位的红斑没有变化。护士意识到临床情况正在恶化，紧急再次联系医生。"
}
```
After:
```json
{
  "en": "At the start of the update: temperature 102 °F (38.9 °C), blood pressure 96/58, heart rate 112, low urine output and PICC-site erythema. The provider orders a 500 mL normal saline bolus (given cautiously given the patient's fluid retention), repeat blood cultures from the PICC and a peripheral site, a stat basic metabolic panel, lactate, and blood glucose. The provider also orders potassium chloride 40 mEq IV over 4 hours and magnesium sulfate 2 g IV over 2 hours to correct electrolyte deficits before rechecking levels. The medication record lists the saline bolus and electrolyte infusions. Two hours later, repeat vitals show temperature 102.6 °F (39.2 °C), heart rate 118, blood pressure 92/54, respiratory rate 24, SpO₂ 94% on room air. Urine output is only 30 mL over the 2 hours following the bolus. The stat labs return: potassium 3.0 mEq/L, magnesium 1.3 mg/dL, creatinine 1.9 mg/dL, blood glucose 324 mg/dL, lactate 3.6 mmol/L. TPN continues at 85 mL/hr. The patient is now shivering with rigors. The PICC site erythema has not changed.",
  "zh": "本次更新开始时：体温 102 °F (38.9 °C)，血压 96/58 mmHg，心率 112 次/分，尿量少，PICC 部位有红斑。医生下达医嘱给予 500 mL 生理盐水推注（考虑到患者有体液潴留，推注需谨慎），从PICC和外周重新抽血培养，急查基础代谢指标、乳酸和血糖。医生还医嘱在4小时内静脉输注氯化钾 40 mEq，并在2小时内静脉输注硫酸镁 2 g，以纠正电解质紊乱后复查水平。用药记录列有生理盐水推注及电解质输注。2小时后，复查生命体征显示：体温 102.6 °F (39.2 °C)，心率 118 次/分，血压 92/54 mmHg，呼吸频率 24 次/分，室内空气下 SpO₂ 94%。推注后2小时内的尿量仅为 30 mL。急查实验室结果回报：钾 3.0 mEq/L，镁 1.3 mg/dL，肌酐 1.9 mg/dL，血糖 324 mg/dL，乳酸 3.6 mmol/L。TPN 继续以 85 mL/hr 输注。患者现在出现寒战。PICC部位的红斑没有变化。"
}
```

## ["caseStudy", "stages", {"id": "stage_2"}, "exhibits", {"id": "exhibit_stage2"}, "content"]

MAINT-2026-12-11-TPN Removes CRBSI interpretation/DTP teaching and nurse-plan narration; retains neutral preliminary culture result and orders. IDSA catheter guideline https://pmc.ncbi.nlm.nih.gov/articles/PMC4039170/ .

Before:
```json
{
  "en": "The provider orders transfer to a step-down unit for closer hemodynamic monitoring. A second 500 mL normal saline bolus is ordered, along with a continuous insulin infusion at 2 units/hr with hourly blood glucose checks per hospital protocol, given that the blood glucose is now persistently above 300 mg/dL and sliding scale is inadequate. The TPN rate is reduced to 60 mL/hr to decrease the dextrose load. The provider adds vancomycin 1 g IV (for empiric gram-positive coverage given the PICC site change and concern for catheter-related bloodstream infection, or CRBSI). The microbiology lab calls with a preliminary blood culture report: the PICC-drawn culture is flagging positive for gram-positive cocci in clusters at 8 hours of incubation; the peripheral culture drawn simultaneously has not yet flagged. The early flagging of the PICC culture before the peripheral culture is highly concerning for CRBSI, though not definitive until paired cultures grow the same organism with a differential time to positivity of at least 2 hours. Repeat vitals after interventions: temperature 102.9 °F (39.4 °C), heart rate 122, blood pressure 100/62 (slightly improved with the second bolus), respiratory rate 22, SpO₂ 95% on 2 L nasal cannula (now requiring supplemental oxygen). Blood glucose is 245 mg/dL on the insulin drip (trending down). Urine output improves slightly to 25 mL/hr. Oral assessment is unchanged — the mucositis is confluent and the patient has not performed mouth rinses in over 6 hours because of pain; the PCA morphine demand history shows she has been pressing the button at maximum frequency. The nurse faces critical decisions about line management, glycemic control monitoring, oral care facilitation, and pain reassessment.",
  "zh": "医生医嘱将患者转至过渡病房进行更密切的血流动力学监测。医嘱给予第二次 500 mL 生理盐水推注，鉴于血糖现持续高于 300 mg/dL 且滑动标尺法胰岛素不足以控制，同时医嘱按医院方案以 2 单位/小时 的速度持续静脉泵入胰岛素，并每小时监测血糖。TPN速率降至 60 mL/hr 以减少葡萄糖负荷。医生加用万古霉素 1 g 静脉滴注（考虑到PICC部位的变化及怀疑导管相关血流感染（CRBSI），用于经验性覆盖革兰氏阳性菌）。微生物实验室打来电话报告初步血培养结果：培养8小时时，从PICC抽取的培养瓶提示簇状革兰氏阳性球菌阳性；同时抽取的周围血培养尚未报阳。PICC培养早于外周培养报阳的情况高度怀疑为CRBSI，但在成对培养物生长出相同病原体且报阳时间差至少2小时之前，尚不能确诊。干预后的复查生命体征：体温 102.9 °F (39.4 °C)，心率 122 次/分，血压 100/62 mmHg（第二次推注后略有改善），呼吸频率 22 次/分，通过 2 L 鼻导管吸氧下 SpO₂ 95%（现需补充氧气）。在胰岛素滴注下血糖为 245 mg/dL（呈下降趋势）。尿量略微改善至 25 mL/hr。口腔评估未见改变——黏膜炎呈融合状，因疼痛患者已超过6小时未进行漱口；PCA吗啡的按压记录显示她一直以最大频率按压按钮。护士面临关于导管管理、血糖控制监测、口腔护理协助和疼痛重新评估的关键决策。"
}
```
After:
```json
{
  "en": "The provider orders transfer to a step-down unit for closer hemodynamic monitoring. A second 500 mL normal saline bolus is ordered, along with a continuous insulin infusion at 2 units/hr with hourly blood glucose checks per hospital protocol, given that the blood glucose is now persistently above 300 mg/dL and sliding scale is inadequate. The TPN rate is reduced to 60 mL/hr to decrease the dextrose load. The provider adds vancomycin 1 g IV. The microbiology lab calls with a preliminary blood culture report: the PICC-drawn culture is flagging positive for gram-positive cocci in clusters at 8 hours of incubation; the peripheral culture drawn simultaneously has not yet flagged. Repeat vitals after interventions: temperature 102.9 °F (39.4 °C), heart rate 122, blood pressure 100/62, respiratory rate 22, SpO₂ 95% on 2 L nasal cannula (now requiring supplemental oxygen). Blood glucose is 245 mg/dL on the insulin drip. Urine output is 25 mL/hr. Oral assessment is unchanged — the mucositis is confluent and the patient has not performed mouth rinses in over 6 hours because of pain; the PCA morphine demand history shows she has been pressing the button at maximum frequency. ",
  "zh": "医生医嘱将患者转至过渡病房进行更密切的血流动力学监测。医嘱给予第二次 500 mL 生理盐水推注，鉴于血糖现持续高于 300 mg/dL 且滑动标尺法胰岛素不足以控制，同时医嘱按医院方案以 2 单位/小时 的速度持续静脉泵入胰岛素，并每小时监测血糖。TPN速率降至 60 mL/hr 以减少葡萄糖负荷。医生加用万古霉素 1 g 静脉滴注。微生物实验室打来电话报告初步血培养结果：培养8小时时，从PICC抽取的培养瓶提示簇状革兰氏阳性球菌阳性；同时抽取的周围血培养尚未报阳。干预后的复查生命体征：体温 102.9 °F (39.4 °C)，心率 122 次/分，血压 100/62 mmHg，呼吸频率 22 次/分，通过 2 L 鼻导管吸氧下 SpO₂ 95%（现需补充氧气）。在胰岛素滴注下血糖为 245 mg/dL。尿量为 25 mL/hr。口腔评估未见改变——黏膜炎呈融合状，因疼痛患者已超过6小时未进行漱口；PCA吗啡的按压记录显示她一直以最大频率按压按钮。"
}
```

## ["caseStudy", "stages", {"id": "stage_3"}, "exhibits", {"id": "exhibit_stage3"}, "content"]

MAINT-2026-12-11-TPN #120 removes confirmed-CRBSI interpretation, line removal/replacement, antibiotic plan, response labels and analgesia-before-rinses narration; raw results and tolerance retained. IDSA 2009 https://pmc.ncbi.nlm.nih.gov/articles/PMC4039170/ ; NCI https://www.cancer.gov/about-cancer/treatment/side-effects/mouth-throat/oral-complications-pdq .

Before:
```json
{
  "en": "The PICC-drawn blood culture is confirmed as coagulase-negative Staphylococcus (later speciated as Staphylococcus epidermidis), with the PICC culture turning positive at least 2 hours before the peripheral culture, confirming CRBSI. The provider orders PICC removal. Because urgent central access is required to continue TPN and maintain glycemic stability, a new triple-lumen PICC is placed at a new site in the left arm under ID guidance with repeat cultures planned, and TPN is resumed at 60 mL/hr through the new line. Vancomycin is continued; cefepime is continued for neutropenic fever coverage. After 8 hours on the insulin drip, blood glucose has stabilized at 180–200 mg/dL. Repeat labs: potassium 3.8 mEq/L (improving after aggressive replacement), magnesium 1.8 mg/dL (improving), creatinine 1.7 mg/dL (plateau, slight improvement), lactate 1.9 mmol/L (trending down), triglycerides 280 mg/dL (still elevated but decreasing with the reduced TPN rate). Temperature is 100.6 °F (38.1 °C) (trending down from peak), heart rate 98, blood pressure 110/68, respiratory rate 18, SpO₂ 97% on room air (supplemental oxygen weaned). Urine output has improved to 35–40 mL/hr. The patient reports mouth pain is now 6 out of 10 after the PCA dose was optimized and a scheduled IV acetaminophen was added; she is able to tolerate gentle sodium bicarbonate rinses again with coaching. The new PICC site is clean, dry, and without erythema. The nurse evaluates these trends and determines whether the patient is improving, identifies ongoing monitoring priorities, and plans for nutritional reassessment as the mucositis trajectory changes.",
  "zh": "PICC抽取的血培养确认为凝固酶阴性葡萄球菌（后经鉴定为表皮葡萄球菌），且PICC培养报阳时间比外周培养早至少2小时，证实为CRBSI。医生医嘱拔除PICC。由于继续TPN和维持血糖稳定急需中心静脉通路，在感染科指导下于左臂新部位放置了新的三腔PICC，并计划复查培养。TPN以 60 mL/hr 的速度通过新导管恢复输注。继续使用万古霉素；继续使用头孢吡肟覆盖中性粒细胞减少伴发热。胰岛素滴注8小时后，血糖稳定在 180–200 mg/dL。复查实验室结果：钾 3.8 mEq/L（在积极补充后改善），镁 1.8 mg/dL（改善），肌酐 1.7 mg/dL（进入平台期，轻微改善），乳酸 1.9 mmol/L（呈下降趋势），甘油三酯 280 mg/dL（仍偏高，但随着TPN速率降低而下降）。体温 100.6 °F (38.1 °C)（较最高值呈下降趋势），心率 98 次/分，血压 110/68 mmHg，呼吸频率 18 次/分，室内空气下 SpO₂ 97%（已撤除补充氧气）。尿量改善至 35–40 mL/hr。在优化PCA剂量并加入定时静脉注射对乙酰氨基酚后，患者报告口腔疼痛现为6分（满分10分）；在指导下，她能够再次耐受温和的碳酸氢钠漱口。新PICC穿刺部位清洁、干燥，无红斑。护士评估这些趋势并判断患者病情是否改善，确定持续监测的重点，并随着黏膜炎病程的变化计划重新进行营养评估。"
}
```
After:
```json
{
  "en": "Paired blood cultures drawn at the same time both grow Staphylococcus epidermidis; the PICC sample flagged positive at least 2 hours before the peripheral sample. Eight hours after the insulin infusion began, blood glucose readings are 180–200 mg/dL. The current record lists TPN at 60 mL/hr and an insulin infusion with hourly glucose checks. Repeat labs: potassium 3.8 mEq/L, magnesium 1.8 mg/dL, creatinine 1.7 mg/dL, lactate 1.9 mmol/L, triglycerides 280 mg/dL. Temperature 100.6 °F (38.1 °C), heart rate 98, blood pressure 110/68, respiratory rate 18, SpO₂ 97% on room air. Urine output is 35–40 mL/hr. She reports mouth pain of 6 out of 10 and tolerates gentle sodium bicarbonate rinses, but still cannot swallow liquids. The vascular access site is clean, dry, and without erythema.",
  "zh": "同时采集的配对血培养均生长表皮葡萄球菌；PICC 血样比外周血样至少提前 2 小时报阳。开始胰岛素输注 8 小时后，血糖读数为 180–200 mg/dL。当前记录列有 TPN 60 mL/hr，以及胰岛素输注和每小时血糖检查。复查实验室：钾 3.8 mEq/L，镁 1.8 mg/dL，肌酐 1.7 mg/dL，乳酸 1.9 mmol/L，甘油三酯 280 mg/dL。体温 100.6 °F (38.1 °C)，心率 98 次/分，血压 110/68 mmHg，呼吸频率 18 次/分，室内空气下 SpO₂ 97%。尿量 35–40 mL/hr。患者报告口腔疼痛 6/10，可耐受温和的碳酸氢钠漱口，但仍无法吞咽液体。血管通路部位清洁、干燥，无红斑。"
}
```

## ["caseStudy", "questions", {"id": "opus_tpn_case_mucositis_01_q5"}, "answerableAfterStageId"]

MAINT-2026-12-11-TPN #120 P5 and late-course P6 now see Stage 3.

Before:
```json
"stage_2"
```
After:
```json
"stage_3"
```

## ["caseStudy", "questions", {"id": "opus_tpn_case_mucositis_01_q6"}, "answerableAfterStageId"]

MAINT-2026-12-11-TPN #120 P5 and late-course P6 now see Stage 3.

Before:
```json
{
  "kind": "baseline"
}
```
After:
```json
"stage_3"
```

## ["caseStudy", "questions", {"id": "opus_tpn_case_mucositis_01_q6"}, "stem"]

MAINT-2026-12-11-TPN P6 references neutral Stage 3 findings; removes coaching action; NCI oral complications.

Before:
```json
{
  "en": "The patient can tolerate gentle mouth rinses with coaching but still cannot swallow liquids. Does rinse tolerance alone justify discontinuing TPN and resuming oral nutrition?",
  "zh": "患者在指导下能耐受温和的漱口，但仍无法吞咽液体。仅凭耐受漱口，是否足以停用 TPN 并恢复经口营养？"
}
```
After:
```json
{
  "en": "At Stage 3, the patient can tolerate gentle mouth rinses but still cannot swallow liquids. Does rinse tolerance alone justify discontinuing TPN and resuming oral nutrition?",
  "zh": "在第 3 阶段，患者可耐受温和的漱口，但仍无法吞咽液体。仅凭耐受漱口，是否足以停用 TPN 并恢复经口营养？"
}
```

## ["caseStudy", "questions", {"id": "opus_tpn_case_mucositis_01_q3"}, "options", {"id": "opt_B"}]

MAINT-2026-12-11-TPN #122 积极输注 → 正在输注; EN unchanged.

Before:
```json
{
  "id": "opt_B",
  "en": "Verify that empiric antibiotic coverage (vancomycin) is actively infusing.",
  "zh": "确认经验性抗生素（万古霉素）正在积极输注。"
}
```
After:
```json
{
  "id": "opt_B",
  "en": "Verify that empiric antibiotic coverage (vancomycin) is actively infusing.",
  "zh": "确认经验性抗生素（万古霉素）正在输注。"
}
```

## ["caseStudy", "questions", {"id": "opus_tpn_case_mucositis_01_q5"}, "matrix", "rows", {"id": "row_B"}]

MAINT-2026-12-11-TPN #121 care requirement uniquely belongs to ongoing monitoring, rather than a trend that fits both columns. ADA 2026 hospital §16 https://diabetesjournals.org/care/article/49/Supplement_1/S339/163925/16-Diabetes-Care-in-the-Hospital-Standards-of-Care .

Before:
```json
{
  "id": "row_B",
  "en": "Blood glucose stabilizing at 180–200 mg/dL on the insulin drip",
  "zh": "在胰岛素滴注下血糖稳定在 180–200 mg/dL"
}
```
After:
```json
{
  "id": "row_B",
  "en": "Hourly blood glucose checks are still required while the IV insulin infusion continues.",
  "zh": "静脉胰岛素输注期间仍需每小时检查血糖。"
}
```

## ["caseStudy", "questions", {"id": "opus_tpn_case_mucositis_01_q5"}, "correct"]

MAINT-2026-12-11-TPN KEY CHANGE: row_B col_1 → col_2; remaining four row keys unchanged. Hourly checks are an ongoing care requirement; ADA 2026 §16.

Before:
```json
[
  {
    "rowId": "row_A",
    "columnIds": [
      "col_1"
    ]
  },
  {
    "rowId": "row_B",
    "columnIds": [
      "col_1"
    ]
  },
  {
    "rowId": "row_C",
    "columnIds": [
      "col_2"
    ]
  },
  {
    "rowId": "row_D",
    "columnIds": [
      "col_2"
    ]
  },
  {
    "rowId": "row_E",
    "columnIds": [
      "col_1"
    ]
  }
]
```
After:
```json
[
  {
    "rowId": "row_A",
    "columnIds": [
      "col_1"
    ]
  },
  {
    "rowId": "row_B",
    "columnIds": [
      "col_2"
    ]
  },
  {
    "rowId": "row_C",
    "columnIds": [
      "col_2"
    ]
  },
  {
    "rowId": "row_D",
    "columnIds": [
      "col_2"
    ]
  },
  {
    "rowId": "row_E",
    "columnIds": [
      "col_1"
    ]
  }
]
```

## ["caseStudy", "questions", {"id": "opus_tpn_case_mucositis_01_q5"}, "stem"]

MAINT-2026-12-11-TPN #121 states classification rule for mixed finding/requirement rows.

Before:
```json
{
  "en": "At Stage 3, the nurse evaluates the patient's clinical response to the interventions. For each clinical finding, indicate whether it demonstrates \"Clinical Improvement\" or requires \"Ongoing Monitoring/Intervention\".",
  "zh": "在第3阶段，护士评估患者对干预措施的临床反应。对于每一项临床表现，请指出其表明“临床改善（Clinical Improvement）”还是需要“持续监测/干预（Ongoing Monitoring/Intervention）”。"
}
```
After:
```json
{
  "en": "At Stage 3, classify each finding or care requirement as evidence of clinical improvement or a reason for ongoing monitoring/intervention. A continuing care requirement belongs in ongoing monitoring even when values have improved.",
  "zh": "在第 3 阶段，将每项发现或护理需求归为临床改善的证据，或需要持续监测/干预的原因。即使数值已有改善，持续的护理需求仍归为持续监测。"
}
```

## ["caseStudy", "questions", {"id": "opus_tpn_case_mucositis_01_q5"}, "rationale", "correct"]

MAINT-2026-12-11-TPN #121 feedback matches KEY CHANGE; ADA 2026 16.5a/b: usual ICU 140–180, non-ICU 100–180 mg/dL if safe.

Before:
```json
{
  "en": "A decreasing lactate, stabilizing blood glucose, and downtrending temperature all indicate a positive response to sepsis treatment and glycemic management. However, elevated triglycerides related to TPN and a persistently abnormal creatinine require ongoing monitoring and potential future intervention.",
  "zh": "乳酸下降、血糖稳定和体温呈下降趋势均表明对脓毒症治疗和血糖管理有积极反应。然而，与TPN相关的甘油三酯升高和持续异常的肌酐需要持续监测及未来潜在的干预。"
}
```
After:
```json
{
  "en": "Falling lactate and temperature support clinical improvement. Hourly glucose checks remain necessary during IV insulin even after glucose falls from 324 mg/dL; 180–200 mg/dL includes readings above usual inpatient targets. Elevated triglycerides and creatinine above the 1.3 mg/dL baseline remain monitoring concerns. Improvement does not end surveillance.",
  "zh": "乳酸和体温下降支持临床改善。即使血糖已从 324 mg/dL 下降，静脉胰岛素输注期间仍需每小时检查血糖；180–200 mg/dL 包含高于通常住院目标的读数。甘油三酯升高及肌酐仍高于 1.3 mg/dL 基线，仍需监测。临床改善并不意味着可以停止观察。"
}
```

## ["caseStudy", "questions", {"id": "opus_tpn_case_mucositis_01_q5"}, "rationale", "byChoice", {"refId": "row_B"}]

MAINT-2026-12-11-TPN #121 KEY CHANGE explanation; ADA 2026 hospital section.

Before:
```json
{
  "refId": "row_B",
  "en": "Stabilization of blood glucose on an insulin drip represents clinical improvement from the previously rising trend of 324 mg/dL.",
  "zh": "在胰岛素滴注下血糖趋于稳定，代表与之前 324 mg/dL 上升趋势相比的临床改善。"
}
```
After:
```json
{
  "refId": "row_B",
  "en": "This row describes ongoing monitoring, not the glucose trend. IV insulin requires frequent bedside glucose checks; the chart orders hourly checks. ADA usual targets are 140–180 mg/dL for most critically ill patients and 100–180 mg/dL for noncritically ill patients if achievable without significant hypoglycemia, individualized by the treating team.",
  "zh": "本行描述持续监测要求，而非血糖趋势。静脉胰岛素治疗需要频繁床旁血糖检查；病历医嘱为每小时检查。ADA 对多数危重患者的通常目标为 140–180 mg/dL，非危重患者在不发生明显低血糖的前提下为 100–180 mg/dL，并由治疗团队个体化调整。"
}
```

## ["caseStudy", "questions", {"id": "opus_tpn_case_mucositis_01_q5"}, "rationale", "byChoice", {"refId": "row_E"}]

MAINT-2026-12-11-TPN Whole-case feedback sweep removes unsupported assertion of completed source control from P5; chart now contains no line-removal action.

Before:
```json
{
  "refId": "row_E",
  "en": "A downtrending temperature after appropriate antibiotics and source control indicates an improving infectious picture.",
  "zh": "使用适当抗生素并控制感染源后体温下降趋势，表明感染情况正在改善。"
}
```
After:
```json
{
  "refId": "row_E",
  "en": "The temperature has fallen from its earlier peak, which supports an improving clinical trend. Continued fever and recent instability still warrant reassessment.",
  "zh": "体温较此前高峰下降，支持临床趋势改善。仍有发热且近期病情不稳定，因此仍需复评。"
}
```

## ["caseStudy", "questions", {"id": "opus_tpn_case_mucositis_01_q5"}, "testTakingStrategy"]

MAINT-2026-12-11-TPN P5 strategy matches revised monitoring-requirement row without treating a glucose trend as its key.

Before:
```json
{
  "en": "Evaluate trends, not just absolute values. Returning toward baseline (fever, lactate, glucose) is an improvement; values that remain abnormally elevated (triglycerides, creatinine) demand continued vigilance.",
  "zh": "要评估趋势，而不仅仅是绝对数值。向基线恢复（发热、乳酸、血糖）属于改善；仍处于异常升高的指标（甘油三酯、肌酐）则要求持续警惕。"
}
```
After:
```json
{
  "en": "Compare observed trends with earlier values, then distinguish an improving finding from an explicit continuing care requirement. Improvement does not eliminate monitoring needs.",
  "zh": "将观察到的趋势与先前数值比较，再区分改善的发现与明确的持续护理需求。改善并不意味着不再需要监测。"
}
```