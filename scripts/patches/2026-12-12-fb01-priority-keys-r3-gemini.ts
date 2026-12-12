import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gemini_moc_ngn_2026_06_22_q3",
    path: ["clozeStem"],
    before: {"en": "This action constitutes a violation of {{1}} because the nurse used {{2}}.", "zh": "此行为构成了对 {{1}} 的违反，因为护士使用了 {{2}}。"},
    after: {"en": "This action constitutes a violation of {{1}} because the nurse {{2}}.", "zh": "此行为构成了对 {{1}} 的违反，因为护士{{2}}。"},
    note: "MAINT-2026-12-12-FB01-KEYS r3 (GPT r2 return): HIPAA cloze blank 2 now keys the unauthorized disclosure of identifiable information, not device use. Option IDs and keys (o1/o1) unchanged.",
  }),
  setValue({
    id: "gemini_moc_ngn_2026_06_22_q3",
    path: ["dropdowns", {"id": "2"}, "options"],
    before: [{"id": "o3", "en": "the hospital's secure network connection", "zh": "医院的安全网络连接"}, {"id": "o1", "en": "a personal electronic device without written authorization", "zh": "未经书面授权的个人电子设备"}, {"id": "o2", "en": "a professional clinical photo application", "zh": "专业的临床照片应用程序"}],
    after: [{"id": "o3", "en": "left the client's name out of the image", "zh": "没有在照片中包含患者姓名"}, {"id": "o1", "en": "disclosed identifiable client information without authorization or a permitted purpose", "zh": "在未经授权且没有允许目的的情况下披露了可识别身份的患者信息"}, {"id": "o2", "en": "shared the image only with licensed nurses", "zh": "只把照片分享给了持证护士"}],
    note: "MAINT-2026-12-12-FB01-KEYS r3 (GPT r2 return): HIPAA cloze blank 2 now keys the unauthorized disclosure of identifiable information, not device use. Option IDs and keys (o1/o1) unchanged.",
  }),
  setValue({
    id: "gemini_moc_ngn_2026_06_22_q3",
    path: ["rationale", "byChoice", {"refId": "2"}],
    before: {"refId": "2", "en": "The stem states that facility policy requires written authorization for clinical photos on personal devices; the nurse had none, which is how the image was captured and sent outside approved channels.", "zh": "题干说明，机构政策要求用个人设备拍摄临床照片须有书面授权；护士没有取得授权，这正是照片被拍摄并在经批准渠道之外发送的途径。"},
    after: {"refId": "2", "en": "The cause of the violation is the disclosure: an identifiable image went to people with no role in the client's care, for no permitted purpose and without the client's authorization. Leaving out the name does not de-identify a photo that shows a distinctive tattoo, and the recipients being licensed nurses does not make the disclosure permitted when they are outside the client's care.", "zh": "违规的原因在于披露：一张可识别身份的图像在没有允许目的、也未经患者授权的情况下，被发给了与患者护理无关的人员。照片中有特征明显的文身，去掉姓名并不能使其去标识化；接收者虽是持证护士，但她们不参与该患者的护理，这并不能使此次披露成为允许的披露。"},
    note: "MAINT-2026-12-12-FB01-KEYS r3 (GPT r2 return): HIPAA cloze blank 2 now keys the unauthorized disclosure of identifiable information, not device use. Option IDs and keys (o1/o1) unchanged.",
  }),
  setValue({
    id: "gemini_moc_ngn_2026_06_22_q3",
    path: ["rationale", "correct"],
    before: {"en": "The violation is the disclosure. Although the name is left out, the distinctive tattoo is a unique identifying characteristic, so the photo is identifiable health information. Posting it to nurses who have no role in the client's care, for curiosity rather than treatment, approved education or another permitted purpose, and without the client's authorization, is a disclosure the HIPAA Privacy Rule does not permit. Taking the photo on a personal phone without the written authorization that facility policy requires is how the disclosure happened in this scenario, and it also breaks that policy.", "zh": "违规之处在于披露。虽然没有包含姓名，但特征明显的文身是一种独特的识别特征，因此这张照片属于可识别身份的健康信息。在未经患者授权的情况下，出于好奇而非治疗、经批准的教学或其他允许的目的，将照片发给与患者护理无关的护士，属于 HIPAA 隐私规则不允许的披露。在本情境中，未按机构政策取得书面授权就用个人手机拍照，是造成这次披露的途径，同时也违反了该政策。"},
    after: {"en": "The violation is the disclosure. Although the name is left out, the distinctive tattoo is a unique identifying characteristic, so the photo is identifiable health information. Posting it to nurses who have no role in the client's care, for curiosity rather than treatment, approved education or another permitted purpose, and without the client's authorization, is a disclosure the HIPAA Privacy Rule does not permit. Taking the photo on a personal phone without the written authorization that facility policy requires also breaks that policy, but the HIPAA violation is the disclosure itself.", "zh": "违规之处在于披露。虽然没有包含姓名，但特征明显的文身是一种独特的识别特征，因此这张照片属于可识别身份的健康信息。在未经患者授权的情况下，出于好奇而非治疗、经批准的教学或其他允许的目的，将照片发给与患者护理无关的护士，属于 HIPAA 隐私规则不允许的披露。未按机构政策取得书面授权就用个人手机拍照，也违反了该政策；但构成 HIPAA 违规的是披露本身。"},
    note: "MAINT-2026-12-12-FB01-KEYS r3 (GPT r2 return): HIPAA cloze blank 2 now keys the unauthorized disclosure of identifiable information, not device use. Option IDs and keys (o1/o1) unchanged.",
  }),
]);
