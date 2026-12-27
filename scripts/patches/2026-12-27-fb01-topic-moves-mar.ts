// MAINT-2026-12-27-FB01-TOPIC-MOVES · topic moves (#20) (mar-canonical)
// Preconditions from 604054b50c32ad17529adc5f7d6183faaca1160a
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "mar_lispro_meal_delayed_02",
    path: ["topic"],
    before: "Dosage Calculations",
    after: "Medication Safety & Admin",
    note: "Topic move under Luke's #20 housekeeping approval (2026-12-27: closest existing topic; new topic only where nothing fits). Finding: W10 E / s14 #12: meal-timing safety, no calculation.",
  }),
  setValue({
    id: "mar_opioid_benzodiazepine_due_05",
    path: ["topic"],
    before: "Dosage Calculations",
    after: "Medication Safety & Admin",
    note: "Topic move under Luke's #20 housekeeping approval (2026-12-27: closest existing topic; new topic only where nothing fits). Finding: s30: oversedation hold, no calculation.",
  }),
]);
