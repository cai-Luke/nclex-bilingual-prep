// MAINT-2026-12-24-FB01-W18-S21-SCOPE · Q34 token intermix (applied after the text patch) (hard-cases-canonical)
// Preconditions from f8c984ce1b428954b8f8800c1be004d8efb3e56d + scope text patch
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gpt_r1_regen_case_celiac_01_bowtie",
    path: ["bowtie", "actions", "tokens"],
    before: [{"id": "act_gfd", "en": "Reinforce strict lifelong gluten-free adherence, including hidden sources and cross-contamination prevention", "zh": "强化终身严格无麸质依从性，包括隐匿来源和防止交叉污染"}, {"id": "act_dexa", "en": "Review bone-health risks with the care team and discuss whether and when to arrange DXA.", "zh": "与照护团队评估骨健康风险，讨论是否需要及何时安排双能 X 线骨密度检查（DXA）。"}, {"id": "act_biopsy_now", "en": "Interpret the fall in tTG-IgA as treatment failure and recommend immediate repeat biopsy.", "zh": "将 tTG-IgA 下降判定为治疗失败，并建议立即重复活检。"}, {"id": "act_stop_supp", "en": "Stop nutritional supplements because the lab results have improved.", "zh": "因化验指标已有改善而停止营养补充。"}],
    after: [{"id": "act_biopsy_now", "en": "Interpret the fall in tTG-IgA as treatment failure and recommend immediate repeat biopsy.", "zh": "将 tTG-IgA 下降判定为治疗失败，并建议立即重复活检。"}, {"id": "act_gfd", "en": "Reinforce strict lifelong gluten-free adherence, including hidden sources and cross-contamination prevention", "zh": "强化终身严格无麸质依从性，包括隐匿来源和防止交叉污染"}, {"id": "act_stop_supp", "en": "Stop nutritional supplements because the lab results have improved.", "zh": "因化验指标已有改善而停止营养补充。"}, {"id": "act_dexa", "en": "Review bone-health risks with the care team and discuss whether and when to arrange DXA.", "zh": "与照护团队评估骨健康风险，讨论是否需要及何时安排双能 X 线骨密度检查（DXA）。"}],
    note: "s21 Q34 REPAIR (Workasaurus s21 independent adjudication 2026-12-23, B3 \"Intermix tokens\"): token order only; keyed actions move to display positions 2 and 4, keyed parameters to 1 and 3. IDs, texts and keys unchanged; order is the producer's choice.",
  }),
  setValue({
    id: "gpt_r1_regen_case_celiac_01_bowtie",
    path: ["bowtie", "parameters", "tokens"],
    before: [{"id": "param_esr_crp", "en": "ESR and CRP", "zh": "ESR和CRP"}, {"id": "param_b12", "en": "Vitamin B12 level", "zh": "维生素B12水平"}, {"id": "param_hgb_ferritin", "en": "Hemoglobin and ferritin", "zh": "血红蛋白和铁蛋白"}, {"id": "param_ttg", "en": "Serial tTG-IgA levels", "zh": "连续tTG-IgA水平"}],
    after: [{"id": "param_ttg", "en": "Serial tTG-IgA levels", "zh": "连续tTG-IgA水平"}, {"id": "param_esr_crp", "en": "ESR and CRP", "zh": "ESR和CRP"}, {"id": "param_hgb_ferritin", "en": "Hemoglobin and ferritin", "zh": "血红蛋白和铁蛋白"}, {"id": "param_b12", "en": "Vitamin B12 level", "zh": "维生素B12水平"}],
    note: "s21 Q34 REPAIR (Workasaurus s21 independent adjudication 2026-12-23, B3 \"Intermix tokens\"): token order only; keyed actions move to display positions 2 and 4, keyed parameters to 1 and 3. IDs, texts and keys unchanged; order is the producer's choice.",
  }),
]);
