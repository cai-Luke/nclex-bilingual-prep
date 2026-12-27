// MAINT-2026-12-27-FB01-HELD-ORDER-S27 · held-item owner dispositions, batch 4c (ordering family: s27 Q20/Q32/Q27/Q8/Q18) (gemini-canonical)
// Preconditions from 604054b50c32ad17529adc5f7d6183faaca1160a
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gemini_jun05_b_or_seizure_29",
    path: ["itemType"],
    before: "ordered_response",
    after: "select_all",
    note: "Held-item #14 (ordering family), approved by Luke 2026-12-27; Astra Pro S27 Q27 owner design fragment: ordered_response -> select_all (Astra: prefer a multi-response first-aid question with plausible unsafe actions).",
  }),
  setValue({
    id: "gemini_jun05_b_or_seizure_29",
    path: ["stem"],
    before: {"en": "A client begins having a tonic-clonic seizure while sitting in a chair. Place the nurse's priority actions in the correct chronological order.", "zh": "一名坐在椅子上的患者开始发生强直-阵挛性癫痫发作。将护士的首要行动按正确的顺序排列。"},
    after: {"en": "A client begins having a tonic-clonic seizure while sitting in a chair. Which actions should the nurse take? Select all that apply.", "zh": "一名坐在椅子上的患者开始发生强直-阵挛性癫痫发作。护士应采取哪些措施？选择所有适用项。"},
    note: "Held-item #14 (ordering family), approved by Luke 2026-12-27; Astra Pro S27 Q27 owner design fragment: first sentence unchanged; question sentence new. Other text is NEW WORDING by Claude; needs non-Claude review.",
  }),
  setValue({
    id: "gemini_jun05_b_or_seizure_29",
    path: ["options"],
    before: [{"id": "B", "en": "Turn the client onto their side.", "zh": "协助患者侧卧。"}, {"id": "D", "en": "Loosen tight clothing around the client's neck.", "zh": "解开患者颈部过紧的衣领。"}, {"id": "A", "en": "Ease the client to the floor.", "zh": "协助患者平移到地板上。"}, {"id": "C", "en": "Clear the surrounding area of sharp objects.", "zh": "清除周围区域的尖锐物品。"}],
    after: [{"id": "E", "en": "Place a padded tongue blade between the client's teeth", "zh": "在患者上下牙之间放置包裹好的压舌板"}, {"id": "B", "en": "Gently turn the client onto one side when safe to do so.", "zh": "在安全可行时，轻柔地帮助患者侧卧。"}, {"id": "D", "en": "Loosen tight clothing around the client's neck.", "zh": "解开患者颈部过紧的衣领。"}, {"id": "F", "en": "Hold the client's arms and legs to stop the jerking movements", "zh": "按住患者的手臂和腿，以制止抽动"}, {"id": "A", "en": "If the client is at risk of falling, gently help the client down to the floor.", "zh": "若患者有跌落危险，轻轻扶住患者，使其缓慢躺到地面上。"}, {"id": "C", "en": "Move hard or sharp objects away from the client.", "zh": "将坚硬或尖锐的物品从患者身边移开。"}],
    note: "Held-item #14 (ordering family), approved by Luke 2026-12-27; Astra Pro S27 Q27 owner design fragment: A and B are Astra's exact fragments; D text unchanged; C reworded (was \"Clear the surrounding area of sharp objects\"); E and F are new unsafe distractors. Other text is NEW WORDING by Claude; needs non-Claude review.",
  }),
  setValue({
    id: "gemini_jun05_b_or_seizure_29",
    path: ["rationale"],
    before: {"correct": {"en": "First, prevent injury from falling by easing the client to the floor. Second, turn the client onto their side to maintain a clear airway and prevent aspiration. Third, clear the environment of hazards. Finally, loosen clothing to ease breathing.", "zh": "首先，通过协助患者降到地板上来防止跌倒受伤。第二，协助患者侧卧以保持气道通畅并防止误吸。第三，清除周围危险物品。最后，解开衣物以利于呼吸。"}, "byChoice": [{"refId": "A", "en": "Easing to the floor prevents mechanical injury from falling off the chair.", "zh": "协助躺到地上可防止从椅子上跌落导致的机械性损伤。"}, {"refId": "B", "en": "Side-lying (lateral) positioning prevents saliva or emesis from blocking the airway.", "zh": "侧卧位可防止唾液或呕吐物阻塞气道。"}, {"refId": "C", "en": "Clearing the space avoids head or limb trauma from flailing against obstacles.", "zh": "清理空间可避免因手脚挥舞撞击障碍物而造成头部或肢体外伤。"}, {"refId": "D", "en": "Loosening tight collars decreases pressure on the trachea and carotid sinus.", "zh": "解开过紧的领口可以减轻对气管和颈动脉窦的压力。"}]},
    after: {"correct": {"en": "Seizure first aid protects the client from injury and keeps the airway open; these actions are done as the situation allows, not in a fixed order. Lower the client gently to the floor if they could fall, move hard or sharp objects away, turn the client onto one side when it is safe, and loosen tight clothing at the neck. The nurse also times the seizure, watches breathing and calls for help as needed. Nothing is placed in the mouth, and movements are not restrained.", "zh": "癫痫发作的急救目的是防止患者受伤并保持气道通畅；这些措施视情况进行，没有固定顺序。若患者可能跌落，应轻轻扶其躺到地面上，移开坚硬或尖锐物品，在安全时协助患者侧卧，并松开颈部过紧的衣物。护士还应记录发作时间，观察呼吸，并按需呼叫帮助。不要往口中放任何东西，也不要约束其抽动。"}, "byChoice": [{"refId": "A", "en": "Lowering a client who could fall prevents injury from the fall.", "zh": "让可能跌落的患者躺到地面上，可防止跌倒受伤。"}, {"refId": "B", "en": "Side-lying helps saliva drain and keeps the airway clear.", "zh": "侧卧有助于唾液流出，保持气道通畅。"}, {"refId": "C", "en": "Removing hard or sharp objects prevents injury during the jerking phase.", "zh": "移开坚硬或尖锐物品，可防止抽动期间受伤。"}, {"refId": "D", "en": "Loosen restrictive clothing around the neck to help the client breathe.", "zh": "松开颈部过紧的衣物，以利于呼吸。"}, {"refId": "E", "en": "Objects in the mouth can break teeth, cause injury or block the airway; the client cannot swallow the tongue.", "zh": "口中放置物品可能导致牙齿断裂、受伤或阻塞气道；患者不会吞下舌头。"}, {"refId": "F", "en": "Restraining movements can cause injury and does not stop the seizure.", "zh": "约束抽动可能造成损伤，也无法终止发作。"}]},
    note: "Held-item #14 (ordering family), approved by Luke 2026-12-27; Astra Pro S27 Q27 owner design fragment: byChoice D is Astra's exact fragment. Other text is NEW WORDING by Claude; needs non-Claude review.",
  }),
  setValue({
    id: "gemini_jun05_b_or_seizure_29",
    path: ["testTakingStrategy"],
    before: {"en": "Safety first. Moving the client to a flat surface protects from falling, and lateral positioning secures the airway.", "zh": "安全第一。将患者移至平坦表面可防跌落，侧卧位可保障气道安全。"},
    after: {"en": "For seizure first aid, choose actions that protect from injury and support breathing; rule out anything placed in the mouth or used to restrain movement.", "zh": "癫痫发作急救应选择防止受伤和支持呼吸的措施；排除往口中放置物品或约束抽动的做法。"},
    note: "Held-item #14 (ordering family), approved by Luke 2026-12-27; Astra Pro S27 Q27 owner design fragment. Other text is NEW WORDING by Claude; needs non-Claude review.",
  }),
  setValue({
    id: "gemini_d5_05",
    path: ["itemType"],
    before: "ordered_response",
    after: "multiple_choice",
    note: "Held-item #14 (ordering family), approved by Luke 2026-12-27; Astra Pro S27 Q18 owner design fragment: ordered_response -> single best answer (\"a safety-and-reporting action question\").",
  }),
  setValue({
    id: "gemini_d5_05",
    path: ["stem"],
    before: {"en": "A nurse discovers that a colleague is consistently failing to document controlled substance administration accurately. Arrange the steps the nurse should take in the correct order to fulfill the role of advocate and ensure client safety.", "zh": "护士发现一位同事始终未能准确记录受控物质的给药情况。请按正确顺序排列护士应采取的步骤，以履行倡导者的角色并确保患者安全。"},
    after: {"en": "A nurse discovers that a colleague is consistently failing to document controlled substance administration accurately. Which action should the nurse take?", "zh": "护士发现一位同事始终未能准确记录受控物质的给药情况。护士应采取哪项措施？"},
    note: "Held-item #14 (ordering family), approved by Luke 2026-12-27; Astra Pro S27 Q18 owner design fragment: first sentence unchanged; question sentence new. Other text is NEW WORDING by Claude; needs non-Claude review.",
  }),
  setValue({
    id: "gemini_d5_05",
    path: ["options"],
    before: [{"id": "D", "en": "Follow the facility's formal whistleblowing policy or chain of command if the issue persists.", "zh": "如果问题仍然存在，请遵循机构的正式举报政策或指挥系统。"}, {"id": "C", "en": "Ensure immediate client safety by checking the clients who received care from the colleague.", "zh": "通过检查接受过该同事护理的患者，确保患者的即时安全。"}, {"id": "A", "en": "Report the observations to the nurse manager or supervisor.", "zh": "将观察到的情况报告给护士长或主管。"}, {"id": "B", "en": "Gather and objectively document the specific instances of inconsistent record-keeping.", "zh": "收集并客观记录记录不一致的具体实例。"}],
    after: [{"id": "B", "en": "Keep checking the colleague's records for several more weeks to build a case before reporting", "zh": "再持续检查该同事的记录数周，收集证据后再报告"}, {"id": "D", "en": "Note in each affected client's medical record that the colleague may be diverting medication", "zh": "在每位相关患者的病历中注明该同事可能挪用药物"}, {"id": "A", "en": "Make sure affected clients' pain is assessed and managed, and promptly report the specific discrepancies to the nurse manager or supervisor", "zh": "确保相关患者的疼痛得到评估和处理，并及时将具体差异报告给护士长或主管"}, {"id": "C", "en": "Talk privately with the colleague and give them a chance to correct the records before involving anyone else", "zh": "私下与该同事谈话，在告知他人之前给其改正记录的机会"}],
    note: "Held-item #14 (ordering family), approved by Luke 2026-12-27; Astra Pro S27 Q18 owner design fragment: option A combines the protect-patients and prompt-report concepts of Astra's rationale. Other text is NEW WORDING by Claude; needs non-Claude review.",
  }),
  setValue({
    id: "gemini_d5_05",
    path: ["correct"],
    before: ["C", "B", "A", "D"],
    after: ["A"],
    note: "Held-item #14 (ordering family), approved by Luke 2026-12-27; Astra Pro S27 Q18 owner design fragment: key A.",
  }),
  setValue({
    id: "gemini_d5_05",
    path: ["rationale"],
    before: {"correct": {"en": "The nurse's first priority is always client safety. After ensuring the clients are safe, the nurse should gather objective data before reporting to a supervisor. If the supervisor does not act or the situation requires further escalation, the chain of command or whistleblowing policies are followed.", "zh": "护士的首要任务始终是患者安全。在确保患者安全后，护士应在向主管报告 之前收集客观数据。如果主管不采取行动或情况需要进一步升级，则遵循指挥系统或举报政策。"}, "byChoice": [{"refId": "A", "en": "Reporting to the manager follows the gathering of objective evidence.", "zh": "在收集客观证据后向经理报告。"}, {"refId": "B", "en": "Objective data collection provides the necessary evidence for reporting.", "zh": "客观数据收集为报告提供了必要的证据。"}, {"refId": "C", "en": "Immediate client safety is the absolute first priority in any clinical situation.", "zh": "在任何临床情况下，即时的患者安全都是绝对的首要任务。"}, {"refId": "D", "en": "Formal whistleblowing is the final step if initial reporting does not resolve the issue.", "zh": "如果初步报告未能解决问题，正式举报是最后一步。"}]},
    after: {"correct": {"en": "Protect affected patients, promptly report the observed discrepancies to the appropriate supervisor and record objective facts through the designated process. Do not delay a safety report to investigate alone. Follow any additional reporting obligations that apply.", "zh": "应保护相关患者，及时向相应主管报告发现的差异，并按规定客观记录事实。不要为自行调查而延误安全报告。还应遵守其他适用的报告要求。"}, "byChoice": [{"refId": "A", "en": "Client safety comes first, and the specific discrepancies go to the supervisor promptly so the facility can act.", "zh": "患者安全优先；应及时将具体差异报告给主管，以便机构采取措施。"}, {"refId": "B", "en": "Waiting to build a case delays a safety report; the nurse reports what was observed and does not investigate alone.", "zh": "为收集证据而等待会延误安全报告；护士应报告所观察到的情况，而不是自行调查。"}, {"refId": "C", "en": "Handling it privately can leave clients at risk and does not meet the duty to report controlled-substance discrepancies.", "zh": "私下处理可能使患者继续面临风险，也不符合报告受控物质记录差异的职责。"}, {"refId": "D", "en": "A concern is not proof of diversion, and the medical record is not the place to report a colleague.", "zh": "怀疑并不等于证实挪用，且病历不是报告同事问题的地方。"}]},
    note: "Held-item #14 (ordering family), approved by Luke 2026-12-27; Astra Pro S27 Q18 owner design fragment: rationale.correct is Astra's exact EN/ZH; feedback new. Other text is NEW WORDING by Claude; needs non-Claude review.",
  }),
  setValue({
    id: "gemini_d5_05",
    path: ["testTakingStrategy"],
    before: {"en": "Safety first! Always prioritize the client's immediate physical well-being. Then move towards objective documentation and reporting.", "zh": "安全第一！始终优先考虑患者的即时身体健康。然后转向客观记录和报告。"},
    after: {"en": "With possible controlled-substance problems, protect clients and report promptly through the facility's process; reject options that delay, hide or publicize the concern.", "zh": "遇到可能的受控物质问题时，应保护患者并通过机构流程及时报告；排除延误、隐瞒或公开散布疑虑的选项。"},
    note: "Held-item #14 (ordering family), approved by Luke 2026-12-27; Astra Pro S27 Q18 owner design fragment. Other text is NEW WORDING by Claude; needs non-Claude review.",
  }),
]);
