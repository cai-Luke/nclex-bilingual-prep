/**
 * R2 B-2 tranche C3 (B-2R, Claude route): gen_bcc_batch2_8 (banks/gemini-canonical.json questions[582]).
 * P4 positional-reference rewrite. Declared surface: rationale.correct.en, rationale.correct.zh.
 * Generated from DECLARED-SURFACE.json sha256 a93bfa75ed9978c3bbae5ee6f55d657e1741f5b6c2ce0dc7f0ac763010ea086f. Key, options and every other field unchanged.
 * Base item hash (json2) 73f8c1241e463ea25f3ab9e5225f699635463602990d59596ef921205beab5b4. Candidate only; integration belongs to a later INT-R2 order.
 */
import { pathToFileURL } from "node:url";
import { runPatch, setValue, type PatchOp } from "../patch-raw";

const ID = "gen_bcc_batch2_8";

export const ops: PatchOp[] = [
  setValue({ id: ID, path: ["rationale","correct","en"],
    before: "Daily washing and drying prevent infection. Walking barefoot (E) increases risk of injury, which is dangerous in diabetic patients due to poor healing. Soaking and applying lotion between toes increase the risk of skin breakdown and fungal infection.",
    after: "Daily washing and drying prevent infection. Walking barefoot increases risk of injury, which is dangerous in diabetic patients due to poor healing. Soaking and applying lotion between toes increase the risk of skin breakdown and fungal infection.",
    note: "R2 B-2R P4 reference rewrite: 1 edit(s) covering 1 occurrence(s); kinds DELETE_REFERENCE." }),
  setValue({ id: ID, path: ["rationale","correct","zh"],
    before: "每日清洗 和擦干 可防止感染。赤脚走路 (E) 会增加受伤风险，由于糖尿病患者愈合能力差，这非常危险。浸泡 和在趾缝间涂抹乳液 会增加皮肤破损和真菌感染的风险。",
    after: "每日清洗 和擦干 可防止感染。赤脚走路会增加受伤风险，由于糖尿病患者愈合能力差，这非常危险。浸泡 和在趾缝间涂抹乳液 会增加皮肤破损和真菌感染的风险。",
    note: "R2 B-2R P4 reference rewrite: 1 edit(s) covering 1 occurrence(s); kinds DELETE_REFERENCE." }),
];

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) runPatch(ops);
