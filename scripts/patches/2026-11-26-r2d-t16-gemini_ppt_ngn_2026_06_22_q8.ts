/**
 * R2 D-2 tranche 16, unit 12: zh-only meaning repair for gemini_ppt_ngn_2026_06_22_q8 (banks/gemini-canonical.json questions[839]).
 * Producer: Claude Opus 5.5 (claude-opus-5-5), Claude route per CT-5(f). Checker: Codex gpt-6.2-astra high.
 * Declared surface (CT-8): scratch/dogfood-r2-2026-11-20/D-2/T16/producer/12/declared-surface.json.
 * Return-1 (R-B, 2026-11-27, R2-ARCHITECT-RETURNS-1-HOLIDAY-WAVE-1-2026-11-27.md): the round-1 checker HOLD on
 *   ["rationale","byChoice",{"refId":"C"},"zh"] is resolved here. Return declared surface (CT-8):
 *   scratch/dogfood-r2-2026-11-20/D-2/T16/return-1/12/declared-surface.json. Round-1 accepted ops are carried byte-unchanged.
 * Only zh leaves change. No English, key, option ID or clinical fact changes. Single-language by design,
 * so this patch runs WITHOUT --strict-parity.
 */
import { pathToFileURL } from "node:url";
import { runPatch, setValue, type PatchOp } from "../patch-raw";

const ID = "gemini_ppt_ngn_2026_06_22_q8";

export const ops: PatchOp[] = [
  setValue({
    id: ID, path: ["rationale","byChoice",{"refId":"C"},"zh"],
    before: "阿司匹林和非甾体抗炎药（NSAIDs）会抑制血小板并损伤胃粘膜，加重华法林的出血风险。首选对乙酰氨基酚。",
    after: "阿司匹林和非甾体抗炎药（NSAIDs）会抑制血小板并损伤胃肠道黏膜，加重华法林的出血风险。首选对乙酰氨基酚。",
  }),
  setValue({
    id: ID, path: ["rationale","correct","zh"],
    before: "华法林出院指导必须强调出血预防措施、饮食一致性、药物相互作用和实验室监测。维生素 K 是解毒剂；维生素 K 摄入量的突然改变会改变华法林的疗效，因此摄入量必须保持稳定。软毛牙刷可防止牙龈外伤。不明原因的瘀斑或黑色柏油样便（黑便）提示内部出血，必须报告。酒精会影响华法林代谢并增加出血风险，因此应避免。阿司匹林和布洛芬（NSAIDs）会增加出血风险，属于禁忌。患者在没有咨询医生的情况下绝不能自行停用华法林。",
    after: "华法林出院指导必须强调出血预防措施、饮食一致性、药物相互作用和实验室监测。维生素 K 是解毒剂；维生素 K 摄入量的突然改变会改变华法林的疗效，因此摄入量必须保持稳定。软毛牙刷可防止牙龈外伤。不明原因的瘀斑或黑色柏油样便（黑便）提示内部出血，必须报告。酒精会影响华法林代谢并增加出血风险，因此应避免。阿司匹林和布洛芬（非甾体抗炎药，NSAIDs）会增加出血风险，属于禁忌。患者在没有咨询医生的情况下绝不能自行停用华法林。",
  }),
  setValue({
    id: ID, path: ["testTakingStrategy","zh"],
    before: "记住华法林的饮食规则：维生素 K 的“摄入量一致”，而非完全不吃。避免 NSAIDs/阿司匹林，并寻找异常出血的迹象。",
    after: "记住华法林的饮食规则：维生素 K 的“摄入量一致”，而非完全不吃。避免非甾体抗炎药（NSAIDs）/阿司匹林，并寻找异常出血的迹象。",
  }),
];

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) runPatch(ops);
