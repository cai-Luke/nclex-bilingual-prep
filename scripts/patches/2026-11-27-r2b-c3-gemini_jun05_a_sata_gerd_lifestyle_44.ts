/**
 * R2 B-2 tranche C3 (B-2R, Claude route): gemini_jun05_a_sata_gerd_lifestyle_44 (banks/gemini-canonical.json questions[42]).
 * P4 positional-reference rewrite. Declared surface: rationale.correct.zh, testTakingStrategy.en, testTakingStrategy.zh.
 * Generated from DECLARED-SURFACE.json sha256 a93bfa75ed9978c3bbae5ee6f55d657e1741f5b6c2ce0dc7f0ac763010ea086f. Key, options and every other field unchanged.
 * Base item hash (json2) cab26aa734c07e377e3b5ce0f9d02d375b85051b2e4b55631919fd484cd9ad1e. Candidate only; integration belongs to a later INT-R2 order.
 */
import { pathToFileURL } from "node:url";
import { runPatch, setValue, type PatchOp } from "../patch-raw";

const ID = "gemini_jun05_a_sata_gerd_lifestyle_44";

export const ops: PatchOp[] = [
  setValue({ id: ID, path: ["rationale","correct","zh"],
    before: "GERD 的生活方式调整侧重于预防酸反流。这包括在进食后保持直立（饭后至少2小时内避免躺下，故E错误）、临睡前不吃东西（A）、抬高床头（B）利用重力阻止酸上升、少食多餐（C）以避免胃部过度充盈，以及避免食用降低食管下括约肌（LES）张力的食物，如咖啡因、巧克力和薄荷（D）。",
    after: "GERD 的生活方式调整侧重于预防酸反流。这包括在进食后保持直立（饭后至少2小时内避免躺下，故E错误）、临睡前不吃东西、抬高床头利用重力阻止酸上升、少食多餐以避免胃部过度充盈，以及避免食用降低食管下括约肌（LES）张力的食物，如咖啡因、巧克力和薄荷。",
    note: "R2 B-2R P4 reference rewrite: 4 edit(s) covering 4 occurrence(s); kinds DELETE_REFERENCE." }),
  setValue({ id: ID, path: ["testTakingStrategy","en"],
    before: "Use basic gravity principles. Lying down after eating (E) is counterproductive to preventing reflux. Always recommend remaining upright and avoiding late meals.",
    after: "Use basic gravity principles. Lying down after eating is counterproductive to preventing reflux. Always recommend remaining upright and avoiding late meals.",
    note: "R2 B-2R P4 reference rewrite: 1 edit(s) covering 1 occurrence(s); kinds DELETE_REFERENCE." }),
  setValue({ id: ID, path: ["testTakingStrategy","zh"],
    before: "利用基本的重力原理。饭后躺下（E）对预防反流起反作用。始终建议保持直立并避免太晚进食。",
    after: "利用基本的重力原理。饭后躺下对预防反流起反作用。始终建议保持直立并避免太晚进食。",
    note: "R2 B-2R P4 reference rewrite: 1 edit(s) covering 1 occurrence(s); kinds DELETE_REFERENCE." }),
];

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) runPatch(ops);
