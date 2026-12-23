// MAINT-2026-12-23-FB01-W17-S20-MECH · s20 mechanical + bow_03 cue (gemini-canonical)
// Preconditions from 2bb4c1662913d3d253f561c26eaa7b8b44862f5b
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gemini_d8_05",
    path: ["category"],
    before: "Reduction of Risk Potential",
    after: "Basic Care and Comfort",
    note: "MAINT-2026-12-23-FB01-W17-S20-MECH: s20 Q36 topic: Reduction of Risk Potential | Procedural Complications & Dialysis → Basic Care and Comfort | Mobility & Immobility (complications of immobility after SCI). No key change.",
  }),
  setValue({
    id: "gemini_d8_05",
    path: ["topic"],
    before: "Procedural Complications & Dialysis",
    after: "Mobility & Immobility",
    note: "MAINT-2026-12-23-FB01-W17-S20-MECH: s20 Q36 topic: Reduction of Risk Potential | Procedural Complications & Dialysis → Basic Care and Comfort | Mobility & Immobility (complications of immobility after SCI). No key change.",
  }),
]);
