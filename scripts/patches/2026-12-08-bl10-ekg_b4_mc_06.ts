/** BL-10 U056: Remove the waveform description from the stem and caption and prevent an inline glossary link from singling out the keyed rhythm. */
import { pathToFileURL } from "node:url";
import { runPatch, setValue, type PatchOp } from "../patch-raw";

const ID = "ekg_b4_mc_06";

export const ops: PatchOp[] = [
  setValue({
    id: ID,
    path: ["stem", "en"],
    before: "The nurse is looking at the telemetry monitor of a client on the unit and observes the cardiac rhythm shown below. There are no recognizable P waves, QRS complexes, or T waves; the baseline is completely chaotic, irregular, and wavy. Which rhythm is present?",
    after: "The nurse reviews a client's telemetry strip on the unit. Which rhythm is shown?",
  }),
  setValue({
    id: ID,
    path: ["stem", "zh"],
    before: "护士正在看病房患者的遥测监护仪，观察到如下心脏心律。没有可辨认的P波、QRS波群或T波；基线完全混乱、不规则且呈波浪状。存在哪种心律？",
    after: "护士查看病房患者的遥测心律条图。图中显示的是哪种心律？",
  }),
  setValue({
    id: ID,
    path: ["visual", "caption", "en"],
    before: "ECG demonstrating chaotic baseline with no complexes",
    after: "Telemetry rhythm strip",
  }),
  setValue({
    id: ID,
    path: ["visual", "caption", "zh"],
    before: "心电图显示基线混乱且无波群",
    after: "遥测心律条图",
  }),
  setValue({
    id: ID,
    path: ["glossary", 0, "termEn"],
    before: "Ventricular Fibrillation",
    after: "Ventricular fibrillation (VF)",
  }),
];

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) runPatch(ops);
