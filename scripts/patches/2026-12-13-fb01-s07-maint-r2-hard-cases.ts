import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gpt_case_pe_2026_06_16_case_pulmonary_embolism_01_bowtie",
    path: ["rationale", "byChoice", {"refId": "condition_stemi"}],
    before: {"refId": "condition_stemi", "en": "The troponin rise is explained by RV strain, and the CT-PA findings of a saddle embolus with RV dilation account for the presentation; nothing in the data points to a coronary-territory infarction.", "zh": "肌钙蛋白升高可由右心受压解释，CT肺动脉造影显示的骑跨型栓子和右心室扩大足以解释整个临床表现；现有资料中没有提示冠脉供血区域心肌梗死的证据。"},
    after: {"refId": "condition_stemi", "en": "CT-PA confirms PE with RV strain, which can explain the troponin rise; no specific evidence of a coronary-territory infarction, such as regional ST elevation, is supplied.", "zh": "CT肺动脉造影已确认肺栓塞伴右心负荷增加，这可以解释肌钙蛋白升高；题干没有提供冠脉供血区域心肌梗死的特异证据（如区域性ST段抬高）。"},
    note: "MAINT-2026-12-13-FB01-S07 r2: Workasaurus #163 return: RV strain can explain the troponin; no specific STEMI or tension-pneumothorax evidence is supplied, without claiming a negative finding the stem does not report",
  }),
  setValue({
    id: "gpt_case_pe_2026_06_16_case_pulmonary_embolism_01_bowtie",
    path: ["rationale", "byChoice", {"refId": "condition_tension_pneumothorax"}],
    before: {"refId": "condition_tension_pneumothorax", "en": "CT-PA has already identified a saddle pulmonary embolus with RV strain that explains the findings, and a tension pneumothorax would have been visible on that CT.", "zh": "CT肺动脉造影已确认骑跨型肺栓塞伴右心负荷增加，可以解释这些表现；若存在张力性气胸，该CT也会显示出来。"},
    after: {"refId": "condition_tension_pneumothorax", "en": "CT-PA confirms a saddle pulmonary embolus with RV strain that accounts for the presentation; no specific evidence of tension pneumothorax, such as tracheal deviation or absent breath sounds on one side, is supplied.", "zh": "CT肺动脉造影已确认骑跨型肺栓塞伴右心负荷增加，可以解释目前的表现；题干没有提供张力性气胸的特异证据（如气管偏移或一侧呼吸音消失）。"},
    note: "MAINT-2026-12-13-FB01-S07 r2: Workasaurus #163 return: RV strain can explain the troponin; no specific STEMI or tension-pneumothorax evidence is supplied, without claiming a negative finding the stem does not report",
  }),
]);
