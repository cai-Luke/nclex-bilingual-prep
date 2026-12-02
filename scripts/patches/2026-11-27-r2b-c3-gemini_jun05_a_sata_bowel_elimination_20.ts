/**
 * R2 B-2 tranche C3 (B-2R, Claude route): gemini_jun05_a_sata_bowel_elimination_20 (banks/gemini-canonical.json questions[19]).
 * P4 positional-reference rewrite. Declared surface: rationale.correct.en, rationale.correct.zh.
 * Generated from DECLARED-SURFACE.json sha256 a93bfa75ed9978c3bbae5ee6f55d657e1741f5b6c2ce0dc7f0ac763010ea086f. Key, options and every other field unchanged.
 * Base item hash (json2) d8f142c5760140054156d1d12f91b3882e27f46e81c5d525047348b8cce013b9. Candidate only; integration belongs to a later INT-R2 order.
 */
import { pathToFileURL } from "node:url";
import { runPatch, setValue, type PatchOp } from "../patch-raw";

const ID = "gemini_jun05_a_sata_bowel_elimination_20";

export const ops: PatchOp[] = [
  setValue({ id: ID, path: ["rationale","correct","en"],
    before: "Promoting healthy bowel elimination includes increasing fluid intake (2-3 L/day) to soften stool, high-fiber foods to add bulk, establishing a set time for elimination to take advantage of the gastrocolic reflex, and regular physical activity (E) to stimulate peristalsis. Daily stimulant laxatives are contraindicated as they cause dependency and decrease bowel muscle tone.",
    after: "Promoting healthy bowel elimination includes increasing fluid intake (2-3 L/day) to soften stool, high-fiber foods to add bulk, establishing a set time for elimination to take advantage of the gastrocolic reflex, and regular physical activity to stimulate peristalsis. Daily stimulant laxatives are contraindicated as they cause dependency and decrease bowel muscle tone.",
    note: "R2 B-2R P4 reference rewrite: 1 edit(s) covering 1 occurrence(s); kinds DELETE_REFERENCE." }),
  setValue({ id: ID, path: ["rationale","correct","zh"],
    before: "促进健康排便包括增加饮水量（2-3升/天）以软化粪便（A）、吃高纤维食物（B）以增加体积、建立固定的排便时间（D）以利用胃结肠反射，以及进行规律的体育活动（E）以刺激肠蠕动。每日使用刺激性泻药（C）是禁忌的，因为这会产生依赖性并降低肠道肌张力。",
    after: "促进健康排便包括增加饮水量（2-3升/天）以软化粪便、吃高纤维食物以增加体积、建立固定的排便时间以利用胃结肠反射，以及进行规律的体育活动以刺激肠蠕动。每日使用刺激性泻药是禁忌的，因为这会产生依赖性并降低肠道肌张力。",
    note: "R2 B-2R P4 reference rewrite: 5 edit(s) covering 5 occurrence(s); kinds DELETE_REFERENCE." }),
];

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) runPatch(ops);
