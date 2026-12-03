import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gpt_format13_varicella_hcp_dropdown",
    path: ["dropdowns",2,"options",1,"zh"],
    before: "接受 VariZIG 后，在末次暴露后第 8 至 28 天停工",
    after: "接受水痘-带状疱疹免疫球蛋白后，在末次暴露后第 8 至 28 天停工",
  }),
]);
