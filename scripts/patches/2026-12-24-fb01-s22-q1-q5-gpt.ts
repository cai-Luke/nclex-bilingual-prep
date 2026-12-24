// MAINT-2026-12-24-FB01-S22-Q1Q5 · claude/fb01-s22-q1-q5 (gpt-canonical)
// Preconditions from 9405ac3
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gpt_format9c_enteral_tube_occlusion",
    path: ["stem", "en"],
    before: "A client's gastrostomy feeding tube will not flush. Stop the feeding and medication administration. Tube placement has been verified according to facility policy. Place the supplied ASPEN-based declogging actions in order. Any enzyme preparation or mechanical declogging device must be authorized by the prescriber and facility protocol.",
    after: "A client’s gastrostomy feeding tube will not flush. Feeding and medication delivery through the tube have been stopped. Placement has been verified per facility policy. The prescriber and facility protocol authorize the listed declogging methods for this tube. Place the ASPEN-based actions in order, assuming the tube remains blocked after each attempt.",
    note: "S22 Q1 (Pro addendum a306c3fe): persistent blockage and authorization moved to stem; conditional C/D cues removed; key A,B,C,D kept",
  }),
  setValue({
    id: "gpt_format9c_enteral_tube_occlusion",
    path: ["stem", "zh"],
    before: "一名患者的胃造口喂养管无法冲洗。停止喂养和经管给药。已依机构政策确认导管位置。请按顺序排列所给的、基于 ASPEN 的疏通措施。任何酶制剂或机械疏通装置均须经处方人员授权并符合机构流程。",
    after: "患者的胃造口喂养管无法冲洗，已暂停经管喂养和给药，并按机构政策确认了导管位置。所列疏通方法均已获处方人员授权，且符合本机构对该管的使用规定。假设每次尝试后导管仍堵塞，请按 ASPEN 建议将各项措施排序。",
    note: "S22 Q1 (Pro addendum a306c3fe): persistent blockage and authorization moved to stem; conditional C/D cues removed; key A,B,C,D kept",
  }),
  setValue({
    id: "gpt_format9c_enteral_tube_occlusion",
    path: ["options", {"id": "C"}, "en"],
    before: "If water fails, use the institution-approved pancreatic-enzyme preparation, enzymatic kit, or mechanical declogging device as authorized.",
    after: "Use an authorized, institution-approved pancreatic enzyme preparation, enzymatic kit, or mechanical declogging device.",
    note: "S22 Q1 (Pro addendum a306c3fe): persistent blockage and authorization moved to stem; conditional C/D cues removed; key A,B,C,D kept",
  }),
  setValue({
    id: "gpt_format9c_enteral_tube_occlusion",
    path: ["options", {"id": "C"}, "zh"],
    before: "若水冲洗无效，按授权使用机构认可的胰酶制剂、酶疏通套件或机械疏通装置。",
    after: "按授权使用机构认可的胰酶制剂、酶疏通套件或机械疏通装置。",
    note: "S22 Q1 (Pro addendum a306c3fe): persistent blockage and authorization moved to stem; conditional C/D cues removed; key A,B,C,D kept",
  }),
  setValue({
    id: "gpt_format9c_enteral_tube_occlusion",
    path: ["options", {"id": "D"}, "en"],
    before: "If patency is still not restored, stop repeated attempts and notify the prescriber or nutrition-support team for tube evaluation or replacement.",
    after: "Stop further attempts and notify the prescriber or nutrition support team for tube evaluation or replacement.",
    note: "S22 Q1 (Pro addendum a306c3fe): persistent blockage and authorization moved to stem; conditional C/D cues removed; key A,B,C,D kept",
  }),
  setValue({
    id: "gpt_format9c_enteral_tube_occlusion",
    path: ["options", {"id": "D"}, "zh"],
    before: "若仍未恢复通畅，停止反复尝试，并通知处方人员或营养支持团队评估或更换导管。",
    after: "停止反复尝试，通知处方人员或营养支持团队评估导管或安排更换。",
    note: "S22 Q1 (Pro addendum a306c3fe): persistent blockage and authorization moved to stem; conditional C/D cues removed; key A,B,C,D kept",
  }),
  setValue({
    id: "gpt_2026_09_12_0609_t1_03",
    path: ["stem", "en"],
    before: "A 28-year-old requests a combined estrogen-progestin contraceptive pill. The clinic follows U.S. MEC guidance: migraine with aura and a prior unprovoked deep-vein thrombosis in a person no longer taking anticoagulation make this method an unacceptable health risk. Highlight the history findings that meet those criteria.",
    after: "A 28-year-old requests a combined estrogen-progestin pill. The clinic follows U.S. MEC guidance. Either migraine with aura or a prior unprovoked deep-vein thrombosis in a person no longer receiving anticoagulation makes this pill an unacceptable health risk. Highlight each history finding that meets either criterion.",
    note: "S22 Q5 (Pro addendum a306c3fe): either criterion sufficient; s2/s4 as clinician-confirmed findings without diagnosis labels; key s2,s4 kept",
  }),
  setValue({
    id: "gpt_2026_09_12_0609_t1_03",
    path: ["stem", "zh"],
    before: "一名 28 岁女性希望使用雌激素与孕激素复方口服避孕药。诊所遵循美国避孕医学适用标准：有先兆偏头痛，以及既往发生无明确诱因的深静脉血栓且目前未接受抗凝治疗，均使此类避孕方法具有不可接受的健康风险。标出符合这些标准的病史。",
    after: "一名 28 岁女性希望使用雌激素与孕激素复方口服避孕药。诊所遵循美国避孕医学适用标准。有先兆偏头痛，或既往发生无明确诱因的深静脉血栓且目前未接受抗凝治疗，任一情况均使使用该药具有不可接受的健康风险。请标出符合任一标准的病史。",
    note: "S22 Q5 (Pro addendum a306c3fe): either criterion sufficient; s2/s4 as clinician-confirmed findings without diagnosis labels; key s2,s4 kept",
  }),
  setValue({
    id: "gpt_2026_09_12_0609_t1_03",
    path: ["highlight", "segments", {"id": "s2"}, "en"],
    before: "My neurologist diagnosed migraine with visual aura: zigzag lights precede the headache.",
    after: "My neurologist confirmed that the zigzag lights before my migraine headaches are a fully reversible focal visual symptom of my attacks.",
    note: "S22 Q5 (Pro addendum a306c3fe): either criterion sufficient; s2/s4 as clinician-confirmed findings without diagnosis labels; key s2,s4 kept",
  }),
  setValue({
    id: "gpt_2026_09_12_0609_t1_03",
    path: ["highlight", "segments", {"id": "s2"}, "zh"],
    before: "神经科医生诊断我有视觉先兆偏头痛：头痛前会看到锯齿状闪光。",
    after: "神经科医生确认，我在头痛前看到的锯齿状闪光是偏头痛的一种局灶性视觉症状，可完全消退。",
    note: "S22 Q5 (Pro addendum a306c3fe): either criterion sufficient; s2/s4 as clinician-confirmed findings without diagnosis labels; key s2,s4 kept",
  }),
  setValue({
    id: "gpt_2026_09_12_0609_t1_03",
    path: ["highlight", "segments", {"id": "s4"}, "en"],
    before: "I had an unprovoked DVT two years ago and completed anticoagulation; I take no anticoagulant now.",
    after: "Two years ago I had a clot in a deep vein. My clinician found no trigger. I completed treatment and am no longer on an anticoagulant.",
    note: "S22 Q5 (Pro addendum a306c3fe): either criterion sufficient; s2/s4 as clinician-confirmed findings without diagnosis labels; key s2,s4 kept",
  }),
  setValue({
    id: "gpt_2026_09_12_0609_t1_03",
    path: ["highlight", "segments", {"id": "s4"}, "zh"],
    before: "两年前我曾发生无明确诱因的深静脉血栓，已完成抗凝疗程，目前不服抗凝药。",
    after: "两年前，我的一条深静脉内形成了血栓，医生未发现诱因。我已完成抗凝疗程，目前不再使用抗凝药。",
    note: "S22 Q5 (Pro addendum a306c3fe): either criterion sufficient; s2/s4 as clinician-confirmed findings without diagnosis labels; key s2,s4 kept",
  }),
  setValue({
    id: "gpt_2026_09_12_0609_t1_03",
    path: ["rationale", "byChoice", {"refId": "s2"}, "en"],
    before: "A neurologist-documented visual aura meets the migraine-with-aura criterion.",
    after: "The neurologist-confirmed, reversible focal visual symptom before migraine pain describes visual aura.",
    note: "S22 Q5 (Pro addendum a306c3fe): either criterion sufficient; s2/s4 as clinician-confirmed findings without diagnosis labels; key s2,s4 kept",
  }),
  setValue({
    id: "gpt_2026_09_12_0609_t1_03",
    path: ["rationale", "byChoice", {"refId": "s2"}, "zh"],
    before: "神经科医生记录的视觉先兆符合有先兆偏头痛这一标准。",
    after: "神经科医生确认，这种局灶性视觉症状出现在头痛前且可完全消退，符合偏头痛视觉先兆的表现。",
    note: "S22 Q5 (Pro addendum a306c3fe): either criterion sufficient; s2/s4 as clinician-confirmed findings without diagnosis labels; key s2,s4 kept",
  }),
]);
