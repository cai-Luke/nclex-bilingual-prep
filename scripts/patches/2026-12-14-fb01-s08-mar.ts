import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "mar_digoxin_low_pulse_due_08",
    path: ["topic"],
    before: "Dosage Calculations",
    after: "Cardiovascular & Endocrine Medications",
    note: "MAINT-2026-12-14-FB01-S08: s08 #12: digoxin hold decision, no calculation",
  }),
]);
