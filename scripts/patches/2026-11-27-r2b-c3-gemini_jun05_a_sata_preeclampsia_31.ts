/**
 * R2 B-2 tranche C3 (B-2R, Claude route): gemini_jun05_a_sata_preeclampsia_31 (banks/gemini-canonical.json questions[30]).
 * P4 positional-reference rewrite. Declared surface: rationale.correct.en, rationale.correct.zh.
 * Generated from DECLARED-SURFACE.json sha256 a93bfa75ed9978c3bbae5ee6f55d657e1741f5b6c2ce0dc7f0ac763010ea086f. Key, options and every other field unchanged.
 * Base item hash (json2) 5eb6320f4875cb135079d2c5088ab4d2ecb996a01af0b0dceb5382ad8a39e795. Candidate only; integration belongs to a later INT-R2 order.
 */
import { pathToFileURL } from "node:url";
import { runPatch, setValue, type PatchOp } from "../patch-raw";

const ID = "gemini_jun05_a_sata_preeclampsia_31";

export const ops: PatchOp[] = [
  setValue({ id: ID, path: ["rationale","correct","en"],
    before: "Signs of worsening preeclampsia indicating central nervous system involvement include severe, persistent headache, visual changes, and hyperreflexia/clonus (E). Epigastric/RUQ pain reflects hepatic swelling/ischemia and is a critical warning sign. Increased urine output is a reassuring sign, whereas oliguria is associated with worsening preeclampsia.",
    after: "Signs of worsening preeclampsia indicating central nervous system involvement include severe, persistent headache, visual changes, and hyperreflexia/clonus. Epigastric/RUQ pain reflects hepatic swelling/ischemia and is a critical warning sign. Increased urine output is a reassuring sign, whereas oliguria is associated with worsening preeclampsia.",
    note: "R2 B-2R P4 reference rewrite: 1 edit(s) covering 1 occurrence(s); kinds DELETE_REFERENCE." }),
  setValue({ id: ID, path: ["rationale","correct","zh"],
    before: "子痫前期加重提示累及中枢神经系统的表现包括严重的持续头痛（A）、视觉改变（B）和反射亢进/阵挛（E）。上腹部/右上腹疼痛（C）反映肝脏肿胀/缺血，是一项关键警示体征。尿量增加（D）是一个令人放心的体征，而少尿则与子痫前期加重有关。",
    after: "子痫前期加重提示累及中枢神经系统的表现包括严重的持续头痛、视觉改变和反射亢进/阵挛。上腹部/右上腹疼痛反映肝脏肿胀/缺血，是一项关键警示体征。尿量增加是一个令人放心的体征，而少尿则与子痫前期加重有关。",
    note: "R2 B-2R P4 reference rewrite: 5 edit(s) covering 5 occurrence(s); kinds DELETE_REFERENCE." }),
];

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) runPatch(ops);
