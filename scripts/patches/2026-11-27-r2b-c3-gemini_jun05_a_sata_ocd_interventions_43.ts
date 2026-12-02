/**
 * R2 B-2 tranche C3 (B-2R, Claude route): gemini_jun05_a_sata_ocd_interventions_43 (banks/gemini-canonical.json questions[41]).
 * P4 positional-reference rewrite. Declared surface: rationale.correct.en, rationale.correct.zh.
 * Generated from DECLARED-SURFACE.json sha256 a93bfa75ed9978c3bbae5ee6f55d657e1741f5b6c2ce0dc7f0ac763010ea086f. Key, options and every other field unchanged.
 * Base item hash (json2) e88fde1c3357019751219479c1f2e6b4a8bf323a6a653241413edec87c6d489e. Candidate only; integration belongs to a later INT-R2 order.
 */
import { pathToFileURL } from "node:url";
import { runPatch, setValue, type PatchOp } from "../patch-raw";

const ID = "gemini_jun05_a_sata_ocd_interventions_43";

export const ops: PatchOp[] = [
  setValue({ id: ID, path: ["rationale","correct","en"],
    before: "Initially, preventing rituals causes severe panic and escalation of anxiety, so the nurse should allow time for the ritual early in treatment. The goal is to gradually limit the time while teaching coping skills (E) and identifying triggers. Gradually reducing the time is a key component of systematic desensitization.",
    after: "Initially, preventing rituals causes severe panic and escalation of anxiety, so the nurse should allow time for the ritual early in treatment. The goal is to gradually limit the time while teaching coping skills and identifying triggers. Gradually reducing the time is a key component of systematic desensitization.",
    note: "R2 B-2R P4 reference rewrite: 1 edit(s) covering 1 occurrence(s); kinds DELETE_REFERENCE." }),
  setValue({ id: ID, path: ["rationale","correct","zh"],
    before: "最初强行阻止仪式（A）会引起严重的恐慌和焦虑加剧，因此护士在治疗初期应允许仪式时间（B）。目标是逐步限制时间（D），同时教授应对技巧（E）并识别诱因（C）。逐步减少时间是系统脱敏疗法的关键组成部分。",
    after: "最初强行阻止仪式会引起严重的恐慌和焦虑加剧，因此护士在治疗初期应允许仪式时间。目标是逐步限制时间，同时教授应对技巧并识别诱因。逐步减少时间是系统脱敏疗法的关键组成部分。",
    note: "R2 B-2R P4 reference rewrite: 5 edit(s) covering 5 occurrence(s); kinds DELETE_REFERENCE." }),
];

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) runPatch(ops);
