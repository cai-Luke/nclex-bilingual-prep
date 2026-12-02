/**
 * R2 D-2 tranche 15, unit 09: zh-only meaning repair for gemini_gap_case_hypertension_lifestyle_02 (banks/gemini-canonical.json questions[798]).
 * Producer: Claude Opus 5.5 (claude-opus-5-5), Claude route per CT-5(f). Checker: Codex gpt-6.2-astra high.
 * Declared surface (CT-8): scratch/dogfood-r2-2026-11-20/D-2/T15/producer/09/declared-surface.json.
 * Return-1 (R-B, 2026-11-27, R2-ARCHITECT-RETURNS-1-HOLIDAY-WAVE-1-2026-11-27.md): the round-1 checker HOLD on
 *   ["caseStudy","questions",{"id":"gemini_gap_case_htn_lifestyle_02_q2"},"rationale","byChoice",{"refId":"E"},"zh"] is resolved here. Return declared surface (CT-8):
 *   scratch/dogfood-r2-2026-11-20/D-2/T15/return-1/09/declared-surface.json. The held round-1 op is replaced (same path and before value).
 * Only zh leaves change. No English, key, option ID or clinical fact changes. Single-language by design,
 * so this patch runs WITHOUT --strict-parity.
 */
import { pathToFileURL } from "node:url";
import { runPatch, setValue, type PatchOp } from "../patch-raw";

const ID = "gemini_gap_case_hypertension_lifestyle_02";

export const ops: PatchOp[] = [
  setValue({
    id: ID, path: ["caseStudy","questions",{"id":"gemini_gap_case_htn_lifestyle_02_q2"},"rationale","byChoice",{"refId":"E"},"zh"],
    before: "与富含脂肪的红肉相比，三文鱼（富含omega-3脂肪酸）和禽肉是首选的蛋白质来源。",
    after: "与富含脂肪的红肉相比，三文鱼（富含ω-3脂肪酸）和瘦禽肉是首选的蛋白质来源。",
  }),
];

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) runPatch(ops);
