// MAINT-2026-12-25-FB01-S27-LANGUAGE · s27 language (gpt-canonical)
// Preconditions from 1b6bef19c346fb70b35d770e7f41b85a3682b3b8
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gpt_canonical_cloze_acute_pancreatitis_056",
    path: ["clozeStem", "zh"],
    before: "护士应识别由 {{2}} 导致的 {{1}} 风险。",
    after: "护士应识别患者有发生{{1}}的风险，可能的原因是{{2}}。",
    note: "Astra Pro s27 independent adjudication (ASTRA-PRO-S27-INDEPENDENT-ADJUDICATION-2026-12-25.md, sha b90caeba…) Q1 REPAIR: exact EN/ZH; key, IDs and order unchanged.",
  }),
  setValue({
    id: "gpt_canonical_cloze_acute_pancreatitis_056",
    path: ["dropdowns", {"id": "1"}, "options", {"id": "o3"}, "zh"],
    before: "补液过多导致代谢性碱中毒",
    after: "补液过多所致的代谢性碱中毒",
    note: "Astra Pro s27 independent adjudication (ASTRA-PRO-S27-INDEPENDENT-ADJUDICATION-2026-12-25.md, sha b90caeba…) Q1 REPAIR: exact EN/ZH; key, IDs and order unchanged.",
  }),
  setValue({
    id: "gpt_canonical_cloze_acute_pancreatitis_056",
    path: ["dropdowns", {"id": "2"}, "options", {"id": "o1"}, "zh"],
    before: "液体第三间隙转移和呕吐",
    after: "液体转移至第三间隙和呕吐",
    note: "Astra Pro s27 independent adjudication (ASTRA-PRO-S27-INDEPENDENT-ADJUDICATION-2026-12-25.md, sha b90caeba…) Q1 REPAIR: exact EN/ZH; key, IDs and order unchanged.",
  }),
  setValue({
    id: "gpt_hl_moc_code_status_03",
    path: ["highlight", "segments", {"id": "s4"}, "zh"],
    before: "入院记录写着“拒绝复苏”，但操作清单写着“操作期间全码复苏”，且没有医嘱提供者澄清记录。",
    after: "入院记录注明“不施行心肺复苏（DNR）”，但内镜检查清单注明“检查期间实施全面复苏（Full Code）”，病历中未见医师对此作出澄清的记录。",
    note: "Astra Pro s27 independent adjudication (ASTRA-PRO-S27-INDEPENDENT-ADJUDICATION-2026-12-25.md, sha b90caeba…) Q14 REPAIR: exact EN/ZH; key, IDs and order unchanged.",
  }),
  setValue({
    id: "gpt_format9b_hydration_trial_review",
    path: ["highlight", "segments", {"id": "s2"}, "zh"],
    before: "新出现双侧肺底湿啰音和依赖性踝部水肿；为维持原有血氧饱和度，氧流量已从 2 L/min 增至 4 L/min。",
    after: "新出现双侧肺底湿啰音和下垂性踝部水肿。为维持原有血氧饱和度，氧流量已从 2 L/min 增至 4 L/min。",
    note: "Astra Pro s27 independent adjudication (ASTRA-PRO-S27-INDEPENDENT-ADJUDICATION-2026-12-25.md, sha b90caeba…) Q24 REPAIR: exact EN/ZH; key, IDs and order unchanged.",
  }),
  setValue({
    id: "gpt_format9b_hydration_trial_review",
    path: ["rationale", "correct", "zh"],
    before: "患者新出现湿啰音、依赖性水肿及氧需求增加，提示补液可能造成液体过多的伤害；患者明确要求停止，也意味着不能违背其意愿继续试验。口渴和清醒程度改善属于可能获益，应支持继续复评，而不是减少或停止。NICE 建议有获益证据时继续补液；出现液体过多等伤害证据，或患者不再愿意接受时，应减少或停止。",
    after: "新出现的湿啰音、下垂性水肿及氧需求增加提示液体超负荷可能已造成伤害。患者明确要求停止补液，也不应违背其意愿继续。口渴减轻和清醒程度改善可能提示获益，应继续评估。NICE 建议有获益时继续补液，若出现液体超负荷等伤害或患者不再愿意接受补液，则减少或停止补液。",
    note: "Astra Pro s27 independent adjudication (ASTRA-PRO-S27-INDEPENDENT-ADJUDICATION-2026-12-25.md, sha b90caeba…) Q24 REPAIR: exact EN/ZH; key, IDs and order unchanged.",
  }),
  setValue({
    id: "gpt_format9b_hydration_trial_review",
    path: ["rationale", "byChoice", {"refId": "s2"}, "zh"],
    before: "新出现双侧湿啰音、依赖性水肿及氧需求增加，符合液体过多，支持减少或停止补液。",
    after: "新出现双侧湿啰音、下垂性水肿及氧需求增加，提示液体超负荷，支持减少或停止补液。",
    note: "Astra Pro s27 independent adjudication (ASTRA-PRO-S27-INDEPENDENT-ADJUDICATION-2026-12-25.md, sha b90caeba…) Q24 REPAIR: exact EN/ZH; key, IDs and order unchanged.",
  }),
  setValue({
    id: "gpt_deepen_2026_06_22_bow_03",
    path: ["testTakingStrategy", "en"],
    before: "With clozapine, infection symptoms are not minor until the neutrophil count is checked. Pair fever and sore throat with a low ANC and choose urgent medication hold and prescriber notification.",
    after: "Treat fever or sore throat during clozapine therapy as a prompt for urgent assessment. Use the ANC and applicable monitoring protocol to guide medication action with the prescriber.",
    note: "Astra Pro s27 independent adjudication (ASTRA-PRO-S27-INDEPENDENT-ADJUDICATION-2026-12-25.md, sha b90caeba…) Q17 REPAIR (scoped: testTakingStrategy only): exact EN/ZH; key, IDs and order unchanged.",
  }),
  setValue({
    id: "gpt_deepen_2026_06_22_bow_03",
    path: ["testTakingStrategy", "zh"],
    before: "使用氯氮平时，感染症状在确认中性粒细胞计数前不能视为小问题。把发热、咽痛和低 ANC 联系起来，选择紧急暂停用药并通知处方者。",
    after: "使用氯氮平期间出现发热或咽痛，应立即评估。结合 ANC 和适用的监测流程，与处方医师共同确定用药处理。",
    note: "Astra Pro s27 independent adjudication (ASTRA-PRO-S27-INDEPENDENT-ADJUDICATION-2026-12-25.md, sha b90caeba…) Q17 REPAIR (scoped: testTakingStrategy only): exact EN/ZH; key, IDs and order unchanged.",
  }),
]);
