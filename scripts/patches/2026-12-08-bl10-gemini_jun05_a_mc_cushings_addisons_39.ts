/** BL-10 U069: Translate the stray English conjunction in the Chinese option. */
import { pathToFileURL } from "node:url";
import { runPatch, setValue, type PatchOp } from "../patch-raw";

const ID = "gemini_jun05_a_mc_cushings_addisons_39";

export const ops: PatchOp[] = [
  setValue({
    id: ID,
    path: ["options", 2, "zh"],
    before: "高血糖、低钠血症 and 低钾血症",
    after: "高血糖、低钠血症和低钾血症",
  }),
];

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) runPatch(ops);
