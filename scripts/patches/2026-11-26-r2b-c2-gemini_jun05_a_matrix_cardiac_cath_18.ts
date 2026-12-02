/**
 * R2 B-2 tranche C2 (B-2R, Claude route): gemini_jun05_a_matrix_cardiac_cath_18 (banks/gemini-canonical.json questions[17]), return 1 (R-C) after checker HOLD.
 * P4 positional-reference / internal-token rewrite. Declared surface: rationale.correct.en, rationale.correct.zh.
 * Generated from return-1 DECLARED-SURFACE.json sha256 4567e2def9c14803ce0e54cc639111b077cb79a5065d28598292d25f4742b9f3. Key, options and every other field unchanged.
 * Base item hash (json2) a2e1ec971bca551a79b4970ee1ad069d7bb03235223d82e4148bc42ed185cfdb. Candidate only; integration belongs to a later INT-R2 order.
 */
import { pathToFileURL } from "node:url";
import { runPatch, setValue, type PatchOp } from "../patch-raw";

const ID = "gemini_jun05_a_matrix_cardiac_cath_18";

export const ops: PatchOp[] = [
  setValue({ id: ID, path: ["rationale","correct","en"],
    before: "Normal peripheral perfusion (palpable bilateral pedal pulses, r1) and mild groin discomfort (r3) are expected findings after femoral cardiac catheterization. An expanding mass at the groin (r2) indicates a hematoma or arterial pseudoaneurysm. A cold, pale foot with delayed capillary refill (r4) indicates acute arterial occlusion. Both r2 and r4 require immediate intervention to prevent severe hemorrhage or limb ischemia.",
    after: "Normal peripheral perfusion (palpable bilateral pedal pulses, r1) and mild groin discomfort are expected findings after femoral cardiac catheterization. An expanding mass at the groin indicates a hematoma or arterial pseudoaneurysm. A cold, pale foot with delayed capillary refill indicates acute arterial occlusion. Both the expanding groin mass and the cold, pale foot require immediate intervention to prevent severe hemorrhage or limb ischemia.",
    note: "R2 B-2R P4 reference rewrite, C2 return 1: 4 edit(s) covering 3 occurrence(s); kinds DELETE_TOKEN_PAREN, DELETE_TOKEN_PAREN_RESOLVED, RESTATE_ROW_CONTENT_WIDENED." }),
  setValue({ id: ID, path: ["rationale","correct","zh"],
    before: "股动脉心脏介入术后，正常的周围灌注（双侧足背动脉搏动相等，r1）和轻微的腹股沟不适（r3）属于预期表现。腹股沟处出现扩大的包块（r2）表明发生了血肿或动脉假性动脉瘤。右脚发冷、苍白且毛细血管再充盈延迟（r4）表明发生了急性动脉阻塞。r2和r4均需要立即干预，以防止严重出血或肢体缺血。",
    after: "股动脉心脏介入术后，正常的周围灌注（双侧足背动脉搏动相等，r1）和轻微的腹股沟不适属于预期表现。腹股沟处出现扩大的包块表明发生了血肿或动脉假性动脉瘤。右脚发冷、苍白且毛细血管再充盈延迟表明发生了急性动脉阻塞。腹股沟处扩大的包块和发冷、苍白的右脚均需要立即干预，以防止严重出血或肢体缺血。",
    note: "R2 B-2R P4 reference rewrite, C2 return 1: 4 edit(s) covering 3 occurrence(s); kinds DELETE_TOKEN_PAREN, DELETE_TOKEN_PAREN_RESOLVED, RESTATE_ROW_CONTENT_WIDENED." }),
];

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) runPatch(ops);
