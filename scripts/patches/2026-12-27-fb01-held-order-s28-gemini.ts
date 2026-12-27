// MAINT-2026-12-27-FB01-HELD-ORDER-S28 · held-item owner dispositions, batch 4b (ordering family: s28 Q45/Q34/Q28) (gemini-canonical)
// Preconditions from 604054b50c32ad17529adc5f7d6183faaca1160a
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gemini_d5_02",
    path: ["itemType"],
    before: "ordered_response",
    after: "select_all",
    note: "Held-item #14 (ordering family), approved by Luke 2026-12-27; Astra Pro S28 Q28 preferred redesign (readiness assessment): ordered_response -> select_all.",
  }),
  setValue({
    id: "gemini_d5_02",
    path: ["stem"],
    before: {"en": "A nurse is preparing to transfer a client to a long-term care facility. Arrange the following actions in the correct order to ensure a safe and effective continuity of care.", "zh": "护士正准备将一名患者转运至长期护理机构。请按正确顺序排列以下操作，以确保安全且有效的护理连续性。"},
    after: {"en": "Before transferring a client to a long-term care facility, which actions should the nurse verify have been completed to support continuity of care? Select all that apply.", "zh": "将患者转往长期护理机构前，护士应确认哪些措施已经完成，以保障护理的连续性？选择所有适用项。"},
    note: "Held-item #14 (ordering family), approved by Luke 2026-12-27; Astra Pro S28 Q28 preferred redesign (readiness assessment): stem, Astra exact EN/ZH plus \"Select all that apply.\"",
  }),
  setValue({
    id: "gemini_d5_02",
    path: ["options"],
    before: [{"id": "C", "en": "Complete the discharge summary and ensure all necessary documentation is organized.", "zh": "完成出院摘要并确保转院所需的全部病历资料已整理妥当。"}, {"id": "D", "en": "Reconcile the client's medications and provide a complete list to the facility.", "zh": "核对患者的药物，并向机构提供完整的清单。"}, {"id": "A", "en": "Confirm that the receiving facility has an available bed and is ready for the client.", "zh": "确认接收机构有空床位并已为患者做好准备。"}, {"id": "B", "en": "Communicate a summary of the client's current status and care needs to the receiving nurse.", "zh": "向接收护士传达患者当前状态和护理需求的摘要。"}],
    after: [{"id": "C", "en": "The discharge summary is complete and all necessary documentation is organized", "zh": "出院摘要已完成，转院所需的全部病历资料已整理妥当"}, {"id": "F", "en": "The admission home-medication list has been sent as the current medication list", "zh": "已将入院时的居家用药清单作为当前用药清单发送"}, {"id": "D", "en": "The client's medications have been reconciled", "zh": "已完成患者的用药核对"}, {"id": "A", "en": "The receiving facility has confirmed an available bed and is ready for the client", "zh": "接收机构已确认有空床位，并已为患者做好准备"}, {"id": "B", "en": "A summary of the client's current status and care needs has been given to the receiving nurse", "zh": "已向接收护士交接患者当前状态和护理需求的摘要"}, {"id": "E", "en": "The reconciled medication list has been sent to the receiving facility", "zh": "已将核对后的用药清单发送给接收机构"}],
    note: "Held-item #14 (ordering family), approved by Luke 2026-12-27; Astra Pro S28 Q28 preferred redesign (readiness assessment): A, B, C keep their meaning, reworded as completed states to fit the stem; D split by Astra's finding (reconcile vs send) into D and E; distractor F new (one distractor, to fit the 5-6 option limit). Other text is NEW WORDING by Claude; needs non-Claude review.",
  }),
  setValue({
    id: "gemini_d5_02",
    path: ["correct"],
    before: ["A", "D", "C", "B"],
    after: ["A", "B", "C", "D", "E"],
    note: "Held-item #14 (ordering family), approved by Luke 2026-12-27; Astra Pro S28 Q28 preferred redesign (readiness assessment): key A,B,C,D,E.",
  }),
  setValue({
    id: "gemini_d5_02",
    path: ["rationale"],
    before: {"correct": {"en": "A safe transfer begins by confirming that the receiving facility is ready for the client. The nurse then reconciles medications, completes and organizes the transfer documentation, and gives the final nurse-to-nurse handoff report.", "zh": "安全转运首先要确认接收机构已为患者做好准备。随后护士核对药物，完成并整理转运文件，最后进行护士之间的交接报告。"}, "byChoice": [{"refId": "A", "en": "Confirming bed availability and facility readiness comes first so the client is not discharged to an unprepared setting.", "zh": "首先确认床位可用性和机构准备情况，避免将患者转出到尚未准备好的环境。"}, {"refId": "B", "en": "Communication with the receiving nurse is the final step in the transfer process.", "zh": "与接收护士的沟通是转运过程的最后一步。"}, {"refId": "C", "en": "Documentation is completed after the destination is confirmed and medication reconciliation is current.", "zh": "在确认接收目的地并完成最新药物核对后，再完成相关文件。"}, {"refId": "D", "en": "Medication reconciliation is a critical early step to ensure safety during transition.", "zh": "药物核对是确保过渡期间安全的关键早期步骤。"}]},
    after: {"correct": {"en": "A safe transfer needs a receiving facility that is ready, organized documentation, medications that have been reconciled, the reconciled list sent with the client, and a handoff of current status and care needs. These steps overlap; the one true dependency is that the medication list is reconciled before it is sent. An outdated home list breaks continuity of care.", "zh": "安全转院需要：接收机构已做好准备，病历资料已整理，用药已核对，核对后的清单随患者一并发送，并就当前状况和护理需求完成交接。这些步骤相互交叉；唯一真正的先后关系是：用药清单须先核对再发送。使用过时的居家用药清单会破坏护理的连续性。"}, "byChoice": [{"refId": "A", "en": "The receiving facility must be ready for the client before the transfer happens.", "zh": "转院前，接收机构必须已为患者做好准备。"}, {"refId": "B", "en": "A handoff to the receiving nurse passes on current status and care needs.", "zh": "向接收护士交接可传递患者当前状况和护理需求。"}, {"refId": "C", "en": "Organized documentation gives the receiving team the information it needs.", "zh": "整理好的病历资料可为接收团队提供所需信息。"}, {"refId": "D", "en": "Reconciliation resolves differences between home, hospital and discharge medications.", "zh": "用药核对可解决居家、住院和出院用药之间的差异。"}, {"refId": "E", "en": "The receiving facility needs the reconciled list, not an earlier version.", "zh": "接收机构需要的是核对后的清单，而不是早期版本。"}, {"refId": "F", "en": "The admission list may not reflect changes made during the hospital stay, so it is not a safe current list.", "zh": "入院清单可能未反映住院期间的用药调整，因此不能作为安全的当前清单。"}]},
    note: "Held-item #14 (ordering family), approved by Luke 2026-12-27; Astra Pro S28 Q28 preferred redesign (readiness assessment). Other text is NEW WORDING by Claude; needs non-Claude review.",
  }),
  setValue({
    id: "gemini_d5_02",
    path: ["testTakingStrategy"],
    before: {"en": "Think of the process from destination readiness to final communication: confirm, reconcile, document, report.", "zh": "按照从接收方准备情况到最终沟通的流程思考：确认、核对药物、整理文件、报告。"},
    after: {"en": "For transfers, check readiness on both ends: the receiving site, the information that travels with the client, and a reconciled medication list.", "zh": "对于转院，要检查两端的准备情况：接收机构、随患者转交的信息，以及经过核对的用药清单。"},
    note: "Held-item #14 (ordering family), approved by Luke 2026-12-27; Astra Pro S28 Q28 preferred redesign (readiness assessment). Other text is NEW WORDING by Claude; needs non-Claude review.",
  }),
]);
