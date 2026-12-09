/** BL-08 U075. Use the item glossary’s Chinese name for bicarbonate in the keyed segment and feedback. */
import { pathToFileURL } from "node:url";
import { runPatch, setValue, type PatchOp } from "../patch-raw";

const id = "gpt_2026_07_03_2114_t3_dka_highlight_acid_base_01";

export const ops: PatchOp[] = [
  setValue({
    id,
    path: ["highlight", "segments", 6, "zh"],
    before: "静脉 pH 为 7.18，bicarbonate 为 10 mEq/L。",
    after: "静脉血 pH 为 7.18，碳酸氢盐为 10 mEq/L。",
  }),
  setValue({
    id,
    path: ["rationale", "byChoice", 5, "zh"],
    before: "低 pH 和低 bicarbonate 直接显示有临床意义的酸中毒，是 DKA 立即风险的一部分。",
    after: "pH 和碳酸氢盐降低直接提示有临床意义的酸中毒，这是 DKA 患者面临的即刻风险之一。",
  }),
];

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  runPatch(ops);
}
