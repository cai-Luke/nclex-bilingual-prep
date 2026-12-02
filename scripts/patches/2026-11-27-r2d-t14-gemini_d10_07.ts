/**
 * R2 D-2 tranche 14, unit 19: zh-only meaning repair for gemini_d10_07 (banks/gemini-canonical.json questions[389]).
 * Producer: Claude Opus 5.5 (claude-opus-5-5), Claude route per CT-5(f). Checker: Codex gpt-6.2-astra high.
 * Return-1 (R-B, 2026-11-27, R2-ARCHITECT-RETURNS-1-HOLIDAY-WAVE-1-2026-11-27.md): the round-1 checker HOLD on
 *   ["stem","zh"] is resolved here. Return declared surface (CT-8):
 *   scratch/dogfood-r2-2026-11-20/D-2/T14/return-1/19/declared-surface.json.
 * Round 1 retained this field (no round-1 patch existed for this parent).
 * Only zh leaves change. No English, key, option ID or clinical fact changes. Single-language by design,
 * so this patch runs WITHOUT --strict-parity.
 */
import { pathToFileURL } from "node:url";
import { runPatch, setValue, type PatchOp } from "../patch-raw";

const ID = "gemini_d10_07";

export const ops: PatchOp[] = [
  setValue({
    id: ID, path: ["stem","zh"],
    before: "使用 Braden 量表评估一名卧床患者发生压力性损伤的风险。护士确定了护理计划中需要改进的领域。",
    after: "使用 Braden 量表评估一名无法自主活动的患者发生压力性损伤的风险。护士确定了护理计划中需要改进的领域。",
  }),
];

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) runPatch(ops);
