// MAINT-2026-12-25-FB01-S30-P0 · s30 P0 clinical (lane A) (gpt-canonical)
// Preconditions from e4161aa1f53e1b941f1b6d40e34176ca25047b7d
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gpt_hl_moc_chain_command_01",
    path: ["stem", "zh"],
    before: "标出需要护士长/带班护士启动指挥链处理的记录内容。",
    after: "标出需要带班护士按指挥链逐级上报的那条记录。",
    note: "s30 Q22, Astra Pro S30 independent adjudication (ASTRA-PRO-S30-INDEPENDENT-ADJUDICATION-2026-12-25.md, sha 1c52cc7a…) REPAIR: exact EN/ZH; key, IDs and order unchanged.",
  }),
  setValue({
    id: "gpt_hl_moc_chain_command_01",
    path: ["rationale", "correct", "en"],
    before: "A post-thyroidectomy client with increasing neck tightness and swelling may be developing a hematoma that can rapidly obstruct the airway. If the provider does not respond appropriately to an urgent safety threat, the nurse must escalate through the chain of command.",
    after: "Increasing neck tightness and swelling after thyroidectomy may signal a hematoma that can obstruct the airway. Keep the head elevated, give oxygen and assess the airway while obtaining immediate senior surgical review. With review delayed here, summon anesthesia or the emergency airway team now per local protocol. Activate the local rapid response or airway emergency system immediately for rapidly expanding swelling or airway compromise. Escalate the unsafe delay through the chain of command in parallel.",
    note: "s30 Q22, Astra Pro S30 independent adjudication (ASTRA-PRO-S30-INDEPENDENT-ADJUDICATION-2026-12-25.md, sha 1c52cc7a…) REPAIR: exact EN/ZH; key, IDs and order unchanged.",
  }),
  setValue({
    id: "gpt_hl_moc_chain_command_01",
    path: ["rationale", "correct", "zh"],
    before: "甲状腺切除术后患者出现颈部越来越紧和肿胀，可能正在形成血肿并迅速阻塞气道。如果医嘱提供者没有对紧急安全威胁作出适当反应，护士必须通过指挥链升级处理。",
    after: "甲状腺切除术后颈部紧绷感和肿胀加重，可能提示血肿形成并危及气道。抬高床头、给氧、评估气道，同时立即请上级外科医师到床旁评估。本例评估受阻，应立即按院内流程呼叫麻醉科医师或紧急气道处理团队。若肿胀迅速加重或气道受威胁，立即启动院内快速反应或气道急救系统。同时按指挥链上报延误评估的问题。",
    note: "s30 Q22, Astra Pro S30 independent adjudication (ASTRA-PRO-S30-INDEPENDENT-ADJUDICATION-2026-12-25.md, sha 1c52cc7a…) REPAIR: exact EN/ZH; key, IDs and order unchanged.",
  }),
  setValue({
    id: "gpt_hl_moc_chain_command_01",
    path: ["rationale", "byChoice", {"refId": "s3"}, "en"],
    before: "Neck swelling is concerning, but the question asks which note entry requires chain-of-command escalation; the escalation trigger is the inadequate provider response.",
    after: "The swelling warrants immediate assessment even with a dry dressing. The response to that concern determines whether the nurse must escalate an unsafe delay.",
    note: "s30 Q22, Astra Pro S30 independent adjudication (ASTRA-PRO-S30-INDEPENDENT-ADJUDICATION-2026-12-25.md, sha 1c52cc7a…) REPAIR: exact EN/ZH; key, IDs and order unchanged.",
  }),
  setValue({
    id: "gpt_hl_moc_chain_command_01",
    path: ["rationale", "byChoice", {"refId": "s3"}, "zh"],
    before: "颈部肿胀令人担忧，但题目询问哪条记录需要启动指挥链；触发升级的是医嘱提供者反应不足。",
    after: "即使敷料干燥，颈部肿胀也须立即评估。接报者的回应决定护士是否还需就不安全的延误逐级上报。",
    note: "s30 Q22, Astra Pro S30 independent adjudication (ASTRA-PRO-S30-INDEPENDENT-ADJUDICATION-2026-12-25.md, sha 1c52cc7a…) REPAIR: exact EN/ZH; key, IDs and order unchanged.",
  }),
  setValue({
    id: "gpt_hl_moc_chain_command_01",
    path: ["rationale", "byChoice", {"refId": "s4"}, "en"],
    before: "Delaying evaluation of a possible airway-compromising neck hematoma is unsafe; the nurse should notify the charge nurse/supervisor and continue escalation.",
    after: "Waiting until morning is unsafe. The charge nurse should escalate to the next responsible clinician and supervisor while emergency help is being obtained.",
    note: "s30 Q22, Astra Pro S30 independent adjudication (ASTRA-PRO-S30-INDEPENDENT-ADJUDICATION-2026-12-25.md, sha 1c52cc7a…) REPAIR: exact EN/ZH; key, IDs and order unchanged.",
  }),
  setValue({
    id: "gpt_hl_moc_chain_command_01",
    path: ["rationale", "byChoice", {"refId": "s4"}, "zh"],
    before: "延迟评估可能危及气道的颈部血肿是不安全的；护士应通知带班护士/主管并继续升级处理。",
    after: "等到早晨查房并不安全。带班护士应在呼叫紧急支援的同时，向上一级负责医师及护理主管报告。",
    note: "s30 Q22, Astra Pro S30 independent adjudication (ASTRA-PRO-S30-INDEPENDENT-ADJUDICATION-2026-12-25.md, sha 1c52cc7a…) REPAIR: exact EN/ZH; key, IDs and order unchanged.",
  }),
  setValue({
    id: "gpt_hl_moc_chain_command_01",
    path: ["testTakingStrategy", "en"],
    before: "When an urgent client-safety issue is not addressed after provider notification, the nurse does not simply wait; the nurse escalates through the chain of command.",
    after: "Obtain urgent clinical help while escalating an unresolved safety concern. Do not wait for repeat calls or management approval to activate the emergency response.",
    note: "s30 Q22, Astra Pro S30 independent adjudication (ASTRA-PRO-S30-INDEPENDENT-ADJUDICATION-2026-12-25.md, sha 1c52cc7a…) REPAIR: exact EN/ZH; key, IDs and order unchanged.",
  }),
  setValue({
    id: "gpt_hl_moc_chain_command_01",
    path: ["testTakingStrategy", "zh"],
    before: "当紧急患者安全问题在通知医嘱提供者后仍未得到处理时，护士不能只是等待；护士应通过指挥链升级。",
    after: "紧急寻求临床支援，同时逐级上报尚未解决的安全问题。启动紧急响应无需等待再次致电或主管批准。",
    note: "s30 Q22, Astra Pro S30 independent adjudication (ASTRA-PRO-S30-INDEPENDENT-ADJUDICATION-2026-12-25.md, sha 1c52cc7a…) REPAIR: exact EN/ZH; key, IDs and order unchanged.",
  }),
]);
