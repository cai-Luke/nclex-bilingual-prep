// MAINT-2026-12-27-FB01-TOPIC-MOVES · topic moves (#20) (lab-canonical)
// Preconditions from 604054b50c32ad17529adc5f7d6183faaca1160a
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gpt_u3_labtrend_2026_06_09_mc_creatinine_gentamicin_03",
    path: ["topic"],
    before: "Dosage Calculations",
    after: "Medication Safety & Admin",
    note: "Topic move under Luke's #20 housekeeping approval (2026-12-27: closest existing topic; new topic only where nothing fits). Finding: s11 #7: hold gentamicin for creatinine trend, no calculation.",
  }),
]);
