import { runPatch, setValue } from "../patch-raw";
runPatch([
setValue({
  "id": "opus_tpn_case_mucositis_01",
  "path": [
    "caseStudy",
    "questions",
    {
      "id": "opus_tpn_case_mucositis_01_q5"
    },
    "rationale",
    "byChoice",
    {
      "refId": "row_E"
    }
  ],
  "before": {
    "refId": "row_E",
    "en": "A downtrending temperature after appropriate antibiotics and source control indicates an improving infectious picture.",
    "zh": "使用适当抗生素并控制感染源后体温下降趋势，表明感染情况正在改善。"
  },
  "after": {
    "refId": "row_E",
    "en": "The temperature has fallen from its earlier peak, which supports an improving clinical trend. Continued fever and recent instability still warrant reassessment.",
    "zh": "体温较此前高峰下降，支持临床趋势改善。仍有发热且近期病情不稳定，因此仍需复评。"
  },
  "note": "MAINT-2026-12-11-TPN Whole-case feedback sweep removes unsupported assertion of completed source control from P5; chart now contains no line-removal action."
}),
setValue({
  "id": "opus_tpn_case_mucositis_01",
  "path": [
    "caseStudy",
    "questions",
    {
      "id": "opus_tpn_case_mucositis_01_q5"
    },
    "testTakingStrategy"
  ],
  "before": {
    "en": "Evaluate trends, not just absolute values. Returning toward baseline (fever, lactate, glucose) is an improvement; values that remain abnormally elevated (triglycerides, creatinine) demand continued vigilance.",
    "zh": "要评估趋势，而不仅仅是绝对数值。向基线恢复（发热、乳酸、血糖）属于改善；仍处于异常升高的指标（甘油三酯、肌酐）则要求持续警惕。"
  },
  "after": {
    "en": "Compare observed trends with earlier values, then distinguish an improving finding from an explicit continuing care requirement. Improvement does not eliminate monitoring needs.",
    "zh": "将观察到的趋势与先前数值比较，再区分改善的发现与明确的持续护理需求。改善并不意味着不再需要监测。"
  },
  "note": "MAINT-2026-12-11-TPN P5 strategy matches revised monitoring-requirement row without treating a glucose trend as its key."
})
]);
