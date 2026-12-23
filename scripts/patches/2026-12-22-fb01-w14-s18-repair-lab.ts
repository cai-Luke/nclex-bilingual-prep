// MAINT-2026-12-22-FB01-W14-S18-REPAIR · fb01-w14-gagent-s18 adjudicated repairs (lab-canonical)
// Preconditions from 5dbc9665017f1e91bd8543fe0ec841d14b7beecf
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gpt_u3_labtrend_2026_06_09_mc_potassium_furosemide_01",
    path: ["topic"],
    before: "Dosage Calculations",
    after: "Cardiovascular & Endocrine Medications",
    note: "s18 Q7 REPAIR topic only (Workasaurus adjudication 2026-12-22): withholding scheduled IV furosemide for falling K involves no dose computation. Licensed for Pharmacological and Parenteral Therapies; category unchanged.",
  }),
]);
