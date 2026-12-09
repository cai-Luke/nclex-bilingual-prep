// BL-09 U068. Translate left-sided weakness without implying paralysis.
import { pathToFileURL } from "node:url";
import { runPatch, setValue, type PatchOp } from "../patch-raw";

const ID = "gemini_jun05_a_mc_cane_ambulation_02";

export const ops: PatchOp[] = [
  setValue({
    id: ID,
    path: ["stem", "zh"],
    before: "护士正准备协助一名脑卒中后左侧偏瘫的患者下床活动。患者将使用单点手杖。护士应该给患者哪项指导？",
    after: "护士正准备协助一名脑卒中后左侧肢体无力的患者下床活动。患者将使用单点手杖。护士应该给患者哪项指导？",
  }),
  setValue({
    id: ID,
    path: ["rationale", "correct", "zh"],
    before: "手杖应握在身体较强健（未受影响）的一侧，以提供支持和平衡。在这种情况下，患者左侧偏瘫，因此手杖必须握在右手。手杖应与较弱的腿（左腿）同时或在其稍前迈出，以分担体重并保持稳定。",
    after: "手杖应握在身体较强健（未受影响）的一侧，以提供支持和平衡。在这种情况下，患者左侧肢体无力，因此手杖必须握在右手。手杖应与较弱的腿（左腿）同时前移，或比左腿稍早前移，以分担体重并保持稳定。",
  }),
];

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) runPatch(ops);
