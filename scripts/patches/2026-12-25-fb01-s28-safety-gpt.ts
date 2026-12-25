// MAINT-2026-12-25-FB01-S28-SAFETY · s28 safety group (Q12, Q27, Q52, Q15) (gpt-canonical)
// Preconditions from 198e93660f3923b4b0f3a4cf2cbce8edfb36a1cc
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gpt_deepen_2026_06_22_bow_04",
    path: ["bowtie", "actions", "tokens", {"id": "a4"}],
    before: {"id": "a4", "en": "Restrict oral fluids unless specifically prescribed", "zh": "限制口服液体，除非有明确医嘱"},
    after: {"id": "a4", "en": "Restrict fluid intake to lower the serum lithium level", "zh": "限制液体摄入以降低血清锂浓度"},
    note: "s28 Q27, Astra Pro independent adjudication 2026-12-25 (RETURN): bounded repair; key, IDs and order unchanged.",
  }),
  setValue({
    id: "gpt_deepen_2026_06_22_bow_04",
    path: ["bowtie", "actions", "tokens", {"id": "a2"}],
    before: {"id": "a2", "en": "Notify the provider of neurologic findings and lithium level", "zh": "将神经系统表现和锂浓度通知医嘱提供者"},
    after: {"id": "a2", "en": "Immediately notify the provider of the neurologic findings and elevated lithium level", "zh": "立即将神经系统异常表现及血清锂浓度升高的情况报告医生"},
    note: "s28 Q27, Astra Pro independent adjudication 2026-12-25 (RETURN): bounded repair; key, IDs and order unchanged.",
  }),
  setValue({
    id: "gpt_deepen_2026_06_22_bow_04",
    path: ["rationale", "byChoice", {"refId": "a4"}],
    before: {"refId": "a4", "en": "Restricting oral fluids may worsen dehydration and lithium retention unless specifically prescribed for another reason.", "zh": "限制口服液体可能加重脱水和锂潴留，除非因其他原因有明确医嘱。"},
    after: {"refId": "a4", "en": "Fluid restriction can worsen volume depletion and lithium retention. Assess hydration and swallowing safety, and obtain urgent guidance for fluid replacement.", "zh": "限制液体摄入可能加重容量不足和锂潴留。应评估水合状态及吞咽安全性，并立即寻求补液处理指导。"},
    note: "s28 Q27, Astra Pro independent adjudication 2026-12-25 (RETURN): bounded repair; key, IDs and order unchanged.",
  }),
  setValue({
    id: "gpt_deepen_2026_06_22_bow_04",
    path: ["rationale", "correct"],
    before: {"en": "Vomiting, diarrhea, neurologic changes, and an elevated serum lithium level indicate lithium toxicity. The nurse should hold lithium and notify the provider, while monitoring neurologic status and renal/fluid indicators.", "zh": "呕吐、腹泻、神经系统变化和血清锂浓度升高提示锂中毒。护士应暂停锂剂并通知医嘱提供者，同时监测神经状态以及肾功能和液体相关指标。"},
    after: {"en": "Gastrointestinal fluid loss, coarse tremor, ataxia, confusion and an elevated serum lithium level indicate lithium toxicity requiring urgent evaluation. Withhold lithium, escalate care immediately, and monitor neurologic status, renal function and fluid balance.", "zh": "胃肠道液体丢失、粗大震颤、共济失调、意识混乱及血清锂浓度升高提示锂中毒，需要紧急评估。暂停锂剂，立即升级处理，并监测神经系统状态、肾功能及液体平衡。"},
    note: "s28 Q27, Astra Pro independent adjudication 2026-12-25 (RETURN): bounded repair; key, IDs and order unchanged.",
  }),
]);
