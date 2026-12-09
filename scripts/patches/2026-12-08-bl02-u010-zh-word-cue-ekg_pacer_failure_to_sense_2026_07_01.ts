/**
 * 2026-12-08 BL-02 (R3 unit U010): answer-cue repair on
 * ekg_pacer_failure_to_sense_2026_07_01 (banks/visual-canonical.json, rhythm strip).
 * All `before` values are read from origin/main (ab89009).
 *
 * Revision 2 (after Team B review of cf335e1).
 *
 * 1. Chinese cue (the BL-02 order). At base the keyed option alone kept "R-on-T" in
 *    Latin script. The round-1 candidate (d5aa02e, Codex-authored, held) fixed that but
 *    added "诱发", echoing the stem's question verb. The new zh (Claude-authored) is
 *    all-Han, uses the "导致 X和Y" frame every option uses, and shares no stem wording
 *    that some distractor lacks.
 * 2. English rendered cue (Team B hold). GlossaryText turns every case-insensitive
 *    substring match of a glossary termEn in option English into a glossary button.
 *    At base only the key matched ("Failure to sense", "R-on-T phenomenon"), so before
 *    Submit the key alone carried two buttons. Fix, by construction rather than by
 *    near-miss wording:
 *    - The key's consequence now describes the event ("pacing on the T wave", the
 *      source's wording) instead of naming "R-on-T phenomenon"; zh follows.
 *    - The glossary gains the three distractor malfunction names ("failure to pace",
 *      "oversensing", "failure to capture"), parallel to the existing "failure to sense".
 *    Result: each option renders exactly one glossary button, on the malfunction it
 *    names. The "R-on-T phenomenon" entry is kept; it stays in the post-Submit
 *    glossary strip (term only; the strip does not show defZh).
 * The key, option order, stem, rationale, strategy and visual are unchanged.
 *
 * Run: npx tsx scripts/patches/2026-12-08-bl02-u010-zh-word-cue-ekg_pacer_failure_to_sense_2026_07_01.ts \
 *   --in banks/visual-canonical.json --out banks/visual-canonical.json --allow-canonical --reason "BL-02 U010 cue repair r2"
 */
import { runPatch, setValue } from "../patch-raw";

const ID = "ekg_pacer_failure_to_sense_2026_07_01";

runPatch([
  setValue({
    id: ID,
    path: ["options", { id: "A" }, "en"],
    before: "Failure to sense, causing R-on-T phenomenon and ventricular fibrillation",
    after: "Failure to sense, causing pacing on the T wave and ventricular fibrillation",
    note: "Describe the event instead of naming the glossary term 'R-on-T phenomenon' (pre-Submit glossary-button cue)",
  }),
  setValue({
    id: ID,
    path: ["options", { id: "A" }, "zh"],
    before: "未感知（感知失效），导致R-on-T现象和心室颤动",
    after: "未感知（感知失效），导致复极期起搏和心室颤动",
    note: "Han-only, no stem echo (诱发); mirrors the new English consequence",
  }),
  setValue({
    id: ID,
    path: ["glossary"],
    before: [
      {
        termEn: "failure to sense",
        termZh: "感知失效",
        defZh: "起搏器未能识别心脏自身电活动，导致在不恰当时间发放起搏刺激",
      },
      {
        termEn: "R-on-T phenomenon",
        termZh: "R-on-T现象",
        defZh: "电刺激或期前搏动落在前一心搏T波的脆弱期，可诱发室性心律失常",
      },
    ],
    after: [
      {
        termEn: "failure to sense",
        termZh: "感知失效",
        defZh: "起搏器未能识别心脏自身电活动，导致在不恰当时间发放起搏刺激",
      },
      {
        termEn: "R-on-T phenomenon",
        termZh: "R-on-T现象",
        defZh: "电刺激或期前搏动落在前一心搏T波的脆弱期，可诱发室性心律失常",
      },
      {
        termEn: "failure to pace",
        termZh: "起搏失效",
        defZh: "起搏器按设置应发放起搏刺激，但心律条上未见相应的起搏尖峰波",
      },
      {
        termEn: "oversensing",
        termZh: "感知过度",
        defZh: "起搏器把并非P波或QRS波群的小信号误认为心脏自身电活动，因而在应当起搏时不发放起搏刺激",
      },
      {
        termEn: "failure to capture",
        termZh: "夺获失效",
        defZh: "起搏器发放了起搏刺激并出现起搏尖峰波，但刺激未能使所起搏心腔的心肌除极",
      },
    ],
    note: "Append the three distractor malfunction names so each option carries exactly one glossary button (balanced by construction); existing two entries unchanged",
  }),
]);
