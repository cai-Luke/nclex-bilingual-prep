/**
 * R2 B-2 tranche C3 (B-2R, Claude route): trad_batchC_21 (banks/gemini-canonical.json questions[539]).
 * P4 positional-reference rewrite. Declared surface: rationale.correct.en, rationale.correct.zh.
 * Generated from DECLARED-SURFACE.json sha256 a93bfa75ed9978c3bbae5ee6f55d657e1741f5b6c2ce0dc7f0ac763010ea086f. Key, options and every other field unchanged.
 * Base item hash (json2) b8f7d8ca2916aed61e719dd7efc2c5ba50a41501ed85ff23c1c6a75e222adf1a. Candidate only; integration belongs to a later INT-R2 order.
 */
import { pathToFileURL } from "node:url";
import { runPatch, setValue, type PatchOp } from "../patch-raw";

const ID = "trad_batchC_21";

export const ops: PatchOp[] = [
  setValue({ id: ID, path: ["rationale","correct","en"],
    before: "Managing hot flashes involves cooling strategies and trigger avoidance. Dressing in layers allows for quick adjustment. Spicy foods, caffeine, and alcohol are common triggers. Deep breathing can help reduce the frequency/severity. Hot beverages and warm environments (Option E) worsen hot flashes.",
    after: "Managing hot flashes involves cooling strategies and trigger avoidance. Dressing in layers allows for quick adjustment. Spicy foods, caffeine, and alcohol are common triggers. Deep breathing can help reduce the frequency/severity. Hot beverages and warm environments worsen hot flashes.",
    note: "R2 B-2R P4 reference rewrite: 1 edit(s) covering 1 occurrence(s); kinds DELETE_REFERENCE." }),
  setValue({ id: ID, path: ["rationale","correct","zh"],
    before: "管理潮热涉及冷却策略和避免触发因素。层叠穿衣允许快速调节。辛辣食物、咖啡因和酒精是常见的触发因素。深呼吸有助于降低频率/严重程度。热饮和温暖的环境（选项 E）会加剧潮热。",
    after: "管理潮热涉及冷却策略和避免触发因素。层叠穿衣允许快速调节。辛辣食物、咖啡因和酒精是常见的触发因素。深呼吸有助于降低频率/严重程度。热饮和温暖的环境会加剧潮热。",
    note: "R2 B-2R P4 reference rewrite: 1 edit(s) covering 1 occurrence(s); kinds DELETE_REFERENCE." }),
];

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) runPatch(ops);
