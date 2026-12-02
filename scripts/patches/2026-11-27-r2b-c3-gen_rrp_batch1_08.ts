/**
 * R2 B-2 tranche C3 (B-2R, Claude route): gen_rrp_batch1_08 (banks/gemini-canonical.json questions[604]).
 * P4 positional-reference rewrite. Declared surface: rationale.correct.en, rationale.correct.zh.
 * Generated from DECLARED-SURFACE.json sha256 a93bfa75ed9978c3bbae5ee6f55d657e1741f5b6c2ce0dc7f0ac763010ea086f. Key, options and every other field unchanged.
 * Base item hash (json2) 3468c65172a846547c49e8ab736735986d4e9cc322f37fdba2558d924c1614ff. Candidate only; integration belongs to a later INT-R2 order.
 */
import { pathToFileURL } from "node:url";
import { runPatch, setValue, type PatchOp } from "../patch-raw";

const ID = "gen_rrp_batch1_08";

export const ops: PatchOp[] = [
  setValue({ id: ID, path: ["rationale","correct","en"],
    before: "Chills and low back pain are classic signs of an acute hemolytic reaction. Priority is to stop the blood, notify authorities, and send the product for testing (F). Note: Do NOT flush the blood remaining in the tubing into the client; keep the IV patent with a new saline setup.",
    after: "Chills and low back pain are classic signs of an acute hemolytic reaction. Priority is to stop the blood, notify authorities, and send the product for testing. Note: Do NOT flush the blood remaining in the tubing into the client; keep the IV patent with a new saline setup.",
    note: "R2 B-2R P4 reference rewrite: 1 edit(s) covering 1 occurrence(s); kinds DELETE_REFERENCE." }),
  setValue({ id: ID, path: ["rationale","correct","zh"],
    before: "寒战和腰背痛是急性溶血反应的经典征象。首要任务是停止输血、通知相关部门 并将制品送检 (F)。注意：不要将管路中残留的血液冲入患者体内；使用新的盐水装置保持静脉通畅。",
    after: "寒战和腰背痛是急性溶血反应的经典征象。首要任务是停止输血、通知相关部门 并将制品送检。注意：不要将管路中残留的血液冲入患者体内；使用新的盐水装置保持静脉通畅。",
    note: "R2 B-2R P4 reference rewrite: 1 edit(s) covering 1 occurrence(s); kinds DELETE_REFERENCE." }),
];

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) runPatch(ops);
