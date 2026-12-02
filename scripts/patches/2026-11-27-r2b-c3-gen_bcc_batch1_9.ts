/**
 * R2 B-2 tranche C3 (B-2R, Claude route): gen_bcc_batch1_9 (banks/gemini-canonical.json questions[577]).
 * P4 positional-reference rewrite. Declared surface: rationale.correct.en, rationale.correct.zh.
 * Generated from DECLARED-SURFACE.json sha256 a93bfa75ed9978c3bbae5ee6f55d657e1741f5b6c2ce0dc7f0ac763010ea086f. Key, options and every other field unchanged.
 * Base item hash (json2) fc01dbca978a20676ef4a3470f8bd85216a227a0745934b5c2ba6e086db27497. Candidate only; integration belongs to a later INT-R2 order.
 */
import { pathToFileURL } from "node:url";
import { runPatch, setValue, type PatchOp } from "../patch-raw";

const ID = "gen_bcc_batch1_9";

export const ops: PatchOp[] = [
  setValue({ id: ID, path: ["rationale","correct","en"],
    before: "Safety is the priority. Locking wheels and providing non-skid footwear (E) come first. The wheelchair should be on the stronger side. Then the client sits up and is transferred using a gait belt.",
    after: "Safety is the priority. Locking wheels and providing non-skid footwear come first. The wheelchair should be on the stronger side. Then the client sits up and is transferred using a gait belt.",
    note: "R2 B-2R P4 reference rewrite: 1 edit(s) covering 1 occurrence(s); kinds DELETE_REFERENCE." }),
  setValue({ id: ID, path: ["rationale","correct","zh"],
    before: "安全是首要任务。首先是锁紧轮子 和提供防滑鞋 (E)。轮椅应放在健侧。然后患者坐起，并使用移位腰带进行转移。",
    after: "安全是首要任务。首先是锁紧轮子 和提供防滑鞋。轮椅应放在健侧。然后患者坐起，并使用移位腰带进行转移。",
    note: "R2 B-2R P4 reference rewrite: 1 edit(s) covering 1 occurrence(s); kinds DELETE_REFERENCE." }),
];

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) runPatch(ops);
