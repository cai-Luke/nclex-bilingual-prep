// MAINT-2026-12-23-FB01-W14-S18-Q49 · s18 Q49 item-only rewrite (gpt-canonical)
// Preconditions from abe36361c9165f187a6fb14ac5f4274e599f712f
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gpt_fresh_2026_06_22_vis_01",
    path: ["stem"],
    before: {"en": "Review the medication administration record. Per unit anticoagulant protocol, hold warfarin and notify the provider when the same-day INR is greater than 4.0. Which action should the nurse take at 2100?", "zh": "查看用药记录。根据病区抗凝药物规程，如果当天 INR 大于 4.0，应暂缓华法林并通知医嘱提供者。护士在 2100 应采取哪项措施？"},
    after: {"en": "A client with atrial fibrillation has a target INR of 2.0 to 3.0. The INR resulted at 1700 today is 4.6, and the client has no signs of bleeding. Review the medication administration record. Which action should the nurse take at 2100?", "zh": "一名心房颤动患者的目标 INR 为 2.0 至 3.0。今天 1700 回报的 INR 为 4.6，患者无出血征象。请查看用药记录。护士在 2100 应采取哪项措施？"},
    note: "s18 Q49 REWRITE (Luke 2026-12-23 01:14Z, item-only; no MAR schema/renderer change): INR lab row removed from MAR (charted as a PO drug given at 1700); INR 4.6 with target range moved to stem; stated hold rule dropped so the key is not restated. Key B unchanged.",
  }),
  setValue({
    id: "gpt_fresh_2026_06_22_vis_01",
    path: ["visual", "medications"],
    before: [{"name": "enoxaparin", "dose": "40 mg", "route": "SubQ", "frequency": "daily", "administrations": [{"time": "0900", "status": "given"}], "isHighAlert": true}, {"name": "warfarin", "dose": "5 mg", "route": "PO", "frequency": "daily", "administrations": [{"time": "2100", "status": "due"}]}, {"name": "INR (Lab Result)", "dose": "Value: 4.6", "route": "PO", "frequency": "daily", "administrations": [{"time": "1700", "status": "given"}]}],
    after: [{"name": "enoxaparin", "dose": "40 mg", "route": "SubQ", "frequency": "daily", "administrations": [{"time": "0900", "status": "given"}], "isHighAlert": true}, {"name": "warfarin", "dose": "5 mg", "route": "PO", "frequency": "daily", "administrations": [{"time": "2100", "status": "due"}]}],
    note: "s18 Q49 REWRITE (Luke 2026-12-23 01:14Z, item-only; no MAR schema/renderer change): INR lab row removed from MAR (charted as a PO drug given at 1700); INR 4.6 with target range moved to stem; stated hold rule dropped so the key is not restated. Key B unchanged.",
  }),
  setValue({
    id: "gpt_fresh_2026_06_22_vis_01",
    path: ["rationale"],
    before: {"correct": {"en": "The MAR shows warfarin is due at 2100 and the same-day INR is 4.6. Under the stated protocol, the nurse should hold warfarin and notify the provider.", "zh": "用药记录显示 2100 华法林到点，且当天 INR 为 4.6。根据题干给出的规程，护士应暂缓华法林并通知医嘱提供者。"}, "byChoice": [{"refId": "B", "en": "Holding warfarin and notifying the provider matches the MAR finding and the stated anticoagulant protocol.", "zh": "暂缓华法林并通知医嘱提供者符合用药记录所示情况和题干中的抗凝规程。"}, {"refId": "D", "en": "The MAR shows warfarin is scheduled at 2100, so documenting no scheduled anticoagulant would be inaccurate.", "zh": "用药记录显示 2100 有华法林医嘱，因此记录没有抗凝药安排是不准确的。"}, {"refId": "A", "en": "Administering warfarin ignores the same-day INR value shown on the record and conflicts with the stated hold parameter.", "zh": "给予华法林会忽视记录中的当天 INR 数值，并与题干给出的暂缓标准相冲突。"}, {"refId": "C", "en": "Repeating enoxaparin would duplicate a dose already documented as given at 0900.", "zh": "重复给予依诺肝素会造成重复给药，因为 0900 已记录给药。"}]},
    after: {"correct": {"en": "The INR of 4.6 is above the client's 2.0 to 3.0 target, which increases bleeding risk, and the MAR shows warfarin 5 mg due at 2100. The nurse holds the scheduled dose and notifies the provider so the warfarin dose can be reassessed, and monitors for signs of bleeding.", "zh": "INR 4.6 高于患者 2.0 至 3.0 的目标范围，出血风险增加；用药记录显示 2100 华法林 5 mg 到点。护士应暂缓该次给药并通知医嘱提供者，以便重新评估华法林剂量，同时监测出血征象。"}, "byChoice": [{"refId": "B", "en": "An INR above the target range increases bleeding risk, so the due warfarin dose is held and the provider is notified to reassess the dose.", "zh": "INR 高于目标范围会增加出血风险，因此应暂缓到点的华法林并通知医嘱提供者重新评估剂量。"}, {"refId": "D", "en": "The MAR shows warfarin is scheduled at 2100, so documenting no scheduled anticoagulant would be inaccurate.", "zh": "用药记录显示 2100 有华法林医嘱，因此记录没有抗凝药安排是不准确的。"}, {"refId": "A", "en": "Giving warfarin when the INR is already above the target range would further increase bleeding risk.", "zh": "INR 已高于目标范围时再给予华法林，会进一步增加出血风险。"}, {"refId": "C", "en": "Repeating enoxaparin would duplicate a dose already documented as given at 0900.", "zh": "重复给予依诺肝素会造成重复给药，因为 0900 已记录给药。"}]},
    note: "s18 Q49 REWRITE (Luke 2026-12-23 01:14Z, item-only; no MAR schema/renderer change): INR lab row removed from MAR (charted as a PO drug given at 1700); INR 4.6 with target range moved to stem; stated hold rule dropped so the key is not restated. Key B unchanged.",
  }),
  setValue({
    id: "gpt_fresh_2026_06_22_vis_01",
    path: ["testTakingStrategy"],
    before: {"en": "When a MAR item includes a safety threshold, match the due medication with the relevant lab or status cell before choosing the nursing action.", "zh": "当用药记录题包含安全阈值时，先把到点药物与相关化验或状态格对应起来，再选择护理措施。"},
    after: {"en": "Before giving a due anticoagulant, compare the most recent INR with the client's target range.", "zh": "给予到点的抗凝药前，先将最近的 INR 与患者的目标范围进行比较。"},
    note: "s18 Q49 REWRITE (Luke 2026-12-23 01:14Z, item-only; no MAR schema/renderer change): INR lab row removed from MAR (charted as a PO drug given at 1700); INR 4.6 with target range moved to stem; stated hold rule dropped so the key is not restated. Key B unchanged.",
  }),
  setValue({
    id: "gpt_fresh_2026_06_22_vis_01",
    path: ["meta"],
    before: {"visual_justification": "The correct action requires reading both the 2100 warfarin due cell and the INR value shown only in the MAR visual.", "tier": "Tier 1", "source": "closed-world unit anticoagulant protocol stated in stem", "skill_signature": "MAR anticoagulant due-dose check against lab-linked hold parameter", "stem_disambiguators": ["same-day INR threshold is stated in the stem", "warfarin due time is only in the MAR", "INR value is only in the MAR"], "keyed_cells": [{"medication": "warfarin", "time": "2100"}, {"medication": "INR (Lab Result)", "time": "1700"}], "keyed_relationship": "warfarin_due_2100_with_same_day_inr_4_6", "derived_values_keyed": {}},
    after: {"visual_justification": "The MAR is the only source for which anticoagulant is due at 2100 (warfarin) and that enoxaparin was already given at 0900; the stem gives the INR and target range.", "tier": "Tier 1", "source": "INR target range and value stated in stem; MAR supplies due and given doses", "skill_signature": "MAR anticoagulant due-dose check against a supratherapeutic INR", "stem_disambiguators": ["INR value and target range are stated in the stem", "warfarin due time is only in the MAR", "enoxaparin 0900 given status is only in the MAR"], "keyed_cells": [{"medication": "warfarin", "time": "2100"}], "keyed_relationship": "warfarin_due_2100_with_inr_4_6_above_target", "derived_values_keyed": {}},
    note: "s18 Q49 REWRITE (Luke 2026-12-23 01:14Z, item-only; no MAR schema/renderer change): INR lab row removed from MAR (charted as a PO drug given at 1700); INR 4.6 with target range moved to stem; stated hold rule dropped so the key is not restated. Key B unchanged.",
  }),
]);
