import { pathToFileURL } from "node:url";
import { runPatch, setValue, type PatchOp } from "../patch-raw";

const id = "gpt_2026_09_12_0609_t1_04";

export const ops: PatchOp[] = [
  setValue({
    id,
    path: ["dropdowns",{"id":"driver"},"options",{"id":"co2"},"zh"],
    before: "PaCO₂ 低于参考范围",
    after: "动脉血二氧化碳分压低于参考范围",
  }),
];

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  runPatch(ops);
}
