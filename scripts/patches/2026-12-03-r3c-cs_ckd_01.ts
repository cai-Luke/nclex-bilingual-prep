/**
 * R3-R tranche T07b, unit U006: class C (Chinese-mode form cue) repair for cs_ckd_01
 * (banks/hard-cases-canonical.json questions[3]), scan row X2C-26.
 * Producer: Claude Opus 5.5 (claude-opus-5-5), route Neither by owner assumption (AM-R3-5 §2 ruling C).
 * Checker: Codex gpt-6.2-astra high.
 * Declared surface (CT-8): scratch/repair-r3-2026-12-02/R3-R/T07b/producer/U006/DECLARED-SURFACE.json.
 * Makes the dropdown's Chinese form uniform (all Han-only): the keyed member alone showed the bare
 * eponym. Only one zh leaf changes. No English, key, option ID, option count or clinical fact changes.
 * Single-language by design, so this patch runs WITHOUT --strict-parity.
 */
import { pathToFileURL } from "node:url";
import { runPatch, setValue, type PatchOp } from "../patch-raw";

const ID = "cs_ckd_01";

export const ops: PatchOp[] = [
  setValue({
    id: ID,
    path: ["caseStudy", "questions", { id: "cs_ckd_01_q2" }, "dropdowns", { id: "2" }, "options", { id: "o1" }, "zh"],
    before: "Trousseau征阳性",
    after: "束臂加压征阳性",
  }),
];

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) runPatch(ops);
