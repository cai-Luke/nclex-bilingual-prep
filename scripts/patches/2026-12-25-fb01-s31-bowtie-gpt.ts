// MAINT-2026-12-25-FB01-S31-BOWTIE · s31 emergency bowties (Q52, Q45) (gpt-canonical)
// Preconditions from 8c0fbdda083ca6538841fa3cf7ba3d4ed613bc52
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gpt_deepen_2026_06_23_bow_08",
    path: ["stem"],
    before: {"en": "A client with known primary adrenal insufficiency has had vomiting for 2 days and missed steroid doses. The client is weak and confused. BP 76/42 mm Hg, HR 118/min, temperature 98.8 °F (37.1 °C). Labs: sodium 123 mEq/L, potassium 6.1 mEq/L, glucose 48 mg/dL, serum ketones negative. The item protocol says known adrenal insufficiency plus hypotension and hypoglycemia after missed steroids is adrenal crisis requiring immediate fluids and prescribed IV steroid replacement. Complete the bowtie.", "zh": "一名已知原发性肾上腺功能不全患者呕吐 2 天，并漏服类固醇。患者虚弱、意识混乱。血压 76/42 mm Hg，心率 118 次/分，体温 98.8 °F (37.1 °C)。实验室：钠 123 mEq/L，钾 6.1 mEq/L，血糖 48 mg/dL，血清酮体阴性。本题流程规定：已知肾上腺功能不全患者漏服类固醇后出现低血压和低血糖，应按肾上腺危象处理，需立即补液，并按医嘱静脉给予类固醇进行替代治疗。请完成蝴蝶结题。"},
    after: {"en": "A client with known primary adrenal insufficiency has had vomiting for 2 days and missed steroid doses. The client is weak and confused. BP 76/42 mm Hg, HR 118/min, temperature 98.8 °F (37.1 °C). Labs: sodium 123 mEq/L, potassium 6.1 mEq/L, glucose 48 mg/dL, serum ketones negative. The emergency team is treating the hypoglycemia with IV dextrose and urgently evaluating the hyperkalemia. Select the most likely condition, two additional immediate nursing actions and two monitoring priorities.", "zh": "一名已知原发性肾上腺功能不全患者呕吐 2 天，并漏服类固醇。患者虚弱、意识混乱。血压 76/42 mm Hg，心率 118 次/分，体温 98.8 °F (37.1 °C)。实验室：钠 123 mEq/L，钾 6.1 mEq/L，血糖 48 mg/dL，血清酮体阴性。急救团队正在静脉给予葡萄糖纠正低血糖，并紧急评估高钾血症。请选择最可能的诊断、另外两项应立即采取的护理措施，以及两项重点监测内容。"},
    note: "s31 Q52 C5, Astra Pro independent adjudication 2026-12-25 (REPAIR): key, IDs and order unchanged.",
  }),
  setValue({
    id: "gpt_deepen_2026_06_23_bow_08",
    path: ["rationale", "correct"],
    before: {"en": "Known adrenal insufficiency, missed steroids, vomiting, shock, hyponatremia, hyperkalemia, and hypoglycemia fit the stem's adrenal-crisis rule. Rapid isotonic fluids and prescribed IV hydrocortisone address circulatory collapse and cortisol deficiency.", "zh": "已知肾上腺功能不全、漏服类固醇、呕吐、休克、低钠、高钾和低血糖，符合题干的肾上腺危象规则。快速等渗补液和医嘱静脉氢化可的松可处理循环衰竭和皮质醇不足。"},
    after: {"en": "Missed steroid doses, vomiting, profound hypotension, hyponatremia, hyperkalemia and hypoglycemia indicate adrenal crisis. Rapid isotonic fluid resuscitation and immediate prescribed IV hydrocortisone address shock and cortisol deficiency. Hypoglycemia and hyperkalemia require concurrent treatment and monitoring.", "zh": "漏服糖皮质激素、呕吐、严重低血压、低钠血症、高钾血症和低血糖提示肾上腺危象。快速等渗液体复苏及立即遵医嘱静脉给予氢化可的松，可处理休克及皮质醇不足。低血糖和高钾血症需要同时处理和监测。"},
    note: "s31 Q52 C5, Astra Pro independent adjudication 2026-12-25 (REPAIR): key, IDs and order unchanged.",
  }),
  setValue({
    id: "gpt_deepen_2026_06_23_bow_08",
    path: ["bowtie", "parameters", "tokens", {"id": "q08_p_bp_glucose"}],
    before: {"id": "q08_p_bp_glucose", "en": "Blood pressure/MAP, orthostatic symptoms, and blood glucose", "zh": "血压/MAP、体位性症状和血糖"},
    after: {"id": "q08_p_bp_glucose", "en": "Blood pressure/MAP, mental status and blood glucose.", "zh": "血压、平均动脉压（MAP）、意识状态及血糖。"},
    note: "s31 Q52 C5, Astra Pro independent adjudication 2026-12-25 (REPAIR): key, IDs and order unchanged.",
  }),
  setValue({
    id: "gpt_deepen_2026_06_23_bow_08",
    path: ["rationale", "byChoice", {"refId": "q08_a_insulin_drip"}],
    before: {"refId": "q08_a_insulin_drip", "en": "Insulin infusion for hyperkalemia would be unsafe without addressing the existing hypoglycemia and adrenal crisis.", "zh": "在已有低血糖和肾上腺危象未处理时，因高钾启动胰岛素泵入不安全。"},
    after: {"refId": "q08_a_insulin_drip", "en": "Insulin may be indicated with glucose for hyperkalemia under an appropriate treatment protocol. An indiscriminate insulin infusion would be unsafe, especially with the existing severe hypoglycemia.", "zh": "在适用的治疗方案下，可使用胰岛素联合葡萄糖处理高钾血症。无差别地启动胰岛素输注并不安全，尤其是患者目前已有严重低血糖。"},
    note: "s31 Q52 C5, Astra Pro independent adjudication 2026-12-25 (REPAIR): key, IDs and order unchanged.",
  }),
  setValue({
    id: "gpt_deepen_2026_06_23_bow_08",
    path: ["rationale", "byChoice", {"refId": "q08_c_addisonian"}],
    before: {"refId": "q08_c_addisonian", "en": "The endocrine history and electrolyte-glucose pattern match adrenal crisis in the stem.", "zh": "内分泌病史以及电解质-血糖模式符合题干中的肾上腺危象。"},
    after: {"refId": "q08_c_addisonian", "en": "Known adrenal insufficiency with missed steroids, shock, hyponatremia, hyperkalemia and hypoglycemia indicates adrenal crisis.", "zh": "已知肾上腺功能不全患者漏服类固醇后出现休克、低钠血症、高钾血症和低血糖，提示肾上腺危象。"},
    note: "s31 Q52 C5, Astra Pro independent adjudication 2026-12-25 (REPAIR): key, IDs and order unchanged.",
  }),
  setValue({
    id: "gpt_deepen_2026_06_23_bow_08",
    path: ["rationale", "byChoice", {"refId": "q08_a_fluids"}],
    before: {"refId": "q08_a_fluids", "en": "Severe hypotension requires rapid isotonic fluid support under the stated protocol.", "zh": "严重低血压按题干流程需要快速等渗液体支持。"},
    after: {"refId": "q08_a_fluids", "en": "Profound hypotension requires rapid isotonic fluid resuscitation.", "zh": "严重低血压需要快速等渗液体复苏。"},
    note: "s31 Q52 C5, Astra Pro independent adjudication 2026-12-25 (REPAIR): key, IDs and order unchanged.",
  }),
  setValue({
    id: "gpt_deepen_2026_06_23_bow_08",
    path: ["rationale", "byChoice", {"refId": "q08_p_bp_glucose"}],
    before: {"refId": "q08_p_bp_glucose", "en": "Blood pressure and glucose show response to fluid and steroid replacement and detect ongoing instability.", "zh": "血压和血糖可显示补液及类固醇替代的反应，并发现持续不稳定。"},
    after: {"refId": "q08_p_bp_glucose", "en": "Blood pressure/MAP, mental status and glucose show the response to fluids, steroid replacement and dextrose, and detect ongoing instability.", "zh": "血压/平均动脉压、意识状态和血糖可显示对补液、类固醇替代及葡萄糖治疗的反应，并发现持续的不稳定。"},
    note: "s31 Q52 C5, Astra Pro independent adjudication 2026-12-25 (REPAIR): key, IDs and order unchanged.",
  }),
  setValue({
    id: "gpt_deepen_2026_06_23_bow_08",
    path: ["rationale", "byChoice", {"refId": "q08_p_t3_t4"}],
    before: {"refId": "q08_p_t3_t4", "en": "T3/T4 are not the immediate markers for the crisis described in the stem.", "zh": "T3/T4 不是题干所述危象的立即监测指标。"},
    after: {"refId": "q08_p_t3_t4", "en": "T3/T4 are not the immediate markers for this crisis.", "zh": "T3/T4 不是此危象的立即监测指标。"},
    note: "s31 Q52 C5, Astra Pro independent adjudication 2026-12-25 (REPAIR): key, IDs and order unchanged.",
  }),
  setValue({
    id: "gpt_format10a_postpartum_preeclampsia_severe_features",
    path: ["stem"],
    before: {"en": "Five days after an uncomplicated vaginal birth with epidural anesthesia, a client reports a new severe headache that is not positional and is not relieved by acetaminophen, flashing spots, and shortness of breath when lying flat. Blood pressures are 168/112 and 166/110 mm Hg 15 minutes apart. Bibasilar crackles are present, SpO₂ is 91% on room air, and platelets are 88 ×10³/µL. Complete the bow-tie by selecting the most likely condition, two immediate actions under the maternal severe-hypertension pathway, and two parameters that best track deterioration or response.", "zh": "一名患者在无并发症阴道分娩并接受硬膜外麻醉后第 5 天，出现新的严重头痛；头痛与体位无关，服用对乙酰氨基酚后不缓解，并伴闪光样视物和仰卧时呼吸困难。两次血压分别为 168/112 和 166/110 mm Hg，间隔 15 分钟。双肺底可闻及湿啰音，室内空气 SpO₂ 为 91%，血小板为 88 ×10³/µL。请完成蝴蝶结题：选择最可能的情况、母体重度高血压路径下的两项立即措施，以及两项最能追踪恶化或治疗反应的指标。"},
    after: {"en": "Five days after an uncomplicated vaginal birth with epidural anesthesia, a client reports a new severe headache that is not positional and is not relieved by acetaminophen, flashing spots, and shortness of breath when lying flat. Blood pressures are 168/112 and 166/110 mm Hg 15 minutes apart. Bibasilar crackles are present, SpO₂ is 91% on room air, and platelets are 88 ×10³/µL. Select the most likely condition, two immediate nursing actions, and two parameters that best track deterioration or response to treatment.", "zh": "一名患者在无并发症阴道分娩并接受硬膜外麻醉后第 5 天，出现新的严重头痛；头痛与体位无关，服用对乙酰氨基酚后不缓解，并伴闪光样视物和仰卧时呼吸困难。两次血压分别为 168/112 和 166/110 mm Hg，间隔 15 分钟。双肺底可闻及湿啰音，室内空气 SpO₂ 为 91%，血小板为 88 ×10³/µL。请选择最可能的情况、两项应立即采取的护理措施，以及两项最能反映病情恶化或治疗反应的监测指标。"},
    note: "s31 Q45 C4, Astra Pro independent adjudication 2026-12-25 (REPAIR): key, IDs and order unchanged.",
  }),
  setValue({
    id: "gpt_format10a_postpartum_preeclampsia_severe_features",
    path: ["bowtie", "actions", "tokens", {"id": "q4a1"}],
    before: {"id": "q4a1", "en": "Activate the maternal severe-hypertension response and give the prescribed rapid-acting antihypertensive per protocol", "zh": "启动母体重度高血压反应，并按方案给予医嘱的快速降压药"},
    after: {"id": "q4a1", "en": "Activate the obstetric emergency response and give the prescribed rapid-acting antihypertensive.", "zh": "启动产科急救响应，并遵医嘱给予快速降压药。"},
    note: "s31 Q45 C4, Astra Pro independent adjudication 2026-12-25 (REPAIR): key, IDs and order unchanged.",
  }),
  setValue({
    id: "gpt_format10a_postpartum_preeclampsia_severe_features",
    path: ["bowtie", "actions", "tokens", {"id": "q4a2"}],
    before: {"id": "q4a2", "en": "Initiate seizure precautions and administer prescribed magnesium sulfate under the pathway", "zh": "实施防惊厥措施，并按路径给予医嘱硫酸镁"},
    after: {"id": "q4a2", "en": "Initiate seizure precautions and administer prescribed magnesium sulfate.", "zh": "采取防惊厥措施，并遵医嘱给予硫酸镁。"},
    note: "s31 Q45 C4, Astra Pro independent adjudication 2026-12-25 (REPAIR): key, IDs and order unchanged.",
  }),
  setValue({
    id: "gpt_format10a_postpartum_preeclampsia_severe_features",
    path: ["rationale", "correct"],
    before: {"en": "New persistent severe-range hypertension with a nonpositional refractory headache, visual symptoms, pulmonary edema cues, and thrombocytopenia five days after birth supports postpartum preeclampsia with severe features. The complete cluster is not explained by migraine, anxiety, routine postpartum discomfort, or a typical post-dural-puncture headache. The severe-hypertension response must be activated, prescribed rapid antihypertensive treatment given promptly, seizure prophylaxis initiated as ordered, and maternal neurologic, respiratory, and blood-pressure response closely monitored.", "zh": "产后第 5 天出现新的持续重度范围高血压，并伴非体位性难治性头痛、视觉症状、肺水肿线索和血小板减少，支持伴重度特征的产后子痫前期。偏头痛、焦虑、普通产后不适或典型硬膜穿刺后头痛均不能解释完整线索组合。必须启动重度高血压反应路径，及时给予医嘱的快速降压治疗，按医嘱开始防惊厥治疗，并密切监测母体神经、呼吸和血压反应。"},
    after: {"en": "New persistent severe-range hypertension with a nonpositional refractory headache, visual symptoms, pulmonary edema cues, and thrombocytopenia five days after birth supports postpartum preeclampsia with severe features. The complete cluster is not explained by migraine, anxiety, routine postpartum discomfort, or a typical post-dural-puncture headache. The severe-hypertension response must be activated, prescribed rapid antihypertensive treatment given promptly, seizure prophylaxis initiated as ordered, and maternal neurologic, respiratory, and blood-pressure response closely monitored. Hypoxemia and pulmonary findings also require immediate respiratory assessment and support alongside treatment of the hypertensive emergency.", "zh": "产后第 5 天出现新的持续重度范围高血压，并伴非体位性难治性头痛、视觉症状、肺水肿线索和血小板减少，支持伴重度特征的产后子痫前期。偏头痛、焦虑、普通产后不适或典型硬膜穿刺后头痛均不能解释完整线索组合。必须启动重度高血压反应路径，及时给予医嘱的快速降压治疗，按医嘱开始防惊厥治疗，并密切监测母体神经、呼吸和血压反应。低氧血症及肺部异常体征也需要在处理高血压急症的同时立即进行呼吸评估和支持。"},
    note: "s31 Q45 C4, Astra Pro independent adjudication 2026-12-25 (REPAIR): key, IDs and order unchanged.",
  }),
  setValue({
    id: "gpt_format10a_postpartum_preeclampsia_severe_features",
    path: ["rationale", "byChoice", {"refId": "q4a1"}],
    before: {"refId": "q4a1", "en": "Persistent severe hypertension requires immediate activation of the maternal pathway and prompt prescribed antihypertensive treatment.", "zh": "持续重度高血压要求立即启动母体路径，并及时给予医嘱降压治疗。"},
    after: {"refId": "q4a1", "en": "Persistent severe hypertension requires immediate activation of the obstetric emergency response and prompt prescribed antihypertensive treatment.", "zh": "持续重度高血压要求立即启动产科急救响应，并及时给予医嘱降压治疗。"},
    note: "s31 Q45 C4, Astra Pro independent adjudication 2026-12-25 (REPAIR): key, IDs and order unchanged.",
  }),
  setValue({
    id: "gpt_format10a_postpartum_preeclampsia_severe_features",
    path: ["rationale", "byChoice", {"refId": "q4a2"}],
    before: {"refId": "q4a2", "en": "Neurologic severe features create seizure risk, so seizure precautions and prescribed magnesium therapy are immediate components of the pathway.", "zh": "神经系统重度特征带来抽搐风险，因此防惊厥措施和医嘱硫酸镁治疗是路径的立即组成部分。"},
    after: {"refId": "q4a2", "en": "Neurologic severe features create seizure risk, so seizure precautions and prescribed magnesium sulfate are immediate priorities.", "zh": "神经系统重度特征带来抽搐风险，因此防惊厥措施和医嘱硫酸镁治疗是立即需要采取的优先措施。"},
    note: "s31 Q45 C4, Astra Pro independent adjudication 2026-12-25 (REPAIR): key, IDs and order unchanged.",
  }),
]);
