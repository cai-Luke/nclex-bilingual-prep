/**
 * R2 B-2 tranche C3 (B-2R, Claude route): gen_hpm_batch1_2 (banks/gemini-canonical.json questions[614]).
 * P4 positional-reference rewrite. Declared surface: testTakingStrategy.en, testTakingStrategy.zh.
 * Generated from DECLARED-SURFACE.json sha256 a93bfa75ed9978c3bbae5ee6f55d657e1741f5b6c2ce0dc7f0ac763010ea086f. Key, options and every other field unchanged.
 * Base item hash (json2) 6ea912077275f2120d91196a0f56407b3e065ec360fc5a2bcefbde37a7d2e2d3. Candidate only; integration belongs to a later INT-R2 order.
 */
import { pathToFileURL } from "node:url";
import { runPatch, setValue, type PatchOp } from "../patch-raw";

const ID = "gen_hpm_batch1_2";

export const ops: PatchOp[] = [
  setValue({ id: ID, path: ["testTakingStrategy","en"],
    before: "Identify specific dietary requirements and restrictions during pregnancy. Eliminate choices that describe wrong trimesters (A) or incorrect absorption methods (E).",
    after: "Identify specific dietary requirements and restrictions during pregnancy. Eliminate choices that describe the wrong trimester (increasing daily intake by 340 calories during the first trimester) or an incorrect absorption method (taking iron supplements with milk).",
    note: "R2 B-2R P4 reference rewrite: 1 edit(s) covering 2 occurrence(s); kinds RESTATE_CONTENT." }),
  setValue({ id: ID, path: ["testTakingStrategy","zh"],
    before: "确定怀孕期间的具体饮食要求和限制。排除描述错误孕期（A）或错误吸收方法（E）的选项。",
    after: "确定怀孕期间的具体饮食要求和限制。排除描述错误孕期（孕早期每日增加340卡路里热量）或错误吸收方法（随牛奶服用铁剂）的选项。",
    note: "R2 B-2R P4 reference rewrite: 1 edit(s) covering 2 occurrence(s); kinds RESTATE_CONTENT." }),
];

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) runPatch(ops);
