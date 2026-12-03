import { pathToFileURL } from "node:url";
import { runPatch, setValue, type PatchOp } from "../patch-raw";

const id = "gpt_2026_07_03_2114_t3_fetal_cloze_late_deceleration_05";

export const ops: PatchOp[] = [
  setValue({
    id,
    path: ["dropdowns",{"id":"pattern"},"options",{"id":"late"},"zh"],
    before: "与 uteroplacental insufficiency 相关的 late decelerations",
    after: "与子宫胎盘功能不全相关的晚期减速（late decelerations）",
  }),
];

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  runPatch(ops);
}
