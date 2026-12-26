// MAINT-2026-12-26-FB01-S23-TEXT · s23 bounded text lane L1 (Q5, Q50, Q12, Q45, Q16) (gemini-canonical)
// Preconditions from d3dbdb523dd982d030d1a980b02fea461fafb24a
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gemini_b2_02",
    path: ["stem", "zh"],
    before: "护士准备让一名新开具利辛普利处方的患者出院。护士在宣教中应包括哪些陈述？请选择所有适用项。",
    after: "护士准备让一名新开具赖诺普利处方的患者出院。护士在宣教中应包括哪些陈述？请选择所有适用项。",
    note: "s23 Q50, Astra Pro S23 independent adjudication (Project-Shrimp-S23-Independent-Adjudication-d3dbdb5.md, sha a763a255…) K3: exact EN/ZH; key, IDs, order and scoring unchanged.",
  }),
  setValue({
    id: "gemini_b2_02",
    path: ["rationale", "byChoice", {"refId": "E"}, "en"],
    before: "A metallic taste is more commonly associated with metronidazole or clarithromycin, not lisinopril.",
    after: "Lisinopril can alter taste. A metallic taste is one form of taste disturbance. Its disappearance over time cannot be guaranteed. Tell your healthcare provider if it persists or affects eating.",
    note: "s23 Q50, Astra Pro S23 independent adjudication (Project-Shrimp-S23-Independent-Adjudication-d3dbdb5.md, sha a763a255…) K3: exact EN/ZH; key, IDs, order and scoring unchanged.",
  }),
  setValue({
    id: "gemini_b2_02",
    path: ["rationale", "byChoice", {"refId": "E"}, "zh"],
    before: "金属味更常与甲硝唑或克拉霉素有关，而非利辛普利。",
    after: "赖诺普利可能引起味觉改变。口中有金属味是味觉异常的一种表现。不能保证这种症状会随时间推移而消失。若症状持续或影响进食，请告知医护人员。",
    note: "s23 Q50, Astra Pro S23 independent adjudication (Project-Shrimp-S23-Independent-Adjudication-d3dbdb5.md, sha a763a255…) K3: exact EN/ZH; key, IDs, order and scoring unchanged.",
  }),
  setValue({
    id: "gemini_c7_04",
    path: ["rationale", "correct", "en"],
    before: "Moderate to severe toxicity (typically level > 1.5-2.0 mEq/L) involves coarse tremors, neurological deficits like ataxia, confusion, and severe mental status changes. Fine tremors and mild GI upset are early side effects or signs of mild toxicity.",
    after: "Coarse tremor, ataxia with muscle hyperirritability, confusion with sedation and stupor suggest significant lithium toxicity. Fine tremor or nausea with occasional vomiting alone does not establish moderate or severe toxicity. New or worsening symptoms still require prompt assessment. If toxicity is suspected, withhold lithium, seek urgent clinical advice and check serum lithium, electrolytes and renal function. Stupor requires emergency care.",
    note: "s23 Q45, Astra Pro S23 independent adjudication (Project-Shrimp-S23-Independent-Adjudication-d3dbdb5.md, sha a763a255…) Observation 5: exact EN/ZH; key, IDs, order and scoring unchanged.",
  }),
  setValue({
    id: "gemini_c7_04",
    path: ["rationale", "correct", "zh"],
    before: "中度至重度中毒（通常浓度 > 1.5-2.0 mEq/L）涉及粗大震颤、共济失调等神经功能缺损、神志不清和严重的意识状态改变。细微手抖和轻微胃肠不适是早期副作用或轻度中毒迹象。",
    after: "粗大震颤、共济失调伴肌肉兴奋性增高、意识混乱伴嗜睡以及昏睡均提示可能存在明显锂中毒。仅凭细微手抖或恶心伴偶尔呕吐，无法判定为中度或重度中毒。出现新症状或症状加重仍需及时评估。怀疑中毒时，应暂停给予锂剂，立即寻求专业医疗指导并检查血锂、电解质和肾功能。出现昏睡需紧急救治。",
    note: "s23 Q45, Astra Pro S23 independent adjudication (Project-Shrimp-S23-Independent-Adjudication-d3dbdb5.md, sha a763a255…) Observation 5: exact EN/ZH; key, IDs, order and scoring unchanged.",
  }),
  setValue({
    id: "gemini_c7_04",
    path: ["rationale", "byChoice", {"refId": "B"}, "en"],
    before: "Ataxia and muscular hyperirritability indicate severe neurological impairment from lithium.",
    after: "Ataxia with muscle hyperirritability suggests neurologic toxicity and can occur at moderate severity.",
    note: "s23 Q45, Astra Pro S23 independent adjudication (Project-Shrimp-S23-Independent-Adjudication-d3dbdb5.md, sha a763a255…) Observation 5: exact EN/ZH; key, IDs, order and scoring unchanged.",
  }),
  setValue({
    id: "gemini_c7_04",
    path: ["rationale", "byChoice", {"refId": "B"}, "zh"],
    before: "共济失调和肌肉过度兴奋表明锂引起了严重的神经系统受损。",
    after: "共济失调伴肌肉兴奋性增高提示神经系统毒性，中度中毒时即可出现。",
    note: "s23 Q45, Astra Pro S23 independent adjudication (Project-Shrimp-S23-Independent-Adjudication-d3dbdb5.md, sha a763a255…) Observation 5: exact EN/ZH; key, IDs, order and scoring unchanged.",
  }),
  setValue({
    id: "gemini_c7_04",
    path: ["rationale", "byChoice", {"refId": "C"}, "en"],
    before: "Fine hand tremors are common expected side effects.",
    after: "A fine hand tremor can occur during treatment or early toxicity. Assess a new or worsening tremor promptly.",
    note: "s23 Q45, Astra Pro S23 independent adjudication (Project-Shrimp-S23-Independent-Adjudication-d3dbdb5.md, sha a763a255…) Observation 5: exact EN/ZH; key, IDs, order and scoring unchanged.",
  }),
  setValue({
    id: "gemini_c7_04",
    path: ["rationale", "byChoice", {"refId": "C"}, "zh"],
    before: "细微手抖是常见的预期副作用。",
    after: "治疗期间或中毒早期均可能出现细微手抖。若手抖新发或加重，应及时评估。",
    note: "s23 Q45, Astra Pro S23 independent adjudication (Project-Shrimp-S23-Independent-Adjudication-d3dbdb5.md, sha a763a255…) Observation 5: exact EN/ZH; key, IDs, order and scoring unchanged.",
  }),
  setValue({
    id: "gemini_c7_04",
    path: ["rationale", "byChoice", {"refId": "D"}, "en"],
    before: "Mild nausea is common; persistent vomiting is more indicative of advancing toxicity, but 'occasional' is often early.",
    after: "Nausea and occasional vomiting may signal toxicity. Assess promptly, even though these symptoms alone do not establish moderate or severe toxicity.",
    note: "s23 Q45, Astra Pro S23 independent adjudication (Project-Shrimp-S23-Independent-Adjudication-d3dbdb5.md, sha a763a255…) Observation 5: exact EN/ZH; key, IDs, order and scoring unchanged.",
  }),
  setValue({
    id: "gemini_c7_04",
    path: ["rationale", "byChoice", {"refId": "D"}, "zh"],
    before: "轻度恶心很常见；持续性呕吐更能说明中毒加深，但“偶尔”通常出现在早期。",
    after: "恶心和偶尔呕吐可能提示中毒。虽然仅凭这些症状无法判定为中度或重度中毒，仍应及时评估。",
    note: "s23 Q45, Astra Pro S23 independent adjudication (Project-Shrimp-S23-Independent-Adjudication-d3dbdb5.md, sha a763a255…) Observation 5: exact EN/ZH; key, IDs, order and scoring unchanged.",
  }),
  setValue({
    id: "gemini_d5_09",
    path: ["testTakingStrategy", "en"],
    before: "Memorize the acronym ISBARR. It is a standard tool used in NCLEX and clinical practice to improve safety during hand-offs.",
    after: "Use ISBAR for this handoff. Identify yourself and the client, state the current situation, give relevant background, share your assessment and recommend next steps.",
    note: "s23 Q16, Astra Pro S23 independent adjudication (Project-Shrimp-S23-Independent-Adjudication-d3dbdb5.md, sha a763a255…) Observation 4: exact EN/ZH; key, IDs, order and scoring unchanged.",
  }),
  setValue({
    id: "gemini_d5_09",
    path: ["testTakingStrategy", "zh"],
    before: "记住缩写 ISBARR。它是 NCLEX 和临床实践中用于提高交接班安全性的标准工具。",
    after: "本次交班采用 ISBAR。先说明自己和患者的身份，再说明现状、提供相关背景、报告评估结果并提出下一步建议。",
    note: "s23 Q16, Astra Pro S23 independent adjudication (Project-Shrimp-S23-Independent-Adjudication-d3dbdb5.md, sha a763a255…) Observation 4: exact EN/ZH; key, IDs, order and scoring unchanged.",
  }),
]);
