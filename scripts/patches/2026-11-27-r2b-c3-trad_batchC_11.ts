/**
 * R2 B-2 tranche C3 (B-2R, Claude route): trad_batchC_11 (banks/gemini-canonical.json questions[529]).
 * P4 positional-reference rewrite. Declared surface: rationale.correct.en, rationale.correct.zh.
 * Generated from DECLARED-SURFACE.json sha256 a93bfa75ed9978c3bbae5ee6f55d657e1741f5b6c2ce0dc7f0ac763010ea086f. Key, options and every other field unchanged.
 * Base item hash (json2) e0c513bfc72788279b5071a2f0d7b1d73b0615279b21c02720c693f79cb01bb7. Candidate only; integration belongs to a later INT-R2 order.
 */
import { pathToFileURL } from "node:url";
import { runPatch, setValue, type PatchOp } from "../patch-raw";

const ID = "trad_batchC_11";

export const ops: PatchOp[] = [
  setValue({ id: ID, path: ["rationale","correct","en"],
    before: "Prevention of osteoporosis involves weight-bearing exercise, adequate calcium and vitamin D, and lifestyle modifications like smoking cessation and limiting alcohol. High-dose Vitamin C (Option E) is not a standard recommendation for osteoporosis prevention.",
    after: "Prevention of osteoporosis involves weight-bearing exercise, adequate calcium and vitamin D, and lifestyle modifications like smoking cessation and limiting alcohol. High-dose Vitamin C is not a standard recommendation for osteoporosis prevention.",
    note: "R2 B-2R P4 reference rewrite: 1 edit(s) covering 1 occurrence(s); kinds DELETE_REFERENCE." }),
  setValue({ id: ID, path: ["rationale","correct","zh"],
    before: "预防骨质疏松涉及负重运动、充足的钙和维生素 D以及生活方式的改变，如戒烟和限酒。大剂量维生素 C（选项 E）不是预防骨质疏松的标准建议。",
    after: "预防骨质疏松涉及负重运动、充足的钙和维生素 D以及生活方式的改变，如戒烟和限酒。大剂量维生素 C不是预防骨质疏松的标准建议。",
    note: "R2 B-2R P4 reference rewrite: 1 edit(s) covering 1 occurrence(s); kinds DELETE_REFERENCE." }),
];

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) runPatch(ops);
