/**
 * 2026-12-08 BL-02 (R3 unit U010): Chinese cue repair on option A of
 * ekg_pacer_failure_to_sense_2026_07_01 (banks/visual-canonical.json, rhythm strip).
 *
 * Base: the keyed option alone kept "R-on-T" in Latin script (form cue).
 * Round-1 candidate (d5aa02e, Codex-authored) moved it to Han text but added
 * "诱发", echoing the stem's question verb, which no distractor used (held).
 * This rewrite (Claude-authored) is all-Han, keeps the "导致 X和Y" frame every
 * option uses, and shares no stem wording that some distractor lacks
 * (起搏 is shared with stem and C; 心室 with stem and D).
 * Meaning: failure to sense, causing a pacing stimulus in the vulnerable period
 * of repolarization (the R-on-T phenomenon) and ventricular fibrillation.
 * English and every other field unchanged.
 *
 * Run: npx tsx scripts/patches/2026-12-08-bl02-u010-zh-word-cue-ekg_pacer_failure_to_sense_2026_07_01.ts \
 *   --in banks/visual-canonical.json --out banks/visual-canonical.json --allow-canonical --reason "BL-02 U010 zh cue repair"
 */
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "ekg_pacer_failure_to_sense_2026_07_01",
    path: ["options", { id: "A" }, "zh"],
    before: "未感知（感知失效），导致R-on-T现象和心室颤动",
    after: "未感知（感知失效），导致复极易损期起搏刺激和心室颤动",
    note: "Remove Latin-only keyed term without adding a stem echo (诱发); all-Han, 导致 X和Y frame like the distractors",
  }),
]);
