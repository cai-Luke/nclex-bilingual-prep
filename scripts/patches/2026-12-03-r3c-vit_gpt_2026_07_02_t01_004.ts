import { pathToFileURL } from "node:url";
import { runPatch, setValue, type PatchOp } from "../patch-raw";

const id = "vit_gpt_2026_07_02_t01_004";

export const ops: PatchOp[] = [
  setValue({
    id,
    path: ["options",{"id":"D"},"zh"],
    before: "生命体征没有变化，所以在任何重新评估前先重复 bolus。",
    after: "生命体征没有变化，所以在进行任何重新评估前先再次快速补液。",
  }),
];

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  runPatch(ops);
}
