// MAINT-2026-12-25-FB01-S27-LANGUAGE · s27 language (gemini-canonical)
// Preconditions from 1b6bef19c346fb70b35d770e7f41b85a3682b3b8
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "trad_batchD_15",
    path: ["stem", "zh"],
    before: "护士正在为一名意识不清的患者进行口腔卫生。为了安全，哪项行动是优先考虑的？",
    after: "护士正在为一名意识丧失的患者进行口腔护理。为保障安全，应优先采取哪项措施？",
    note: "Astra Pro s27 independent adjudication (ASTRA-PRO-S27-INDEPENDENT-ADJUDICATION-2026-12-25.md, sha b90caeba…) Q2 REPAIR: exact EN/ZH; key, IDs and order unchanged.",
  }),
  setValue({
    id: "trad_batchD_15",
    path: ["rationale", "correct", "zh"],
    before: "为意识不清的患者进行口腔护理时，最高优先级是预防误吸。侧卧位可以使分泌物从口腔流出，而不是流入气管。",
    after: "为意识丧失的患者进行口腔护理时，首要任务是预防误吸。侧卧有助于分泌物流出口腔，降低其进入气管的风险。",
    note: "Astra Pro s27 independent adjudication (ASTRA-PRO-S27-INDEPENDENT-ADJUDICATION-2026-12-25.md, sha b90caeba…) Q2 REPAIR: exact EN/ZH; key, IDs and order unchanged.",
  }),
  setValue({
    id: "trad_batchD_15",
    path: ["testTakingStrategy", "zh"],
    before: "应用 ABC 原则（气道、呼吸、循环）。对于意识不清的患者，保护气道（预防误吸）始终是优先事项。",
    after: "按 ABC 原则（气道、呼吸、循环）判断优先顺序。为意识丧失的患者进行口腔护理时，首先要保护气道、预防误吸。",
    note: "Astra Pro s27 independent adjudication (ASTRA-PRO-S27-INDEPENDENT-ADJUDICATION-2026-12-25.md, sha b90caeba…) Q2 REPAIR: exact EN/ZH; key, IDs and order unchanged.",
  }),
  setValue({
    id: "trad_batchD_15",
    path: ["glossary", 0, "termZh"],
    before: "意识不清",
    after: "意识丧失",
    note: "Astra Pro s27 independent adjudication (ASTRA-PRO-S27-INDEPENDENT-ADJUDICATION-2026-12-25.md, sha b90caeba…) Q2 REPAIR: exact EN/ZH; key, IDs and order unchanged.",
  }),
  setValue({
    id: "gemini_b3_05",
    path: ["rationale", "byChoice", {"refId": "A"}, "zh"],
    before: "适合青少年。",
    after: "这是埃里克森理论中青少年阶段的主要发展任务。",
    note: "Astra Pro s27 independent adjudication (ASTRA-PRO-S27-INDEPENDENT-ADJUDICATION-2026-12-25.md, sha b90caeba…) Q36 REPAIR: exact EN/ZH; key, IDs and order unchanged.",
  }),
  setValue({
    id: "gemini_p5_01",
    path: ["options", {"id": "B"}, "zh"],
    before: "评估下肢周围水肿情况。",
    after: "评估双下肢有无水肿。",
    note: "Astra Pro s27 independent adjudication (ASTRA-PRO-S27-INDEPENDENT-ADJUDICATION-2026-12-25.md, sha b90caeba…) Q37 REPAIR: exact EN/ZH; key, IDs and order unchanged.",
  }),
  setValue({
    id: "gemini_b10_10",
    path: ["rationale", "byChoice", {"refId": "B"}, "en"],
    before: "Common neurological finding in infants with ICP.",
    after: "A high-pitched cry can occur in infants with increased intracranial pressure.",
    note: "Astra Pro s27 independent adjudication (ASTRA-PRO-S27-INDEPENDENT-ADJUDICATION-2026-12-25.md, sha b90caeba…) Q47 REPAIR: exact EN/ZH; key, IDs and order unchanged.",
  }),
  setValue({
    id: "gemini_b10_10",
    path: ["rationale", "byChoice", {"refId": "B"}, "zh"],
    before: "ICP 婴儿常见的神经系统发现。",
    after: "颅内压增高的婴儿可能出现高调、尖锐的哭声。",
    note: "Astra Pro s27 independent adjudication (ASTRA-PRO-S27-INDEPENDENT-ADJUDICATION-2026-12-25.md, sha b90caeba…) Q47 REPAIR: exact EN/ZH; key, IDs and order unchanged.",
  }),
  setValue({
    id: "gemini_b10_10",
    path: ["testTakingStrategy", "en"],
    before: "Differentiate between the clinical signs of ICP in an infant (whose sutures are not fused) versus an adult.",
    after: "Compare signs of increased intracranial pressure in infants with open cranial sutures with those in adults.",
    note: "Astra Pro s27 independent adjudication (ASTRA-PRO-S27-INDEPENDENT-ADJUDICATION-2026-12-25.md, sha b90caeba…) Q47 REPAIR: exact EN/ZH; key, IDs and order unchanged.",
  }),
  setValue({
    id: "gemini_b10_10",
    path: ["testTakingStrategy", "zh"],
    before: "区分婴儿（骨缝未闭合）与成人的 ICP 临床体征。",
    after: "注意区分颅缝尚未闭合的婴儿与成人在颅内压增高时的不同表现。",
    note: "Astra Pro s27 independent adjudication (ASTRA-PRO-S27-INDEPENDENT-ADJUDICATION-2026-12-25.md, sha b90caeba…) Q47 REPAIR: exact EN/ZH; key, IDs and order unchanged.",
  }),
  setValue({
    id: "gemini_sic_ngn_2026_06_21_q13",
    path: ["rationale", "byChoice", {"refId": "2"}, "en"],
    before: "The cane and the weak leg move forward to share weight-bearing, followed by the strong leg.",
    after: "In this sequence, the left leg advances after the cane and before the right leg.",
    note: "Astra Pro s27 independent adjudication (ASTRA-PRO-S27-INDEPENDENT-ADJUDICATION-2026-12-25.md, sha b90caeba…) Q43 REPAIR (scoped: rationale.byChoice[2] only): exact EN/ZH; key, IDs and order unchanged.",
  }),
  setValue({
    id: "gemini_sic_ngn_2026_06_21_q13",
    path: ["rationale", "byChoice", {"refId": "2"}, "zh"],
    before: "手杖和弱肢一起向前迈出以分担负重，然后是强健的下肢。",
    after: "按本例步法，手杖先向前放稳，随后迈左腿，再迈右腿。",
    note: "Astra Pro s27 independent adjudication (ASTRA-PRO-S27-INDEPENDENT-ADJUDICATION-2026-12-25.md, sha b90caeba…) Q43 REPAIR (scoped: rationale.byChoice[2] only): exact EN/ZH; key, IDs and order unchanged.",
  }),
]);
