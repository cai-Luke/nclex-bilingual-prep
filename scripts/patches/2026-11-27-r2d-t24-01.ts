import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    "id": "gpt_pharm_easy_medium_2026_06_21_b_matrix_iv_infusion_safety_09",
    "path": [
      "matrix",
      "rows",
      3,
      "zh"
    ],
    "before": "开始 heparin 输注时使用智能泵药物库。",
    "after": "开始输注肝素时使用智能泵药物库。"
  }),
  setValue({
    "id": "gpt_pharm_easy_medium_2026_06_21_b_matrix_iv_infusion_safety_09",
    "path": [
      "rationale",
      "byChoice",
      3,
      "zh"
    ],
    "before": "智能泵安全限制可降低 heparin 等高警示输注风险。",
    "after": "智能输液泵的安全限值可降低输注肝素等高警示药物时的风险。"
  }),
]);
