// MAINT-2027-01-02-FB01-INJECTION-DRUG-ROUTE · retire two read-the-diagram questions (gpt-canonical)
// Preconditions from dec70ef. Replacements are in claude-canonical.
import { removeQuestion, runPatch } from "../patch-raw";

runPatch([
  removeQuestion({
    id: "gpt_injection_smoke_2026_06_15_mc_subcutaneous_02",
    reason: "S24 D4, approved by Luke: replaced by inj_claude_2027_01_02_heparin_placement_01",
  }),
  removeQuestion({
    id: "gpt_injection_smoke_2026_06_15_mc_layer_highlight_05",
    reason: "S24 D4, approved by Luke: replaced by inj_claude_2027_01_02_hepatitis_b_placement_02",
  }),
]);
