// BL-07 U076: refer to hand hygiene by action in both rationales.
import { pathToFileURL } from "node:url";
import { runPatch, setValue, type PatchOp } from "../patch-raw";

const ID = "gpt_canonical_or_ppe_doffing_104";

export const ops: PatchOp[] = [
  setValue({
    id: ID,
    path: ["rationale", "correct", "en"],
    before: "The CDC recommended standard sequence for doffing is: Gloves are removed first as they are the most contaminated. Goggles are removed next, followed by the gown and the mask. Hand hygiene (E) is performed as the final step immediately after removing all PPE.",
    after: "The CDC recommended standard sequence for doffing is: Gloves are removed first as they are the most contaminated. Goggles are removed next, followed by the gown and the mask. Hand hygiene is performed as the final step immediately after removing all PPE.",
  }),
  setValue({
    id: ID,
    path: ["rationale", "correct", "zh"],
    before: "CDC 推荐的标准脱卸顺序是：手套 污染最严重，最先脱掉。接着脱掉护目镜，随后脱掉隔离衣 和口罩。脱掉所有个人防护装备后，立即进行手卫生 (E) 作为最后一步。",
    after: "CDC 推荐的标准脱卸顺序是：手套 污染最严重，最先脱掉。接着脱掉护目镜，随后脱掉隔离衣 和口罩。脱掉所有个人防护装备后，立即进行手卫生 作为最后一步。",
  }),
];

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) runPatch(ops);
