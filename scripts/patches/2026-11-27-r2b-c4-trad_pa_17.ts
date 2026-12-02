/**
 * R2 B-2 tranche C4 (B-2R, Claude route): trad_pa_17 (banks/gemini-canonical.json questions[489]).
 * P4 positional-reference rewrite, return-1 (R2-ARCHITECT-RETURNS-1-B2-C3-C4-2026-12-01.md §2). Declared surface: rationale.correct.en, rationale.correct.zh.
 * Held field rationale.correct.en (CARRIED); the other locale of rationale.correct is the owner-authorized counterpart clause.
 * Generated from return DECLARED-SURFACE.json sha256 4c8a0c176d20d5cd53aefd3e7531add9e3fd442fcd03033b9dbfeef74b6a168a. Supersedes round-1 blob 93c5b66b7f91d05e8e8eee84ce5bb37e9191a47fb70ff2514560ad13f9bcf305.
 * Base item hash (json2) be8ff6e5c195fe871fc8cdd8d639f3b946004103aaf9f209773c140c17331be9. Key, options and every other field unchanged. Candidate only; integration belongs to a later INT-R2 order.
 */
import { pathToFileURL } from "node:url";
import { runPatch, setValue, type PatchOp } from "../patch-raw";

const ID = "trad_pa_17";

export const ops: PatchOp[] = [
  setValue({ id: ID, path: ["rationale","correct","en"],
    before: "Thyroid storm is a life-threatening form of hyperthyroidism. Key signs include extreme fever (hyperpyrexia), severe tachycardia, and altered mental status. Dry skin and constipation (Options C and D) are signs of hypothyroidism.",
    after: "Thyroid storm is a life-threatening form of hyperthyroidism. Key signs include extreme fever (hyperpyrexia), severe tachycardia, and altered mental status. Dry skin and constipation are signs of hypothyroidism.",
    note: "R2 B-2R P4 reference rewrite: 1 edit(s) covering 2 occurrence(s); kinds DELETE_REFERENCE." }),
  setValue({ id: ID, path: ["rationale","correct","zh"],
    before: "甲状腺危象是甲状腺功能亢进的一种危及生命的形式。关键体征包括极高热（高热）、严重的心动过快和精神状态改变。皮肤干燥和便秘（该选项 和 D）是甲状腺功能减退的体征。",
    after: "甲状腺危象是甲状腺功能亢进的一种危及生命的形式。关键体征包括极高热（高热）、严重的心动过快和精神状态改变。皮肤干燥和便秘是甲状腺功能减退的体征。",
    note: "R2 B-2R return-1 (R-D): 1 OWNER_AUTHORIZED_COUNTERPART." }),
];

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) runPatch(ops);
