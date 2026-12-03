import { pathToFileURL } from "node:url";
import { runPatch, setValue, type PatchOp } from "../patch-raw";

const id = "gpt_2026_07_03_2114_t3_clozapine_infection_highlight_02";

export const ops: PatchOp[] = [
  setValue({
    id,
    path: ["highlight","segments",{"id":"s5"},"zh"],
    before: "absolute neutrophil count 为 850/uL。",
    after: "绝对中性粒细胞计数为 850/uL。",
  }),
];

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  runPatch(ops);
}
