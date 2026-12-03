import { pathToFileURL } from "node:url";
import { runPatch, setValue, type PatchOp } from "../patch-raw";

const id = "gpt_case_nine_month_well_child_safety_01";

export const ops: PatchOp[] = [
  setValue({
    id,
    path: ["caseStudy","questions",{"id":"gpt_case_nine_month_well_child_safety_01_q3"},"stem","en"],
    before: "At Stage 2, Liam is actively pulling out the cosmetics pouch that contains an uncapped bottle of infant acetaminophen. Which risk requires the nurse's immediate intervention right now?",
    after: "At Stage 2, Liam is actively pulling out the cosmetics pouch that contains an uncapped bottle of infant acetaminophen. Which action should the nurse take first?",
  }),
  setValue({
    id,
    path: ["caseStudy","questions",{"id":"gpt_case_nine_month_well_child_safety_01_q3"},"stem","zh"],
    before: "第 2 阶段，Liam 正在把化妆包拉出来，里面有一瓶未盖好瓶盖的婴儿对乙酰氨基酚。此刻哪一项风险需要护士立即干预？",
    after: "第 2 阶段，Liam 正在把化妆包拉出来，里面有一瓶未盖好瓶盖的婴儿对乙酰氨基酚。护士首先应采取哪项措施？",
  }),
  setValue({
    id,
    path: ["caseStudy","questions",{"id":"gpt_case_nine_month_well_child_safety_01_q3"},"options",{"id":"acetaminophen_reach"},"zh"],
    before: "立即把 Liam 能够到、内有未盖好对乙酰氨基酚的化妆包移开。",
    after: "把装有未盖好瓶盖的对乙酰氨基酚的化妆包移到婴儿够不到的地方。",
  }),
];

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  runPatch(ops);
}
