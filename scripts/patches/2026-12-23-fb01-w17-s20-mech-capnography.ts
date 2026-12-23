// MAINT-2026-12-23-FB01-W17-S20-MECH · s20 mechanical + bow_03 cue (capnography-canonical)
// Preconditions from 2bb4c1662913d3d253f561c26eaa7b8b44862f5b
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "cap_01",
    path: ["topic"],
    before: "Endocrine & Neurological Disorders",
    after: "Respiratory & Infectious Disorders",
    note: "MAINT-2026-12-23-FB01-W17-S20-MECH: s20 topic: Endocrine & Neurological Disorders → Respiratory & Infectious Disorders (same category). No key change.",
  }),
]);
