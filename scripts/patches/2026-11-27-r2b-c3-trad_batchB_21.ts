/**
 * R2 B-2 tranche C3 (B-2R, Claude route): trad_batchB_21 (banks/gemini-canonical.json questions[515]).
 * P4 positional-reference rewrite. Declared surface: rationale.correct.en, rationale.correct.zh.
 * Generated from DECLARED-SURFACE.json sha256 a93bfa75ed9978c3bbae5ee6f55d657e1741f5b6c2ce0dc7f0ac763010ea086f. Key, options and every other field unchanged.
 * Base item hash (json2) a334bd763126c1d3a3fdd52acc0a98de08b371f2bffb2e3853bf2c6c2d107dee. Candidate only; integration belongs to a later INT-R2 order.
 */
import { pathToFileURL } from "node:url";
import { runPatch, setValue, type PatchOp } from "../patch-raw";

const ID = "trad_batchB_21";

export const ops: PatchOp[] = [
  setValue({ id: ID, path: ["rationale","correct","en"],
    before: "Standard fall precautions include low beds, reachable call bells, good lighting, and non-skid socks. Keeping all four side rails up (Option E) is considered a physical restraint and can actually increase injury risk if the client tries to climb over them.",
    after: "Standard fall precautions include low beds, reachable call bells, good lighting, and non-skid socks. Keeping all four side rails up is considered a physical restraint and can actually increase injury risk if the client tries to climb over them.",
    note: "R2 B-2R P4 reference rewrite: 1 edit(s) covering 1 occurrence(s); kinds DELETE_REFERENCE." }),
  setValue({ id: ID, path: ["rationale","correct","zh"],
    before: "标准防跌倒措施包括低位病床、触手可及的呼叫铃、良好的照明和防滑袜。将四个侧护栏全部拉起（选项 E）被视为物理约束，如果患者尝试翻越，实际上可能会增加受伤风险。",
    after: "标准防跌倒措施包括低位病床、触手可及的呼叫铃、良好的照明和防滑袜。将四个侧护栏全部拉起被视为物理约束，如果患者尝试翻越，实际上可能会增加受伤风险。",
    note: "R2 B-2R P4 reference rewrite: 1 edit(s) covering 1 occurrence(s); kinds DELETE_REFERENCE." }),
];

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) runPatch(ops);
