import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gpt_case_gap_2026_06_11_case_chronic_self_management_07",
    path: ["rationale","correct","zh"],
    before: "本病例使用资料中的线索来指导与“Chronic illness self-management with symptom tracking”相关的护理判断，重点是安全评估、教学和随访计划。",
    after: "本病例以所给资料为依据，指导护士判断如何帮助患者追踪症状、做好慢性病自我管理，重点是安全评估、健康教育和随访计划。",
  }),
]);
