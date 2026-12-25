// MAINT-2026-12-25-FB01-S28-TEACHING · s28 teaching group (Q35, Q37, Q53, Q58) (gemini-canonical)
// Preconditions from 198e93660f3923b4b0f3a4cf2cbce8edfb36a1cc
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gemini_d4_09",
    path: ["rationale", "correct"],
    before: {"en": "Retrograde amnesia and confusion are common side effects of ECT. These symptoms are usually temporary and resolve over a period of weeks to months.", "zh": "逆行性遗忘和意识模糊是 ECT 的常见副作用。这些症状通常是暂时性的，会在几周到几个月内消失。"},
    after: {"en": "Confusion immediately after ECT usually resolves within minutes to a few hours. Memory difficulties may improve over subsequent weeks, although some gaps in memories of past events can persist. Prolonged or worsening confusion requires assessment.", "zh": "ECT 后立即出现的意识模糊通常在数分钟至数小时内缓解。记忆困难可能在随后数周内逐渐改善，但部分既往事件的记忆缺失可能持续存在。持续或加重的意识模糊需要进一步评估。"},
    note: "s28 Q37, Astra Pro independent adjudication 2026-12-25 (RETURN): bounded repair; key, IDs and order unchanged.",
  }),
  setValue({
    id: "gemini_d4_09",
    path: ["rationale", "byChoice", {"refId": "C"}],
    before: {"refId": "C", "en": "Memory loss is usually not permanent; brain function returns to baseline.", "zh": "记忆丧失通常不是永久性的；大脑功能会恢复到基线水平。"},
    after: {"refId": "C", "en": "Memory problems often improve, although some memories may remain incomplete. Permanent, unchanging memory loss is not inevitable.", "zh": "记忆问题通常会改善，但部分记忆可能仍不完整。并非所有记忆缺失都会永久存在且毫无改善。"},
    note: "s28 Q37, Astra Pro independent adjudication 2026-12-25 (RETURN): bounded repair; key, IDs and order unchanged.",
  }),
  setValue({
    id: "gen_psi_batch2_10",
    path: ["options", {"id": "C"}],
    before: {"id": "C", "en": "Allow the client time to perform the rituals but set limits on the frequency.", "zh": "允许患者有时间进行仪式，但限制频率。"},
    after: {"id": "C", "en": "Work with the client to protect injured skin and gradually reduce ritual washing as part of the treatment plan.", "zh": "按照治疗计划与患者共同保护受损皮肤，并逐步减少强迫性洗手行为。"},
    note: "s28 Q35, Astra Pro independent adjudication 2026-12-25 (RETURN): bounded repair; key, IDs and order unchanged.",
  }),
  setValue({
    id: "gen_psi_batch2_10",
    path: ["rationale", "correct"],
    before: {"en": "In the initial phase of OCD treatment, the nurse should allow the client to perform rituals to prevent extreme anxiety, while gradually setting limits to reduce the behavior and its complications.", "zh": "在强迫症治疗的初始阶段，护士应允许患者进行仪式以防止极度焦虑，同时逐渐设定限制以减少该行为及其并发症。"},
    after: {"en": "Initial care should address skin injury and support a collaborative plan to reduce compulsions gradually. Avoid abrupt coercive restrictions and reinforce the agreed response-prevention strategies.", "zh": "初期护理应处理皮肤损伤，并支持与患者共同制定的逐步减少强迫行为的计划。避免突然采取强制性限制，并支持双方商定的反应预防策略。"},
    note: "s28 Q35, Astra Pro independent adjudication 2026-12-25 (RETURN): bounded repair; key, IDs and order unchanged.",
  }),
  setValue({
    id: "gen_psi_batch2_10",
    path: ["rationale", "byChoice", {"refId": "B"}],
    before: {"refId": "B", "en": "While medication may be used, the question asks for a nursing intervention regarding the ritualistic behavior.", "zh": "虽然可以使用药物，但问题询问的是针对仪式行为的护理干预。"},
    after: {"refId": "B", "en": "Administering prescribed medication is a nursing intervention. Routinely giving an anxiolytic before each ritual does not help the client practice resisting the compulsion.", "zh": "遵医嘱给药属于护理措施。每次仪式行为前常规给予抗焦虑药物，不能帮助患者练习抵抗强迫冲动。"},
    note: "s28 Q35, Astra Pro independent adjudication 2026-12-25 (RETURN): bounded repair; key, IDs and order unchanged.",
  }),
  setValue({
    id: "gen_psi_batch2_10",
    path: ["rationale", "byChoice", {"refId": "C"}],
    before: {"refId": "C", "en": "This approach balances safety and anxiety management in the early phase of treatment.", "zh": "这种方法平衡了治疗早期的安全和焦虑管理。"},
    after: {"refId": "C", "en": "Protecting the injured skin while working with the client on a gradual, agreed reduction in washing addresses the immediate injury and supports response prevention.", "zh": "在保护受损皮肤的同时，与患者共同商定并逐步减少洗手行为，既处理了当前的损伤，也支持反应预防。"},
    note: "s28 Q35, Astra Pro independent adjudication 2026-12-25 (RETURN): bounded repair; key, IDs and order unchanged.",
  }),
  setValue({
    id: "gen_psi_batch2_10",
    path: ["testTakingStrategy"],
    before: {"en": "Remember that rituals in OCD are a defense against anxiety; stopping them abruptly without other coping mechanisms is detrimental.", "zh": "记住强迫症中的仪式是对抗焦虑的一种防御；在没有其他应对机制的情况下突然停止仪式是有害的。"},
    after: {"en": "Early OCD care combines physical safety with a collaborative, gradual plan to reduce compulsions. Avoid abrupt, coercive bans and approaches that work around each ritual instead of helping the client resist it.", "zh": "强迫症的早期护理应兼顾身体安全，并与患者共同制定逐步减少强迫行为的计划。避免突然、强制性的禁止，也避免只是围绕每次仪式行为采取措施而不帮助患者抵抗强迫冲动。"},
    note: "s28 Q35, Astra Pro independent adjudication 2026-12-25 (RETURN): bounded repair; key, IDs and order unchanged.",
  }),
]);
