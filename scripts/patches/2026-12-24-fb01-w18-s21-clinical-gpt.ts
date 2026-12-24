// MAINT-2026-12-24-FB01-W18-S21-CLINICAL · fb01-w18-claude-s21 Pro-adjudicated clinical completion and ZH repairs (gpt-canonical)
// Preconditions from f8c984ce1b428954b8f8800c1be004d8efb3e56d
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gpt_balance6b_2026_07_16_hl_intrapartum_fetal_monitoring_15",
    path: ["stem", "en"],
    before: "Thick meconium is newly noted during labor. The fetal heart tracing is currently normal, and maternal observations are stable. Highlight the actions consistent with the supplied guideline for meconium in labor.",
    after: "Thick meconium is newly noted during labor. The fetal heart tracing is currently normal, and maternal observations are stable. Highlight the nursing actions appropriate for this new finding.",
    note: "s21 Q24 REPAIR (Workasaurus s21 independent adjudication 2026-12-23 (sha 6ad8bad2), B1, C13): \"supplied guideline\" had no visible referent; s03 offers continuous CTG; NICE NG229 named; five keyed segments no longer listed first. Keys s01-s05 unchanged.",
  }),
  setValue({
    id: "gpt_balance6b_2026_07_16_hl_intrapartum_fetal_monitoring_15",
    path: ["stem", "zh"],
    before: "产程中刚发现浓稠胎粪。当前胎心监护正常，产妇观察结果稳定。请标出符合所给产程胎粪指南的行动。",
    after: "产程中刚发现浓稠胎粪。当前胎心监护正常，产妇观察结果稳定。请标出针对这一新发现应采取的护理措施。",
    note: "s21 Q24 REPAIR (Workasaurus s21 independent adjudication 2026-12-23 (sha 6ad8bad2), B1, C13): \"supplied guideline\" had no visible referent; s03 offers continuous CTG; NICE NG229 named; five keyed segments no longer listed first. Keys s01-s05 unchanged.",
  }),
  setValue({
    id: "gpt_balance6b_2026_07_16_hl_intrapartum_fetal_monitoring_15",
    path: ["highlight", "segments", {"id": "q15_s03"}, "en"],
    before: "Explain that meconium can increase risk and discuss continuous cardiotocography (CTG) monitoring.",
    after: "Explain the increased risk and offer continuous cardiotocography (CTG), discussing the options with the woman.",
    note: "s21 Q24 REPAIR (Workasaurus s21 independent adjudication 2026-12-23 (sha 6ad8bad2), B1, C13): \"supplied guideline\" had no visible referent; s03 offers continuous CTG; NICE NG229 named; five keyed segments no longer listed first. Keys s01-s05 unchanged.",
  }),
  setValue({
    id: "gpt_balance6b_2026_07_16_hl_intrapartum_fetal_monitoring_15",
    path: ["highlight", "segments", {"id": "q15_s03"}, "zh"],
    before: "说明胎粪可能增加风险，并讨论连续胎心宫缩监护（CTG）。",
    after: "说明风险增加，向产妇提出连续胎心宫缩监护（CTG）的建议，并与她讨论可选方案。",
    note: "s21 Q24 REPAIR (Workasaurus s21 independent adjudication 2026-12-23 (sha 6ad8bad2), B1, C13): \"supplied guideline\" had no visible referent; s03 offers continuous CTG; NICE NG229 named; five keyed segments no longer listed first. Keys s01-s05 unchanged.",
  }),
  setValue({
    id: "gpt_balance6b_2026_07_16_hl_intrapartum_fetal_monitoring_15",
    path: ["rationale", "byChoice", {"refId": "q15_s03"}, "en"],
    before: "The guideline calls for explaining the increased risk and discussing continuous CTG monitoring.",
    after: "NICE NG229 recommends offering continuous CTG and discussing monitoring choices.",
    note: "s21 Q24 REPAIR (Workasaurus s21 independent adjudication 2026-12-23 (sha 6ad8bad2), B1, C13): \"supplied guideline\" had no visible referent; s03 offers continuous CTG; NICE NG229 named; five keyed segments no longer listed first. Keys s01-s05 unchanged.",
  }),
  setValue({
    id: "gpt_balance6b_2026_07_16_hl_intrapartum_fetal_monitoring_15",
    path: ["rationale", "byChoice", {"refId": "q15_s03"}, "zh"],
    before: "指南要求说明风险增加，并讨论连续CTG监护。",
    after: "NICE NG229 指南建议向产妇提供连续胎心宫缩监护的选择，并与她讨论监护方式。",
    note: "s21 Q24 REPAIR (Workasaurus s21 independent adjudication 2026-12-23 (sha 6ad8bad2), B1, C13): \"supplied guideline\" had no visible referent; s03 offers continuous CTG; NICE NG229 named; five keyed segments no longer listed first. Keys s01-s05 unchanged.",
  }),
  setValue({
    id: "gpt_balance6b_2026_07_16_hl_intrapartum_fetal_monitoring_15",
    path: ["rationale", "correct", "en"],
    before: "New meconium should be characterized and incorporated into a full maternal-fetal risk assessment. The woman should receive an explanation of the increased risk and a discussion of continuous CTG, retain informed choice, and continue to be reassessed. Meconium alone does not mandate emergency cesarean birth.",
    after: "New meconium should be characterized and incorporated into a full maternal-fetal risk assessment. The woman should receive an explanation of the increased risk and a discussion of continuous CTG, retain informed choice, and continue to be reassessed. Meconium alone does not mandate emergency cesarean birth. These steps follow NICE NG229 (Fetal monitoring in labour).",
    note: "s21 Q24 REPAIR (Workasaurus s21 independent adjudication 2026-12-23 (sha 6ad8bad2), B1, C13): \"supplied guideline\" had no visible referent; s03 offers continuous CTG; NICE NG229 named; five keyed segments no longer listed first. Keys s01-s05 unchanged. Naming sentence is producer wording (Pro: \"Name NICE NG229 in the explanation\").",
  }),
  setValue({
    id: "gpt_balance6b_2026_07_16_hl_intrapartum_fetal_monitoring_15",
    path: ["rationale", "correct", "zh"],
    before: "新出现的胎粪应被描述，并纳入全面的母胎风险评估。应向产妇说明风险增加并讨论连续CTG，同时保留其知情选择，并持续重新评估。仅有胎粪并不自动要求紧急剖宫产。",
    after: "新出现的胎粪应被描述，并纳入全面的母胎风险评估。应向产妇说明风险增加并讨论连续CTG，同时保留其知情选择，并持续重新评估。仅有胎粪并不自动要求紧急剖宫产。这些做法符合 NICE NG229《产程胎儿监护》指南。",
    note: "s21 Q24 REPAIR (Workasaurus s21 independent adjudication 2026-12-23 (sha 6ad8bad2), B1, C13): \"supplied guideline\" had no visible referent; s03 offers continuous CTG; NICE NG229 named; five keyed segments no longer listed first. Keys s01-s05 unchanged.",
  }),
  setValue({
    id: "gpt_deepen_2026_06_23_cue_09",
    path: ["highlight", "segments", {"id": "cue09_s06"}, "zh"],
    before: "护士说：“我不能让任何人被打。只要我们都保持身体安全，我会听你说。”",
    after: "护士说：“我不能让任何人挨打。我会听你说，我们一起确保彼此安全。”",
    note: "s21 Q47 REPAIR (Workasaurus s21 independent adjudication 2026-12-23 (sha 6ad8bad2), ZH table): 只要 made listening conditional, moving the keyed response toward the rejected demand for calm. Keys unchanged.",
  }),
  setValue({
    id: "gpt_gap_jun11_mc_cultural_beliefs_care_03",
    path: ["stem", "zh"],
    before: "一名新诊断类风湿关节炎的患者说：“我想在治疗计划之外，同时使用家里的传统草药热敷和祈祷。”护士的最佳回应是什么？",
    after: "一名新诊断类风湿关节炎的患者说：“我想在治疗计划之外，同时使用家里的传统草药敷布和祈祷。”护士的最佳回应是什么？",
    note: "s21 Q22 REPAIR (Workasaurus s21 independent adjudication 2026-12-23 (sha 6ad8bad2), ZH table): heat (热敷) was unsupported by the English. Key A unchanged.",
  }),
  setValue({
    id: "gpt_gap_jun11_mc_cultural_beliefs_care_03",
    path: ["options", {"id": "A"}, "zh"],
    before: "“请告诉我热敷里有什么、您如何使用，这样我们可以把安全的做法纳入照护计划。”",
    after: "“请告诉我敷布里有什么、您如何使用，这样我们可以把安全的做法纳入照护计划。”",
    note: "s21 Q22 REPAIR (Workasaurus s21 independent adjudication 2026-12-23 (sha 6ad8bad2), ZH table): heat (热敷) was unsupported by the English. Key A unchanged.",
  }),
  setValue({
    id: "gpt_gap_jun11_mc_cultural_beliefs_care_03",
    path: ["glossary", 2, "termZh"],
    before: "草药热敷",
    after: "草药敷布",
    note: "s21 Q22 REPAIR (Workasaurus s21 independent adjudication 2026-12-23 (sha 6ad8bad2), ZH table): heat (热敷) was unsupported by the English. Key A unchanged.",
  }),
  setValue({
    id: "gpt_gap_jun11_mc_cultural_beliefs_care_03",
    path: ["glossary", 2, "defZh"],
    before: "使用草药材料和温热敷料进行局部护理的传统做法。",
    after: "用含草药的敷布外敷的做法。",
    note: "s21 Q22 REPAIR (Workasaurus s21 independent adjudication 2026-12-23 (sha 6ad8bad2), ZH table): heat (热敷) was unsupported by the English. Key A unchanged.",
  }),
]);
