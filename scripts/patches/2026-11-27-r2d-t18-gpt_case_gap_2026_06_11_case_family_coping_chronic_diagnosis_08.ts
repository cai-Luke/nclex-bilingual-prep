import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gpt_case_gap_2026_06_11_case_family_coping_chronic_diagnosis_08",
    path: ["rationale","correct","zh"],
    before: "本病例使用资料中的线索来指导与“Family coping after new chronic illness diagnosis”相关的护理判断，重点是安全评估、教学和随访计划。",
    after: "本病例以所给资料为依据，指导护士判断如何帮助家庭应对成员新近确诊慢性病所带来的变化，重点是安全评估、健康教育和随访计划。",
  }),
]);
