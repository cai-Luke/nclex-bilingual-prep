// BL-09 U071. Match the English option and both rationales by naming sterile water in Chinese.
import { pathToFileURL } from "node:url";
import { runPatch, setValue, type PatchOp } from "../patch-raw";

const ID = "gemini_jun05_a_or_chest_tube_disconnection_13";

export const ops: PatchOp[] = [
  setValue({
    id: ID,
    path: ["options", 0, "zh"],
    before: "将胸腔引流管的远端浸入一瓶无菌生理盐水/无菌水中。",
    after: "将胸腔引流管的远端浸入一瓶无菌水中。",
  }),
];

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) runPatch(ops);
