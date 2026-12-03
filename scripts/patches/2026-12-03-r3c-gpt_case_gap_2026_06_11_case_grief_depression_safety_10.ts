import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gpt_case_gap_2026_06_11_case_grief_depression_safety_10",
    path: ["caseStudy","questions",2,"dropdowns",1,"options",1,"zh"],
    before: "PHQ-9第9项阳性、被动死亡愿望、饮酒和枪支可及性",
    after: "9项患者健康问卷的第9项阳性、被动死亡愿望、饮酒和枪支可及性",
  }),
]);
