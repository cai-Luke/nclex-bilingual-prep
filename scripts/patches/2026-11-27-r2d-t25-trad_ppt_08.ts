/**
 * R2 D-2 tranche 25, unit 02: zh-only meaning repair for trad_ppt_08 (banks/gemini-canonical.json questions[480]).
 * Producer: Claude Opus 5.5 (claude-opus-5-5), Claude route per CT-5(f). Checker: Codex gpt-6.2-astra high.
 * Declared surface (CT-8): scratch/dogfood-r2-2026-11-20/D-2/T25/producer/02/declared-surface.json.
 * Only zh leaves change. No English, key, option ID or clinical fact changes. Single-language by design,
 * so this patch runs WITHOUT --strict-parity.
 */
import { pathToFileURL } from "node:url";
import { runPatch, setValue, type PatchOp } from "../patch-raw";

const ID = "trad_ppt_08";

export const ops: PatchOp[] = [
  setValue({
    id: ID, path: ["testTakingStrategy","zh"],
    before: "He-PTT (肝素 = aPTT)。使用字母来记忆：Heparin 有 7 个字母，aPTT 有 4 个。Warfarin 有 8 个，PT 有 2 个。（或者直接记住配对）。",
    after: "He-PTT (肝素 = aPTT)。使用英文字母来记忆：肝素的英文 Heparin 有 7 个字母，aPTT 有 4 个。华法林的英文 Warfarin 有 8 个，PT 有 2 个。（或者直接记住配对）。",
  }),
];

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) runPatch(ops);
