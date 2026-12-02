import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gpt_case_gallstone_pancreatitis_01_bowtie",
    path: ["testTakingStrategy","zh"],
    before: "做 bowtie 题时，先选能解释所有区域的情况，再选处理病因的措施和能显示反应的监测参数。",
    after: "做蝴蝶结图题时，先选出能解释图中各部分线索的病情，再选择针对病因的措施和能够反映治疗效果的监测指标。",
  }),
]);
