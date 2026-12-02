import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gpt_case_gap_2026_06_11_case_post_stroke_outpatient_rehab_09",
    path: ["rationale","correct","zh"],
    before: "本病例使用资料中的线索来指导与“Post-stroke outpatient rehabilitation and safe feeding”相关的护理判断，重点是安全评估、教学和随访计划。",
    after: "本病例以所给资料为依据，指导护士围绕卒中后的门诊康复与安全进食作出护理判断，重点是安全评估、健康教育和随访计划。",
  }),
]);
