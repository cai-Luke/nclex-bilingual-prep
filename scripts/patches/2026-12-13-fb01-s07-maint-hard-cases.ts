import { runPatch, replaceText, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gpt_case_pe_2026_06_16_case_pulmonary_embolism_01_bowtie",
    path: ["topic"],
    before: "Renal & Gastrointestinal Disorders",
    after: "Respiratory & Infectious Disorders",
    note: "MAINT-2026-12-13-FB01-S07: s07 #19: pulmonary embolism, not renal/GI",
  }),
  replaceText({
    id: "gpt_case_pe_2026_06_16_case_pulmonary_embolism_01_bowtie",
    path: ["rationale", "correct", "en"],
    before: "elevated troponin and BNP, and ECG/clinical signs of RV strain while",
    after: "elevated troponin and BNP, and clinical signs of RV strain (JVD) while",
    note: "MAINT-2026-12-13-FB01-S07: s07 #20: rationale cited an ECG, chest x-ray and clear lungs that the stem never gives",
  }),
  replaceText({
    id: "gpt_case_pe_2026_06_16_case_pulmonary_embolism_01_bowtie",
    path: ["rationale", "correct", "zh"],
    before: "肌钙蛋白和BNP升高，以及心电图/临床右心负荷增加表现",
    after: "肌钙蛋白和BNP升高，以及右心负荷增加的临床表现（颈静脉怒张）",
    note: "MAINT-2026-12-13-FB01-S07: s07 #20: rationale cited an ECG, chest x-ray and clear lungs that the stem never gives",
  }),
  setValue({
    id: "gpt_case_pe_2026_06_16_case_pulmonary_embolism_01_bowtie",
    path: ["rationale", "byChoice", {"refId": "condition_stemi"}],
    before: {"refId": "condition_stemi", "en": "The troponin is explained by RV strain, and the ECG/CT pattern supports PE rather than coronary-territory ST elevation.", "zh": "肌钙蛋白升高可由右心受压解释，心电图和CT表现支持PE而非冠脉供血区域ST段抬高。"},
    after: {"refId": "condition_stemi", "en": "The troponin rise is explained by RV strain, and the CT-PA findings of a saddle embolus with RV dilation account for the presentation; nothing in the data points to a coronary-territory infarction.", "zh": "肌钙蛋白升高可由右心受压解释，CT肺动脉造影显示的骑跨型栓子和右心室扩大足以解释整个临床表现；现有资料中没有提示冠脉供血区域心肌梗死的证据。"},
    note: "MAINT-2026-12-13-FB01-S07: s07 #20: rationale cited an ECG, chest x-ray and clear lungs that the stem never gives",
  }),
  setValue({
    id: "gpt_case_pe_2026_06_16_case_pulmonary_embolism_01_bowtie",
    path: ["rationale", "byChoice", {"refId": "condition_tension_pneumothorax"}],
    before: {"refId": "condition_tension_pneumothorax", "en": "Chest x-ray and CT show no pneumothorax, and lung sounds are clear bilaterally.", "zh": "胸片和CT未见气胸，且双肺呼吸音清。"},
    after: {"refId": "condition_tension_pneumothorax", "en": "CT-PA has already identified a saddle pulmonary embolus with RV strain that explains the findings, and a tension pneumothorax would have been visible on that CT.", "zh": "CT肺动脉造影已确认骑跨型肺栓塞伴右心负荷增加，可以解释这些表现；若存在张力性气胸，该CT也会显示出来。"},
    note: "MAINT-2026-12-13-FB01-S07: s07 #20: rationale cited an ECG, chest x-ray and clear lungs that the stem never gives",
  }),
]);
