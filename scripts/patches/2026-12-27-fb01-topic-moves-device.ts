// MAINT-2026-12-27-FB01-TOPIC-MOVES · topic moves (#20) (device-canonical)
// Preconditions from 604054b50c32ad17529adc5f7d6183faaca1160a
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "dev_pca_lockout_max_demands_01",
    path: ["category"],
    before: "Reduction of Risk Potential",
    after: "Pharmacological and Parenteral Therapies",
    note: "Topic move under Luke's #20 housekeeping approval (2026-12-27: closest existing topic; new topic only where nothing fits). Finding: s24 D6: PCA demand-dose calculation filed under Laboratory & Diagnostic Tests. Category move.",
  }),
  setValue({
    id: "dev_pca_lockout_max_demands_01",
    path: ["topic"],
    before: "Laboratory & Diagnostic Tests",
    after: "Dosage Calculations",
    note: "Topic move under Luke's #20 housekeeping approval (2026-12-27: closest existing topic; new topic only where nothing fits). Finding: s24 D6: PCA demand-dose calculation filed under Laboratory & Diagnostic Tests.",
  }),
]);
