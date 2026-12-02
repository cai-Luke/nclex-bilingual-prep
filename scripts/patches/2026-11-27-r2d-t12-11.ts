import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gpt_pharm_easy_medium_2026_06_21_a_matrix_anticoagulant_teach_10",
    path: ["matrix", "rows", 1, "zh"],
    before: "“我开始每天服用 aspirin，因为我觉得能保护心脏。”",
    after: "“我开始每天服用阿司匹林，因为我觉得它能保护心脏。”",
  }),
  setValue({
    id: "gpt_pharm_easy_medium_2026_06_21_a_matrix_anticoagulant_teach_10",
    path: ["matrix", "rows", 3, "zh"],
    before: "“只要看到小瘀青，我就会停用 apixaban。”",
    after: "“只要看到一小块瘀青，我就会停用阿哌沙班。”",
  }),
  setValue({
    id: "gpt_pharm_easy_medium_2026_06_21_a_matrix_anticoagulant_teach_10",
    path: ["matrix", "rows", 4, "zh"],
    before: "“服用 warfarin 期间，我会按时做 INR 检查。”",
    after: "“服用华法林期间，我会按预约时间去查 INR。”",
  }),
  setValue({
    id: "gpt_pharm_easy_medium_2026_06_21_a_matrix_anticoagulant_teach_10",
    path: ["rationale", "byChoice", 1, "zh"],
    before: "每日 aspirin 增加抗血小板作用，不应与抗凝治疗自行合用。",
    after: "每天服用阿司匹林会增加抗血小板作用。接受抗凝治疗期间不应自行加用。",
  }),
  setValue({
    id: "gpt_pharm_easy_medium_2026_06_21_a_matrix_anticoagulant_teach_10",
    path: ["rationale", "byChoice", 3, "zh"],
    before: "患者不应未经指导停用 apixaban；瘀青应按指导评估和报告。",
    after: "患者不应在未经指导的情况下停用阿哌沙班。出现瘀青时，应按指导评估并报告。",
  }),
  setValue({
    id: "gpt_pharm_easy_medium_2026_06_21_a_matrix_anticoagulant_teach_10",
    path: ["rationale", "byChoice", 4, "zh"],
    before: "Warfarin 需要 INR 监测以维持抗凝在目标范围。",
    after: "服用华法林期间需监测 INR，使抗凝强度维持在目标范围内。",
  }),
  setValue({
    id: "gpt_pharm_easy_medium_2026_06_21_a_matrix_anticoagulant_teach_10",
    path: ["rationale", "correct", "zh"],
    before: "服用抗凝药的患者应报告出血表现、减少受伤风险，并按时进行 warfarin 的 INR 监测。未经医嘱自行每日服用 aspirin 可增加出血风险；自行停用 apixaban 可增加血栓风险。",
    after: "接受抗凝治疗的患者应报告出血征象，减少受伤风险，并在服用华法林期间按时监测 INR。未经医务人员指导自行开始每日服用阿司匹林，可能增加出血风险；自行停用阿哌沙班则可能增加血栓风险。",
  }),
]);
