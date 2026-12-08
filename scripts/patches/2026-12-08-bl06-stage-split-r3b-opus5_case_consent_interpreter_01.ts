/**
 * BL-06 U087 (X2B-03, class B; Clanker P1 charge-nurse term) plus case
 * stage-gating authoring. Rewrites stage 2 to the resident's objection and the
 * client's reaction, removes the documentation/witness narrative from stage 3,
 * renders 'charge nurse' as 当班负责护士, names the P5 blanks by content, and
 * gates parts.
 */

import { pathToFileURL } from "node:url";
import { removeArrayItem, runPatch, setValue, type PatchOp } from "../patch-raw";

const id = "opus5_case_consent_interpreter_01";

export const ops: PatchOp[] = [
  setValue({
    id,
    path: ["caseStudy", "stages", {"id": "stage_2_hold_interpreter"}, "title", "en"],
    before: "Stage 2: hold for qualified interpreter and provider re-explanation",
    after: "Stage 2: resident's response and client's reaction",
    note: "Stage-split: the old title named P2/P3/P4 keyed actions (hold, qualified interpreter, provider re-explanation).",
  }),
  setValue({
    id,
    path: ["caseStudy", "stages", {"id": "stage_2_hold_interpreter"}, "title", "zh"],
    before: "阶段2：暂停流程，等待合格口译员和医生重新说明",
    after: "阶段2：住院医的回应与患者的反应",
    note: "zh parity.",
  }),
  setValue({
    id,
    path: ["caseStudy", "stages", {"id": "stage_2_hold_interpreter"}, "exhibits", {"id": "stage_2_note"}, "content", "en"],
    before: "The nurse declines the daughter's offer to serve as interpreter for the consent discussion and contacts the hospital qualified medical interpreter service. A certified Spanish-language interpreter arrives by video remote interpreting (VRI) within 8 minutes. The nurse notifies the surgical resident that the consent process must be repeated because the client stated she did not understand the explanation of risks. The resident initially says, \"She already signed — we're going to lose our OR time.\" The charge nurse supports the bedside nurse, and the resident agrees to return. While waiting, the daughter says, \"This is going to delay everything. I could have explained it in two minutes.\" The client appears anxious, fidgets with her gown, and asks her daughter in Spanish whether the surgery is being canceled. BP 148/90 mm Hg, HR 86/min.",
    after: "The surgical resident comes to the preoperative bay and says, \"She already signed — we're going to lose our OR time.\" The daughter says, \"This is going to delay everything.\" The client appears anxious, fidgets with her gown, and asks her daughter in Spanish whether the surgery is being canceled. BP 148/90 mm Hg, HR 86/min.",
    note: "Stage-split: keep the resident's objection, the daughter's frustration and the client's anxiety and vital signs (data for P4); remove the nurse declining the daughter, calling the interpreter service, telling the resident consent must be repeated, and the charge nurse's support (P2, P3 and P4 keys). Those actions are taught in the P2, P3 and P4 rationales.",
  }),
  setValue({
    id,
    path: ["caseStudy", "stages", {"id": "stage_2_hold_interpreter"}, "exhibits", {"id": "stage_2_note"}, "content", "zh"],
    before: "护士拒绝让女儿担任同意讨论的口译员，并联系医院的合格医学口译服务。8分钟内，一名认证西班牙语医学口译员通过视频远程口译（VRI）接入。护士通知外科住院医，由于患者表示不理解手术风险说明，必须重新进行知情同意过程。住院医起初说：\"她已经签了——我们会错过手术室时间。\" 责任护士支持床旁护士，住院医同意返回。等待期间，女儿说：\"这样会耽误所有事情。我两分钟就能解释完。\" 患者显得焦虑，摆弄手术衣，并用西班牙语问女儿手术是不是被取消了。血压148/90 mm Hg，心率86次/分。",
    after: "外科住院医来到术前隔间，说：\"她已经签了——我们会错过手术室时间。\" 女儿说：\"这样会耽误所有事情。\" 患者显得焦虑，摆弄手术衣，并用西班牙语问女儿手术是不是被取消了。血压148/90 mm Hg，心率86次/分。",
    note: "zh parity; also removes the 责任护士 rendering of 'charge nurse' that sat in this sentence.",
  }),
  setValue({
    id,
    path: ["caseStudy", "stages", {"id": "stage_3_valid_consent"}, "title", "en"],
    before: "Stage 3: repeated consent with qualified interpreter",
    after: "Stage 3: repeated consent discussion",
    note: "Neutral title; the interpreter is introduced in the stage content.",
  }),
  setValue({
    id,
    path: ["caseStudy", "stages", {"id": "stage_3_valid_consent"}, "title", "zh"],
    before: "阶段3：使用合格口译员重新完成同意",
    after: "阶段3：重新进行同意讨论",
    note: "zh parity.",
  }),
  setValue({
    id,
    path: ["caseStudy", "stages", {"id": "stage_3_valid_consent"}, "exhibits", {"id": "stage_3_note"}, "content", "en"],
    before: "The surgical resident returns and, using the certified VRI interpreter, re-explains the procedure, risks of bleeding, infection, bile duct injury and possible conversion to open surgery, benefits, alternatives including continued conservative management, and the right to refuse. The interpreter relays each segment. The client asks whether she will have a large scar and how long she will stay in the hospital. The resident answers both questions. The client states through the interpreter, \"Now I understand. I want to have the surgery today.\" A new consent form is completed with the interpreter's name and identification number documented. The nurse witnesses the client's signature after confirming that the client verbalized understanding and that a qualified interpreter was used. BP 136/84 mm Hg, HR 78/min, SpO₂ 99% on room air. The client appears calmer and is cleared for transport to the operating room.",
    after: "The surgical resident returns and, using a certified Spanish-language medical interpreter by video remote interpreting (VRI), re-explains the procedure, risks of bleeding, infection, bile duct injury and possible conversion to open surgery, benefits, alternatives including continued conservative management, and the right to refuse. The interpreter relays each segment. The client asks whether she will have a large scar and how long she will stay in the hospital. The resident answers both questions. The client states through the interpreter, \"Now I understand. I want to have the surgery today.\" BP 136/84 mm Hg, HR 78/min, SpO₂ 99% on room air. The client appears calmer.",
    note: "Stage-split: keep the interpreted re-explanation and the client's stated understanding (the data P5's stem restates); remove the new-form documentation of the interpreter's name and ID and the nurse witnessing after confirming understanding (P5 keys), which P5's rationale teaches. The interpreter is introduced here because stage 2 no longer does.",
  }),
  setValue({
    id,
    path: ["caseStudy", "stages", {"id": "stage_3_valid_consent"}, "exhibits", {"id": "stage_3_note"}, "content", "zh"],
    before: "外科住院医返回，并通过认证VRI口译员重新说明手术、出血、感染、胆管损伤以及可能转为开放手术等风险、益处、包括继续保守治疗在内的替代方案，以及拒绝手术的权利。口译员逐段传达。患者询问是否会留下很大的疤痕，以及住院多久。住院医回答了两个问题。患者通过口译员表示：\"现在我明白了。我今天想做手术。\" 新的同意书已完成，并记录了口译员姓名和识别号码。护士在确认患者已表述理解且使用了合格口译员后，见证患者签名。血压136/84 mm Hg，心率78次/分，室内空气下SpO₂ 99%。患者看起来更平静，可送往手术室。",
    after: "外科住院医返回，并通过视频远程口译（VRI）的认证西班牙语医学口译员重新说明手术、出血、感染、胆管损伤以及可能转为开放手术等风险、益处、包括继续保守治疗在内的替代方案，以及拒绝手术的权利。口译员逐段传达。患者询问是否会留下很大的疤痕，以及住院多久。住院医回答了两个问题。患者通过口译员表示：\"现在我明白了。我今天想做手术。\" 血压136/84 mm Hg，心率78次/分，室内空气下SpO₂ 99%。患者看起来更平静。",
    note: "zh parity.",
  }),
  setValue({
    id,
    path: ["caseStudy", "questions", {"id": "opus5_case_consent_interpreter_01_q4"}, "options", {"id": "B"}, "zh"],
    before: "说明不能依据当前同意推进手术，要求医生通过口译员重新解释；若压力持续，则请责任护士或按层级上报。",
    after: "说明不能依据当前同意推进手术，要求医生通过口译员重新解释；若压力持续，则请当班负责护士或按层级上报。",
    note: "Clanker P1: 'charge nurse' rendered 责任护士 (assigned nurse); use 当班负责护士 (the glossary pins charge nurse as 负责护士/组长; 当班负责护士 is used in three cases, including the sibling interpreter-consent case).",
  }),
  setValue({
    id,
    path: ["caseStudy", "questions", {"id": "opus5_case_consent_interpreter_01_q4"}, "rationale", "correct", "zh"],
    before: "当患者已表示不理解时，护士有独立的倡导义务，不能促成该操作。排班压力不能凌驾于知情同意要求之上。正确做法是继续暂停流程，要求医生通过合格口译员重新解释，必要时请责任护士或按层级上报。",
    after: "当患者已表示不理解时，护士有独立的倡导义务，不能促成该操作。排班压力不能凌驾于知情同意要求之上。正确做法是继续暂停流程，要求医生通过合格口译员重新解释，必要时请当班负责护士或按层级上报。",
    note: "Clanker P1: same term.",
  }),
  setValue({
    id,
    path: ["caseStudy", "questions", {"id": "opus5_case_consent_interpreter_01_q5"}, "rationale", "byChoice", {"refId": "1"}, "en"],
    before: "Dropdown 1 tests the criterion for witnessing: the client demonstrated understanding and voluntary agreement after the provider's interpreted explanation, not merely a signature or family reassurance.",
    after: "The witnessing criterion is that the client demonstrated understanding and voluntary agreement after the provider's interpreted explanation, not merely a signature or family reassurance.",
    note: "X2B-03 (B): name the blank by its content, not 'Dropdown 1'.",
  }),
  setValue({
    id,
    path: ["caseStudy", "questions", {"id": "opus5_case_consent_interpreter_01_q5"}, "rationale", "byChoice", {"refId": "1"}, "zh"],
    before: "下拉项1考查见证标准：患者在医生通过口译说明后表现出理解和自愿同意，而不仅是签名或家属保证。",
    after: "见证的标准是患者在医生通过口译说明后表现出理解和自愿同意，而不仅是签名或家属保证。",
    note: "zh parity (drops 下拉项1).",
  }),
  setValue({
    id,
    path: ["caseStudy", "questions", {"id": "opus5_case_consent_interpreter_01_q5"}, "rationale", "byChoice", {"refId": "2"}, "en"],
    before: "Dropdown 2 tests documentation: identify the qualified interpreter and mode of interpretation and accurately handle the superseded prior form per policy.",
    after: "The documentation should identify the qualified interpreter and the mode of interpretation and accurately handle the superseded prior form per facility policy.",
    note: "X2B-03 (B): name the blank by its content, not 'Dropdown 2'.",
  }),
  setValue({
    id,
    path: ["caseStudy", "questions", {"id": "opus5_case_consent_interpreter_01_q5"}, "rationale", "byChoice", {"refId": "2"}, "zh"],
    before: "下拉项2考查记录：注明合格口译员及口译方式，并按政策准确处理被取代的先前表格。",
    after: "记录应注明合格口译员及口译方式，并按机构政策准确处理被取代的先前表格。",
    note: "zh parity (drops 下拉项2).",
  }),
  setValue({
    id,
    path: ["caseStudy", "questions", {"id": "opus5_case_consent_interpreter_01_q2"}, "answerableAfterStageId"],
    before: {"kind": "baseline"},
    after: "stage_1_consent_concern",
    note: "Gate at stage_1_consent_concern, the stage whose data this part needs.",
  }),
  setValue({
    id,
    path: ["caseStudy", "questions", {"id": "opus5_case_consent_interpreter_01_q3"}, "answerableAfterStageId"],
    before: {"kind": "baseline"},
    after: "stage_1_consent_concern",
    note: "Gate at stage_1_consent_concern, the stage whose data this part needs.",
  }),
  setValue({
    id,
    path: ["caseStudy", "questions", {"id": "opus5_case_consent_interpreter_01_q4"}, "answerableAfterStageId"],
    before: {"kind": "baseline"},
    after: "stage_2_hold_interpreter",
    note: "Gate at stage_2_hold_interpreter, the stage whose data this part needs.",
  }),
  setValue({
    id,
    path: ["caseStudy", "questions", {"id": "opus5_case_consent_interpreter_01_q5"}, "answerableAfterStageId"],
    before: {"kind": "baseline"},
    after: "stage_3_valid_consent",
    note: "Gate at stage_3_valid_consent, the stage whose data this part needs.",
  }),
];

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  runPatch(ops);
}
