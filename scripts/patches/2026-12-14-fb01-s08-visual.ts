import { runPatch, replaceText, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "ekg_b3_sata_08",
    path: ["topic"],
    before: "Renal & Gastrointestinal Disorders",
    after: "Cardiovascular Disorders",
    note: "MAINT-2026-12-14-FB01-S08: s08 #2: complete heart block",
  }),
  setValue({
    id: "ekg_b3_sata_08",
    path: ["visual"],
    before: {"kind": "rhythm_strip", "rhythm": "avb_3", "rateBpm": 30, "durationSec": 6, "seed": 308, "calibrationPulse": true, "caption": {"en": "Telemetry showing complete block at a rate of 30 bpm", "zh": "遥测显示心率为30次/分的完全性阻滞"}},
    after: undefined,
    note: "MAINT-2026-12-14-FB01-S08: s08 #3: stem states the block and the rate; strip not needed to answer",
  }),
  replaceText({
    id: "ekg_b3_mc_03",
    path: ["stem", "en"],
    before: " The nurse notes a pattern where the PR interval progressively lengthens until a P wave occurs without a subsequent QRS complex, after which the cycle repeats.",
    after: "",
    note: "MAINT-2026-12-14-FB01-S08: s08 #5: stem described the Wenckebach pattern in words; the learner now reads it from the strip",
  }),
  replaceText({
    id: "ekg_b3_mc_03",
    path: ["stem", "zh"],
    before: "护士注意到一种模式，即PR间期进行性延长，直到出现一个P波后没有紧跟QRS波群，之后该周期重复。",
    after: "",
    note: "MAINT-2026-12-14-FB01-S08: s08 #5: stem described the Wenckebach pattern in words; the learner now reads it from the strip",
  }),
  replaceText({
    id: "ekg_b3_mc_03",
    path: ["visual", "caption", "en"],
    before: "Telemetry tracing demonstrating conduction block pattern",
    after: "Telemetry tracing",
    note: "MAINT-2026-12-14-FB01-S08: s08 #5: caption named the finding class",
  }),
  replaceText({
    id: "ekg_b3_mc_03",
    path: ["visual", "caption", "zh"],
    before: "显示传导阻滞模式的遥测图",
    after: "遥测图",
    note: "MAINT-2026-12-14-FB01-S08: s08 #5: caption named the finding class",
  }),
]);
