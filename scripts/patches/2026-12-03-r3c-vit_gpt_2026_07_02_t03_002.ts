import { pathToFileURL } from "node:url";
import { runPatch, setValue, type PatchOp } from "../patch-raw";

const id = "vit_gpt_2026_07_02_t03_002";

export const ops: PatchOp[] = [
  setValue({
    id,
    path: ["options",{"id":"A"},"zh"],
    before: "呼叫协助，并按摩 fundus，同时重新评估出血。",
    after: "呼叫协助，按摩宫底，同时重新评估出血情况。",
  }),
  setValue({
    id,
    path: ["options",{"id":"C"},"zh"],
    before: "协助产妇淋浴，因为 lochia 并未描述为大量。",
    after: "协助产妇淋浴，因为记录中并未描述恶露量大。",
  }),
];

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  runPatch(ops);
}
