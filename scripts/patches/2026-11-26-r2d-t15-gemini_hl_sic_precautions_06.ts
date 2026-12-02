/**
 * R2 D-2 tranche 15, unit 14: zh-only meaning repair for gemini_hl_sic_precautions_06 (banks/gemini-canonical.json questions[778]).
 * Producer: Claude Opus 5.5 (claude-opus-5-5), Claude route per CT-5(f). Checker: Codex gpt-6.2-astra high.
 * Declared surface (CT-8): scratch/dogfood-r2-2026-11-20/D-2/T15/producer/14/declared-surface.json.
 * Return-1 (R-B, 2026-11-27, R2-ARCHITECT-RETURNS-1-HOLIDAY-WAVE-1-2026-11-27.md): the round-1 checker HOLD on
 *   ["rationale","correct","zh"] is resolved here. Return declared surface (CT-8):
 *   scratch/dogfood-r2-2026-11-20/D-2/T15/return-1/14/declared-surface.json. The held round-1 op is replaced (same path and before value).
 * Only zh leaves change. No English, key, option ID or clinical fact changes. Single-language by design,
 * so this patch runs WITHOUT --strict-parity.
 */
import { pathToFileURL } from "node:url";
import { runPatch, setValue, type PatchOp } from "../patch-raw";

const ID = "gemini_hl_sic_precautions_06";

export const ops: PatchOp[] = [
  setValue({
    id: ID, path: ["rationale","correct","zh"],
    before: "含酒精的洗手液无法杀死艰难梭菌孢子。工作人员在护理完 C. diff 患者后必须用肥皂和水洗手。使用洗手液违反了感染控制规程。",
    after: "含酒精的洗手液无法杀死艰难梭菌孢子。工作人员在护理完艰难梭菌（C. diff）感染患者后必须用肥皂和水洗手。使用免洗手消毒剂违反了感染控制规程。",
  }),
];

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) runPatch(ops);
