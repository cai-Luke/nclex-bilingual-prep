import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gpt_gap_2026_06_12_nonmcq_balanced_b_case_wound_teachback_04",
    path: ["caseStudy", "questions", {"id": "gpt_gap_2026_06_12_nonmcq_balanced_b_case_wound_teachback_04_q4"}, "rationale"],
    before: {"correct": {"en": "Using length × width as the estimate, baseline area is 2.8 × 1.8 = 5.04 cm² and current area is 3.2 × 2.1 = 6.72 cm², an increase of 1.68 cm². Length × width is a bedside estimate that overstates the true area of an irregular wound, so trends should use the same method each time.", "zh": "以长 × 宽估算，基础面积为 2.8 × 1.8 = 5.04 cm²，当前面积为 3.2 × 2.1 = 6.72 cm²，增加 1.68 cm²。长 × 宽是床旁估算方法，会高估不规则伤口的实际面积，因此趋势比较应每次使用相同方法。"}, "byChoice": [{"refId": "b1", "en": "Compare wound area using length times width for each date, then subtract baseline from current.", "zh": "分别用长乘宽计算两次伤口面积，再用当前面积减去基础面积。"}]},
    after: {"correct": {"en": "Using length × width as the estimate, baseline area is 2.8 × 1.8 = 5.04 cm² and current area is 3.2 × 2.1 = 6.72 cm², an increase of 1.68 cm². Length × width is a bedside estimate that can overestimate the true area of an irregular wound, so trends should use the same method each time.", "zh": "以长 × 宽估算，基础面积为 2.8 × 1.8 = 5.04 cm²，当前面积为 3.2 × 2.1 = 6.72 cm²，增加 1.68 cm²。长 × 宽是床旁估算方法，可能高估不规则伤口的实际面积，因此趋势比较应每次使用相同方法。"}, "byChoice": [{"refId": "b1", "en": "Compare wound area using length times width for each date, then subtract baseline from current.", "zh": "分别用长乘宽计算两次伤口面积，再用当前面积减去基础面积。"}]},
    note: "MAINT-2026-12-11-WOUND r2 (Neon RETURN at 50d6d72): the rationale's claim is hedged from 'overstates' to 'can overestimate' the area of an irregular wound (Langemo et al., Adv Skin Wound Care 2008;21(1):42-45, PMID 18156829). EN and ZH. Answer 1.68, tolerance and blank prompt unchanged.",
  }),
]);
