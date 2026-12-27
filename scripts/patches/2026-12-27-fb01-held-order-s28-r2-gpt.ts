// MAINT-2026-12-27-FB01-HELD-ORDER-S28 r2 · Astra Pro #244 RETURN (gpt-canonical)
// Preconditions from f0792a4
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gpt_canonical_or_enteral_feeding_046",
    path: ["rationale", "byChoice"],
    before: [{"refId": "A", "en": "X-ray is the reliable way to confirm the initial position of a blindly inserted tube before it is used.", "zh": "X 线是首次使用前确认盲插管道位置的可靠方法。"}, {"refId": "B", "en": "A tube can sit in the airway while the client still speaks and breathes comfortably, so this does not confirm placement.", "zh": "管道误入气道时，患者仍可能说话、呼吸平稳，因此这不能确认位置。"}, {"refId": "C", "en": "The sound of injected air can be heard even when the tube is in the lung or esophagus; this method is not reliable.", "zh": "即使管道位于肺部或食管内，也可能听到注气声；该方法不可靠。"}, {"refId": "D", "en": "Starting the feed before confirming placement risks putting formula into the lungs; coughing is a late and unreliable sign.", "zh": "未确认位置就开始喂养，可能使营养液进入肺部；咳嗽是迟发且不可靠的征象。"}],
    after: [{"refId": "A", "en": "X-ray is the reliable way to confirm the initial position of a blindly inserted tube before it is used.", "zh": "X 线是首次使用前确认盲插管道位置的可靠方法。"}, {"refId": "B", "en": "A tube can sit in the airway while the client still speaks and breathes comfortably, so this does not confirm placement.", "zh": "管道误入气道时，患者仍可能说话、呼吸平稳，因此这不能确认位置。"}, {"refId": "C", "en": "The sound of injected air can be heard even when the tube is in the lung or esophagus; this method is not reliable.", "zh": "即使管道位于肺部或食管内，也可能听到注气声；该方法不可靠。"}, {"refId": "D", "en": "Starting the feeding before confirming placement risks delivering formula into the lungs. A misplaced tube may cause coughing during insertion or no coughing at all.", "zh": "未确认管道位置就开始喂养，可能使营养液进入肺内。管道误入气道时，患者可能在置管过程中就出现咳嗽，也可能完全不咳嗽。"}],
    note: "Astra Pro #244 RETURN at f0792a4, Q45 byChoice D exact (coughing is not a late sign).",
  }),
  setValue({
    id: "gpt_fresh_2026_06_22_moc_08",
    path: ["stem", "en"],
    before: "The emergency department is notified that a bus crash will bring multiple clients within 15 minutes. Which actions should the emergency department charge nurse coordinate while preparing for the incoming casualties? Select all that apply.",
    after: "The emergency department is notified that a bus crash will bring multiple clients within 15 minutes. Their number and injury severity are expected to exceed the department’s current capacity. Hospital policy designates the charge nurse to initiate the emergency response. Which actions should the emergency department charge nurse coordinate while preparing for the incoming casualties? Select all that apply.",
    note: "Astra Pro #244 RETURN at f0792a4, Q34 activation context inserted before the question sentence, exact.",
  }),
  setValue({
    id: "gpt_fresh_2026_06_22_moc_08",
    path: ["stem", "zh"],
    before: "急诊科接到通知，15 分钟内会有多名公交车事故伤者到达。在准备接收即将到达的伤员时，急诊科当班负责护士应协调哪些措施？选择所有适用项。",
    after: "急诊科接到通知，15 分钟内会有多名公交车事故伤者到达。根据预计的伤员人数和伤情严重程度，救治需求将超出急诊科目前的接诊能力。按本院规定，由当班负责护士启动应急响应。在准备接收即将到达的伤员时，急诊科当班负责护士应协调哪些措施？选择所有适用项。",
    note: "Astra Pro #244 RETURN at f0792a4, Q34 activation context ZH inserted before the question sentence, exact.",
  }),
  setValue({
    id: "gpt_fresh_2026_06_22_moc_08",
    path: ["options"],
    before: [{"id": "D", "en": "Assign team members to triage, treatment areas, documentation, and family communication roles.", "zh": "分派团队成员负责分诊、治疗区域、记录和家属沟通角色。"}, {"id": "G", "en": "Hold all discharges until every incoming casualty has been triaged", "zh": "在所有到达伤员完成分诊之前，暂停一切出院"}, {"id": "B", "en": "Identify currently available beds, staff, supplies, and critical equipment.", "zh": "确认当前可用床位、人员、物资和关键设备。"}, {"id": "H", "en": "Send arriving clients straight to open beds without disaster triage to save time", "zh": "为节省时间，让到达的伤者不经灾难分诊直接进入空床"}, {"id": "C", "en": "Move stable clients who meet criteria to designated discharge or holding areas.", "zh": "将符合条件的稳定患者转至指定出院区或留观区。"}, {"id": "A", "en": "Activate the facility disaster plan and report to the assigned incident-command role.", "zh": "启动机构灾难预案，并向指定的事件指挥角色报到。"}],
    after: [{"id": "D", "en": "Assign team members to triage, treatment areas, documentation, and family communication roles.", "zh": "分派团队成员负责分诊、治疗区域、记录和家属沟通角色。"}, {"id": "G", "en": "Hold all discharges until every incoming casualty has been triaged.", "zh": "在所有到达伤员完成分诊之前，暂停一切出院。"}, {"id": "B", "en": "Identify currently available beds, staff, supplies, and critical equipment.", "zh": "确认当前可用床位、人员、物资和关键设备。"}, {"id": "H", "en": "Send arriving clients straight to open beds without disaster triage to save time.", "zh": "为节省时间，让到达的伤者不经灾难分诊直接进入空床。"}, {"id": "C", "en": "Move stable clients who meet criteria to designated discharge or holding areas.", "zh": "将符合条件的稳定患者转至指定出院区或留观区。"}, {"id": "A", "en": "Activate the facility disaster plan and report to the assigned incident-command role.", "zh": "启动机构灾难预案，并向指定的事件指挥角色报到。"}],
    note: "Astra Pro #244 RETURN at f0792a4, Q34 options G/H get terminal . / 。 like the keyed options (punctuation no longer separates key from distractors).",
  }),
]);
