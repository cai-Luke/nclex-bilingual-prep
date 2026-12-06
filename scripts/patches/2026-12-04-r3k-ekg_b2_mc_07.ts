/**
 * R3-R T10 U052: class K repair for ekg_b2_mc_07 (banks/visual-canonical.json).
 * Producer: Claude Opus 5.5 (claude-opus-5-5), OPUS_PRODUCES route per CT-5(f). Checker: Codex gpt-6.2-astra high.
 * Declared surface (CT-8): scratch/repair-r3-2026-12-02/R3-R/T10/producer/U052/DECLARED-SURFACE.json.
 * P15 declarative field-path setValue ops only; before values are the session-base (H3) values.
 */
import { pathToFileURL } from "node:url";
import { runPatch, setValue, type PatchOp } from "../patch-raw";

const ID = "ekg_b2_mc_07";

export const ops: PatchOp[] = [
  setValue({
    id: ID,
    path: ["stem","en"],
    before: "A client's monitor displays a rapid, regular rhythm with a saw-tooth baseline pattern. The QRS complexes are narrow and occur at a regular interval. The ventricular rate is 75 beats per minute. How should the nurse identify this rhythm on the rhythm strip?",
    after: "A client's monitor displays the rhythm shown. The ventricular rate is 75 beats per minute. How should the nurse identify this rhythm on the rhythm strip?",
  }),
  setValue({
    id: ID,
    path: ["stem","zh"],
    before: "患者的监护仪显示出一种快速、整齐的心律，基线呈锯齿状。QRS波群较窄，且以固定的间期出现。心室率为每分钟75次。护士应如何在心律条图上识别该心律？",
    after: "患者的监护仪显示如图所示的心律。心室率为每分钟75次。护士应如何在心律条图上识别该心律？",
  }),
  setValue({
    id: ID,
    path: ["visual","caption","en"],
    before: "ECG demonstrating regular saw-tooth pattern",
    after: "Telemetry rhythm strip",
  }),
  setValue({
    id: ID,
    path: ["visual","caption","zh"],
    before: "显示规则锯齿状特征的心电图",
    after: "遥测心律条图",
  }),
];

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) runPatch(ops);
