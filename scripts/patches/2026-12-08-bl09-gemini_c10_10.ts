// BL-09 U063. Translate agitation consistently in the matrix and rationale, and use the existing glossary form for both eponyms.
import { pathToFileURL } from "node:url";
import { runPatch, setValue, type PatchOp } from "../patch-raw";

const ID = "gemini_c10_10";

export const ops: PatchOp[] = [
  setValue({
    id: ID,
    path: ["matrix", "rows", 3, "zh"],
    before: "极度口渴、粘膜干燥和焦虑。",
    after: "极度口渴、粘膜干燥和烦躁不安。",
  }),
  setValue({
    id: ID,
    path: ["rationale", "correct", "zh"],
    before: "低钙血症引起神经肌肉兴奋性增高 (Chvostek's/Trousseau's)。高钾血症引起高尖 T 波。低钾血症引起 U 波和 ST 段压低。高钠血症引起脱水体征和中枢神经系统效应，如焦虑。",
    after: "低钙血症引起神经肌肉兴奋性增高（Chvostek 征和 Trousseau 征）。高钾血症引起高尖 T 波。低钾血症引起 U 波和 ST 段压低。高钠血症引起脱水体征和中枢神经系统症状，如烦躁不安。",
  }),
];

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) runPatch(ops);
