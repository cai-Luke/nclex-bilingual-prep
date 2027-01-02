// MAINT-2027-01-02-FB01-S32-CONVERT · shard 32 format conversions (gpt-canonical)
// Preconditions from dec70ef
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gpt_deepen_2026_06_22_b_pharm_03",
    path: ["itemType"],
    before: "ordered_response",
    after: "multiple_choice",
    note: "S32 Q4 (C2): owner approved not scoring exact order. Stem is the independent reviewer text; options, feedback and rationale are NEW CLAUDE WORDING.",
  }),
  setValue({
    id: "gpt_deepen_2026_06_22_b_pharm_03",
    path: ["stem"],
    before: {"en": "The nurse is preparing to administer digoxin 0.125 mg PO. The medication safety protocol states: before each dose, measure the apical pulse for 1 full minute and review the current potassium; hold digoxin for apical pulse less than 60/min or potassium less than 3.5 mEq/L; if held, assess for toxicity symptoms and notify the prescriber with the held-dose reason. The client's apical pulse is 56/min, potassium is 3.2 mEq/L, and the client reports nausea and yellow halos. Place the nursing actions in order.", "zh": "护士准备给予地高辛 0.125 mg 口服。用药安全流程规定：每次给药前测量心尖脉 1 整分钟并查看当前血钾；若心尖脉低于 60 次/分或血钾低于 3.5 mEq/L，应暂停地高辛；若暂停给药，需评估中毒症状，并将暂停原因报告开方者。患者心尖脉 56 次/分，血钾 3.2 mEq/L，并诉恶心和看见黄色光圈。请按顺序排列护理措施。"},
    after: {"en": "The scheduled dose is digoxin 0.125 mg PO. The order directs the nurse to withhold it for an apical pulse below 60/min or potassium below 3.5 mEq/L. The apical pulse counted for one full minute is 56/min, potassium is 3.2 mEq/L and the client reports nausea and yellow halos. Which response is appropriate now?", "zh": "患者计划口服地高辛 0.125 mg。医嘱规定，心尖脉低于 60 次/分或血钾低于 3.5 mEq/L 时暂停本次给药。护士测量心尖脉整整 1 分钟，结果为 56 次/分，血钾为 3.2 mEq/L，患者诉恶心并看见黄色光圈。此时应如何处理？"},
    note: "S32 Q4 (C2): owner approved not scoring exact order. Stem is the independent reviewer text; options, feedback and rationale are NEW CLAUDE WORDING.",
  }),
  setValue({
    id: "gpt_deepen_2026_06_22_b_pharm_03",
    path: ["options"],
    before: [{"id": "E", "en": "Notify the prescriber with the apical pulse, potassium, symptoms, and held-dose status.", "zh": "向开方者报告心尖脉、血钾、症状以及已暂停给药的情况。"}, {"id": "D", "en": "Assess for digoxin-toxicity symptoms such as nausea, visual changes, and worsening bradycardia.", "zh": "评估地高辛中毒症状，如恶心、视觉改变和心动过缓加重。"}, {"id": "B", "en": "Review the current potassium result before giving the dose.", "zh": "给药前查看当前血钾结果。"}, {"id": "A", "en": "Measure the apical pulse for 1 full minute and compare it with the hold parameter.", "zh": "测量心尖脉 1 整分钟，并与暂停给药参数比较。"}, {"id": "C", "en": "Hold the scheduled digoxin dose.", "zh": "暂停本次地高辛。"}],
    after: [{"id": "B", "en": "Withhold the dose, recheck the apical pulse in 1 hour and give the dose if the pulse is 60/min or higher.", "zh": "暂停给药，1 小时后复测心尖脉，若达到 60 次/分或以上则给药。"}, {"id": "D", "en": "Give the dose with food to ease the nausea and ask the laboratory to repeat the potassium level.", "zh": "让患者随餐服药以减轻恶心，并请检验科复查血钾。"}, {"id": "A", "en": "Withhold the dose, assess for other signs of toxicity and notify the prescriber now with the findings.", "zh": "暂停给药，评估有无其他中毒表现，并立即将这些情况报告开方者。"}, {"id": "C", "en": "Withhold the dose, document the findings and report them to the prescriber at the next scheduled rounds.", "zh": "暂停给药，记录这些情况，待下次例行查房时再报告开方者。"}],
    note: "S32 Q4 (C2): owner approved not scoring exact order. Stem is the independent reviewer text; options, feedback and rationale are NEW CLAUDE WORDING.",
  }),
  setValue({
    id: "gpt_deepen_2026_06_22_b_pharm_03",
    path: ["correct"],
    before: ["A", "B", "C", "D", "E"],
    after: ["A"],
    note: "S32 Q4 (C2): owner approved not scoring exact order. Stem is the independent reviewer text; options, feedback and rationale are NEW CLAUDE WORDING.",
  }),
  setValue({
    id: "gpt_deepen_2026_06_22_b_pharm_03",
    path: ["rationale"],
    before: {"correct": {"en": "The protocol requires both pre-dose checks before administration. The apical pulse and potassium each meet a hold condition, so the nurse withholds digoxin. Toxicity assessment then supplies clinically important data for the notification.", "zh": "流程要求给药前完成两项检查。心尖脉和血钾都达到暂停条件，因此护士应暂停地高辛。随后评估中毒症状，为报告提供关键临床资料。"}, "byChoice": [{"refId": "E", "en": "Notification is most complete after the nurse has the vital sign, lab value, toxicity assessment, and medication action.", "zh": "护士掌握生命体征、化验值、中毒评估和用药处理后，再通知开方者最完整。"}, {"refId": "B", "en": "Potassium is checked before the dose because hypokalemia increases digoxin-toxicity risk and is a stated hold parameter.", "zh": "给药前需查看血钾，因为低钾会增加地高辛中毒风险，也是题干规定的暂停条件。"}, {"refId": "D", "en": "Toxicity assessment follows the hold and clarifies whether nausea and visual changes are part of digoxin toxicity.", "zh": "暂停给药后评估中毒症状，可判断恶心和视觉改变是否属于地高辛中毒表现。"}, {"refId": "C", "en": "The dose is held because the apical pulse is below 60/min and potassium is below 3.5 mEq/L.", "zh": "应暂停给药，因为心尖脉低于 60 次/分且血钾低于 3.5 mEq/L。"}, {"refId": "A", "en": "Apical pulse for a full minute is the first required pre-dose assessment for digoxin.", "zh": "测量 1 整分钟心尖脉是地高辛给药前首先需要完成的评估。"}]},
    after: {"correct": {"en": "The pulse and the potassium each meet a hold parameter, so the dose is withheld. Nausea and yellow halos can be signs of digoxin toxicity, and hypokalemia increases that risk. Assess the client further and notify the prescriber promptly with the pulse, potassium, symptoms and held dose. Assessment should not delay that report.", "zh": "心尖脉和血钾均达到暂停给药的条件，因此应暂停本次给药。恶心和看见黄色光圈可能是地高辛中毒的表现，低钾血症会增加中毒风险。应进一步评估患者，并尽快向开方者报告心尖脉、血钾、症状和已暂停给药的情况。评估不应延误报告。"}, "byChoice": [{"refId": "A", "en": "Both hold parameters are met and the client has possible toxicity symptoms, so the prescriber needs this information now.", "zh": "两项暂停条件均已达到，且患者有可能的中毒症状，开方者需要立即了解这些情况。"}, {"refId": "B", "en": "A later pulse of 60/min or higher would not correct the low potassium or explain the nausea and visual symptoms.", "zh": "即使稍后心尖脉达到 60 次/分或以上，血钾仍然偏低，恶心和视觉症状的原因也未查明。"}, {"refId": "C", "en": "Withholding the dose is correct, but possible digoxin toxicity with hypokalemia should not wait for scheduled rounds.", "zh": "暂停给药是正确的，但可能的地高辛中毒合并低钾血症不应等到例行查房时才报告。"}, {"refId": "D", "en": "The order says to withhold the dose. More digoxin could worsen toxicity, and food does not address the cause of the symptoms.", "zh": "医嘱要求此时暂停给药。继续给予地高辛可能加重中毒，随餐服药也不能解决症状的原因。"}]},
    note: "S32 Q4 (C2): owner approved not scoring exact order. Stem is the independent reviewer text; options, feedback and rationale are NEW CLAUDE WORDING.",
  }),
  setValue({
    id: "gpt_deepen_2026_06_22_b_pharm_03",
    path: ["testTakingStrategy"],
    before: {"en": "For pre-dose safety items, identify the parameters the nurse must check before administration, then apply the stated hold rule before escalating.", "zh": "遇到给药前安全题，先找护士给药前必须检查的参数，再按题干给出的暂停规则处理，最后再升级报告。"},
    after: {"en": "Compare each finding with its hold parameter, then ask whether the symptoms make the report urgent.", "zh": "将每项结果与相应的暂停条件比较，再判断患者的症状是否需要立即报告。"},
    note: "S32 Q4 (C2): owner approved not scoring exact order. Stem is the independent reviewer text; options, feedback and rationale are NEW CLAUDE WORDING.",
  }),
  setValue({
    id: "gpt_deepen_2026_06_22_b_moc1_07",
    path: ["itemType"],
    before: "ordered_response",
    after: "select_all",
    note: "S32 Q53 (C2): owner approved not scoring exact order. Stem is the independent reviewer text plus the select-all line; options, feedback and rationale are NEW CLAUDE WORDING.",
  }),
  setValue({
    id: "gpt_deepen_2026_06_22_b_moc1_07",
    path: ["stem"],
    before: {"en": "An alert, oriented client with a current DNR order is scheduled for urgent surgery in 2 hours. The facility perioperative policy states: DNR orders are not automatically suspended for surgery. Before transport, the nurse must verify the active directive with the client, notify the surgeon/anesthesia team that a required reconsideration discussion is needed, confirm that the resulting perioperative code-status plan is documented as an order, communicate the plan in handoff, and ensure the EHR/wristband/documents match the agreed plan. Place the nurse's actions in the correct order.", "zh": "一名清醒、定向正常且有当前 DNR 医嘱的患者计划 2 小时后接受紧急手术。机构围手术期政策规定：DNR 医嘱不会因手术自动暂停。转运前，护士必须与患者核实有效预立指示，通知外科/麻醉团队需要进行“重新考虑”讨论，确认讨论后的围手术期抢救状态计划已作为医嘱记录，交接时沟通该计划，并确保电子病历、腕带和随行文件与约定计划一致。请将护士的行动按正确顺序排列。"},
    after: {"en": "An alert adult who can make decisions has an active DNR order and is scheduled for urgent surgery in two hours. The perioperative resuscitation plan has not been discussed. The facility requires an order documenting the agreed plan before transport. Which actions should the nurse take? Select all that apply.", "zh": "一名清醒且具有决策能力的成人已有有效的不实施心肺复苏（DNR）医嘱，计划于 2 小时后接受紧急手术。团队尚未与患者讨论围手术期的复苏计划。机构要求转运前以医嘱记录商定的计划。护士应采取哪些措施？选择所有适用项。"},
    note: "S32 Q53 (C2): owner approved not scoring exact order. Stem is the independent reviewer text plus the select-all line; options, feedback and rationale are NEW CLAUDE WORDING.",
  }),
  setValue({
    id: "gpt_deepen_2026_06_22_b_moc1_07",
    path: ["options"],
    before: [{"id": "A", "en": "Communicate the perioperative code-status plan and location of documents during the pre-op handoff", "zh": "术前交接时沟通围手术期抢救状态计划和文件位置"}, {"id": "E", "en": "Confirm that the agreed perioperative code-status plan is entered as a provider order/documentation", "zh": "确认约定的围手术期抢救状态计划已作为医嘱/记录录入"}, {"id": "D", "en": "Notify the surgeon and anesthesia team that required reconsideration is needed because DNR is not automatically suspended", "zh": "通知外科和麻醉团队：因 DNR 不会自动暂停，需要进行重新考虑讨论"}, {"id": "C", "en": "Ensure the EHR status, wristband, and documents sent with the client match the agreed plan before transport", "zh": "转运前确保电子病历状态、腕带和随行文件与约定计划一致"}, {"id": "B", "en": "Verify the active DNR/directive with the alert client and ask whether the client's wishes remain unchanged", "zh": "与清醒患者核实有效 DNR/预立指示，并询问其意愿是否仍未改变"}],
    after: [{"id": "F", "en": "Explain to the client that the DNR order is suspended automatically when anesthesia begins.", "zh": "向患者说明，麻醉开始后 DNR 医嘱会自动暂停。"}, {"id": "B", "en": "Ask the client about current wishes for resuscitation during and after surgery.", "zh": "询问患者目前对术中和术后复苏的意愿。"}, {"id": "E", "en": "Confirm before transport that the agreed plan has been entered as an order.", "zh": "转运前确认商定的计划已录入为医嘱。"}, {"id": "G", "en": "Ask the client to revoke the DNR order so that the surgery can go ahead.", "zh": "请患者撤销 DNR 医嘱，以便手术能够进行。"}, {"id": "D", "en": "Notify the surgeon and anesthesia team now that the plan still needs to be discussed with the client.", "zh": "立即告知外科医生和麻醉团队，仍需与患者讨论该计划。"}, {"id": "A", "en": "Include the agreed plan in the handoff to the perioperative team.", "zh": "向围手术期团队交接时说明商定的计划。"}],
    note: "S32 Q53 (C2): owner approved not scoring exact order. Stem is the independent reviewer text plus the select-all line; options, feedback and rationale are NEW CLAUDE WORDING.",
  }),
  setValue({
    id: "gpt_deepen_2026_06_22_b_moc1_07",
    path: ["correct"],
    before: ["B", "D", "E", "A", "C"],
    after: ["A", "B", "D", "E"],
    note: "S32 Q53 (C2): owner approved not scoring exact order. Stem is the independent reviewer text plus the select-all line; options, feedback and rationale are NEW CLAUDE WORDING.",
  }),
  setValue({
    id: "gpt_deepen_2026_06_22_b_moc1_07",
    path: ["rationale"],
    before: {"correct": {"en": "Because the client is alert and the policy prohibits automatic suspension, the nurse first verifies the client's current wishes. The surgeon/anesthesia team must then complete the required reconsideration discussion. The resulting plan must be documented as an order before handoff, and identifiers/documents must match before transport.", "zh": "由于患者清醒且政策禁止自动暂停 DNR，护士先核实患者当前意愿。随后外科/麻醉团队必须完成重新考虑讨论。讨论后的计划必须先作为医嘱记录，再进行交接；转运前标识和文件必须一致。"}, "byChoice": [{"refId": "A", "en": "Handoff comes after the plan has been documented; otherwise the receiving team may get an unverified plan.", "zh": "交接应在计划已记录后进行；否则接收团队可能得到未经确认的计划。"}, {"refId": "C", "en": "This is last before transport because final identifiers and documents must reflect the completed, communicated plan.", "zh": "这是转运前最后一步，因为最终标识和文件必须反映已完成并已沟通的计划。"}, {"refId": "E", "en": "Documentation of the agreed plan is needed before handoff and transport so staff have an actionable order.", "zh": "在交接和转运前需要记录约定计划，使工作人员有可执行医嘱。"}, {"refId": "D", "en": "This follows client verification and triggers the required surgeon/anesthesia reconsideration discussion.", "zh": "这一步在核实患者意愿后进行，并启动外科/麻醉的重新考虑讨论。"}, {"refId": "B", "en": "This is first because the alert client's current wishes guide the perioperative reconsideration process.", "zh": "这是第一步，因为清醒患者的当前意愿决定围手术期重新考虑流程。"}]},
    after: {"correct": {"en": "A DNR order is neither ignored nor suspended automatically for surgery. The client, surgeon and anesthesia team need to reconsider it together as early as practical. They may keep, modify or temporarily suspend its limits. The nurse clarifies the client's wishes, alerts the team, confirms that the agreed plan is ordered before transport and communicates it in handoff. Some of these steps may overlap.", "zh": "手术时既不能忽视 DNR 医嘱，也不会自动暂停该医嘱。患者、外科医生和麻醉团队应尽早共同重新讨论，可以维持、修改或暂时中止其中的限制。护士应了解患者的意愿，通知团队，确认转运前已将商定的计划录入为医嘱，并在交接时说明。其中一些步骤可以同时进行。"}, "byChoice": [{"refId": "A", "en": "The receiving team needs the agreed plan to act on the client's decisions during and after surgery.", "zh": "接收团队需要了解商定的计划，才能在术中和术后按照患者的决定采取行动。"}, {"refId": "B", "en": "The client can make decisions, so current wishes guide the discussion.", "zh": "患者具有决策能力，其目前的意愿是讨论的依据。"}, {"refId": "D", "en": "The responsible physicians must discuss the plan with the client. With surgery in two hours, notify them promptly.", "zh": "负责的医生必须与患者讨论该计划。距手术仅 2 小时，应尽快通知他们。"}, {"refId": "E", "en": "The facility requires the agreed plan to be documented as an order before transport.", "zh": "机构要求转运前以医嘱记录商定的计划。"}, {"refId": "F", "en": "Anesthesia does not suspend a DNR order automatically. Any change follows a discussion with the client.", "zh": "麻醉不会使 DNR 医嘱自动暂停。任何更改都应在与患者讨论后作出。"}, {"refId": "G", "en": "Having surgery does not require the client to give up the DNR order. Pressing for this undermines the client's right to decide.", "zh": "接受手术并不要求患者放弃 DNR 医嘱。施压要求撤销会损害患者的自主决定权。"}]},
    note: "S32 Q53 (C2): owner approved not scoring exact order. Stem is the independent reviewer text plus the select-all line; options, feedback and rationale are NEW CLAUDE WORDING.",
  }),
  setValue({
    id: "gpt_deepen_2026_06_22_b_moc1_07",
    path: ["testTakingStrategy"],
    before: {"en": "For perioperative DNR questions, reject automatic suspension. Look for verification of the client's wishes, team discussion, documented order, handoff, then matching identifiers.", "zh": "遇到围手术期 DNR 题，排除“自动暂停”。寻找顺序：核实患者意愿、团队讨论、记录医嘱、交接、再核对标识一致。"},
    after: {"en": "Look for actions that bring the client's wishes into a team discussion and carry the agreed plan forward. Reject automatic suspension.", "zh": "选择能让团队讨论患者意愿并落实商定计划的措施。排除自动暂停 DNR 医嘱的说法。"},
    note: "S32 Q53 (C2): owner approved not scoring exact order. Stem is the independent reviewer text plus the select-all line; options, feedback and rationale are NEW CLAUDE WORDING.",
  }),
]);
