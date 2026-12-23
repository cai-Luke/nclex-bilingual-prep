// MAINT-2026-12-23-FB01-W17-S20-Q52 · s20 Q52 moc_05 redesign to select_all (gpt-canonical)
// Text verbatim from WORKASAURUS-S20-INDEPENDENT-ADJUDICATION-2026-12-23.md (sha256 5f4dc256…)
// Preconditions from b1e318863be1d5cd5751876ea9b19b09a7be5c98
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gpt_deepen_2026_06_22_moc_05",
    path: ["itemType"],
    before: "ordered_response",
    after: "select_all",
    note: "MAINT-2026-12-23-FB01-W17-S20-Q52: s20 Q52 (Workasaurus REDESIGN): ordered_response → select_all, key A,B,C,D,E,F → A,D,E,F (plus-minus /4). Old B/C folded into A; new distractors G/H; E conditional on unresolved concern; F documents an agreed plan if reached. Question ID kept; option IDs A/D/E/F kept; stored/display order D,G,A,F,H,E so the keyed options are not listed first. Text verbatim from adjudication packet.",
  }),
  setValue({
    id: "gpt_deepen_2026_06_22_moc_05",
    path: ["stem"],
    before: {"en": "A nurse disagrees with a colleague about whether a client is ready for discharge teaching after receiving new oxygen equipment. Place the conflict-resolution actions in the correct order.", "zh": "一名护士与同事对患者在收到新的氧疗设备后是否已准备好接受出院指导存在分歧。请将冲突处理步骤按正确顺序排列。"},
    after: {"en": "A nurse and a colleague disagree about whether a client who has received new home oxygen equipment is ready for discharge. Which nursing actions support safe resolution of the disagreement? Select all that apply.", "zh": "一名护士与同事对已收到新的家庭氧疗设备的患者是否已准备好出院存在分歧。哪些护理措施有助于安全解决这一分歧？请选择所有适用的选项。"},
    note: "MAINT-2026-12-23-FB01-W17-S20-Q52: s20 Q52 (Workasaurus REDESIGN): ordered_response → select_all, key A,B,C,D,E,F → A,D,E,F (plus-minus /4). Old B/C folded into A; new distractors G/H; E conditional on unresolved concern; F documents an agreed plan if reached. Question ID kept; option IDs A/D/E/F kept; stored/display order D,G,A,F,H,E so the keyed options are not listed first. Text verbatim from adjudication packet.",
  }),
  setValue({
    id: "gpt_deepen_2026_06_22_moc_05",
    path: ["options"],
    before: [{"id": "B", "en": "State the shared goal of a safe discharge and describe the specific concern.", "zh": "说明共同目标是安全出院，并描述具体担忧。"}, {"id": "C", "en": "Listen to the colleague’s assessment and clarify any different information.", "zh": "听取同事的评估，并澄清双方掌握的信息差异。"}, {"id": "D", "en": "Agree on a plan to assess the client’s oxygen-equipment use with teach-back.", "zh": "共同制定计划，通过回授法评估患者使用氧疗设备的能力。"}, {"id": "F", "en": "Document the agreed discharge-readiness plan in the care record.", "zh": "在护理记录中记录达成一致的出院准备计划。"}, {"id": "E", "en": "Escalate to the charge nurse if the disagreement remains unresolved.", "zh": "若分歧仍未解决，则上报护士长。"}, {"id": "A", "en": "Speak with the colleague privately and use a calm, respectful tone.", "zh": "私下与同事沟通，并保持冷静、尊重的语气。"}],
    after: [{"id": "D", "en": "Seek agreement on evaluating the client's understanding and ability to use the oxygen equipment through teach-back and return demonstration.", "zh": "争取达成一致，以回授法和回示操作评估患者对氧疗设备的理解及使用能力。"}, {"id": "G", "en": "Proceed with discharge on the basis that the oxygen equipment has already been delivered.", "zh": "仅因氧疗设备已经送达就继续安排患者出院。"}, {"id": "A", "en": "Discuss the specific safety concern privately and respectfully, listen to the colleague's assessment, and identify the shared goal of safe discharge.", "zh": "私下以尊重的方式讨论具体的安全担忧，听取同事的评估，并明确安全出院这一共同目标。"}, {"id": "F", "en": "Document relevant assessments, safety concerns, communications and the agreed plan, if one is reached.", "zh": "记录相关评估、安全担忧、沟通情况及已达成的计划（如达成一致）。"}, {"id": "H", "en": "Delay escalation of an unresolved safety concern until documentation is complete.", "zh": "在完成所有记录前，推迟对仍未解决的安全问题进行升级报告。"}, {"id": "E", "en": "Promptly escalate an unresolved safety concern to the charge nurse through the appropriate chain of command.", "zh": "对仍未解决的安全问题，及时按适当的指挥链向当班责任护士升级报告。"}],
    note: "MAINT-2026-12-23-FB01-W17-S20-Q52: s20 Q52 (Workasaurus REDESIGN): ordered_response → select_all, key A,B,C,D,E,F → A,D,E,F (plus-minus /4). Old B/C folded into A; new distractors G/H; E conditional on unresolved concern; F documents an agreed plan if reached. Question ID kept; option IDs A/D/E/F kept; stored/display order D,G,A,F,H,E so the keyed options are not listed first. Text verbatim from adjudication packet.",
  }),
  setValue({
    id: "gpt_deepen_2026_06_22_moc_05",
    path: ["correct"],
    before: ["A", "B", "C", "D", "E", "F"],
    after: ["A", "D", "E", "F"],
    note: "MAINT-2026-12-23-FB01-W17-S20-Q52: s20 Q52 (Workasaurus REDESIGN): ordered_response → select_all, key A,B,C,D,E,F → A,D,E,F (plus-minus /4). Old B/C folded into A; new distractors G/H; E conditional on unresolved concern; F documents an agreed plan if reached. Question ID kept; option IDs A/D/E/F kept; stored/display order D,G,A,F,H,E so the keyed options are not listed first. Text verbatim from adjudication packet.",
  }),
  setValue({
    id: "gpt_deepen_2026_06_22_moc_05",
    path: ["rationale"],
    before: {"correct": {"en": "Conflict resolution begins privately and respectfully, focuses on the shared goal and objective concern, includes listening, seeks a practical plan, escalates if needed, and documents the resulting plan.", "zh": "冲突处理应先私下尊重沟通，聚焦共同目标和客观担忧，听取对方意见，尝试制定实际计划；若仍未解决再上报，并记录最终计划。"}, "byChoice": [{"refId": "A", "en": "Private, respectful communication reduces defensiveness.", "zh": "私下且尊重的沟通可减少防御性反应。"}, {"refId": "C", "en": "Listening helps identify whether the disagreement is due to missing or different information.", "zh": "倾听有助于判断分歧是否源于信息缺失或信息不同。"}, {"refId": "D", "en": "A teach-back plan directly addresses readiness for safe discharge.", "zh": "回授法计划能直接评估患者是否具备安全出院能力。"}, {"refId": "F", "en": "Documentation should reflect the plan after it has been determined.", "zh": "记录应反映已经确定的计划。"}, {"refId": "E", "en": "Escalation is appropriate after direct resolution efforts fail.", "zh": "直接沟通无法解决时，上报是合适的。"}, {"refId": "B", "en": "A shared goal keeps the discussion focused on client safety rather than blame.", "zh": "共同目标可使讨论聚焦患者安全，而不是责备。"}]},
    after: {"correct": {"en": "Respectful discussion and listening identify the specific disagreement while maintaining the shared goal of safe discharge. Teach-back and return demonstration assess readiness rather than assuming that equipment delivery proves competence. Promptly escalate unresolved safety concerns before an unsafe discharge occurs; document relevant assessments, communication and any agreed plan without delaying escalation. These actions are not a universal rigid sequence.", "zh": "尊重沟通并倾听同事意见，有助于明确具体分歧，并以安全出院为共同目标。回授法和回示操作用于评估出院准备情况，而不能仅凭设备已送达就假定患者能够正确使用。应在不安全出院发生前及时升级处理尚未解决的安全问题；记录有关评估、沟通和已达成的计划，但不得因记录而延误升级报告。这些措施不存在统一的固定顺序。"}, "byChoice": [{"refId": "D", "en": "Teach-back and return demonstration help verify the client's understanding and equipment-use skills.", "zh": "回授法和回示操作有助于核实患者的理解及设备使用技能。"}, {"refId": "G", "en": "Delivery alone does not demonstrate the client's ability to use oxygen safely.", "zh": "设备送达本身不能证实患者具备安全用氧的能力。"}, {"refId": "A", "en": "Direct respectful discussion clarifies the problem when safe.", "zh": "在安全的情况下，直接而尊重的沟通有助于明确问题。"}, {"refId": "F", "en": "Accurate documentation supports continuity and accountability without delaying necessary safety action.", "zh": "准确记录有助于维持护理连续性及明确责任，但不得延误必要的安全措施。"}, {"refId": "H", "en": "Documentation should not postpone escalation of an unresolved safety concern.", "zh": "记录不应推迟对尚未解决的安全问题进行升级报告。"}, {"refId": "E", "en": "Unresolved safety concerns warrant prompt escalation; immediate hazards should not await a prolonged discussion.", "zh": "尚未解决的安全问题应及时升级；紧迫的安全风险不应等待冗长讨论结束。"}]},
    note: "MAINT-2026-12-23-FB01-W17-S20-Q52: s20 Q52 (Workasaurus REDESIGN): ordered_response → select_all, key A,B,C,D,E,F → A,D,E,F (plus-minus /4). Old B/C folded into A; new distractors G/H; E conditional on unresolved concern; F documents an agreed plan if reached. Question ID kept; option IDs A/D/E/F kept; stored/display order D,G,A,F,H,E so the keyed options are not listed first. Text verbatim from adjudication packet.",
  }),
  setValue({
    id: "gpt_deepen_2026_06_22_moc_05",
    path: ["testTakingStrategy"],
    before: {"en": "For workplace conflict, choose the least escalated safe action first, then move up the chain only if direct respectful communication does not resolve the concern.", "zh": "处理工作场所冲突时，先选择最低层级且安全的直接沟通；若无法解决，再逐级上报。"},
    after: {"en": "Choose actions that address the objective safety concern, verify readiness and obtain timely resolution; do not impose a rigid sequence on conditional actions.", "zh": "选择能够处理客观安全问题、核实出院准备情况并及时促成解决的措施；不要将有条件的措施强行排列为固定顺序。"},
    note: "MAINT-2026-12-23-FB01-W17-S20-Q52: s20 Q52 (Workasaurus REDESIGN): ordered_response → select_all, key A,B,C,D,E,F → A,D,E,F (plus-minus /4). Old B/C folded into A; new distractors G/H; E conditional on unresolved concern; F documents an agreed plan if reached. Question ID kept; option IDs A/D/E/F kept; stored/display order D,G,A,F,H,E so the keyed options are not listed first. Text verbatim from adjudication packet.",
  }),
]);
