// MAINT-2026-12-27-FB01-CUE-REST · cue rule, items without reviewer wording (A5, A6, B1) (gemini-canonical)
// Preconditions from 604054b50c32ad17529adc5f7d6183faaca1160a
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gemini_b7_10",
    path: ["options"],
    before: [{"id": "D", "en": "Cancel the scheduled surgery and continue to monitor.", "zh": "取消预定的手术并继续监测。"}, {"id": "A", "en": "Encourage the client to ambulate to promote gas passage.", "zh": "鼓励患者走动以促进排气。"}, {"id": "C", "en": "Administer the prescribed preoperative opioid analgesic.", "zh": "按医嘱给予术前阿片类止痛药。"}, {"id": "B", "en": "Notify the healthcare provider immediately of suspected perforation.", "zh": "立即通知医疗服务提供者疑似穿孔。"}],
    after: [{"id": "D", "en": "Document the pain relief and continue routine preoperative monitoring.", "zh": "记录疼痛已缓解，并继续常规术前监测。"}, {"id": "A", "en": "Encourage the client to ambulate to promote gas passage.", "zh": "鼓励患者走动以促进排气。"}, {"id": "C", "en": "Administer the prescribed preoperative opioid analgesic.", "zh": "按医嘱给予术前阿片类止痛药。"}, {"id": "B", "en": "Notify the healthcare provider immediately of the change in the client's condition.", "zh": "立即将患者的病情变化通知医疗服务提供者。"}],
    note: "Held item #16 cue rule (a stem may give numbers the learner cannot know, not the tested actions or their order), Luke 2026-12-27; rule covers queue A6 (s29 Q39: keyed option named the complication; distractors plainly unsafe). B no longer names \"suspected perforation\"; D (cancel surgery) replaced by a plausible trap; A and C unchanged; key B. New wording by Claude; needs non-Claude review (Luke: the rest checked one at a time with non-Claude review).",
  }),
  setValue({
    id: "gemini_b7_10",
    path: ["rationale"],
    before: {"correct": {"en": "Sudden relief of pain in appendicitis often indicates rupture (perforation). The subsequent rigid, board-like abdomen indicates peritonitis, a surgical emergency.", "zh": "阑尾炎疼痛突然缓解通常表示破裂（穿孔）。随后出现的僵硬、板状腹部表明腹膜炎，这是一种外科急症。"}, "byChoice": [{"refId": "D", "en": "The surgery is now more urgent, not less.", "zh": "手术现在变得更加紧急，而不是更不紧急。"}, {"refId": "C", "en": "While pain management is important, notifying the provider of a life-threatening change is the priority.", "zh": "虽然疼痛管理很重要，但优先事项是通知医生危及生命的改变。"}, {"refId": "B", "en": "Correct. This is a critical change in status indicating an emergency.", "zh": "正确。这是状态的危急变化，表明存在紧急情况。"}, {"refId": "A", "en": "Ambulation and heat are contraindicated in suspected appendicitis/rupture as they can increase the risk of perforation or spread of infection.", "zh": "疑似阑尾炎/穿孔时禁忌走动和热敷，因为它们会增加穿孔或感染扩散的风险。"}]},
    after: {"correct": {"en": "Sudden relief of pain in appendicitis can mean the appendix has perforated, relieving the pressure. A rigid, board-like abdomen with guarding then indicates peritonitis, a surgical emergency, so the provider is notified immediately.", "zh": "阑尾炎患者疼痛突然缓解，可能意味着阑尾已穿孔、压力解除。随后出现腹部僵硬、呈板状并有肌卫，提示腹膜炎，属于外科急症，因此应立即通知医疗服务提供者。"}, "byChoice": [{"refId": "D", "en": "Pain relief here is not improvement: with a rigid, guarded abdomen it suggests perforation and peritonitis, so routine monitoring delays emergency care.", "zh": "此时疼痛缓解并非好转：伴腹部僵硬和肌卫，提示穿孔和腹膜炎，继续常规监测会延误急救。"}, {"refId": "C", "en": "While pain management is important, notifying the provider of a life-threatening change is the priority.", "zh": "虽然疼痛管理很重要，但优先事项是通知医生危及生命的改变。"}, {"refId": "B", "en": "Correct. Sudden pain relief with a rigid, board-like abdomen suggests perforation with peritonitis, an emergency the provider must know about now.", "zh": "正确。疼痛突然缓解伴腹部僵硬呈板状，提示穿孔合并腹膜炎，属于紧急情况，必须立即通知医疗服务提供者。"}, {"refId": "A", "en": "Ambulating to pass gas treats this as a minor problem and delays care for a suspected perforation.", "zh": "让患者走动以排气是把病情当作小问题处理，会延误对疑似穿孔的救治。"}]},
    note: "Held item #16 cue rule (a stem may give numbers the learner cannot know, not the tested actions or their order), Luke 2026-12-27; rule covers queue A6 (s29 Q39: keyed option named the complication; distractors plainly unsafe). rationale and B/D/A feedback rewritten (A no longer mentions heat, which is not in the option); C unchanged. New wording by Claude; needs non-Claude review (Luke: the rest checked one at a time with non-Claude review).",
  }),
  setValue({
    id: "gemini_b7_10",
    path: ["testTakingStrategy"],
    before: {"en": "Recognize the 'silent killer' sign: sudden relief of pain in a known inflammatory condition. This almost always indicates rupture.", "zh": "识别“无声杀手”迹象：已知炎症情况下疼痛突然缓解。这几乎总是表示破裂。"},
    after: {"en": "Sudden pain relief in a known inflammatory abdominal condition, together with a rigid abdomen, is a warning sign of rupture, not improvement.", "zh": "已知腹部炎症性疾病的患者疼痛突然缓解，同时腹部僵硬，是破裂的警示信号，而不是好转。"},
    note: "Held item #16 cue rule (a stem may give numbers the learner cannot know, not the tested actions or their order), Luke 2026-12-27; rule covers queue A6 (s29 Q39: keyed option named the complication; distractors plainly unsafe). strategy without \"silent killer\"/\"almost always\". New wording by Claude; needs non-Claude review (Luke: the rest checked one at a time with non-Claude review).",
  }),
]);
