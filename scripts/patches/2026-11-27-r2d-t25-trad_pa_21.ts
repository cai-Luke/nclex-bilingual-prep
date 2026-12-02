/**
 * R2 D-2 tranche 25, unit 01: zh-only meaning repair for trad_pa_21 (banks/gemini-canonical.json questions[492]).
 * Producer: Claude Opus 5.5 (claude-opus-5-5), Claude route per CT-5(f). Checker: Codex gpt-6.2-astra high.
 * Declared surface (CT-8): scratch/dogfood-r2-2026-11-20/D-2/T25/producer/01/declared-surface.json.
 * Only zh leaves change. No English, key, option ID or clinical fact changes. Single-language by design,
 * so this patch runs WITHOUT --strict-parity.
 */
import { pathToFileURL } from "node:url";
import { runPatch, setValue, type PatchOp } from "../patch-raw";

const ID = "trad_pa_21";

export const ops: PatchOp[] = [
  setValue({
    id: ID, path: ["rationale","byChoice",{"refId":"A"},"zh"],
    before: "心音遥远和颈静脉怒张是 Beck 三联征的一部分。",
    after: "心音遥远和颈静脉怒张是贝克三联征的一部分。",
  }),
  setValue({
    id: ID, path: ["testTakingStrategy","zh"],
    before: "记住 Beck 三联征：粗大的颈静脉 (JVD)、极低的血压、听不到心音（遥远）。",
    after: "记住贝克三联征 (Beck's Triad)：粗大的颈静脉 (JVD)、极低的血压、听不到心音（遥远）。",
  }),
];

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) runPatch(ops);
