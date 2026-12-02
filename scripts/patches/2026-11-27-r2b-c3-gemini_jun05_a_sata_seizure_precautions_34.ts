/**
 * R2 B-2 tranche C3 (B-2R, Claude route): gemini_jun05_a_sata_seizure_precautions_34 (banks/gemini-canonical.json questions[33]).
 * P4 positional-reference rewrite. Declared surface: rationale.correct.en, rationale.correct.zh.
 * Generated from DECLARED-SURFACE.json sha256 a93bfa75ed9978c3bbae5ee6f55d657e1741f5b6c2ce0dc7f0ac763010ea086f. Key, options and every other field unchanged.
 * Base item hash (json2) 444cc8336a2f464bc853df1ac2acfc86f1671447cf8189ee139b95bd0da617bd. Candidate only; integration belongs to a later INT-R2 order.
 */
import { pathToFileURL } from "node:url";
import { runPatch, setValue, type PatchOp } from "../patch-raw";

const ID = "gemini_jun05_a_sata_seizure_precautions_34";

export const ops: PatchOp[] = [
  setValue({ id: ID, path: ["rationale","correct","en"],
    before: "Seizure precautions involve protecting the client from injury. This includes padding the side rails, ensuring emergency suction and oxygen are at the bedside, keeping the bed in the lowest position, and keeping side rails raised (E). Inserting a tongue blade or any object into a client's mouth during a seizure is strictly contraindicated as it can cause airway obstruction, dental damage, or bites to the nurse's fingers.",
    after: "Seizure precautions involve protecting the client from injury. This includes padding the side rails, ensuring emergency suction and oxygen are at the bedside, keeping the bed in the lowest position, and keeping side rails raised. Inserting a tongue blade or any object into a client's mouth during a seizure is strictly contraindicated as it can cause airway obstruction, dental damage, or bites to the nurse's fingers.",
    note: "R2 B-2R P4 reference rewrite: 1 edit(s) covering 1 occurrence(s); kinds DELETE_REFERENCE." }),
  setValue({ id: ID, path: ["rationale","correct","zh"],
    before: "癫痫防范措施包括保护患者免受伤害。这包括在护栏上加防护垫（A）、确保床旁备有应急吸引器和氧气（B）、保持病床在最低位置（D）以及抬起病床护栏（E）。在癫痫发作时向患者口中插入压舌板或任何物体（C）是禁忌的，因为这会导致气道阻塞、牙齿损伤或咬伤护士手指。",
    after: "癫痫防范措施包括保护患者免受伤害。这包括在护栏上加防护垫、确保床旁备有应急吸引器和氧气、保持病床在最低位置以及抬起病床护栏。在癫痫发作时向患者口中插入压舌板或任何物体是禁忌的，因为这会导致气道阻塞、牙齿损伤或咬伤护士手指。",
    note: "R2 B-2R P4 reference rewrite: 5 edit(s) covering 5 occurrence(s); kinds DELETE_REFERENCE." }),
];

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) runPatch(ops);
