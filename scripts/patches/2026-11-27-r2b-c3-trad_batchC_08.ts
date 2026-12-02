/**
 * R2 B-2 tranche C3 (B-2R, Claude route): trad_batchC_08 (banks/gemini-canonical.json questions[526]).
 * P4 positional-reference rewrite. Declared surface: rationale.correct.en, rationale.correct.zh.
 * Generated from DECLARED-SURFACE.json sha256 a93bfa75ed9978c3bbae5ee6f55d657e1741f5b6c2ce0dc7f0ac763010ea086f. Key, options and every other field unchanged.
 * Base item hash (json2) a0996749d20e22da8ac91481ef7757d3f577a294d2710ae9d4e5b24f7292e7a3. Candidate only; integration belongs to a later INT-R2 order.
 */
import { pathToFileURL } from "node:url";
import { runPatch, setValue, type PatchOp } from "../patch-raw";

const ID = "trad_batchC_08";

export const ops: PatchOp[] = [
  setValue({ id: ID, path: ["rationale","correct","en"],
    before: "During mania, clients are hyperactive and have difficulty sitting for meals, so finger foods provide necessary nutrition. Low stimulation helps reduce agitation. Firm limits are necessary for safety and structure. Competitive games or leadership roles (Option E) can be overly stimulating and exacerbate manic behavior.",
    after: "During mania, clients are hyperactive and have difficulty sitting for meals, so finger foods provide necessary nutrition. Low stimulation helps reduce agitation. Firm limits are necessary for safety and structure. Competitive games or leadership roles can be overly stimulating and exacerbate manic behavior.",
    note: "R2 B-2R P4 reference rewrite: 1 edit(s) covering 1 occurrence(s); kinds DELETE_REFERENCE." }),
  setValue({ id: ID, path: ["rationale","correct","zh"],
    before: "在躁狂发作期间，患者过度活跃，难以坐下来吃饭，因此手拿食物可以提供必要的营养。低刺激有助于减轻躁动。为了安全和结构化，坚定限制是必要的。竞争性游戏或领导角色（选项 E）可能会过度刺激并加剧躁狂行为。",
    after: "在躁狂发作期间，患者过度活跃，难以坐下来吃饭，因此手拿食物可以提供必要的营养。低刺激有助于减轻躁动。为了安全和结构化，坚定限制是必要的。竞争性游戏或领导角色可能会过度刺激并加剧躁狂行为。",
    note: "R2 B-2R P4 reference rewrite: 1 edit(s) covering 1 occurrence(s); kinds DELETE_REFERENCE." }),
];

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) runPatch(ops);
