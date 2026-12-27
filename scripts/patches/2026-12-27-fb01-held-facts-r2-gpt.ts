// MAINT-2026-12-27-FB01-HELD-FACTS r2 · Astra Pro #241 RETURN (gpt-canonical)
// Preconditions from def19e7
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gpt_deepen_2026_06_23_bow_01",
    path: ["stem", "en"],
    before: "A client with a COPD exacerbation becomes increasingly drowsy. Compared with the previous blood gas, PaCO₂ has risen. The unit protocol requires urgent respiratory escalation when pH is below 7.30, PaCO₂ is rising and mental status is worsening. ABG: pH 7.28, PaCO₂ 62 mm Hg, HCO₃⁻ 29 mEq/L, PaO₂ 58 mm Hg on 2 L/min nasal cannula. Complete the bowtie.",
    after: "A client with a COPD exacerbation becomes increasingly drowsy. Compared with the previous blood gas, PaCO₂ has risen. The unit classifies a pH below 7.30 together with rising PaCO₂ and worsening mental status as high risk. ABG: pH 7.28, PaCO₂ 62 mm Hg, HCO₃⁻ 29 mEq/L, PaO₂ 58 mm Hg on 2 L/min nasal cannula. Complete the bowtie.",
    note: "Astra Pro #241 RETURN at def19e7, COPD stem sentence three exact (no escalation cue).",
  }),
  setValue({
    id: "gpt_deepen_2026_06_23_bow_01",
    path: ["stem", "zh"],
    before: "一名 COPD 急性加重患者逐渐嗜睡。与上一次血气分析相比，PaCO₂ 已升高。科室流程规定，当 pH 低于 7.30、PaCO₂ 持续上升且意识状态恶化时，需紧急升级呼吸支持。动脉血气：pH 7.28，PaCO₂ 62 mm Hg，HCO₃⁻ 29 mEq/L，鼻导管 2 L/min 时 PaO₂ 58 mm Hg。请完成蝴蝶结题。",
    after: "一名 COPD 急性加重患者逐渐嗜睡。与上一次血气分析相比，PaCO₂ 已升高。科室流程将 pH 低于 7.30、PaCO₂ 较前升高且意识状态恶化的情况列为高危。动脉血气：pH 7.28，PaCO₂ 62 mm Hg，HCO₃⁻ 29 mEq/L，鼻导管 2 L/min 时 PaO₂ 58 mm Hg。请完成蝴蝶结题。",
    note: "Astra Pro #241 RETURN at def19e7, COPD stem sentence three ZH exact.",
  }),
  setValue({
    id: "gpt_deepen_2026_06_23_bow_01",
    path: ["rationale", "correct"],
    before: {"en": "The ABG shows acidemia with elevated PaCO₂, indicating acute respiratory acidosis in the setting of ventilatory failure. Drowsiness and the stated pH/PaCO₂ rule make airway and ventilation escalation urgent; ABG and neuro-respiratory trends show whether ventilation is improving.", "zh": "血气显示酸血症并伴 PaCO₂ 升高，符合通气衰竭导致的急性呼吸性酸中毒。嗜睡以及题干给出的 pH/PaCO₂ 规则提示必须紧急处理气道和通气；复查血气和神经呼吸状态可判断通气是否改善。"},
    after: {"en": "Low pH with elevated PaCO₂ indicates respiratory acidosis. Rising PaCO₂ and increasing drowsiness suggest acute deterioration, possibly superimposed on chronic CO₂ retention. Assess the airway and breathing immediately and escalate for ventilatory support. Reassess alertness, respiratory effort and serial blood gases to judge the response.", "zh": "pH 降低且 PaCO₂ 升高表明存在呼吸性酸中毒。PaCO₂ 较前升高并伴嗜睡加重，提示病情急性恶化，可能发生在慢性二氧化碳潴留的基础上。应立即评估气道和呼吸，并紧急联系医疗团队升级通气支持。复评意识状态、呼吸费力程度和血气变化，以判断治疗效果。"},
    note: "Astra Pro #241 RETURN at def19e7, COPD rationale.correct exact.",
  }),
]);
