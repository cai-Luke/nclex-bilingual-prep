/**
 * BL-06 U080 (R3F-0135, class Z) plus case stage-gating authoring.
 * Splits stage1 so no stage reachable before Submit narrates a part's key,
 * relocates the neutral treatment orders to stage2 with the bolus rendered
 * 快速静脉输注 (was 静脉推注, IV push), drops the infection-control narrative
 * from stage2 and the no-repeat-test line from the stage3 discharge plan,
 * and gates each part at the stage whose data it needs.
 */

import { pathToFileURL } from "node:url";
import { removeArrayItem, runPatch, setValue, type PatchOp } from "../patch-raw";

const id = "gpt_case_opus5_cdi_immunocompromised_01";

export const ops: PatchOp[] = [
  setValue({
    id,
    path: ["caseStudy", "stages", {"id": "stage1"}, "title", "en"],
    before: "Recognition and initial actions",
    after: "Recognition and initial assessment",
    note: "Stage title no longer describes actions; the stage now holds assessment data only.",
  }),
  setValue({
    id,
    path: ["caseStudy", "stages", {"id": "stage1"}, "title", "zh"],
    before: "识别与初始处理",
    after: "识别与初始评估",
    note: "zh parity with the stage title.",
  }),
  removeArrayItem({
    id,
    path: ["caseStudy", "stages", {"id": "stage1"}, "exhibits"],
    match: { id: "exhibit_stage1_orders" },
    before: {"id": "exhibit_stage1_orders", "title": {"en": "Stage 1: Provider orders after SBAR", "zh": "阶段 1：SBAR 沟通后的医嘱"}, "content": {"en": "The nurse initiates contact precautions for suspected CDI, holds loperamide, and pages the provider. Orders: C. difficile testing on an unformed stool specimen per facility protocol; normal saline 250 mL bolus then 125 mL/hr; potassium chloride 40 mEq IV over 4 hours; discontinue/hold loperamide; hold methotrexate pending rheumatology input; continue prednisone 7.5 mg daily; begin oral vancomycin 125 mg four times daily while awaiting results. The first oral vancomycin dose is given at 0900. Soap-and-water hand hygiene, dedicated equipment, strict intake/output, stool count, perianal barrier cream, and sporicidal environmental cleaning are implemented.", "zh": "护士因疑似 CDI 启动接触隔离，暂缓洛哌丁胺，并呼叫医师。医嘱：按机构流程采集未成形粪便进行艰难梭菌检测；生理盐水 250 mL 静脉推注后 125 mL/hr 维持；氯化钾 40 mEq 静脉输注 4 小时；停用/暂停洛哌丁胺；暂停甲氨蝶呤并等待风湿科意见；继续泼尼松每日 7.5 mg；等待结果期间开始口服万古霉素 125 mg 每日 4 次。0900 给予首次口服万古霉素。落实肥皂和清水洗手、专用设备、严格出入量、排便次数记录、肛周屏障膏和杀芽孢环境清洁。"}},
    reason: "Stage-split: this exhibit narrated the nurse's actions and the provider orders that key P1 (hold loperamide), P2 (contact precautions, soap-and-water hand hygiene, dedicated equipment, unformed-stool testing) and P5. The non-keying treatment orders move to stage2 as exhibit_stage2_active_orders (R3F-0135 bolus rendering fixed there); the keyed actions are already taught in the P1, P2 and P5 rationales.",
  }),
  setValue({
    id,
    path: ["caseStudy", "stages", {"id": "stage2"}, "exhibits"],
    before: [{"id": "exhibit_stage2_status", "title": {"en": "Stage 2: Hospital day 15 confirmed CDI", "zh": "阶段 2：住院第 15 天 CDI 确诊"}, "content": {"en": "C. difficile testing is positive overnight. At 0700, the client reports six watery stools overnight, still with cramping but slightly improved. Vital signs: T 100 °F (37.8 °C), HR 88, BP 118/70, RR 16, SpO₂ 97%. Labs: WBC 18.6 ×10³/µL, potassium 3.6 mEq/L, creatinine 1.3 mg/dL, BUN 24 mg/dL, bicarbonate 22 mEq/L, lactate 1.2 mmol/L. Abdomen is mildly less distended; tenderness is diffuse but improved; bowel sounds active; no guarding, rebound tenderness, rigidity, hypotension, altered mental status, or ileus. Oral vancomycin continues.", "zh": "夜间艰难梭菌检测结果阳性。0700 时患者报告夜间 6 次水样便，仍有绞痛但略有改善。生命体征：体温 100 °F (37.8 °C)，心率 88 次/分，血压 118/70，呼吸 16 次/分，SpO₂ 97%。实验室：WBC 18.6 ×10³/µL，钾 3.6 mEq/L，肌酐 1.3 mg/dL，BUN 24 mg/dL，碳酸氢盐 22 mEq/L，乳酸 1.2 mmol/L。腹胀略减轻；弥漫性压痛改善；肠鸣音活跃；无肌紧张、反跳痛、板状腹、低血压、意识改变或肠麻痹。继续口服万古霉素。"}, "structuredMeasurements": {"panels": [{"kind": "vitals", "columns": [{"id": "current", "label": {"en": "0700", "zh": "0700"}}], "rows": [{"key": "temp", "label": {"en": "Temperature", "zh": "体温"}, "values": [{"columnId": "current", "value": "37.8", "unit": "°C"}]}, {"key": "hr", "label": {"en": "Heart rate", "zh": "心率"}, "values": [{"columnId": "current", "value": "88", "unit": "bpm"}]}, {"key": "sbp", "label": {"en": "Systolic BP", "zh": "收缩压"}, "values": [{"columnId": "current", "value": "118", "unit": "mmHg"}]}, {"key": "dbp", "label": {"en": "Diastolic BP", "zh": "舒张压"}, "values": [{"columnId": "current", "value": "70", "unit": "mmHg"}]}, {"key": "rr", "label": {"en": "Respiratory rate", "zh": "呼吸频率"}, "values": [{"columnId": "current", "value": "16", "unit": "/min"}]}, {"key": "spo2", "label": {"en": "SpO2", "zh": "脉搏血氧饱和度"}, "values": [{"columnId": "current", "value": "97", "unit": "%"}]}]}, {"kind": "labs", "columns": [{"id": "current", "label": {"en": "0700", "zh": "0700"}}], "rows": [{"key": "wbc", "label": {"en": "WBC", "zh": "白细胞"}, "values": [{"columnId": "current", "value": "18,600", "unit": "/µL"}]}, {"key": "potassium", "label": {"en": "Potassium", "zh": "血钾"}, "values": [{"columnId": "current", "value": "3.6", "unit": "mEq/L"}]}, {"key": "creatinine", "label": {"en": "Creatinine", "zh": "肌酐"}, "values": [{"columnId": "current", "value": "1.3", "unit": "mg/dL"}]}, {"key": "bun", "label": {"en": "BUN", "zh": "尿素氮"}, "values": [{"columnId": "current", "value": "24", "unit": "mg/dL"}]}, {"key": "bicarbonate", "label": {"en": "Bicarbonate", "zh": "碳酸氢盐"}, "values": [{"columnId": "current", "value": "22", "unit": "mEq/L"}]}, {"key": "lactate", "label": {"en": "Lactate", "zh": "乳酸"}, "values": [{"columnId": "current", "value": "1.2", "unit": "mmol/L"}]}]}]}}, {"id": "exhibit_stage2_infection_control", "title": {"en": "Stage 2: Isolation and environmental plan", "zh": "阶段 2：隔离与环境处理计划"}, "content": {"en": "All staff and visitors are instructed to wear gown and gloves for room entry, use dedicated patient-care equipment, and wash hands with soap and water when leaving the room. The nurse explains that alcohol-based hand rub does not reliably remove C. difficile spores. Environmental services initially plans routine quaternary ammonium cleaning; the nurse requests a bleach-based or EPA-registered sporicidal product for high-touch surfaces, the bathroom, and terminal cleaning at discharge.", "zh": "所有工作人员和访客进入房间时需穿隔离衣、戴手套，使用患者专用护理设备，离开房间时用肥皂和清水洗手。护士解释，含酒精手消毒剂不能可靠去除艰难梭菌芽孢。环境服务人员最初计划使用常规季铵盐消毒剂清洁；护士要求对高频接触表面、卫生间和出院终末清洁使用含漂白剂或 EPA 注册的杀芽孢产品。"}}],
    after: [{"id": "exhibit_stage2_active_orders", "title": {"en": "Stage 2: Active treatment orders (started hospital day 14)", "zh": "阶段 2：当前治疗医嘱（住院第 14 天开始）"}, "content": {"en": "Treatment orders started on hospital day 14: normal saline 250 mL bolus, then 125 mL/hr; potassium chloride 40 mEq IV over 4 hours; methotrexate held pending rheumatology input; prednisone 7.5 mg daily continued; oral vancomycin 125 mg four times daily, with the first dose given at 0900 on hospital day 14.", "zh": "住院第 14 天开始的治疗医嘱：生理盐水 250 mL 快速静脉输注，之后改为 125 mL/hr 持续输注；氯化钾 40 mEq 静脉输注，历时 4 小时；甲氨蝶呤暂停，等待风湿科意见；继续泼尼松每日 7.5 mg；口服万古霉素 125 mg 每日 4 次，首剂于住院第 14 天 0900 给予。"}}, {"id": "exhibit_stage2_status", "title": {"en": "Stage 2: Hospital day 15 confirmed CDI", "zh": "阶段 2：住院第 15 天 CDI 确诊"}, "content": {"en": "C. difficile testing is positive overnight. At 0700, the client reports six watery stools overnight, still with cramping but slightly improved. Vital signs: T 100 °F (37.8 °C), HR 88, BP 118/70, RR 16, SpO₂ 97%. Labs: WBC 18.6 ×10³/µL, potassium 3.6 mEq/L, creatinine 1.3 mg/dL, BUN 24 mg/dL, bicarbonate 22 mEq/L, lactate 1.2 mmol/L. Abdomen is mildly less distended; tenderness is diffuse but improved; bowel sounds active; no guarding, rebound tenderness, rigidity, hypotension, altered mental status, or ileus. Oral vancomycin continues.", "zh": "夜间艰难梭菌检测结果阳性。0700 时患者报告夜间 6 次水样便，仍有绞痛但略有改善。生命体征：体温 100 °F (37.8 °C)，心率 88 次/分，血压 118/70，呼吸 16 次/分，SpO₂ 97%。实验室：WBC 18.6 ×10³/µL，钾 3.6 mEq/L，肌酐 1.3 mg/dL，BUN 24 mg/dL，碳酸氢盐 22 mEq/L，乳酸 1.2 mmol/L。腹胀略减轻；弥漫性压痛改善；肠鸣音活跃；无肌紧张、反跳痛、板状腹、低血压、意识改变或肠麻痹。继续口服万古霉素。"}, "structuredMeasurements": {"panels": [{"kind": "vitals", "columns": [{"id": "current", "label": {"en": "0700", "zh": "0700"}}], "rows": [{"key": "temp", "label": {"en": "Temperature", "zh": "体温"}, "values": [{"columnId": "current", "value": "37.8", "unit": "°C"}]}, {"key": "hr", "label": {"en": "Heart rate", "zh": "心率"}, "values": [{"columnId": "current", "value": "88", "unit": "bpm"}]}, {"key": "sbp", "label": {"en": "Systolic BP", "zh": "收缩压"}, "values": [{"columnId": "current", "value": "118", "unit": "mmHg"}]}, {"key": "dbp", "label": {"en": "Diastolic BP", "zh": "舒张压"}, "values": [{"columnId": "current", "value": "70", "unit": "mmHg"}]}, {"key": "rr", "label": {"en": "Respiratory rate", "zh": "呼吸频率"}, "values": [{"columnId": "current", "value": "16", "unit": "/min"}]}, {"key": "spo2", "label": {"en": "SpO2", "zh": "脉搏血氧饱和度"}, "values": [{"columnId": "current", "value": "97", "unit": "%"}]}]}, {"kind": "labs", "columns": [{"id": "current", "label": {"en": "0700", "zh": "0700"}}], "rows": [{"key": "wbc", "label": {"en": "WBC", "zh": "白细胞"}, "values": [{"columnId": "current", "value": "18,600", "unit": "/µL"}]}, {"key": "potassium", "label": {"en": "Potassium", "zh": "血钾"}, "values": [{"columnId": "current", "value": "3.6", "unit": "mEq/L"}]}, {"key": "creatinine", "label": {"en": "Creatinine", "zh": "肌酐"}, "values": [{"columnId": "current", "value": "1.3", "unit": "mg/dL"}]}, {"key": "bun", "label": {"en": "BUN", "zh": "尿素氮"}, "values": [{"columnId": "current", "value": "24", "unit": "mg/dL"}]}, {"key": "bicarbonate", "label": {"en": "Bicarbonate", "zh": "碳酸氢盐"}, "values": [{"columnId": "current", "value": "22", "unit": "mEq/L"}]}, {"key": "lactate", "label": {"en": "Lactate", "zh": "乳酸"}, "values": [{"columnId": "current", "value": "1.2", "unit": "mmol/L"}]}]}]}}],
    note: "Stage-split: add the neutral active-orders exhibit (data P3, P4 and P6 use: oral vancomycin route, fluids and potassium, methotrexate hold) and remove exhibit_stage2_infection_control, which narrated P2's keyed infection-control actions and P6's soap-and-water teaching. exhibit_stage2_status is unchanged.",
  }),
  setValue({
    id,
    path: ["caseStudy", "stages", {"id": "stage3"}, "exhibits", {"id": "exhibit_stage3_discharge"}, "content", "en"],
    before: "After three full days of oral vancomycin, she has two to three semi-formed stools per day, no cramping, improving appetite, and no fever for 48 hours. Vital signs: T 98.2 °F (36.8 °C), HR 76, BP 126/74, RR 14, SpO₂ 98% on room air. Labs: WBC 11.2 ×10³/µL, potassium 4.0 mEq/L, creatinine 1.1 mg/dL, BUN 18 mg/dL, bicarbonate 24 mEq/L, lactate 0.8 mmol/L. Abdomen is soft, nontender, and nondistended. Discharge plan: complete a 10-day oral vancomycin course with 6 days remaining at home, continue prednisone, keep methotrexate held pending rheumatology follow-up, home PT, and no repeat C. difficile test if symptoms remain resolved.",
    after: "After three full days of oral vancomycin, she has two to three semi-formed stools per day, no cramping, improving appetite, and no fever for 48 hours. Vital signs: T 98.2 °F (36.8 °C), HR 76, BP 126/74, RR 14, SpO₂ 98% on room air. Labs: WBC 11.2 ×10³/µL, potassium 4.0 mEq/L, creatinine 1.1 mg/dL, BUN 18 mg/dL, bicarbonate 24 mEq/L, lactate 0.8 mmol/L. Abdomen is soft, nontender, and nondistended. Discharge plan: complete a 10-day oral vancomycin course with 6 days remaining at home, continue prednisone, keep methotrexate held pending rheumatology follow-up, and home PT.",
    note: "Remove the narrated P6 key (no repeat C. difficile test) from the discharge plan.",
  }),
  setValue({
    id,
    path: ["caseStudy", "stages", {"id": "stage3"}, "exhibits", {"id": "exhibit_stage3_discharge"}, "content", "zh"],
    before: "完成 3 整天口服万古霉素后，她每日 2–3 次半成形便，无腹部绞痛，食欲改善，已 48 小时无发热。生命体征：体温 98.2 °F (36.8 °C)，心率 76 次/分，血压 126/74，呼吸 14 次/分，室内空气 SpO₂ 98%。实验室：WBC 11.2 ×10³/µL，钾 4.0 mEq/L，肌酐 1.1 mg/dL，BUN 18 mg/dL，碳酸氢盐 24 mEq/L，乳酸 0.8 mmol/L。腹部柔软、无压痛、无膨隆。出院计划：完成总疗程 10 天的口服万古霉素，回家后尚余 6 天；继续泼尼松；甲氨蝶呤继续暂停，待风湿科随访；安排居家物理治疗；若症状持续缓解，不重复艰难梭菌检测。",
    after: "完成 3 整天口服万古霉素后，她每日 2–3 次半成形便，无腹部绞痛，食欲改善，已 48 小时无发热。生命体征：体温 98.2 °F (36.8 °C)，心率 76 次/分，血压 126/74，呼吸 14 次/分，室内空气 SpO₂ 98%。实验室：WBC 11.2 ×10³/µL，钾 4.0 mEq/L，肌酐 1.1 mg/dL，BUN 18 mg/dL，碳酸氢盐 24 mEq/L，乳酸 0.8 mmol/L。腹部柔软、无压痛、无膨隆。出院计划：完成总疗程 10 天的口服万古霉素，回家后尚余 6 天；继续泼尼松；甲氨蝶呤继续暂停，待风湿科随访；安排居家物理治疗。",
    note: "zh parity: remove the narrated P6 key.",
  }),
  setValue({
    id,
    path: ["caseStudy", "questions", {"id": "gpt_case_opus5_cdi_immunocompromised_01_q1"}, "answerableAfterStageId"],
    before: {"kind": "baseline"},
    after: "stage1",
    note: "Gate at stage1, the stage whose data this part needs.",
  }),
  setValue({
    id,
    path: ["caseStudy", "questions", {"id": "gpt_case_opus5_cdi_immunocompromised_01_q2"}, "answerableAfterStageId"],
    before: {"kind": "baseline"},
    after: "stage1",
    note: "Gate at stage1, the stage whose data this part needs.",
  }),
  setValue({
    id,
    path: ["caseStudy", "questions", {"id": "gpt_case_opus5_cdi_immunocompromised_01_q3"}, "answerableAfterStageId"],
    before: {"kind": "baseline"},
    after: "stage2",
    note: "Gate at stage2, the stage whose data this part needs.",
  }),
  setValue({
    id,
    path: ["caseStudy", "questions", {"id": "gpt_case_opus5_cdi_immunocompromised_01_q4"}, "answerableAfterStageId"],
    before: {"kind": "baseline"},
    after: "stage2",
    note: "Gate at stage2, the stage whose data this part needs.",
  }),
  setValue({
    id,
    path: ["caseStudy", "questions", {"id": "gpt_case_opus5_cdi_immunocompromised_01_q5"}, "answerableAfterStageId"],
    before: {"kind": "baseline"},
    after: "stage1",
    note: "Gate at stage1, the stage whose data this part needs.",
  }),
  setValue({
    id,
    path: ["caseStudy", "questions", {"id": "gpt_case_opus5_cdi_immunocompromised_01_q6"}, "answerableAfterStageId"],
    before: {"kind": "baseline"},
    after: "stage3",
    note: "Gate at stage3, the stage whose data this part needs.",
  }),
];

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  runPatch(ops);
}
