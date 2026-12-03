import { pathToFileURL } from "node:url";
import { runPatch, setValue, type PatchOp } from "../patch-raw";

const id = "vit_gpt_2026_07_02_t02_005";

export const ops: PatchOp[] = [
  setValue({
    id,
    path: ["options",{"id":"D"},"zh"],
    before: "记录这些发现是 myocardial infarction 后预期情况，并在下次常规生命体征时间复评。",
    after: "记录这些表现为心肌梗死后的预期情况，并在下次常规测量生命体征时重新评估。",
  }),
];

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  runPatch(ops);
}
