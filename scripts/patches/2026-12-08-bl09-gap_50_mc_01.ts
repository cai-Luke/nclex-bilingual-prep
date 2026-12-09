// BL-09 U058. Restore the healthcare provider as the subject of the nursing-care-plan distractor.
import { pathToFileURL } from "node:url";
import { runPatch, setValue, type PatchOp } from "../patch-raw";

const ID = "gap_50_mc_01";

export const ops: PatchOp[] = [
  setValue({
    id: ID,
    path: ["dropdowns", 1, "options", 0, "zh"],
    before: "护士负责解释护理计划",
    after: "这位提供者负责解释护理计划",
  }),
];

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) runPatch(ops);
