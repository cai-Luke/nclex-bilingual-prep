/**
 * R2 B-2 tranche C3 (B-2R, Claude route): trad_pa_13 (banks/gemini-canonical.json questions[485]).
 * P4 positional-reference rewrite. Declared surface: rationale.correct.en, rationale.correct.zh.
 * Generated from DECLARED-SURFACE.json sha256 a93bfa75ed9978c3bbae5ee6f55d657e1741f5b6c2ce0dc7f0ac763010ea086f. Key, options and every other field unchanged.
 * Base item hash (json2) c86e6151ea9621a958124cfae27cb6380a904a0d532ce0f3f1ba3e2d4e9b08e6. Candidate only; integration belongs to a later INT-R2 order.
 */
import { pathToFileURL } from "node:url";
import { runPatch, setValue, type PatchOp } from "../patch-raw";

const ID = "trad_pa_13";

export const ops: PatchOp[] = [
  setValue({ id: ID, path: ["rationale","correct","en"],
    before: "These signs indicate autonomic dysreflexia (emergency). The first action is to sit the client up to lower BP. Then, find the cause (usually distended bladder or bowel impaction). Meds may be needed if the cause isn't immediately fixed. Placing the client supine (Option E) would further increase intracranial pressure and BP.",
    after: "These signs indicate autonomic dysreflexia (emergency). The first action is to sit the client up to lower BP. Then, find the cause (usually distended bladder or bowel impaction). Meds may be needed if the cause isn't immediately fixed. Placing the client supine would further increase intracranial pressure and BP.",
    note: "R2 B-2R P4 reference rewrite: 1 edit(s) covering 1 occurrence(s); kinds DELETE_REFERENCE." }),
  setValue({ id: ID, path: ["rationale","correct","zh"],
    before: "这些体征提示自主神经反射异常（紧急情况）。第一项行动是让患者坐起以降低血压。然后，寻找原因（通常是膀胱充盈或粪便嵌塞）。如果原因不能立即解决，可能需要药物治疗。将患者置于仰卧位（选项 E）会进一步升高颅内压和血压。",
    after: "这些体征提示自主神经反射异常（紧急情况）。第一项行动是让患者坐起以降低血压。然后，寻找原因（通常是膀胱充盈或粪便嵌塞）。如果原因不能立即解决，可能需要药物治疗。将患者置于仰卧位会进一步升高颅内压和血压。",
    note: "R2 B-2R P4 reference rewrite: 1 edit(s) covering 1 occurrence(s); kinds DELETE_REFERENCE." }),
];

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) runPatch(ops);
