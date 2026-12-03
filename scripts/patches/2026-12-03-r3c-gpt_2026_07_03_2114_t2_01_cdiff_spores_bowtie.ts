import { pathToFileURL } from "node:url";
import { runPatch, setValue, type PatchOp } from "../patch-raw";

const id = "gpt_2026_07_03_2114_t2_01_cdiff_spores_bowtie";

export const ops: PatchOp[] = [
  setValue({
    id,
    path: ["bowtie","condition","tokens",{"id":"c_cdiff"},"zh"],
    before: "C. difficile 感染并有芽孢污染风险",
    after: "艰难梭菌感染并有芽孢污染风险",
  }),
];

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  runPatch(ops);
}
