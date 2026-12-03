import { pathToFileURL } from "node:url";
import { runPatch, setValue, type PatchOp } from "../patch-raw";

const id = "gpt_2026_07_03_2114_t3_post_thyroidectomy_hypocalcemia_highlight_03";

export const ops: PatchOp[] = [
  setValue({
    id,
    path: ["highlight","segments",{"id":"s4"},"zh"],
    before: "患者新出现吸气性 stridor。",
    after: "患者新出现吸气性喉鸣。",
  }),
];

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  runPatch(ops);
}
