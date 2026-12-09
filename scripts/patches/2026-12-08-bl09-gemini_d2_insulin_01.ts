// BL-09 U065. Describe the relative duration of NPH in Chinese without calling it long-acting.
import { pathToFileURL } from "node:url";
import { runPatch, setValue, type PatchOp } from "../patch-raw";

const ID = "gemini_d2_insulin_01";

export const ops: PatchOp[] = [
  setValue({
    id: ID,
    path: ["rationale", "correct", "zh"],
    before: "混合胰岛素的正确顺序是：1. 向 NPH（浑浊）瓶中注入空气。2. 向正规（澄清）瓶中注入空气。3. 抽取正规胰岛素。4. 抽取 NPH 胰岛素。该顺序可防止长效 NPH 胰岛素污染澄清的短效胰岛素。",
    after: "混合胰岛素的正确顺序是：1. 向 NPH（浑浊）瓶中注入空气。2. 向正规（澄清）瓶中注入空气。3. 抽取正规胰岛素。4. 抽取 NPH 胰岛素。该顺序可防止作用时间较长的 NPH 胰岛素污染澄清的短效胰岛素。",
  }),
];

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) runPatch(ops);
