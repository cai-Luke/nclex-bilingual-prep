// MAINT-2026-12-27-FB01-HELD-ORDER-EMERG · held-item owner dispositions, batch 4a (ordering family: emergencies) (gemini-canonical)
// Preconditions from 604054b50c32ad17529adc5f7d6183faaca1160a
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gemini_jun05_a_or_chest_tube_disconnection_13",
    path: ["itemType"],
    before: "ordered_response",
    after: "multiple_choice",
    note: "Held-item #14 (ordering family, emergencies first), approved by Luke 2026-12-27. Astra Pro S31 B2 recommended redesign: ordered_response -> single best answer (multiple_choice).",
  }),
  setValue({
    id: "gemini_jun05_a_or_chest_tube_disconnection_13",
    path: ["stem"],
    before: {"en": "A client with a left pneumothorax has a chest tube connected to a closed water-seal drainage system. While turning the client, the chest tube accidentally becomes disconnected from the drainage tubing. Place the nursing actions in the correct sequential order.", "zh": "一名左侧气胸患者留置有连接在密闭式水封瓶引流系统上的胸腔引流管。在协助患者翻身时，胸腔引流管意外与引流管路脱开。请按正确的顺序排列护理操作。"},
    after: {"en": "A client's chest tube remains in the pleural space but has disconnected from the drainage tubing. Help has been summoned. Immediate safe reconnection is unavailable, and the unit's emergency procedure permits a temporary water seal. Which action should the nurse take to reestablish the seal while a replacement system is prepared?", "zh": "患者的胸腔引流管仍位于胸膜腔内，但已与引流系统管路脱开。护士已呼叫协助，目前无法立即安全地重新连接，且本科室应急流程允许建立临时水封。在准备新的引流系统期间，护士应采取哪项措施重新建立水封？"},
    note: "Held-item #14 (ordering family, emergencies first), approved by Luke 2026-12-27. Astra Pro S31 B2 recommended redesign: stem, exact EN/ZH.",
  }),
  setValue({
    id: "gemini_jun05_a_or_chest_tube_disconnection_13",
    path: ["options"],
    before: [{"id": "A", "en": "Immerse the distal end of the chest tube in a bottle of sterile water.", "zh": "将胸腔引流管的远端浸入一瓶无菌水中。"}, {"id": "D", "en": "Obtain and set up a new sterile chest drainage system.", "zh": "获取并组装一套新的无菌胸腔引流系统。"}, {"id": "B", "en": "Assess the client's breath sounds and respiratory effort.", "zh": "评估患者的呼吸音和呼吸努力程度。"}, {"id": "C", "en": "Notify the healthcare provider of the event.", "zh": "将该事件通知医疗服务提供者。"}],
    after: [{"id": "C", "en": "Cover the open end of the chest tube with a dry sterile gauze dressing", "zh": "用干燥的无菌纱布覆盖胸腔引流管的开放端"}, {"id": "A", "en": "Immerse the open end of the patient-side chest tube below the surface of sterile water to the depth specified by the emergency procedure", "zh": "按照应急流程规定的深度，将患者侧胸腔引流管的开放端浸入无菌水液面以下"}, {"id": "D", "en": "Ask the client to hold their breath until the replacement system is connected", "zh": "让患者屏住呼吸，直到新的引流系统连接好"}, {"id": "B", "en": "Clamp the chest tube close to the chest wall until the replacement system is connected", "zh": "在新的引流系统连接好之前，在靠近胸壁处夹闭胸腔引流管"}],
    note: "Held-item #14 (ordering family, emergencies first), approved by Luke 2026-12-27. Astra Pro S31 B2 recommended redesign: option A is Astra's intended correct concept, exact EN/ZH; options B, C, D are new distractors. Other text is NEW WORDING by Claude; needs non-Claude review.",
  }),
  setValue({
    id: "gemini_jun05_a_or_chest_tube_disconnection_13",
    path: ["correct"],
    before: ["A", "B", "C", "D"],
    after: ["A"],
    note: "Held-item #14 (ordering family, emergencies first), approved by Luke 2026-12-27. Astra Pro S31 B2 recommended redesign: key A (Astra's concept).",
  }),
  setValue({
    id: "gemini_jun05_a_or_chest_tube_disconnection_13",
    path: ["rationale"],
    before: {"correct": {"en": "The immediate priority when a chest tube disconnects from its system is to submerge the distal end in 2 cm of sterile water. This acts as a temporary water seal and prevents air from rushing back into the pleural space, causing a tension pneumothorax. Next, the nurse should immediately assess the client's respiratory status. Following assessment, the provider should be notified, and finally, a new sterile drainage system should be prepared and connected.", "zh": "当胸腔引流管与系统断开时，首要任务是立即将引流管的远端浸入 2 厘米深的无菌水中。这起到临时水封的作用，可防止空气涌回胸膜腔，引发张力性气胸。接下来，护士应立即评估患者的呼吸状况。评估后，应通知医生，最后，准备并连接新的无菌引流系统。"}, "byChoice": [{"refId": "A", "en": "Immersing the tube in sterile water is the immediate safety priority to establish a temporary water seal and prevent atmospheric air from entering the pleural cavity.", "zh": "将引流管浸入无菌水中是首要的安全优先级，以建立临时水封并防止外界空气进入胸膜腔。"}, {"refId": "B", "en": "Assessing the client's clinical status is the second step to determine if the client is experiencing acute respiratory distress or pneumothorax re-accumulation.", "zh": "评估患者的临床状况是第二步，以确定患者是否正在经历急性呼吸困难或气胸复发。"}, {"refId": "C", "en": "Notifying the healthcare provider must happen once the patient's immediate safety is secured and initial assessment is completed.", "zh": "一旦保障了患者的直接安全并完成了初步评估，就必须通知医疗服务提供者。"}, {"refId": "D", "en": "Obtaining and connecting a new sterile drainage system is a corrective step performed after the client's condition has been stabilized and assessed.", "zh": "获取并连接新的无菌引流系统是在患者情况稳定并经评估后进行的纠正性步骤。"}]},
    after: {"correct": {"en": "Submerging the open end of the patient-side tube below the surface of sterile water creates a temporary water seal: air and fluid can leave the pleural space, but outside air cannot be drawn in, which protects against a recurrent or tension pneumothorax. Use the depth the procedure specifies (often about 2 cm below the surface). At the same time, the nurse promptly assesses breathing and breath sounds, makes sure the provider is notified, and restores a sealed drainage system as soon as possible. Prolonged clamping is avoided.", "zh": "将患者侧引流管的开放端浸入无菌水液面以下可形成临时水封：空气和液体可以排出胸膜腔，但外界空气无法被吸入，从而防止气胸复发或张力性气胸。浸入深度按流程规定（通常约在液面下 2 cm）。与此同时，护士应及时评估呼吸和呼吸音，确保已通知医生，并尽快恢复密闭引流系统。应避免长时间夹闭引流管。"}, "byChoice": [{"refId": "A", "en": "A temporary water seal lets air escape but stops outside air from entering the pleural space until drainage is restored.", "zh": "临时水封可让空气排出，同时阻止外界空气进入胸膜腔，直到恢复引流。"}, {"refId": "B", "en": "Clamping traps air that is still leaking into the pleural space and can cause a tension pneumothorax; it is not a routine way to bridge a disconnection.", "zh": "夹闭会使仍在漏入胸膜腔的空气无法排出，可能引起张力性气胸；不能作为处理脱开的常规过渡方法。"}, {"refId": "C", "en": "Gauze does not form a one-way seal, so it neither keeps outside air out reliably nor lets trapped air escape safely.", "zh": "纱布无法形成单向密封，既不能可靠阻止外界空气进入，也不能让积聚的空气安全排出。"}, {"refId": "D", "en": "Breath-holding cannot be sustained and does not create a seal; the tube needs a water seal now.", "zh": "屏气无法持续，也不能形成密封；引流管需要立即建立水封。"}]},
    note: "Held-item #14 (ordering family, emergencies first), approved by Luke 2026-12-27. Astra Pro S31 B2 recommended redesign: rationale reflects Astra's required content (prompt assessment, assistance, notification, definitive restoration, no prolonged clamping; depth per procedure). Other text is NEW WORDING by Claude; needs non-Claude review.",
  }),
  setValue({
    id: "gemini_jun05_a_or_chest_tube_disconnection_13",
    path: ["testTakingStrategy"],
    before: {"en": "Remember the hierarchy of interventions. Creating a temporary water seal (submerging in sterile water) prevents immediate life-threatening injury and must be performed before assessment and notification.", "zh": "记住干预措施的层级关系。建立临时水封（浸入无菌水中）可防止即刻危及生命的伤害，必须在评估和通知之前进行。"},
    after: {"en": "For a disconnected chest tube, think \"keep air out, let air escape\": a temporary water seal does both, while clamping and occlusive covers can trap air.", "zh": "胸腔引流管脱开时，记住“阻止空气进入、让空气排出”：临时水封两者兼顾，而夹闭或封闭覆盖可能使空气积聚。"},
    note: "Held-item #14 (ordering family, emergencies first), approved by Luke 2026-12-27. Astra Pro S31 B2 recommended redesign. Other text is NEW WORDING by Claude; needs non-Claude review.",
  }),
]);
