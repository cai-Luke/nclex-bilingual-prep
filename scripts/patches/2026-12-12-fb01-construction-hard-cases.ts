import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "cs_copd_01",
    path: ["caseStudy", "questions", {"id": "cs_copd_01_q2"}, "stem"],
    before: {"en": "For each ABG parameter, indicate whether the finding is consistent with respiratory acidosis, respiratory alkalosis, or metabolic compensation.", "zh": "针对每个动脉血气参数，指出该结果是与呼吸性酸中毒、呼吸性碱中毒还是代谢补偿一致。"},
    after: {"en": "For each ABG parameter, indicate whether the finding is consistent with respiratory acidosis or metabolic compensation.", "zh": "针对每个动脉血气参数，指出该结果是与呼吸性酸中毒还是代谢补偿一致。"},
    note: "MAINT-2026-12-12-FB01-CONSTRUCT cs_copd_01 Part 2 (FB01 Instinct sweep c1): the stem offered 'respiratory alkalosis', but the grid has only Respiratory Acidosis and Metabolic Compensation columns. Removed from the stem (EN/ZH). Key unchanged.",
  }),
]);
