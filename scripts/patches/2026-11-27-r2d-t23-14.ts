import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    "id": "gpt_gap_2026_06_12_nonmcq_balanced_b_case_interpreter_consent_02",
    "path": [
      "caseStudy",
      "questions",
      3,
      "options",
      2,
      "zh"
    ],
    "before": "通知提供者或 charge nurse，说明尚未达到出院条件。",
    "after": "通知诊疗提供者或当班负责护士，说明尚未达到出院条件。"
  }),
  setValue({
    "id": "gpt_gap_2026_06_12_nonmcq_balanced_b_case_interpreter_consent_02",
    "path": [
      "caseStudy",
      "questions",
      3,
      "rationale",
      "byChoice",
      4,
      "zh"
    ],
    "before": "提供者或 charge nurse 需要知道出院条件尚未满足。",
    "after": "诊疗提供者或当班负责护士需要知道出院条件尚未满足。"
  }),
]);
