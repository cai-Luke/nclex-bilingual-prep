// MAINT-2026-12-22-FB01-W14-S18-REDESIGN · fb01-w14-gagent-s18 redesigns (gpt-canonical)
// Preconditions from 6a497467a329f6b85a0860637275355ed4c0f3f7
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gpt_deepen_2026_06_22_esc_10",
    path: ["itemType"],
    before: "ordered_response",
    after: "select_all",
    note: "s18 Q6 REDESIGN (Workasaurus adjudication 2026-12-22; Luke scope 20:58Z): stem policy list copied the keyed sequence; ordered_response → select_all of safe actions; DNR does not stop other care. Source: AMA Code 5.4.",
  }),
  setValue({
    id: "gpt_deepen_2026_06_22_esc_10",
    path: ["stem"],
    before: {"en": "A hospitalized client with decision-making capacity tells the nurse, 'I want to change my code status from full code to DNR.' The current chart still lists full code. Facility policy states: assess immediate safety and capacity cues, notify the provider, ensure the provider discusses and writes the appropriate order if indicated, update the care team after the order is entered, and document the client's statement and notifications. Place the actions in order.", "zh": "一名住院且有决策能力的患者告诉护士：“我想把抢救状态从全力抢救改为 DNR。”当前病历仍显示全力抢救。机构政策规定：评估即时安全和决策能力线索；通知医师；确保医师沟通并在适当时开立相应医嘱；医嘱录入后更新照护团队；记录患者陈述和通知情况。请按顺序排列措施。"},
    after: {"en": "A hospitalized client with decision-making capacity tells the nurse, 'I want to change my code status from full code to DNR.' The chart currently lists full code. Which actions should the nurse take? Select all that apply.", "zh": "一名住院且有决策能力的患者告诉护士：“我想把抢救状态从全力抢救改为 DNR。”病历目前显示为全力抢救。护士应采取哪些措施？选择所有适用项。"},
    note: "s18 Q6 REDESIGN (Workasaurus adjudication 2026-12-22; Luke scope 20:58Z): stem policy list copied the keyed sequence; ordered_response → select_all of safe actions; DNR does not stop other care. Source: AMA Code 5.4.",
  }),
  setValue({
    id: "gpt_deepen_2026_06_22_esc_10",
    path: ["options"],
    before: [{"id": "E", "en": "Document the client's statement and notifications.", "zh": "记录患者陈述和通知情况。"}, {"id": "A", "en": "Assess immediate safety and decision-making capacity cues.", "zh": "评估即时安全和决策能力线索。"}, {"id": "D", "en": "Update the care team after the new order appears in the chart.", "zh": "新医嘱出现在病历后更新照护团队。"}, {"id": "B", "en": "Notify the provider of the client's request.", "zh": "将患者请求通知医师。"}, {"id": "C", "en": "Ensure the provider discussion occurs and the code-status order is entered if indicated.", "zh": "确保医师完成沟通，并在适当时录入抢救状态医嘱。"}],
    after: [{"id": "D", "en": "Change the code status in the chart to DNR because the client has capacity.", "zh": "因患者有决策能力，直接在病历中将抢救状态改为 DNR。"}, {"id": "A", "en": "Notify the provider promptly so the provider can discuss the request with the client and enter an order if appropriate.", "zh": "及时通知医师，以便医师与患者沟通该请求，并在适当时开立医嘱。"}, {"id": "E", "en": "Stop scheduled medications and routine monitoring because the client no longer wants aggressive care.", "zh": "因患者不再希望积极治疗，停止按时用药和常规监测。"}, {"id": "B", "en": "Document the client's statement and the provider notification.", "zh": "记录患者陈述及通知医师的情况。"}, {"id": "F", "en": "Tell the client the request cannot proceed until the family agrees.", "zh": "告知患者须经家属同意后才能处理该请求。"}, {"id": "C", "en": "Continue full-code status until a DNR order is entered.", "zh": "在 DNR 医嘱录入前，继续执行全力抢救状态。"}],
    note: "s18 Q6 REDESIGN (Workasaurus adjudication 2026-12-22; Luke scope 20:58Z): stem policy list copied the keyed sequence; ordered_response → select_all of safe actions; DNR does not stop other care. Source: AMA Code 5.4.",
  }),
  setValue({
    id: "gpt_deepen_2026_06_22_esc_10",
    path: ["correct"],
    before: ["A", "B", "C", "D", "E"],
    after: ["A", "B", "C"],
    note: "s18 Q6 REDESIGN (Workasaurus adjudication 2026-12-22; Luke scope 20:58Z): stem policy list copied the keyed sequence; ordered_response → select_all of safe actions; DNR does not stop other care. Source: AMA Code 5.4.",
  }),
  setValue({
    id: "gpt_deepen_2026_06_22_esc_10",
    path: ["rationale"],
    before: {"correct": {"en": "The nurse first assesses immediate safety and capacity cues, then notifies the provider so the required discussion and order can occur. Once the order is entered, the team is updated and the nurse documents the statement and notifications.", "zh": "护士先评估即时安全和决策能力线索，再通知医师，以便进行必要沟通并开立医嘱。医嘱录入后，更新照护团队，并记录患者陈述和通知情况。"}, "byChoice": [{"refId": "A", "en": "Assessing safety and capacity cues confirms the request is being made by a client who can participate in the decision.", "zh": "评估安全和决策能力线索，可确认该请求由能够参与决策的患者提出。"}, {"refId": "E", "en": "Documentation records the client's statement and the nurse's notifications after the needed escalation steps occur.", "zh": "完成必要升级步骤后，记录患者陈述和护士通知情况。"}, {"refId": "B", "en": "Provider notification is needed because code-status orders require provider action under the stated policy.", "zh": "根据题干政策，抢救状态医嘱需要医师处理，因此必须通知医师。"}, {"refId": "D", "en": "Updating the team after order entry prevents care that conflicts with the new code status.", "zh": "医嘱录入后更新团队，可避免照护与新抢救状态相冲突。"}, {"refId": "C", "en": "The provider discussion and order entry make the code-status change actionable in the chart.", "zh": "医师沟通并录入医嘱后，抢救状态变更才可在病历中执行。"}]},
    after: {"correct": {"en": "A client with decision-making capacity may decline resuscitation, but a code-status change takes effect through a provider order after the provider discusses it with the client. The nurse notifies the provider promptly, documents the client's statement and the notification, and treats the client as full code until the new order is entered. A DNR order applies only to resuscitation; other treatment continues, and a capacitated adult does not need family agreement.", "zh": "有决策能力的患者可以拒绝心肺复苏，但抢救状态变更需经医师与患者沟通后以医嘱生效。护士应及时通知医师，记录患者陈述及通知情况，并在新医嘱录入前按全力抢救处理。DNR 医嘱仅针对心肺复苏，其他治疗照常进行；有决策能力的成年人无需家属同意。"}, "byChoice": [{"refId": "A", "en": "The provider must discuss the request with the client and write the order; prompt notification starts that process.", "zh": "医师须与患者沟通并开立医嘱；及时通知可启动该流程。"}, {"refId": "B", "en": "Recording the client's own words and the notification creates a clear record of the request.", "zh": "记录患者原话和通知情况，可清楚保留该请求的记录。"}, {"refId": "C", "en": "Until a DNR order is entered, the existing full-code order remains in effect.", "zh": "DNR 医嘱录入前，现有全力抢救医嘱仍然有效。"}, {"refId": "D", "en": "The nurse cannot change a code-status order; it requires a provider order.", "zh": "护士不能自行更改抢救状态医嘱，须由医师开立。"}, {"refId": "E", "en": "A DNR order does not mean stopping other indicated care, medications, or monitoring.", "zh": "DNR 医嘱并不意味着停止其他必要的照护、用药或监测。"}, {"refId": "F", "en": "An adult with decision-making capacity makes this decision; family agreement is not required.", "zh": "有决策能力的成年人可自行做出该决定，无需家属同意。"}]},
    note: "s18 Q6 REDESIGN (Workasaurus adjudication 2026-12-22; Luke scope 20:58Z): stem policy list copied the keyed sequence; ordered_response → select_all of safe actions; DNR does not stop other care. Source: AMA Code 5.4.",
  }),
  setValue({
    id: "gpt_deepen_2026_06_22_esc_10",
    path: ["testTakingStrategy"],
    before: {"en": "A client's request to change code status requires prompt escalation for provider order entry; the nurse does not independently change the code-status order.", "zh": "患者要求更改抢救状态时，需要及时升级给医师开立医嘱；护士不能自行更改抢救状态医嘱。"},
    after: {"en": "Escalate a code-status request promptly for a provider discussion and order; the current order stands until it is changed, and DNR does not stop other care.", "zh": "患者提出更改抢救状态时，应及时升级以便医师沟通并开立医嘱；在更改前现有医嘱继续有效，DNR 不停止其他照护。"},
    note: "s18 Q6 REDESIGN (Workasaurus adjudication 2026-12-22; Luke scope 20:58Z): stem policy list copied the keyed sequence; ordered_response → select_all of safe actions; DNR does not stop other care. Source: AMA Code 5.4.",
  }),
  setValue({
    id: "gpt_2026_08_30_1642_t1_03_oxytocin_tachysystole_sequence",
    path: ["itemType"],
    before: "ordered_response",
    after: "select_all",
    note: "s18 Q36 REDESIGN (Workasaurus adjudication 2026-12-22; Luke scope 20:58Z): stem standing order copied the keyed sequence; ordered_response → select_all of concurrent measures; no routine O2 when not hypoxic. Source: ACOG CPG 10 (2025).",
  }),
  setValue({
    id: "gpt_2026_08_30_1642_t1_03_oxytocin_tachysystole_sequence",
    path: ["stem"],
    before: {"en": "A client at 39 weeks is receiving oxytocin. During the past 30 minutes, each 10-minute window has contained 6 contractions, and recurrent late decelerations are present. Maternal blood pressure is stable, oxygen saturation is 98% on room air, and no fluid restriction is prescribed. The unit standing order for tachysystole with an abnormal fetal heart rate pattern directs the nurse to remove the uterine stimulant, reduce aortocaval compression, give the prescribed 500 mL lactated Ringer's bolus, report the actions and maternal-fetal response, and then continue reassessment while keeping oxytocin off until a new order is received. Place the nursing actions in the sequence specified by this standing order.", "zh": "一名孕 39 周的产妇正在接受催产素输注。过去 30 分钟内，每个 10 分钟时段均有 6 次宫缩，并反复出现晚期减速。产妇血压稳定，室内空气下血氧饱和度为 98%，且无液体限制医嘱。本单位针对“子宫收缩过频并伴异常胎心模式”的常设医嘱要求护士依次：去除子宫刺激因素、减轻主动脉腔静脉受压、给予已开立的 500 mL 乳酸林格液快速输注、报告已采取措施及母胎反应，随后持续复评，并在收到新医嘱前保持催产素停用。请按该常设医嘱规定的顺序排列护理行动。"},
    after: {"en": "A client at 39 weeks is receiving oxytocin. During the past 30 minutes, each 10-minute window has contained 6 contractions, and recurrent late decelerations are present. Maternal blood pressure is stable, and oxygen saturation is 98% on room air. A lactated Ringer's IV bolus is prescribed as needed, and no fluid restriction is ordered. Which actions should the nurse take now? Select all that apply.", "zh": "一名孕 39 周的产妇正在接受催产素输注。过去 30 分钟内，每个 10 分钟时段均有 6 次宫缩，并反复出现晚期减速。产妇血压稳定，室内空气下血氧饱和度为 98%。已开立按需乳酸林格液静脉快速输注医嘱，且无液体限制医嘱。护士现在应采取哪些措施？选择所有适用项。"},
    note: "s18 Q36 REDESIGN (Workasaurus adjudication 2026-12-22; Luke scope 20:58Z): stem standing order copied the keyed sequence; ordered_response → select_all of concurrent measures; no routine O2 when not hypoxic. Source: ACOG CPG 10 (2025).",
  }),
  setValue({
    id: "gpt_2026_08_30_1642_t1_03_oxytocin_tachysystole_sequence",
    path: ["options"],
    before: [{"id": "B", "en": "Assist the client into a left or right lateral position.", "zh": "协助产妇采取左侧或右侧卧位。"}, {"id": "A", "en": "Discontinue the oxytocin infusion.", "zh": "停止催产素输注。"}, {"id": "C", "en": "Administer the prescribed 500 mL lactated Ringer's IV bolus.", "zh": "给予已开立的 500 mL 乳酸林格液静脉快速输注。"}, {"id": "D", "en": "Notify the obstetric clinician of the measures taken and the current maternal-fetal response.", "zh": "向产科临床人员报告已采取的措施及目前母胎反应。"}, {"id": "E", "en": "Continue fetal-heart-rate and uterine-activity reassessment, keeping oxytocin off until a new order is received.", "zh": "持续复评胎心率和子宫活动，并在收到新医嘱前保持催产素停用。"}],
    after: [{"id": "B", "en": "Assist the client into a left or right lateral position.", "zh": "协助产妇采取左侧或右侧卧位。"}, {"id": "E", "en": "Apply oxygen at 10 L/min by nonrebreather mask.", "zh": "经非重复呼吸面罩给予 10 L/min 氧气。"}, {"id": "A", "en": "Discontinue the oxytocin infusion.", "zh": "停止催产素输注。"}, {"id": "F", "en": "Reduce the oxytocin rate by half and reassess in 30 minutes.", "zh": "将催产素速率减半，30 分钟后再评估。"}, {"id": "D", "en": "Notify the obstetric provider promptly while continuing fetal heart rate and uterine-activity assessment.", "zh": "及时通知产科医务人员，同时持续评估胎心率和子宫活动。"}, {"id": "C", "en": "Administer the prescribed lactated Ringer's IV bolus.", "zh": "给予已开立的乳酸林格液静脉快速输注。"}],
    note: "s18 Q36 REDESIGN (Workasaurus adjudication 2026-12-22; Luke scope 20:58Z): stem standing order copied the keyed sequence; ordered_response → select_all of concurrent measures; no routine O2 when not hypoxic. Source: ACOG CPG 10 (2025).",
  }),
  setValue({
    id: "gpt_2026_08_30_1642_t1_03_oxytocin_tachysystole_sequence",
    path: ["correct"],
    before: ["A", "B", "C", "D", "E"],
    after: ["A", "B", "C", "D"],
    note: "s18 Q36 REDESIGN (Workasaurus adjudication 2026-12-22; Luke scope 20:58Z): stem standing order copied the keyed sequence; ordered_response → select_all of concurrent measures; no routine O2 when not hypoxic. Source: ACOG CPG 10 (2025).",
  }),
  setValue({
    id: "gpt_2026_08_30_1642_t1_03_oxytocin_tachysystole_sequence",
    path: ["rationale"],
    before: {"correct": {"en": "The supplied standing order removes the medication trigger before supportive measures, then reduces aortocaval compression and supports circulating volume. The nurse communicates the interventions and response, continues maternal-fetal reassessment, and does not restart oxytocin without the specified new order.", "zh": "题干所给常设医嘱先去除药物刺激因素，再实施支持措施；随后通过侧卧减轻主动脉腔静脉受压，并补充循环容量。护士之后报告干预及反应，持续进行母胎复评，并且未按规定取得新医嘱前不重新启动催产素。"}, "byChoice": [{"refId": "D", "en": "The report communicates which immediate measures were completed and how the maternal-fetal status responded, supporting the next clinical decision.", "zh": "报告应说明已完成哪些立即措施及母胎状态如何反应，以支持下一步临床决策。"}, {"refId": "B", "en": "Lateral positioning follows stimulant removal and reduces aortocaval compression that can impair uteroplacental perfusion.", "zh": "停止刺激因素后采取侧卧位，可减轻主动脉腔静脉受压及其对子宫胎盘灌注的影响。"}, {"refId": "A", "en": "Discontinuing oxytocin removes the ongoing uterine stimulant before the supportive interventions in the supplied pathway.", "zh": "停止催产素可先去除持续的子宫刺激因素，然后再按题干流程实施支持措施。"}, {"refId": "E", "en": "Ongoing fetal and uterine reassessment determines whether tachysystole and late decelerations resolve; the supplied policy keeps oxytocin off pending a new order.", "zh": "持续复评胎心和子宫活动可判断收缩过频及晚期减速是否缓解；题干政策要求在新医嘱前保持催产素停用。"}, {"refId": "C", "en": "The prescribed lactated Ringer's bolus follows positioning in this unit pathway and supports maternal circulating volume when no fluid restriction is present.", "zh": "在本单位流程中，侧卧后给予已开立的乳酸林格液快速输注；无液体限制时可支持母体循环容量。"}]},
    after: {"correct": {"en": "Tachysystole with recurrent late decelerations calls for intrauterine resuscitation measures carried out together, not one after another: stop the oxytocin, help the client into a lateral position to relieve aortocaval compression, give the prescribed fluid bolus, and notify the provider promptly while reassessing. Oxygen is not routinely given to a client who is not hypoxic, and oxytocin is not restarted without a new order.", "zh": "宫缩过频伴反复晚期减速时，应同时（而非逐一）实施宫内复苏措施：停止催产素、协助侧卧以减轻主动脉腔静脉受压、给予已开立的液体快速输注，并在持续复评的同时及时通知医务人员。对无低氧的产妇不常规给氧，且未取得新医嘱前不得重新启动催产素。"}, "byChoice": [{"refId": "A", "en": "Stopping oxytocin removes the stimulant driving the excessive contractions.", "zh": "停止催产素可去除导致宫缩过频的刺激因素。"}, {"refId": "B", "en": "Lateral positioning relieves aortocaval compression and can improve uteroplacental perfusion.", "zh": "侧卧可减轻主动脉腔静脉受压，并可改善子宫胎盘灌注。"}, {"refId": "C", "en": "The prescribed bolus supports maternal circulating volume when no fluid restriction is present.", "zh": "无液体限制时，已开立的快速输注可支持母体循环容量。"}, {"refId": "D", "en": "Tachysystole with an abnormal pattern needs prompt provider notice; assessment continues without waiting for a reply.", "zh": "宫缩过频伴异常胎心模式需及时通知医务人员；评估持续进行，不必等待回复。"}, {"refId": "E", "en": "Routine oxygen is not recommended for a client who is not hypoxic; saturation here is 98% on room air.", "zh": "对无低氧的产妇不建议常规给氧；本例室内空气下血氧饱和度为 98%。"}, {"refId": "F", "en": "With recurrent late decelerations the stimulant is stopped now; reducing the rate and waiting 30 minutes delays relief.", "zh": "出现反复晚期减速时应立即停止刺激因素；减量并等待 30 分钟会延误缓解。"}]},
    note: "s18 Q36 REDESIGN (Workasaurus adjudication 2026-12-22; Luke scope 20:58Z): stem standing order copied the keyed sequence; ordered_response → select_all of concurrent measures; no routine O2 when not hypoxic. Source: ACOG CPG 10 (2025).",
  }),
  setValue({
    id: "gpt_2026_08_30_1642_t1_03_oxytocin_tachysystole_sequence",
    path: ["testTakingStrategy"],
    before: {"en": "Map each action to the pathway verbs in the stem: remove the trigger, reposition, support volume, communicate response, then reassess without restarting.", "zh": "将每项行动对应到题干流程动词：去除刺激、调整体位、支持容量、报告反应，然后复评且不重新启动。"},
    after: {"en": "With tachysystole and an abnormal fetal heart rate pattern, carry out the resuscitation measures together and escalate promptly; give oxygen only for maternal hypoxia.", "zh": "宫缩过频伴异常胎心模式时，应同时实施复苏措施并及时升级；仅在产妇低氧时给氧。"},
    note: "s18 Q36 REDESIGN (Workasaurus adjudication 2026-12-22; Luke scope 20:58Z): stem standing order copied the keyed sequence; ordered_response → select_all of concurrent measures; no routine O2 when not hypoxic. Source: ACOG CPG 10 (2025).",
  }),
]);
