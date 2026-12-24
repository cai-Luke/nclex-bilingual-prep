// MAINT-2026-12-24-FB01-W18-S21-CUES · fb01-w18-claude-s21 Pro-adjudicated cue repairs with exact text (visual-canonical)
// Preconditions from f8c984ce1b428954b8f8800c1be004d8efb3e56d
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "ekg_b1_sata_07",
    path: ["stem", "en"],
    before: "A client is experiencing sustained sinus tachycardia at a rate of 140 beats per minute. Which findings, if noted by the nurse during assessment, would indicate that the tachycardia is compromising cardiac output and organ perfusion? Select all that apply.",
    after: "A client is experiencing sustained sinus tachycardia at a rate of 140 beats per minute. Which findings raise concern for hemodynamic compromise during this tachycardia? Select all that apply.",
    note: "s21 Q55 REPAIR (Workasaurus s21 independent adjudication 2026-12-23 (sha 6ad8bad2), C28-29 and Q55 interpretation): answerable from text and the caption named the rhythm, so the strip is removed; stem asks about concern for compromise, not proven causation; A feedback corrected (ZH 向左侧回流 removed). Keys A,B,D,E unchanged.",
  }),
  setValue({
    id: "ekg_b1_sata_07",
    path: ["stem", "zh"],
    before: "一名患者发生持续的窦性心动过速，心率为每分钟140次。护士在评估中若发现以下哪些情况，将表明心动过速正在损害心输出量和器官灌注？选择所有适用项。",
    after: "一名患者发生持续的窦性心动过速，心率为每分钟140次。发生心动过速时，哪些表现提示可能出现血流动力学不稳定？选择所有适用项。",
    note: "s21 Q55 REPAIR (Workasaurus s21 independent adjudication 2026-12-23 (sha 6ad8bad2), C28-29 and Q55 interpretation): answerable from text and the caption named the rhythm, so the strip is removed; stem asks about concern for compromise, not proven causation; A feedback corrected (ZH 向左侧回流 removed). Keys A,B,D,E unchanged.",
  }),
  setValue({
    id: "ekg_b1_sata_07",
    path: ["visual"],
    before: {"kind": "rhythm_strip", "rhythm": "sinus_tach", "rateBpm": 140, "durationSec": 6, "seed": 107, "calibrationPulse": true, "caption": {"en": "Continuous telemetry indicating rapid sinus rate", "zh": "持续的遥测图显示窦性心率过快"}},
    after: undefined,
    note: "s21 Q55 REPAIR (Workasaurus s21 independent adjudication 2026-12-23 (sha 6ad8bad2), C28-29 and Q55 interpretation): answerable from text and the caption named the rhythm, so the strip is removed; stem asks about concern for compromise, not proven causation; A feedback corrected (ZH 向左侧回流 removed). Keys A,B,D,E unchanged. Visual removed.",
  }),
  setValue({
    id: "ekg_b1_sata_07",
    path: ["options", {"id": "E"}, "en"],
    before: "Client reports sharp substernal chest pressure",
    after: "New substernal chest pressure",
    note: "s21 Q55 REPAIR (Workasaurus s21 independent adjudication 2026-12-23 (sha 6ad8bad2), C28-29 and Q55 interpretation): answerable from text and the caption named the rhythm, so the strip is removed; stem asks about concern for compromise, not proven causation; A feedback corrected (ZH 向左侧回流 removed). Keys A,B,D,E unchanged.",
  }),
  setValue({
    id: "ekg_b1_sata_07",
    path: ["options", {"id": "E"}, "zh"],
    before: "患者主诉尖锐的胸骨后胸部压迫感",
    after: "新发胸骨后压迫感",
    note: "s21 Q55 REPAIR (Workasaurus s21 independent adjudication 2026-12-23 (sha 6ad8bad2), C28-29 and Q55 interpretation): answerable from text and the caption named the rhythm, so the strip is removed; stem asks about concern for compromise, not proven causation; A feedback corrected (ZH 向左侧回流 removed). Keys A,B,D,E unchanged.",
  }),
  setValue({
    id: "ekg_b1_sata_07",
    path: ["rationale", "byChoice", {"refId": "A"}, "en"],
    before: "Shortness of breath and crackles indicate left-sided backup of blood and fluid into the lungs due to failing pump function.",
    after: "Left ventricular dysfunction can raise pulmonary venous pressure and cause pulmonary congestion, dyspnea and crackles.",
    note: "s21 Q55 REPAIR (Workasaurus s21 independent adjudication 2026-12-23 (sha 6ad8bad2), C28-29 and Q55 interpretation): answerable from text and the caption named the rhythm, so the strip is removed; stem asks about concern for compromise, not proven causation; A feedback corrected (ZH 向左侧回流 removed). Keys A,B,D,E unchanged.",
  }),
  setValue({
    id: "ekg_b1_sata_07",
    path: ["rationale", "byChoice", {"refId": "A"}, "zh"],
    before: "呼吸急促和湿啰音提示由于泵功能衰竭导致血液和液体向左侧回流至肺部。",
    after: "左心室功能不全可使肺静脉压力升高，引起肺淤血、呼吸困难及湿啰音。",
    note: "s21 Q55 REPAIR (Workasaurus s21 independent adjudication 2026-12-23 (sha 6ad8bad2), C28-29 and Q55 interpretation): answerable from text and the caption named the rhythm, so the strip is removed; stem asks about concern for compromise, not proven causation; A feedback corrected (ZH 向左侧回流 removed). Keys A,B,D,E unchanged.",
  }),
  setValue({
    id: "ekg_b1_sata_07",
    path: ["topic"],
    before: "Endocrine & Neurological Disorders",
    after: "Cardiovascular Disorders",
    note: "s21 Q55 REPAIR (Workasaurus s21 independent adjudication 2026-12-23 (sha 6ad8bad2), C28-29 and Q55 interpretation): answerable from text and the caption named the rhythm, so the strip is removed; stem asks about concern for compromise, not proven causation; A feedback corrected (ZH 向左侧回流 removed). Keys A,B,D,E unchanged. Topic only (Pro taxonomy note): cardiovascular perfusion, not endocrine/neurology; licensed for Physiological Adaptation.",
  }),
]);
