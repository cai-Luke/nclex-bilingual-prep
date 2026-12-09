/** BL-10 U057: Remove the waveform description from the stem and caption and prevent an inline glossary link from singling out the keyed rhythm. */
import { pathToFileURL } from "node:url";
import { runPatch, setValue, type PatchOp } from "../patch-raw";

const ID = "ekg_b4_mc_08";

export const ops: PatchOp[] = [
  setValue({
    id: ID,
    path: ["stem", "en"],
    before: "A client is in cardiac arrest. The nurse looks at the monitor and observes a flatline displaying no electrical complexes. The nurse verifies the leads are attached and checks the patient's pulse and responsiveness. Which cardiac rhythm should the nurse document?",
    after: "A client is in cardiac arrest. The nurse verifies that the monitor leads are attached and checks the client's pulse and responsiveness. Based on the rhythm strip, which rhythm should the nurse document?",
  }),
  setValue({
    id: ID,
    path: ["stem", "zh"],
    before: "一名患者发生心脏骤停。护士看监护仪，发现一条显示没有任何电波群的直线。护士核实了导联是否连接，并检查了患者的脉搏和反应。护士应记录哪种心脏心律？",
    after: "一名患者发生心脏骤停。护士确认监护导联已连接，并检查患者的脉搏和反应。根据心律条图，护士应记录哪种心律？",
  }),
  setValue({
    id: ID,
    path: ["visual", "caption", "en"],
    before: "Flatline on telemetry monitor",
    after: "Telemetry rhythm strip",
  }),
  setValue({
    id: ID,
    path: ["visual", "caption", "zh"],
    before: "遥测监护仪上的直线",
    after: "遥测心律条图",
  }),
  setValue({
    id: ID,
    path: ["glossary", 0, "termEn"],
    before: "asystole",
    after: "Asystole (flatline)",
  }),
];

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) runPatch(ops);
