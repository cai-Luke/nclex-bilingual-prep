/**
 * R2 B-2 tranche C3 (B-2R, Claude route): trad_batchB_08 (banks/gemini-canonical.json questions[504]).
 * P4 positional-reference rewrite. Declared surface: rationale.correct.en, rationale.correct.zh.
 * Generated from DECLARED-SURFACE.json sha256 a93bfa75ed9978c3bbae5ee6f55d657e1741f5b6c2ce0dc7f0ac763010ea086f. Key, options and every other field unchanged.
 * Base item hash (json2) 45acc671ff8ba62606d4e992d75c9ef06a4d526e0bd15698ebca2b9460730413. Candidate only; integration belongs to a later INT-R2 order.
 */
import { pathToFileURL } from "node:url";
import { runPatch, setValue, type PatchOp } from "../patch-raw";

const ID = "trad_batchB_08";

export const ops: PatchOp[] = [
  setValue({ id: ID, path: ["rationale","correct","en"],
    before: "Effective handoff reports (SBAR) should focus on clinical facts: current status, changes, medications, and upcoming plans. Non-essential info and personal opinions (Option E) should be excluded to ensure clarity and professionalism.",
    after: "Effective handoff reports (SBAR) should focus on clinical facts: current status, changes, medications, and upcoming plans. Non-essential info and personal opinions should be excluded to ensure clarity and professionalism.",
    note: "R2 B-2R P4 reference rewrite: 1 edit(s) covering 1 occurrence(s); kinds DELETE_REFERENCE." }),
  setValue({ id: ID, path: ["rationale","correct","zh"],
    before: "有效的交接班报告 (SBAR) 应侧重于临床事实：当前状态、变化、药物和即将进行的计划。应排除非必要信息和个人看法（选项 E），以确保清晰度和专业性。",
    after: "有效的交接班报告 (SBAR) 应侧重于临床事实：当前状态、变化、药物和即将进行的计划。应排除非必要信息和个人看法，以确保清晰度和专业性。",
    note: "R2 B-2R P4 reference rewrite: 1 edit(s) covering 1 occurrence(s); kinds DELETE_REFERENCE." }),
];

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) runPatch(ops);
