/**
 * R2 B-2 tranche C3 (B-2R, Claude route): trad_batchC_12 (banks/gemini-canonical.json questions[530]).
 * P4 positional-reference rewrite. Declared surface: rationale.correct.en, rationale.correct.zh.
 * Generated from DECLARED-SURFACE.json sha256 a93bfa75ed9978c3bbae5ee6f55d657e1741f5b6c2ce0dc7f0ac763010ea086f. Key, options and every other field unchanged.
 * Base item hash (json2) 66ac43535c1992c71a672691f85773ce97ce20817e080c492635274399a3fd13. Candidate only; integration belongs to a later INT-R2 order.
 */
import { pathToFileURL } from "node:url";
import { runPatch, setValue, type PatchOp } from "../patch-raw";

const ID = "trad_batchC_12";

export const ops: PatchOp[] = [
  setValue({ id: ID, path: ["rationale","correct","en"],
    before: "Suicide risk is increased by having a specific plan, access to means, significant life losses, and hopelessness (Option E). Protective factors like religious beliefs or strong support systems decrease the risk.",
    after: "Suicide risk is increased by having a specific plan, access to means, significant life losses, and hopelessness. Protective factors like religious beliefs or strong support systems decrease the risk.",
    note: "R2 B-2R P4 reference rewrite: 1 edit(s) covering 1 occurrence(s); kinds DELETE_REFERENCE." }),
  setValue({ id: ID, path: ["rationale","correct","zh"],
    before: "拥有具体计划、拥有手段、重大的生活损失和绝望感（选项 E）都会增加自杀风险。保护性因素，如宗教信仰或强大的支持系统，会降低风险。",
    after: "拥有具体计划、拥有手段、重大的生活损失和绝望感都会增加自杀风险。保护性因素，如宗教信仰或强大的支持系统，会降低风险。",
    note: "R2 B-2R P4 reference rewrite: 1 edit(s) covering 1 occurrence(s); kinds DELETE_REFERENCE." }),
];

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) runPatch(ops);
