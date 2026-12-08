// BL-07 U009: equalize the script of all four Chinese insulin options.
import { pathToFileURL } from "node:url";
import { runPatch, setValue, type PatchOp } from "../patch-raw";

const ID = "easy_dka_01";

export const ops: PatchOp[] = [
  setValue({
    id: ID,
    path: ["options", { id: "D" }, "zh"],
    before: "中效胰岛素（NPH）",
    after: "中性鱼精蛋白锌胰岛素",
  }),
  setValue({
    id: ID,
    path: ["options", { id: "B" }, "zh"],
    before: "常规胰岛素（Regular insulin）",
    after: "常规胰岛素",
  }),
];

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) runPatch(ops);
