import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gpt_gap_jun12_matrix_pressure_injury_staging_01",
    path: ["matrix", "columns", {"id": "c2"}],
    before: {"id": "c2", "en": "Stage 3, 4, deep tissue injury, or unstageable (full-thickness or cannot be staged)", "zh": "3 期、4 期、深部组织损伤或不可分期（全层缺损或无法分期）"},
    after: {"id": "c2", "en": "Stage 3, 4, deep tissue injury, or unstageable (full-thickness loss, suspected deep damage, or base not visible)", "zh": "3 期、4 期、深部组织损伤或不可分期（全层缺损、疑似深部损伤或基底不可见）"},
    note: "MAINT-2026-12-12-FB01-MAINT pressure injury staging c2: the label called DTI 'full-thickness or cannot be staged'; NPIAP treats DTI as its own category (intact or non-intact skin with persistent deep red, maroon or purple discoloration). Label now names suspected deep damage. Key unchanged.",
  }),
  setValue({
    id: "gpt_gap_jun12_matrix_pressure_injury_staging_01",
    path: ["rationale", "byChoice", {"refId": "r6"}],
    before: {"refId": "r6", "en": "Eschar obscuring the wound base prevents depth assessment, so the injury is unstageable until enough tissue is removed to see the base.", "zh": "焦痂遮盖创面基底，无法判断深度，因此在能看清基底前属于不可分期。"},
    after: {"refId": "r6", "en": "Eschar covering the wound base prevents depth assessment, so the injury is unstageable. Stable eschar on the heel (dry, adherent, intact, without redness or fluctuance) should not be softened or removed; it acts as the body's natural cover.", "zh": "焦痂覆盖创面基底，无法判断深度，因此属于不可分期。足跟部稳定的焦痂（干燥、附着牢固、完整、无发红或波动感）不应软化或清除，它起到身体天然覆盖物的作用。"},
    note: "MAINT-2026-12-12-FB01-MAINT pressure injury r6 (do first): 'unstageable until enough tissue is removed' omitted the stable-heel-eschar exception. NPIAP 2016 staging: stable eschar (dry, adherent, intact without erythema or fluctuance) on the heel or ischemic limb should not be softened or removed.",
  }),
  setValue({
    id: "gpt_gap_jun12_matrix_pressure_injury_staging_01",
    path: ["rationale", "correct"],
    before: {"en": "Stage 1 and 2 injuries are superficial or partial-thickness findings. Stage 3 and 4 injuries involve full-thickness loss or exposed deeper structures, while deep tissue injury and unstageable injury cannot be grouped with superficial staging.", "zh": "1 期和 2 期属于浅表或部分厚度损伤。3 期和 4 期涉及全层组织缺损或深部结构暴露，深部组织损伤和不可分期损伤也不能归入浅表分组。"},
    after: {"en": "Stage 1 and 2 injuries are superficial or partial-thickness findings. Stage 3 and 4 injuries involve full-thickness loss or exposed deeper structures, while deep tissue injury (suspected deep damage under intact or non-intact skin) and unstageable injury (base not visible) cannot be grouped with superficial staging.", "zh": "1 期和 2 期属于浅表或部分厚度损伤。3 期和 4 期涉及全层组织缺损或深部结构暴露，深部组织损伤（完整或不完整皮肤下疑似深部损伤）和不可分期损伤（基底不可见）也不能归入浅表分组。"},
    note: "MAINT-2026-12-12-FB01-MAINT",
  }),
  setValue({
    id: "gpt_gap_2026_06_12_nonmcq_balanced_b_matrix_stroke_rehab_10",
    path: ["stem"],
    before: {"en": "A client recovering from an ischemic stroke has right-sided weakness and mild dysphagia. Speech therapy recommends nectar-thick liquids, upright positioning for meals, and supervised swallowing strategies. Classify each care-plan action.", "zh": "一名缺血性卒中恢复期患者有右侧无力和轻度吞咽困难。言语治疗建议使用蜜稠液体、进餐时直立体位，并监督吞咽策略。将每项护理计划行动分类。"},
    after: {"en": "A client recovering from an ischemic stroke has right-sided weakness and mild dysphagia. Speech therapy recommends nectar-thick liquids, upright positioning for meals, and supervised swallowing strategies. Classify each care-plan action.", "zh": "一名缺血性卒中恢复期患者有右侧无力和轻度吞咽困难。言语治疗建议使用花蜜状稠度（轻度稠）液体、进餐时直立体位，并监督吞咽策略。将每项护理计划行动分类。"},
    note: "MAINT-2026-12-12-FB01-MAINT ZH: 蜜稠 (honey-thick) changed the prescribed consistency; EN says nectar-thick.",
  }),
  setValue({
    id: "gpt_canonical_mc_staff_assignment_057",
    path: ["stem"],
    before: {"en": "The charge nurse is making assignments on a medical-surgical unit. Which client should be assigned to the most experienced RN?", "zh": "责任护士正在内外科病区分配患者。哪位患者应分配给最有经验的注册护士？"},
    after: {"en": "The charge nurse is making assignments on a medical-surgical unit. Which client should be assigned to the most experienced RN?", "zh": "当班主管护士正在内外科病区分配患者。哪位患者应分配给最有经验的注册护士？"},
    note: "MAINT-2026-12-12-FB01-MAINT ZH: charge nurse is 当班主管护士, not 责任护士 (primary nurse).",
  }),
  setValue({
    id: "gpt_deepen_2026_06_22_b_moc1_02",
    path: ["rationale"],
    before: {"correct": {"en": "The stem defines DNR as limiting resuscitation during arrest only. This client is awake with a pulse and respiratory distress, so non-arrest treatment and escalation continue while the DNR order is respected. Oxygen response and the documented scope of the directive are the key reportable parameters.", "zh": "题干规定 DNR 只限制心肺骤停时的复苏。该患者清醒且有脉搏，只是出现呼吸窘迫，因此应继续非骤停治疗和上报，同时尊重 DNR 医嘱。给氧后的反应和预立指示的适用范围是关键报告内容。"}, "byChoice": [{"refId": "c_dnr_nonarrest", "en": "Correct. The client has respiratory deterioration but is not in cardiac or respiratory arrest.", "zh": "正确。患者呼吸恶化，但并未处于心跳或呼吸停止状态。"}, {"refId": "c_comfort_only", "en": "Incorrect. The stem explicitly says no comfort-measures-only order is present.", "zh": "错误。题干明确说明没有仅舒适护理医嘱。"}, {"refId": "c_cardiac_arrest", "en": "Incorrect. The client is awake and has a pulse, so chest compressions are not indicated.", "zh": "错误。患者清醒且有脉搏，因此不需要胸外按压。"}, {"refId": "a_position_o2", "en": "Correct. Upright positioning and protocol oxygen escalation are independent/protocol-supported responses to hypoxemia.", "zh": "正确。取直立位并按规程提高给氧，是针对低氧血症的独立/规程支持措施。"}, {"refId": "a_escalate_rrt_provider", "en": "Correct. Severe hypoxemia and tachypnea require urgent evaluation; DNR does not block this non-arrest escalation.", "zh": "正确。严重低氧和呼吸急促需要紧急评估；DNR 不阻止这种非骤停情况下的上报。"}, {"refId": "a_withhold_o2", "en": "Incorrect. This misreads DNR as a general refusal of treatment, which the policy stated in the stem rejects.", "zh": "错误。这把 DNR 误解为拒绝所有治疗，而题干政策已经否定这种理解。"}, {"refId": "a_chest_compressions", "en": "Incorrect. Chest compressions are for pulseless arrest, not dyspnea with a pulse.", "zh": "错误。胸外按压用于无脉性骤停，不用于有脉搏的呼吸困难。"}, {"refId": "a_call_family_permission", "en": "Incorrect. The awake client can express symptoms and should receive timely indicated care; family permission is not required before oxygen support.", "zh": "错误。清醒患者能表达症状，应及时接受有指征的护理；给氧支持前不需要等待家属许可。"}, {"refId": "p_spo2_work", "en": "Correct. These findings evaluate immediate respiratory response and guide escalation.", "zh": "正确。这些指标用于评价即时呼吸反应并指导上报。"}, {"refId": "p_dnr_scope_wishes", "en": "Correct. Reporting the directive scope prevents the team from either over-limiting treatment or violating the DNR in arrest.", "zh": "正确。报告预立指示范围可避免团队过度限制治疗，或在骤停时违反 DNR。"}, {"refId": "p_family_arrival", "en": "Incorrect. Waiting for family arrival would delay care for an awake, deteriorating client.", "zh": "错误。等待家属到达会延误对清醒且正在恶化患者的护理。"}, {"refId": "p_daily_weight", "en": "Incorrect. Weight trend is not the priority parameter for acute hypoxemia in this scenario.", "zh": "错误。在本情境的急性低氧中，体重趋势不是优先指标。"}]},
    after: {"correct": {"en": "The stem defines DNR as limiting resuscitation during arrest only. This client is awake with a pulse and respiratory distress, so non-arrest treatment and escalation continue while the DNR order is respected. Oxygen response and the documented scope of the directive are the key reportable parameters.", "zh": "题干规定 DNR 只限制心肺骤停时的复苏。该患者清醒且有脉搏，只是出现呼吸窘迫，因此应继续非骤停治疗和上报，同时尊重 DNR 医嘱。给氧后的反应和 DNR 医嘱的适用范围是关键报告内容。"}, "byChoice": [{"refId": "c_dnr_nonarrest", "en": "Correct. The client has respiratory deterioration but is not in cardiac or respiratory arrest.", "zh": "正确。患者呼吸恶化，但并未处于心跳或呼吸停止状态。"}, {"refId": "c_comfort_only", "en": "Incorrect. The stem explicitly says no comfort-measures-only order is present.", "zh": "错误。题干明确说明没有仅舒适护理医嘱。"}, {"refId": "c_cardiac_arrest", "en": "Incorrect. The client is awake and has a pulse, so chest compressions are not indicated.", "zh": "错误。患者清醒且有脉搏，因此不需要胸外按压。"}, {"refId": "a_position_o2", "en": "Correct. Upright positioning and protocol oxygen escalation are independent/protocol-supported responses to hypoxemia.", "zh": "正确。取直立位并按规程提高给氧，是针对低氧血症的独立/规程支持措施。"}, {"refId": "a_escalate_rrt_provider", "en": "Correct. Severe hypoxemia and tachypnea require urgent evaluation; DNR does not block this non-arrest escalation.", "zh": "正确。严重低氧和呼吸急促需要紧急评估；DNR 不阻止这种非骤停情况下的上报。"}, {"refId": "a_withhold_o2", "en": "Incorrect. This misreads DNR as a general refusal of treatment, which the policy stated in the stem rejects.", "zh": "错误。这把 DNR 误解为拒绝所有治疗，而题干政策已经否定这种理解。"}, {"refId": "a_chest_compressions", "en": "Incorrect. Chest compressions are for pulseless arrest, not dyspnea with a pulse.", "zh": "错误。胸外按压用于无脉性骤停，不用于有脉搏的呼吸困难。"}, {"refId": "a_call_family_permission", "en": "Incorrect. The awake client can express symptoms and should receive timely indicated care; family permission is not required before oxygen support.", "zh": "错误。清醒患者能表达症状，应及时接受有指征的护理；给氧支持前不需要等待家属许可。"}, {"refId": "p_spo2_work", "en": "Correct. These findings evaluate immediate respiratory response and guide escalation.", "zh": "正确。这些指标用于评价即时呼吸反应并指导上报。"}, {"refId": "p_dnr_scope_wishes", "en": "Correct. Reporting the directive scope prevents the team from either over-limiting treatment or violating the DNR in arrest.", "zh": "正确。报告 DNR 医嘱的适用范围可避免团队过度限制治疗，或在骤停时违反 DNR。"}, {"refId": "p_family_arrival", "en": "Incorrect. Waiting for family arrival would delay care for an awake, deteriorating client.", "zh": "错误。等待家属到达会延误对清醒且正在恶化患者的护理。"}, {"refId": "p_daily_weight", "en": "Incorrect. Weight trend is not the priority parameter for acute hypoxemia in this scenario.", "zh": "错误。在本情境的急性低氧中，体重趋势不是优先指标。"}]},
    note: "MAINT-2026-12-12-FB01-MAINT MAINT-2026-12-12-FB01-MAINT ZH: 预立指示 (advance directive) where the item means the DNR order's scope.",
  }),
  setValue({
    id: "sata_prioritize_change_condition_002",
    path: ["options"],
    before: [{"id": "A", "en": "A client with pneumonia has new confusion and oxygen saturation of 88%.", "zh": "肺炎患者出现新的意识混乱，血氧饱和度为88%。"}, {"id": "D", "en": "A client awaiting discharge asks when the ride should arrive.", "zh": "等待出院的患者询问接送车辆何时到达。"}, {"id": "E", "en": "A client after thyroidectomy has stridor and increasing neck swelling.", "zh": "甲状腺切除术后患者出现喘鸣和颈部肿胀加重。"}, {"id": "B", "en": "A client with chronic arthritis reports pain of 4 out of 10 before morning medication.", "zh": "慢性关节炎患者在晨间用药前报告疼痛4/10。"}, {"id": "C", "en": "A client receiving heparin has black, tarry stool.", "zh": "正在接受肝素治疗的患者出现黑色柏油样大便。"}],
    after: [{"id": "A", "en": "A client with pneumonia has new confusion and oxygen saturation of 88%.", "zh": "肺炎患者出现新的意识混乱，血氧饱和度为88%。"}, {"id": "D", "en": "A client awaiting discharge asks when the ride should arrive.", "zh": "等待出院的患者询问接送车辆何时到达。"}, {"id": "E", "en": "A client after thyroidectomy has stridor and increasing neck swelling.", "zh": "甲状腺切除术后患者出现喉鸣和颈部肿胀加重。"}, {"id": "B", "en": "A client with chronic arthritis reports pain of 4 out of 10 before morning medication.", "zh": "慢性关节炎患者在晨间用药前报告疼痛4/10。"}, {"id": "C", "en": "A client receiving heparin has black, tarry stool.", "zh": "正在接受肝素治疗的患者出现黑色柏油样大便。"}],
    note: "MAINT-2026-12-12-FB01-MAINT MAINT-2026-12-12-FB01-MAINT ZH: 喘鸣 for stridor; 喉鸣 is the upper-airway term.",
  }),
  setValue({
    id: "sata_prioritize_change_condition_002",
    path: ["rationale", "byChoice"],
    before: [{"refId": "A", "en": "Hypoxia can cause confusion and requires prompt respiratory assessment.", "zh": "低氧可导致意识混乱，需要立即进行呼吸评估。"}, {"refId": "B", "en": "Chronic moderate pain is important but not the first priority over airway, breathing, or bleeding.", "zh": "慢性中度疼痛需要处理，但优先级低于气道、呼吸或出血问题。"}, {"refId": "C", "en": "Black, tarry stool suggests bleeding, a serious complication of anticoagulation.", "zh": "黑色柏油样大便提示出血，是抗凝治疗的严重并发症。"}, {"refId": "D", "en": "Discharge logistics can wait until urgent clinical changes are addressed.", "zh": "出院安排可在处理紧急临床变化后再处理。"}, {"refId": "E", "en": "Stridor and neck swelling after thyroidectomy can indicate airway obstruction.", "zh": "甲状腺术后喘鸣和颈部肿胀可能提示气道阻塞。"}],
    after: [{"refId": "A", "en": "Hypoxia can cause confusion and requires prompt respiratory assessment.", "zh": "低氧可导致意识混乱，需要立即进行呼吸评估。"}, {"refId": "B", "en": "Chronic moderate pain is important but not the first priority over airway, breathing, or bleeding.", "zh": "慢性中度疼痛需要处理，但优先级低于气道、呼吸或出血问题。"}, {"refId": "C", "en": "Black, tarry stool suggests bleeding, a serious complication of anticoagulation.", "zh": "黑色柏油样大便提示出血，是抗凝治疗的严重并发症。"}, {"refId": "D", "en": "Discharge logistics can wait until urgent clinical changes are addressed.", "zh": "出院安排可在处理紧急临床变化后再处理。"}, {"refId": "E", "en": "Stridor and neck swelling after thyroidectomy can indicate airway obstruction.", "zh": "甲状腺术后喉鸣和颈部肿胀可能提示气道阻塞。"}],
    note: "MAINT-2026-12-12-FB01-MAINT",
  }),
  setValue({
    id: "sata_prioritize_change_condition_002",
    path: ["glossary", 0],
    before: {"termEn": "stridor", "termZh": "喘鸣", "defZh": "上气道狭窄时出现的高调呼吸音。"},
    after: {"termEn": "stridor", "termZh": "喉鸣", "defZh": "上气道狭窄时出现的高调呼吸音。"},
    note: "MAINT-2026-12-12-FB01-MAINT",
  }),
  setValue({
    id: "mc_potassium_preop_notify_021",
    path: ["topic"],
    before: "Maternal-Newborn Care & Teaching",
    after: "Perioperative Care",
    note: "MAINT-2026-12-12-FB01-MAINT MAINT-2026-12-12-FB01-MAINT topic: preoperative potassium item was filed under Maternal-Newborn Care & Teaching.",
  }),
]);
