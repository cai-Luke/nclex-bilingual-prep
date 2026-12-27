// MAINT-2026-12-27-FB01-HELD-ORDER-S28 · held-item owner dispositions, batch 4b (ordering family: s28 Q45/Q34/Q28) (gpt-canonical)
// Preconditions from 604054b50c32ad17529adc5f7d6183faaca1160a
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gpt_canonical_or_enteral_feeding_046",
    path: ["itemType"],
    before: "ordered_response",
    after: "multiple_choice",
    note: "Held-item #14 (ordering family), approved by Luke 2026-12-27; Astra Pro S28 Q45 preferred redesign: ordered_response -> single best answer.",
  }),
  setValue({
    id: "gpt_canonical_or_enteral_feeding_046",
    path: ["stem"],
    before: {"en": "The nurse is preparing to start an intermittent feeding through a newly placed nasogastric tube. Place the actions in the correct order.", "zh": "护士准备通过新置入的鼻胃管开始间歇性喂养。请按正确顺序排列护理措施。"},
    after: {"en": "The nurse has verified the prescribed formula and feeding amount and elevated the head of the bed. A newly inserted nasogastric tube, placed blindly at the bedside in an adult client, has not yet had its initial placement confirmed. What should the nurse do before beginning the first feeding?", "zh": "护士已核对医嘱规定的营养配方及喂养量，并抬高床头。为成年患者在床旁盲插的新鼻胃管尚未完成首次位置确认。开始第一次喂养前，护士应采取什么措施？"},
    note: "Held-item #14 (ordering family), approved by Luke 2026-12-27; Astra Pro S28 Q45 preferred redesign: stem, Astra EN/ZH, with one clause added per Astra's own condition (\"specify a blindly inserted adult NG tube\"): \"placed blindly at the bedside in an adult client\" / \"为成年患者在床旁盲插的\" (added wording flagged). Other text is NEW WORDING by Claude; needs non-Claude review.",
  }),
  setValue({
    id: "gpt_canonical_or_enteral_feeding_046",
    path: ["options"],
    before: [{"id": "C", "en": "Confirm the prescribed formula and feeding amount.", "zh": "确认医嘱配方和喂养量。"}, {"id": "B", "en": "Elevate the head of bed at least 30 degrees.", "zh": "将床头抬高至少 30 度。"}, {"id": "D", "en": "Begin the feeding at the prescribed rate.", "zh": "按医嘱速度开始喂养。"}, {"id": "A", "en": "Verify tube placement according to facility policy.", "zh": "按机构政策确认管道位置。"}],
    after: [{"id": "C", "en": "Inject 30 mL of air through the tube and listen over the stomach for a rush of air", "zh": "经管注入 30 mL 空气，并在胃部听诊是否有气过水声"}, {"id": "A", "en": "Obtain x-ray confirmation of the tube's position, per facility policy, before using it", "zh": "按机构政策，先通过 X 线确认管道位置，再开始使用"}, {"id": "D", "en": "Start the feeding slowly and stop it if the client begins to cough", "zh": "缓慢开始喂养，若患者开始咳嗽则停止"}, {"id": "B", "en": "Confirm that the client can speak clearly and has no respiratory distress, then begin the feeding", "zh": "确认患者能清楚说话且无呼吸窘迫后，开始喂养"}],
    note: "Held-item #14 (ordering family), approved by Luke 2026-12-27; Astra Pro S28 Q45 preferred redesign: single best answer on initial placement confirmation. Other text is NEW WORDING by Claude; needs non-Claude review.",
  }),
  setValue({
    id: "gpt_canonical_or_enteral_feeding_046",
    path: ["correct"],
    before: ["A", "B", "C", "D"],
    after: ["A"],
    note: "Held-item #14 (ordering family), approved by Luke 2026-12-27; Astra Pro S28 Q45 preferred redesign: key A (radiographic confirmation of a blindly inserted tube before first use).",
  }),
  setValue({
    id: "gpt_canonical_or_enteral_feeding_046",
    path: ["rationale"],
    before: {"correct": {"en": "Placement must be verified before using a newly placed tube. Head elevation reduces aspiration risk, and the nurse confirms the order before starting the feeding.", "zh": "使用新置入管道前必须确认位置。抬高床头可降低误吸风险，开始喂养前护士需确认医嘱。"}, "byChoice": [{"refId": "A", "en": "Tube placement verification is the first safety step.", "zh": "确认管道位置是首要安全步骤。"}, {"refId": "B", "en": "Head elevation helps prevent aspiration.", "zh": "抬高床头有助于预防误吸。"}, {"refId": "C", "en": "The correct formula and amount must be checked before administration.", "zh": "给入前必须核对正确配方和剂量。"}, {"refId": "D", "en": "Feeding starts after the safety checks are complete.", "zh": "安全检查完成后才能开始喂养。"}]},
    after: {"correct": {"en": "A blindly inserted feeding tube can end up in the airway without obvious signs, so its initial position is confirmed by x-ray before the first use, as facility policy directs. Listening for injected air and watching for coughing or distress are not reliable ways to rule out misplacement. Raising the head of the bed and checking the formula are done, but they do not replace placement confirmation.", "zh": "盲插的喂养管可能误入气道而无明显征象，因此首次使用前应按机构政策通过 X 线确认其位置。听诊注入的空气、观察咳嗽或呼吸窘迫，都不能可靠排除置管错位。抬高床头和核对配方已完成，但不能替代位置确认。"}, "byChoice": [{"refId": "A", "en": "X-ray is the reliable way to confirm the initial position of a blindly inserted tube before it is used.", "zh": "X 线是首次使用前确认盲插管道位置的可靠方法。"}, {"refId": "B", "en": "A tube can sit in the airway while the client still speaks and breathes comfortably, so this does not confirm placement.", "zh": "管道误入气道时，患者仍可能说话、呼吸平稳，因此这不能确认位置。"}, {"refId": "C", "en": "The sound of injected air can be heard even when the tube is in the lung or esophagus; this method is not reliable.", "zh": "即使管道位于肺部或食管内，也可能听到注气声；该方法不可靠。"}, {"refId": "D", "en": "Starting the feed before confirming placement risks putting formula into the lungs; coughing is a late and unreliable sign.", "zh": "未确认位置就开始喂养，可能使营养液进入肺部；咳嗽是迟发且不可靠的征象。"}]},
    note: "Held-item #14 (ordering family), approved by Luke 2026-12-27; Astra Pro S28 Q45 preferred redesign. Other text is NEW WORDING by Claude; needs non-Claude review.",
  }),
  setValue({
    id: "gpt_canonical_or_enteral_feeding_046",
    path: ["testTakingStrategy"],
    before: {"en": "Before putting anything into a tube, verify placement and reduce aspiration risk.", "zh": "向管道内注入任何物质前，先确认位置并降低误吸风险。"},
    after: {"en": "Before anything goes into a newly placed feeding tube, its position must be confirmed by a reliable method. Bedside signs that \"seem fine\" are not confirmation.", "zh": "新置入的喂养管在注入任何物质前，必须用可靠方法确认位置。床旁“看起来正常”的征象不能作为确认依据。"},
    note: "Held-item #14 (ordering family), approved by Luke 2026-12-27; Astra Pro S28 Q45 preferred redesign. Other text is NEW WORDING by Claude; needs non-Claude review.",
  }),
  setValue({
    id: "gpt_fresh_2026_06_22_moc_08",
    path: ["itemType"],
    before: "ordered_response",
    after: "select_all",
    note: "Held-item #14 (ordering family), approved by Luke 2026-12-27; Astra Pro S28 Q34 recommended conversion: ordered_response -> select_all.",
  }),
  setValue({
    id: "gpt_fresh_2026_06_22_moc_08",
    path: ["stem"],
    before: {"en": "The emergency department is notified that a bus crash will bring multiple clients within 15 minutes. The charge nurse is coordinating the initial unit response. Place the actions in order.", "zh": "急诊科接到通知，15 分钟内会有多名公交车事故伤者到达。当班负责护士正在协调科室初始应对。请按顺序排列行动。"},
    after: {"en": "The emergency department is notified that a bus crash will bring multiple clients within 15 minutes. Which actions should the emergency department charge nurse coordinate while preparing for the incoming casualties? Select all that apply.", "zh": "急诊科接到通知，15 分钟内会有多名公交车事故伤者到达。在准备接收即将到达的伤员时，急诊科当班负责护士应协调哪些措施？选择所有适用项。"},
    note: "Held-item #14 (ordering family), approved by Luke 2026-12-27; Astra Pro S28 Q34 recommended conversion: question sentence is Astra's exact EN/ZH; first sentence kept from the original; \"Select all that apply.\" added.",
  }),
  setValue({
    id: "gpt_fresh_2026_06_22_moc_08",
    path: ["options"],
    before: [{"id": "D", "en": "Assign team members to triage, treatment areas, documentation, and family communication roles.", "zh": "分派团队成员负责分诊、治疗区域、记录和家属沟通角色。"}, {"id": "F", "en": "Continue situation updates through the incident-command communication channel.", "zh": "通过事件指挥沟通渠道持续更新现场情况。"}, {"id": "B", "en": "Identify currently available beds, staff, supplies, and critical equipment.", "zh": "确认当前可用床位、人员、物资和关键设备。"}, {"id": "E", "en": "Receive arriving clients through the disaster triage process.", "zh": "通过灾难分诊流程接收陆续到达的伤者。"}, {"id": "C", "en": "Move stable clients who meet criteria to designated discharge or holding areas.", "zh": "将符合条件的稳定患者转至指定出院区或留观区。"}, {"id": "A", "en": "Activate the facility disaster plan and report to the assigned incident-command role.", "zh": "启动机构灾难预案，并向指定的事件指挥角色报到。"}],
    after: [{"id": "D", "en": "Assign team members to triage, treatment areas, documentation, and family communication roles.", "zh": "分派团队成员负责分诊、治疗区域、记录和家属沟通角色。"}, {"id": "G", "en": "Hold all discharges until every incoming casualty has been triaged", "zh": "在所有到达伤员完成分诊之前，暂停一切出院"}, {"id": "B", "en": "Identify currently available beds, staff, supplies, and critical equipment.", "zh": "确认当前可用床位、人员、物资和关键设备。"}, {"id": "H", "en": "Send arriving clients straight to open beds without disaster triage to save time", "zh": "为节省时间，让到达的伤者不经灾难分诊直接进入空床"}, {"id": "C", "en": "Move stable clients who meet criteria to designated discharge or holding areas.", "zh": "将符合条件的稳定患者转至指定出院区或留观区。"}, {"id": "A", "en": "Activate the facility disaster plan and report to the assigned incident-command role.", "zh": "启动机构灾难预案，并向指定的事件指挥角色报到。"}],
    note: "Held-item #14 (ordering family), approved by Luke 2026-12-27; Astra Pro S28 Q34 recommended conversion: keeps original actions A, B, C, D as correct options (unchanged text); removes E (arrival triage) and F (ongoing updates, not a discrete preparation step) to fit the 5-6 option limit; adds distractors G, H. Other text is NEW WORDING by Claude; needs non-Claude review.",
  }),
  setValue({
    id: "gpt_fresh_2026_06_22_moc_08",
    path: ["correct"],
    before: ["A", "B", "C", "D", "E", "F"],
    after: ["A", "B", "C", "D"],
    note: "Held-item #14 (ordering family), approved by Luke 2026-12-27; Astra Pro S28 Q34 recommended conversion: key A,B,C,D.",
  }),
  setValue({
    id: "gpt_fresh_2026_06_22_moc_08",
    path: ["rationale"],
    before: {"correct": {"en": "The initial disaster response uses the facility plan and incident-command structure, rapidly determines capacity, creates space, assigns roles, triages incoming clients, and keeps communication centralized.", "zh": "初始灾难应对应按照机构预案和事件指挥结构进行，迅速确认容量、腾出空间、分配角色、对到达伤者进行分诊，并保持集中沟通。"}, "byChoice": [{"refId": "C", "en": "Moving stable clients who meet criteria creates capacity before multiple injured clients arrive.", "zh": "在多名伤者到达前转移符合条件的稳定患者，可腾出接收能力。"}, {"refId": "F", "en": "Ongoing updates through the incident-command channel keep the response coordinated as conditions change.", "zh": "随着情况变化，通过事件指挥渠道持续更新信息，可保持应对协调。"}, {"refId": "B", "en": "Knowing available capacity and resources guides safe placement and staffing decisions.", "zh": "了解可用容量和资源有助于安全安排床位和人员。"}, {"refId": "A", "en": "Activating the disaster plan aligns the unit response with the facility incident-command system.", "zh": "启动灾难预案可使科室应对与机构事件指挥系统保持一致。"}, {"refId": "D", "en": "Defined roles reduce duplication and confusion during a surge response.", "zh": "明确角色可减少激增应对中的重复工作和混乱。"}, {"refId": "E", "en": "Disaster triage is used as arriving clients enter the emergency department response flow.", "zh": "伤者进入急诊应对流程时，应使用灾难分诊。"}]},
    after: {"correct": {"en": "In the minutes before a mass-casualty surge, the charge nurse works within the facility disaster plan and incident command: activating the plan, finding available beds, staff and equipment, moving stable clients who meet criteria to free space, and assigning roles. These happen in parallel, not in a fixed order. Holding discharges and skipping triage work against surge capacity and safety.", "zh": "在大批伤员到达前的几分钟内，当班负责护士应在机构灾难预案和事件指挥体系内工作：启动预案，确认可用床位、人员和设备，将符合条件的稳定患者转出以腾出空间，并分派角色。这些措施并行开展，没有固定顺序。暂停出院或跳过分诊，会削弱扩容能力并危及安全。"}, "byChoice": [{"refId": "A", "en": "Activating the plan and joining incident command starts the coordinated response.", "zh": "启动预案并加入事件指挥体系，是协调应对的开始。"}, {"refId": "B", "en": "Knowing available beds, staff, supplies and equipment shows how much surge the unit can absorb.", "zh": "了解可用床位、人员、物资和设备，可判断科室能承受多大的扩容。"}, {"refId": "C", "en": "Moving stable clients who meet criteria frees space and staff for the casualties.", "zh": "将符合条件的稳定患者转出，可为伤员腾出空间和人手。"}, {"refId": "D", "en": "Clear role assignments let the team work in parallel when clients arrive.", "zh": "明确分工可让团队在伤者到达时并行工作。"}, {"refId": "G", "en": "Holding discharges keeps beds full when the unit needs to make room.", "zh": "暂停出院会使床位继续被占用，而科室此时需要腾出空间。"}, {"refId": "H", "en": "Disaster triage sorts clients by need; skipping it risks missing the most critical clients.", "zh": "灾难分诊按需要对伤者分类；跳过分诊可能遗漏最危重的患者。"}]},
    note: "Held-item #14 (ordering family), approved by Luke 2026-12-27; Astra Pro S28 Q34 recommended conversion. Other text is NEW WORDING by Claude; needs non-Claude review.",
  }),
  setValue({
    id: "gpt_fresh_2026_06_22_moc_08",
    path: ["testTakingStrategy"],
    before: {"en": "For disaster-response sequences, look for activation of the plan, resource assessment, role assignment, triage, and centralized communication.", "zh": "灾难应对排序题中，寻找启动预案、评估资源、分配角色、分诊以及集中沟通。"},
    after: {"en": "In a mass-casualty alert, choose actions that create capacity and coordination within the disaster plan; reject actions that bypass triage or block capacity.", "zh": "在大批伤员预警中，应选择能在灾难预案框架内增加容量和加强协调的措施；排除绕过分诊或占用容量的措施。"},
    note: "Held-item #14 (ordering family), approved by Luke 2026-12-27; Astra Pro S28 Q34 recommended conversion. Other text is NEW WORDING by Claude; needs non-Claude review.",
  }),
]);
