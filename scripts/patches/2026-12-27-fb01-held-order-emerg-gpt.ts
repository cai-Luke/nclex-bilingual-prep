// MAINT-2026-12-27-FB01-HELD-ORDER-EMERG · held-item owner dispositions, batch 4a (ordering family: emergencies) (gpt-canonical)
// Preconditions from 604054b50c32ad17529adc5f7d6183faaca1160a
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gpt_canonical_or_cord_prolapse_078",
    path: ["itemType"],
    before: "ordered_response",
    after: "multiple_choice",
    note: "Held-item #14 (ordering family, emergencies first), approved by Luke 2026-12-27. Astra Pro S28 Q51 recommended redesign: ordered_response -> role-specific single best answer (multiple_choice).",
  }),
  setValue({
    id: "gpt_canonical_or_cord_prolapse_078",
    path: ["stem"],
    before: {"en": "After rupture of membranes, the fetal heart rate drops suddenly and the nurse sees the umbilical cord at the vaginal opening. Place the actions in order.", "zh": "胎膜破裂后，胎心率突然下降，护士在阴道口看到脐带。请按顺序排列护理措施。"},
    after: {"en": "After rupture of membranes, the fetal heart rate suddenly falls and the umbilical cord is visible at the vaginal opening. Another nurse is activating the obstetric emergency response, and the team is preparing for urgent birth. What should the bedside nurse do immediately to relieve cord compression manually?", "zh": "胎膜破裂后，胎心率突然下降，阴道口可见脐带。另一名护士正在启动产科急救响应，团队正准备紧急分娩。床旁护士应立即采取哪项手法缓解脐带受压？"},
    note: "Held-item #14 (ordering family, emergencies first), approved by Luke 2026-12-27. Astra Pro S28 Q51 recommended redesign: stem, exact EN/ZH.",
  }),
  setValue({
    id: "gpt_canonical_or_cord_prolapse_078",
    path: ["options"],
    before: [{"id": "D", "en": "Prepare for emergency birth while maintaining pressure off the cord.", "zh": "在持续减轻脐带受压的同时准备紧急分娩。"}, {"id": "B", "en": "Use a sterile gloved hand to lift the presenting part off the cord.", "zh": "用戴无菌手套的手将先露部从脐带上托起。"}, {"id": "C", "en": "Position the client knee-chest or Trendelenburg.", "zh": "让患者采取膝胸位或头低脚高位。"}, {"id": "A", "en": "Call for help and notify the provider.", "zh": "呼叫帮助并通知医疗提供者。"}],
    after: [{"id": "B", "en": "Gently push the cord back into the vagina above the presenting part", "zh": "将脐带轻轻推回阴道内、先露部上方"}, {"id": "D", "en": "Help the client sit upright in high Fowler's position", "zh": "协助患者取高坐卧位（端坐）"}, {"id": "A", "en": "Use a gloved hand to elevate the presenting part and maintain decompression while the team prepares for birth", "zh": "用戴手套的手托起胎儿先露部，在团队准备分娩期间持续减轻脐带受压"}, {"id": "C", "en": "Leave the bedside to call the provider directly", "zh": "离开床旁，直接打电话通知医生"}],
    note: "Held-item #14 (ordering family, emergencies first), approved by Luke 2026-12-27. Astra Pro S28 Q51 recommended redesign: option A is Astra's intended correct concept, exact EN/ZH; B, C, D are new distractors (B and C follow the distractor types named in S28-HOLDS-REDESIGN-OPTIONS). Other text is NEW WORDING by Claude; needs non-Claude review.",
  }),
  setValue({
    id: "gpt_canonical_or_cord_prolapse_078",
    path: ["correct"],
    before: ["A", "B", "C", "D"],
    after: ["A"],
    note: "Held-item #14 (ordering family, emergencies first), approved by Luke 2026-12-27. Astra Pro S28 Q51 recommended redesign: key A (Astra's concept).",
  }),
  setValue({
    id: "gpt_canonical_or_cord_prolapse_078",
    path: ["rationale"],
    before: {"correct": {"en": "Cord prolapse threatens fetal oxygenation. The nurse calls for help, relieves pressure on the cord, positions to reduce compression, and prepares for emergency birth.", "zh": "脐带脱垂威胁胎儿氧合。护士应呼叫帮助、解除脐带受压、摆位减少压迫，并准备紧急分娩。"}, "byChoice": [{"refId": "A", "en": "Immediate help is needed for an obstetric emergency.", "zh": "产科急症需要立即呼叫帮助。"}, {"refId": "B", "en": "Lifting the presenting part relieves cord compression.", "zh": "托起先露部可解除脐带受压。"}, {"refId": "C", "en": "Knee-chest or Trendelenburg uses gravity to reduce compression.", "zh": "膝胸位或头低脚高位利用重力减少压迫。"}, {"refId": "D", "en": "Emergency birth is usually needed while pressure relief is maintained.", "zh": "通常需要紧急分娩，同时维持解除压迫。"}]},
    after: {"correct": {"en": "Umbilical cord prolapse threatens fetal oxygenation. Calling for help, relieving compression, positioning and preparing for birth happen at the same time, not in sequence. With help already being summoned, the bedside nurse's job is manual decompression: a gloved hand lifts the presenting part off the cord and stays in place until birth. Handle the cord as little as possible, because handling can cause it to spasm. Knee-chest or a head-down left lateral position helps reduce compression.", "zh": "脐带脱垂威胁胎儿氧合。呼叫帮助、减轻压迫、调整体位和准备分娩应同时进行，而非依次进行。既然已有人呼叫支援，床旁护士的任务是手法减压：用戴手套的手将先露部从脐带上托起，并持续保持直至分娩。应尽量少触碰脐带，因为触碰可引起脐血管痉挛。膝胸位或头低左侧卧位有助于减轻压迫。"}, "byChoice": [{"refId": "A", "en": "Elevating the presenting part relieves pressure on the cord directly and is maintained until birth.", "zh": "托起先露部可直接解除脐带受压，并持续至分娩。"}, {"refId": "B", "en": "Pushing the cord back is not the nurse's action; handling the cord can cause vasospasm and delays relieving compression.", "zh": "将脐带推回不是护士应采取的措施；触碰脐带可引起血管痉挛，并延误解除压迫。"}, {"refId": "C", "en": "Help is already being activated; leaving the bedside abandons decompression when the fetus needs it.", "zh": "已有人在启动急救响应；离开床旁会中断胎儿急需的减压。"}, {"refId": "D", "en": "Sitting upright lets gravity push the presenting part down onto the cord, increasing compression.", "zh": "端坐会使先露部在重力作用下压向脐带，加重受压。"}]},
    note: "Held-item #14 (ordering family, emergencies first), approved by Luke 2026-12-27. Astra Pro S28 Q51 recommended redesign: rationale reflects Astra's required content (concurrent actions, minimal cord handling, knee-chest or head-down left lateral positioning). Other text is NEW WORDING by Claude; needs non-Claude review.",
  }),
  setValue({
    id: "gpt_canonical_or_cord_prolapse_078",
    path: ["testTakingStrategy"],
    before: {"en": "For cord prolapse, think fetal oxygenation: call, relieve pressure, position, prepare for emergency birth.", "zh": "脐带脱垂题想到胎儿氧合：呼叫、解除压迫、摆位、准备紧急分娩。"},
    after: {"en": "In cord prolapse the actions are simultaneous. When help is already on the way, choose the action that relieves pressure on the cord now.", "zh": "脐带脱垂时各项措施同时进行。若已有人呼叫支援，应选择能立即解除脐带受压的措施。"},
    note: "Held-item #14 (ordering family, emergencies first), approved by Luke 2026-12-27. Astra Pro S28 Q51 recommended redesign. Other text is NEW WORDING by Claude; needs non-Claude review.",
  }),
]);
