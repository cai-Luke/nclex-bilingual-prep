import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gemini_gapfill_case_2026_06_10_case_imm_01",
    path: ["caseStudy", "questions", {"id": "gemini_gapfill_case_2026_06_10_case_imm_01_q2"}, "rationale", "byChoice", {"refId": "o4"}, "en"],
    before: "Not routinely recommended for adults over 26 without shared decision-making, and not for over 45.",
    after: "HPV vaccination is based on shared clinical decision-making for some adults ages 27 through 45 who are not adequately vaccinated. It is not licensed for adults older than 45.",
    note: "U096. State the precise CDC/ACIP age range and qualifier.",
  }),
  setValue({
    id: "gemini_gapfill_case_2026_06_10_case_imm_01",
    path: ["caseStudy", "questions", {"id": "gemini_gapfill_case_2026_06_10_case_imm_01_q2"}, "rationale", "byChoice", {"refId": "o4"}, "zh"],
    before: "通常不建议26岁以上成人常规接种，也不适用于45岁以上人群。",
    after: "部分 27～45 岁且未充分接种 HPV 疫苗的成人，可与医护人员共同决定是否接种。HPV 疫苗未获准用于 45 岁以上成人。",
    note: "U096. Restore the shared decision-making qualifier and match the English age bounds.",
  }),
]);
