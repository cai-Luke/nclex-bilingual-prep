import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gpt_case_overdue_preventive_screening_01",
    path: ["caseStudy","questions",4,"options",0,"zh"],
    before: "提供可配合其工作时间的步入式实验室或其他方式完成空腹化验。",
    after: "提供无需预约即可做空腹化验的检验点，或提供其他适合她工作时间的安排。",
  }),
  setValue({
    id: "gpt_case_overdue_preventive_screening_01",
    path: ["caseStudy","questions",0,"highlight","segments",3,"zh"],
    before: "她阅读宣传单很慢，把资料拿得较远，几秒后放下。",
    after: "她慢慢阅读宣传单，把它举到一臂远处，然后放下。",
  }),
  setValue({
    id: "gpt_case_overdue_preventive_screening_01",
    path: ["caseStudy","questions",0,"highlight","segments",1,"zh"],
    before: "Maria 把初诊表格上的几处留空，并写下“不太清楚这是什么意思”。",
    after: "玛丽亚把初诊表格上的几处留空，并写下“不太清楚这是什么意思”。",
  }),
  setValue({
    id: "gpt_case_overdue_preventive_screening_01",
    path: ["caseStudy","questions",0,"highlight","segments",2,"zh"],
    before: "Newest Vital Sign 得分为 1/6。",
    after: "“最新生命体征”量表得分为 1/6。",
  }),
]);
