// MAINT-2026-12-24-FB01-W20-S24-MECH · s24 mechanical r2 (Q52 removed) (gemini-canonical)
// Preconditions from 49e3d10beb5b77719345be1f41ca416fc0590583
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gemini_ppt_ngn_2026_06_22_q5",
    path: ["rationale", "correct", "en"],
    before: "Digoxin toxicity is characterized by gastrointestinal symptoms (nausea, anorexia, abdominal pain - s2), visual disturbances (yellow-green halos, blurred vision - s3), and cardiac dysrhythmias, most commonly bradycardia (apical heart rate < 60/min - s4). Hypokalemia (3.2 mEq/L - s6) is not a symptom/indicator of toxicity itself, but rather a predisposing factor that increases the risk of developing digoxin toxicity. Blood pressure (s5) is stable and not a primary indicator of digoxin toxicity.",
    after: "Digoxin toxicity is characterized by gastrointestinal symptoms (nausea, anorexia, abdominal pain), visual disturbances (yellow-green halos, blurred vision), and cardiac dysrhythmias, most commonly bradycardia (apical heart rate < 60/min). Hypokalemia (3.2 mEq/L) is not a symptom/indicator of toxicity itself, but rather a predisposing factor that increases the risk of developing digoxin toxicity. Blood pressure (112/68 mmHg) is stable and not a primary indicator of digoxin toxicity.",
    note: "s24 Q17: remove internal segment IDs (s2-s6) from the main rationale; BP names the displayed value. Keys unchanged. (Pro ACCEPT r1)",
  }),
  setValue({
    id: "gemini_ppt_ngn_2026_06_22_q5",
    path: ["rationale", "correct", "zh"],
    before: "地高辛中毒的特点是胃肠道症状（恶心、食欲减退、腹痛 - s2）、视觉障碍（黄绿色光晕、视物模糊 - s3）以及心脏心律失常，最常见的是心动过缓（心尖心率 < 60 次/分钟 - s4）。低钾血症（3.2 mEq/L - s6）本身不是地高辛中毒的症状/指标，而是一个诱发因素，会增加发生地高辛中毒的风险。血压（s5）稳定，不是地高辛中毒的首要指标。",
    after: "地高辛中毒的特点是胃肠道症状（恶心、食欲减退、腹痛）、视觉障碍（黄绿色光晕、视物模糊）以及心脏心律失常，最常见的是心动过缓（心尖心率 < 60 次/分钟）。低钾血症（3.2 mEq/L）本身不是地高辛中毒的症状/指标，而是一个诱发因素，会增加发生地高辛中毒的风险。血压（112/68 mmHg）稳定，不是地高辛中毒的首要指标。",
    note: "s24 Q17: remove internal segment IDs (s2-s6) from the main rationale; BP names the displayed value. Keys unchanged. (Pro ACCEPT r1)",
  }),
  setValue({
    id: "gemini_jun05_a_sata_preeclampsia_31",
    path: ["testTakingStrategy", "en"],
    before: "Focus on the pathopharmacology of preeclampsia (vasospasm). Look for signs indicating cerebral edema (headache, vision changes), liver involvement (RUQ pain), and neuromuscular excitability (hyperreflexia).",
    after: "Look for warning signs of worsening preeclampsia. A severe persistent headache, visual changes or clonus may signal neurologic involvement. Right upper quadrant or epigastric pain may signal liver involvement. These findings need urgent assessment.",
    note: "s24 Q56 r2: strategy replaced with the independent reviewer's bounded wording (Astra Pro, PR211 review sha 32158acc); option A feedback replaced with the reviewer's concordant correction. Keys unchanged.",
  }),
  setValue({
    id: "gemini_jun05_a_sata_preeclampsia_31",
    path: ["testTakingStrategy", "zh"],
    before: "关注子痫前期的病理药理生理学（血管痉挛）。寻找提示脑水肿（头痛、视力改变）、肝脏受累（右上腹痛）和神经肌肉兴奋性增高（反射亢进）的体征。",
    after: "注意子痫前期加重的警示表现。持续剧烈头痛、视觉异常或阵挛可能提示神经系统受累。右上腹或上腹部疼痛可能提示肝脏受累。出现这些表现须立即评估。",
    note: "s24 Q56 r2: strategy replaced with the independent reviewer's bounded wording (Astra Pro, PR211 review sha 32158acc); option A feedback replaced with the reviewer's concordant correction. Keys unchanged.",
  }),
  setValue({
    id: "gemini_jun05_a_sata_preeclampsia_31",
    path: ["rationale", "byChoice", {"refId": "A"}, "en"],
    before: "A severe, persistent headache indicates cerebral edema and is a precursor to eclamptic seizures.",
    after: "A severe, persistent headache is a neurologic warning sign requiring urgent assessment. It does not establish cerebral edema or predict when a seizure will occur.",
    note: "s24 Q56 r2: strategy replaced with the independent reviewer's bounded wording (Astra Pro, PR211 review sha 32158acc); option A feedback replaced with the reviewer's concordant correction. Keys unchanged.",
  }),
  setValue({
    id: "gemini_jun05_a_sata_preeclampsia_31",
    path: ["rationale", "byChoice", {"refId": "A"}, "zh"],
    before: "严重的持续头痛提示脑水肿，是子痫抽搐的前兆。",
    after: "持续剧烈头痛是须立即评估的神经系统警示表现。仅凭头痛无法确定是否存在脑水肿，也无法预测何时会发生抽搐。",
    note: "s24 Q56 r2: strategy replaced with the independent reviewer's bounded wording (Astra Pro, PR211 review sha 32158acc); option A feedback replaced with the reviewer's concordant correction. Keys unchanged.",
  }),
  setValue({
    id: "gemini_b1_08",
    path: ["topic"],
    before: "Renal & Gastrointestinal Disorders",
    after: "Endocrine & Neurological Disorders",
    note: "s24 Q45: topic-only move within Physiological Adaptation (Addison disease). (Pro ACCEPT r1)",
  }),
]);
