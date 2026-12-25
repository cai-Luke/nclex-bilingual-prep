// MAINT-2026-12-25-FB01-S28-PRIVACY · s28 privacy group (Q30, Q32) (gemini-canonical)
// Preconditions from 198e93660f3923b4b0f3a4cf2cbce8edfb36a1cc
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gemini_hl_moc_hipaa_03",
    path: ["highlight", "segments", {"id": "s1"}],
    before: {"id": "s1", "en": "A nurse is caring for a high-profile client in the ICU. ", "zh": "一名护士正在 ICU 照顾一位知名患者。"},
    after: {"id": "s1", "en": "A nurse is caring for a high-profile client in the ICU who opted out of the hospital directory and has not authorized disclosure to the media. ", "zh": "一名护士正在 ICU 照顾一位知名患者。该患者已要求不列入医院住院患者查询名录，也未授权向媒体披露任何信息。"},
    note: "s28 Q30, Astra Pro independent adjudication 2026-12-25 (RETURN): bounded privacy repair; key, IDs and order unchanged.",
  }),
  setValue({
    id: "gemini_hl_moc_hipaa_03",
    path: ["highlight", "segments", {"id": "s5"}],
    before: {"id": "s5", "en": "The nurse provides an update to the client's designated health care proxy.", "zh": "护士向患者指定的医疗保健代理人提供了最新情况。", "selectable": true},
    after: {"id": "s5", "en": "The nurse provides a relevant care update to the client's verified health care proxy, who is currently authorized to make decisions for the client.", "zh": "护士向身份已核实且目前有权代患者作出医疗决定的医疗保健代理人提供了与其职责相关的病情更新。", "selectable": true},
    note: "s28 Q30, Astra Pro independent adjudication 2026-12-25 (RETURN): bounded privacy repair; key, IDs and order unchanged.",
  }),
  setValue({
    id: "gemini_hl_moc_hipaa_03",
    path: ["rationale", "correct"],
    before: {"en": "Confirming a client's presence or location in the facility to an unauthorized individual, such as a reporter, is a breach of HIPAA. Information may only be shared with those directly involved in care or authorized by the client.", "zh": "向未经授权的个人（如记者）确认患者在医疗机构的存在或位置，违反了 HIPAA。信息只能与直接参与护理或经患者授权的人共享。"},
    after: {"en": "The client opted out of the hospital directory, so confirming the client's room number to a reporter is an impermissible disclosure. HIPAA does permit certain disclosures without the client's written authorization, such as for treatment, to a personal representative such as an authorized health care proxy, and when required by law.", "zh": "患者已拒绝列入医院住院患者查询名录，因此向记者确认患者的病房号属于不被允许的披露。HIPAA 确实允许在某些情况下无需患者书面授权即可披露信息，例如为治疗目的、向有权代理患者的人（如已获授权的医疗保健代理人）披露，以及依法必须披露时。"},
    note: "s28 Q30, Astra Pro independent adjudication 2026-12-25 (RETURN): bounded privacy repair; key, IDs and order unchanged.",
  }),
  setValue({
    id: "gemini_hl_moc_hipaa_03",
    path: ["rationale", "byChoice", {"refId": "s4"}],
    before: {"refId": "s4", "en": "Releasing facility location or confirming admission to media violates patient confidentiality.", "zh": "向媒体泄露机构位置或确认入院违反了患者保密原则。"},
    after: {"refId": "s4", "en": "The nurse disclosed the client's location within the hospital despite the client's directory opt-out.", "zh": "患者已拒绝列入查询名录，护士仍向记者透露了患者在医院内的位置。"},
    note: "s28 Q30, Astra Pro independent adjudication 2026-12-25 (RETURN): bounded privacy repair; key, IDs and order unchanged.",
  }),
  setValue({
    id: "gemini_hl_moc_hipaa_03",
    path: ["rationale", "byChoice", {"refId": "s5"}],
    before: {"refId": "s5", "en": "Sharing updates with a legally designated health care proxy is appropriate.", "zh": "与法定指定的医疗保健代理人共享最新情况是合适的。"},
    after: {"refId": "s5", "en": "Sharing relevant information with a verified health care proxy who is authorized to make decisions for the client is permitted.", "zh": "向身份已核实、有权代患者作决定的医疗保健代理人分享相关信息是被允许的。"},
    note: "s28 Q30, Astra Pro independent adjudication 2026-12-25 (RETURN): bounded privacy repair; key, IDs and order unchanged.",
  }),
  setValue({
    id: "gemini_hl_moc_hipaa_03",
    path: ["testTakingStrategy"],
    before: {"en": "Identify actions that release protected health information (PHI) to individuals outside the direct care team or without explicit patient consent.", "zh": "识别将受保护的健康信息（PHI）发布给直接护理团队之外的个人或未经患者明确同意的行为。"},
    after: {"en": "Check the purpose of each disclosure, the recipient's authority, and any restriction the client has requested.", "zh": "核实每项披露的目的、接收者的权限，以及患者提出的任何限制。"},
    note: "s28 Q30, Astra Pro independent adjudication 2026-12-25 (RETURN): bounded privacy repair; key, IDs and order unchanged.",
  }),
  setValue({
    id: "trad_batchB_07",
    path: ["stem"],
    before: {"en": "An adult client's spouse calls the nurse station asking for the client's latest laboratory results. The client has not given permission to share information with the spouse. What is the most appropriate response by the nurse?", "zh": "一位成年患者的配偶致电护士站，询问患者最近的化验结果。患者尚未允许与配偶分享信息。护士最恰当的回答是什么？"},
    after: {"en": "An adult client with decision-making capacity has specifically asked that laboratory results not be shared with the spouse. The spouse, who is not acting as the client's personal representative, calls the nurses' station requesting the latest results. What is the most appropriate response by the nurse?", "zh": "一名具备医疗决策能力的成年患者已明确要求不要向配偶透露化验结果。其配偶并非患者的法定代理人，现致电护士站询问最新化验结果。护士最恰当的回答是什么？"},
    note: "s28 Q32, Astra Pro independent adjudication 2026-12-25 (RETURN): bounded privacy repair; key, IDs and order unchanged.",
  }),
  setValue({
    id: "trad_batchB_07",
    path: ["options", {"id": "D"}],
    before: {"id": "D", "en": "\"I cannot share this information with you without the client's authorization.\"", "zh": "“未经患者授权，我不能与您分享此信息。”"},
    after: {"id": "D", "en": "\"I can't discuss those results with you. I can take a message for the client.\"", "zh": "“我不能和您讨论这些化验结果。我可以帮您给患者留个口信。”"},
    note: "s28 Q32, Astra Pro independent adjudication 2026-12-25 (RETURN): bounded privacy repair; key, IDs and order unchanged.",
  }),
  setValue({
    id: "trad_batchB_07",
    path: ["rationale", "correct"],
    before: {"en": "Under HIPAA, healthcare information cannot be shared with family members or spouses unless the client has explicitly authorized it. Confirming results are 'normal' is still a violation of privacy.", "zh": "根据 HIPAA，除非患者明确授权，否则不能与家属或配偶共享医疗保健信息。确认结果“正常”仍然违反了隐私规定。"},
    after: {"en": "Marriage alone does not give access to laboratory results. This client has capacity and has expressly objected to disclosure. HIPAA permits limited sharing with family members involved in care in specified circumstances, but those circumstances do not override this client's objection. Saying the results are 'normal' would still disclose them.", "zh": "配偶身份本身并不赋予查阅化验结果的权限。该患者具备决策能力，并已明确反对披露。HIPAA 在特定情况下允许向参与照护的家属分享有限信息，但这些情况不能凌驾于该患者的明确反对之上。告知结果“正常”同样属于披露。"},
    note: "s28 Q32, Astra Pro independent adjudication 2026-12-25 (RETURN): bounded privacy repair; key, IDs and order unchanged.",
  }),
  setValue({
    id: "trad_batchB_07",
    path: ["rationale", "byChoice", {"refId": "D"}],
    before: {"refId": "D", "en": "Protecting client confidentiality is a legal and ethical requirement.", "zh": "保护患者机密是法律和伦理要求。"},
    after: {"refId": "D", "en": "The client has objected to disclosure, so the nurse declines and offers to take a message instead.", "zh": "患者已反对披露，因此护士予以拒绝，并主动提出代为留言。"},
    note: "s28 Q32, Astra Pro independent adjudication 2026-12-25 (RETURN): bounded privacy repair; key, IDs and order unchanged.",
  }),
  setValue({
    id: "trad_batchB_07",
    path: ["rationale", "byChoice", {"refId": "C"}],
    before: {"refId": "C", "en": "This deflects but doesn't address the privacy rule correctly in the moment.", "zh": "这虽然推卸了责任，但当时并没有正确处理隐私规则。"},
    after: {"refId": "C", "en": "Referring the spouse to the provider suggests the results could be released despite the client's objection.", "zh": "让配偶去问医生，暗示结果仍可能在患者反对的情况下被透露。"},
    note: "s28 Q32, Astra Pro independent adjudication 2026-12-25 (RETURN): bounded privacy repair; key, IDs and order unchanged.",
  }),
  setValue({
    id: "trad_batchB_07",
    path: ["testTakingStrategy"],
    before: {"en": "Privacy is absolute unless authorization is present. 'No' is the safest answer when information sharing is requested without proof of consent.", "zh": "除非获得授权，否则隐私是绝对的。在没有同意证明的情况下要求共享信息时，“不”是最安全的答案。"},
    after: {"en": "Determine the client's wishes and capacity, the caller's role, and the legal basis for any disclosure.", "zh": "判断患者的意愿及决策能力、来电者的身份与职责，以及任何披露的法律依据。"},
    note: "s28 Q32, Astra Pro independent adjudication 2026-12-25 (RETURN): bounded privacy repair; key, IDs and order unchanged.",
  }),
]);
