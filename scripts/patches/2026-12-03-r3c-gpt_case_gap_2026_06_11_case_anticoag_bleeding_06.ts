import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gpt_case_gap_2026_06_11_case_anticoag_bleeding_06",
    path: ["caseStudy","questions",1,"dropdowns",1,"options",1,"zh"],
    before: "新发腰/腹痛、低血压、心动过速、血红蛋白下降及aPTT >200秒",
    after: "新发腰/腹痛、低血压、心动过速、血红蛋白下降及活化部分凝血活酶时间 >200秒",
  }),
]);
