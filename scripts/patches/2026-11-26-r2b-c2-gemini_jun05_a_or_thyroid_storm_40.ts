/**
 * R2 B-2 tranche C2 (B-2R, Claude route): gemini_jun05_a_or_thyroid_storm_40 (banks/gemini-canonical.json questions[38]), return 1 (R-C) after checker HOLD.
 * P4 positional-reference / internal-token rewrite. Declared surface: rationale.correct.zh.
 * Generated from return-1 DECLARED-SURFACE.json sha256 4567e2def9c14803ce0e54cc639111b077cb79a5065d28598292d25f4742b9f3. Key, options and every other field unchanged.
 * Base item hash (json2) 075cab5f0b71c448e628221d17c7984135f8498709ac8a49a57ae1ad53f99d4c. Candidate only; integration belongs to a later INT-R2 order.
 */
import { pathToFileURL } from "node:url";
import { runPatch, setValue, type PatchOp } from "../patch-raw";

const ID = "gemini_jun05_a_or_thyroid_storm_40";

export const ops: PatchOp[] = [
  setValue({ id: ID, path: ["rationale","correct","zh"],
    before: "在甲状腺危象中，给氧和气道通畅（A）是首要任务。接下来使用静脉注射 β 受体阻滞剂（B）进行心肺功能稳定，以快速控制极度心动过速并阻断外周 T4 向 T3 的转化。给予抗甲状腺药物（C）以阻断新激素的合成。针对高热的症状管理（D）与这些步骤一起进行。注意：高热时禁用阿司匹林，因为它会使甲状腺激素从结合蛋白中游离出来。",
    after: "在甲状腺危象中，给氧和气道通畅是首要任务。接下来使用静脉注射 β 受体阻滞剂进行心肺功能稳定，以快速控制极度心动过速并阻断外周 T4 向 T3 的转化。给予抗甲状腺药物以阻断新激素的合成。针对高热的症状管理（使用降温毯并给予对乙酰氨基酚）与这些步骤一起进行。注意：高热时禁用阿司匹林，因为它会使甲状腺激素从结合蛋白中游离出来。",
    note: "R2 B-2R P4 reference rewrite, C2 return 1: 4 edit(s) covering 4 occurrence(s); kinds DELETE_TOKEN_PAREN, RESTATE_CONTENT." }),
];

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) runPatch(ops);
