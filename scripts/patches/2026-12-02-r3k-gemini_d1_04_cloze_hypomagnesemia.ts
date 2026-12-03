/**
 * R3-R tranche T05 (class K governing, joined C; OPUS_PRODUCES): gemini_d1_04_cloze_hypomagnesemia (banks/gemini-canonical.json questions[376]).
 * R3F-0105: stem magnesium pair made concordant (divalent: 0.45 mmol/L = 0.9 mEq/L). X2C-03: keyed dropdown member made Han-only like its siblings.
 * Declared surface: stem.{en,zh}; dropdowns[id=1].options[id=o1].zh. Keys, option IDs, en options and every other field unchanged.
 * Generated from DECLARED-SURFACE.json sha256 ceac984c929cea7b154c3128f38623228c31bb3c222441e7bb448574f2ee3cc0.
 * Base item hash (json2) 8512ddda7e79556cbb8af962009ec2ba0270549ecb1cbe8b6b793343c567bb18. Candidate only; integration belongs to a later INT-R3 order.
 */
import { pathToFileURL } from "node:url";
import { runPatch, setValue, type PatchOp } from "../patch-raw";

const ID = "gemini_d1_04_cloze_hypomagnesemia";

export const ops: PatchOp[] = [
  setValue({ id: ID, path: ["stem","en"],
    before: "A client with chronic alcohol use disorder is admitted for malnutrition. Laboratory results reveal a magnesium level of 1.1 mEq/L (0.45 mmol/L).",
    after: "A client with chronic alcohol use disorder is admitted for malnutrition. Laboratory results reveal a magnesium level of 0.9 mEq/L (0.45 mmol/L).",
    note: "R3F-0105: mEq/L figure equals the stated SI figure x valence 2." }),
  setValue({ id: ID, path: ["stem","zh"],
    before: "一名患有慢性酒精使用障碍的患者因营养不良入院。实验室结果显示镁水平为 1.1 mEq/L (0.45 mmol/L)。",
    after: "一名患有慢性酒精使用障碍的患者因营养不良入院。实验室结果显示镁水平为 0.9 mEq/L (0.45 mmol/L)。",
    note: "R3F-0105: zh sibling of the same correction." }),
  setValue({ id: ID, path: ["dropdowns",{"id":"1"},"options",{"id":"o1"},"zh"],
    before: "尖端扭转型室性心动过速 (Torsades de Pointes)",
    after: "尖端扭转型室性心动过速",
    note: "X2C-03: uniform Han-only form across the set; wording equals the item's glossary termZh." }),
];

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) runPatch(ops);
