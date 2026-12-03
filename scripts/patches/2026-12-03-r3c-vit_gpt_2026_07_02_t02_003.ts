import { pathToFileURL } from "node:url";
import { runPatch, setValue, type PatchOp } from "../patch-raw";

const id = "vit_gpt_2026_07_02_t02_003";

export const ops: PatchOp[] = [
  setValue({
    id,
    path: ["matrix","rows",{"id":"r1"},"zh"],
    before: "fluid bolus 后 perfusion 正在改善。",
    after: "快速补液后，灌注正在改善。",
  }),
  setValue({
    id,
    path: ["matrix","rows",{"id":"r3"},"zh"],
    before: "tachycardia 正在缓解，而不是继续进展。",
    after: "心动过速正在缓解，而非继续加重。",
  }),
];

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  runPatch(ops);
}
