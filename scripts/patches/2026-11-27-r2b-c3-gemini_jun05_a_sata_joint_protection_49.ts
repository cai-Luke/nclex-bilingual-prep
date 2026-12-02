/**
 * R2 B-2 tranche C3 (B-2R, Claude route): gemini_jun05_a_sata_joint_protection_49 (banks/gemini-canonical.json questions[47]).
 * P4 positional-reference rewrite. Declared surface: rationale.correct.en, rationale.correct.zh.
 * Generated from DECLARED-SURFACE.json sha256 a93bfa75ed9978c3bbae5ee6f55d657e1741f5b6c2ce0dc7f0ac763010ea086f. Key, options and every other field unchanged.
 * Base item hash (json2) dcf4a54c5a6455f8c5291357e7ad4351d1b6d0692714574a3014416e8a488c38. Candidate only; integration belongs to a later INT-R2 order.
 */
import { pathToFileURL } from "node:url";
import { runPatch, setValue, type PatchOp } from "../patch-raw";

const ID = "gemini_jun05_a_sata_joint_protection_49";

export const ops: PatchOp[] = [
  setValue({ id: ID, path: ["rationale","correct","en"],
    before: "Joint protection aims to minimize stress on affected joints, avoid ulnar deviation, and use larger muscle groups. Sliding items, using built-up handles, carrying bags on the shoulder, and applying morning heat (F) are all indicated. Using fingers to push up from a chair and turning knobs toward the ulnar side (E) increase stress and promote deformities.",
    after: "Joint protection aims to minimize stress on affected joints, avoid ulnar deviation, and use larger muscle groups. Sliding items, using built-up handles, carrying bags on the shoulder, and applying morning heat are all indicated. Using fingers to push up from a chair and turning knobs toward the ulnar side increase stress and promote deformities.",
    note: "R2 B-2R P4 reference rewrite: 2 edit(s) covering 2 occurrence(s); kinds DELETE_REFERENCE." }),
  setValue({ id: ID, path: ["rationale","correct","zh"],
    before: "关节保护旨在最大限度地减少受累关节的压力，避免尺侧偏斜，并使用较大的肌群。滑动滑行物品（A）、使用加粗手柄（C）、肩膀挎包（D）以及早晨热敷（F）都是适应证。用手指支撑起立（B）以及向小指（尺侧）旋转把手（E）会增加关节应力并促进畸形形成。",
    after: "关节保护旨在最大限度地减少受累关节的压力，避免尺侧偏斜，并使用较大的肌群。滑动滑行物品、使用加粗手柄、肩膀挎包以及早晨热敷都是适应证。用手指支撑起立以及向小指（尺侧）旋转把手会增加关节应力并促进畸形形成。",
    note: "R2 B-2R P4 reference rewrite: 6 edit(s) covering 6 occurrence(s); kinds DELETE_REFERENCE." }),
];

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) runPatch(ops);
