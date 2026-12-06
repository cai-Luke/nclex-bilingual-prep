/**
 * R3-R tranche T07b, unit U007: class C (Chinese-mode form cue) repair for cs_copd_01
 * (banks/hard-cases-canonical.json questions[2]), scan row X2C-25.
 * Producer: Claude Opus 5.5 (claude-opus-5-5), route Neither by owner assumption (AM-R3-5 §2 ruling C).
 * Checker: Codex gpt-6.2-astra high.
 * Declared surface (CT-8): scratch/repair-r3-2026-12-02/R3-R/T07b/producer/U007/DECLARED-SURFACE.json.
 * Makes the option set's Chinese form uniform (all Han-only), as the set already renders HR and SpO2:
 * the keyed member alone showed a Latin abbreviation. Only one zh leaf changes. No English, key,
 * option ID, option count, value, unit or clinical fact changes.
 * Single-language by design, so this patch runs WITHOUT --strict-parity.
 */
import { pathToFileURL } from "node:url";
import { runPatch, setValue, type PatchOp } from "../patch-raw";

const ID = "cs_copd_01";

export const ops: PatchOp[] = [
  setValue({
    id: ID,
    path: ["caseStudy", "questions", { id: "cs_copd_01_q5" }, "options", { id: "B" }, "zh"],
    before: "PaCO2 降至 48 mmHg",
    after: "动脉血二氧化碳分压降至 48 mmHg",
  }),
];

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) runPatch(ops);
