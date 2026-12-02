/**
 * R2 B-2 tranche C3 (B-2R, Claude route): trad_batchC_22 (banks/gemini-canonical.json questions[540]).
 * P4 positional-reference rewrite. Declared surface: rationale.correct.en, rationale.correct.zh.
 * Generated from DECLARED-SURFACE.json sha256 a93bfa75ed9978c3bbae5ee6f55d657e1741f5b6c2ce0dc7f0ac763010ea086f. Key, options and every other field unchanged.
 * Base item hash (json2) 7d846125306a93325d458e3ab5161186d6cba81b7d875cb86b5069a8751edde8. Candidate only; integration belongs to a later INT-R2 order.
 */
import { pathToFileURL } from "node:url";
import { runPatch, setValue, type PatchOp } from "../patch-raw";

const ID = "trad_batchC_22";

export const ops: PatchOp[] = [
  setValue({ id: ID, path: ["rationale","correct","en"],
    before: "Initially, the nurse should allow time for the ritual to prevent extreme anxiety. The goal is to gradually limit the time. Identifying triggers and teaching coping skills like relaxation address the underlying anxiety. Abruptly preventing the ritual can cause panic. Clients often know the ritual is irrational, so focusing on 'why' (Option E) is usually not helpful.",
    after: "Initially, the nurse should allow time for the ritual to prevent extreme anxiety. The goal is to gradually limit the time. Identifying triggers and teaching coping skills like relaxation address the underlying anxiety. Abruptly preventing the ritual can cause panic. Clients often know the ritual is irrational, so focusing on 'why' is usually not helpful.",
    note: "R2 B-2R P4 reference rewrite: 1 edit(s) covering 1 occurrence(s); kinds DELETE_REFERENCE." }),
  setValue({ id: ID, path: ["rationale","correct","zh"],
    before: "最初，护士应允许仪式行为的时间以防止极度焦虑。目标是逐渐限制时间。识别诱因和教授放松等应对技巧旨在解决潜在的焦虑。突然阻止仪式行为会导致恐慌。患者通常知道仪式行为是不合理的，因此关注“为什么”（选项 E）通常没有帮助。",
    after: "最初，护士应允许仪式行为的时间以防止极度焦虑。目标是逐渐限制时间。识别诱因和教授放松等应对技巧旨在解决潜在的焦虑。突然阻止仪式行为会导致恐慌。患者通常知道仪式行为是不合理的，因此关注“为什么”通常没有帮助。",
    note: "R2 B-2R P4 reference rewrite: 1 edit(s) covering 1 occurrence(s); kinds DELETE_REFERENCE." }),
];

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) runPatch(ops);
