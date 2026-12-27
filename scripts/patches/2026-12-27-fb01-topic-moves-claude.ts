// MAINT-2026-12-27-FB01-TOPIC-MOVES · topic moves (#20) (claude-canonical)
// Preconditions from 604054b50c32ad17529adc5f7d6183faaca1160a
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "claude_a_mc_oxygen_device_08",
    path: ["category"],
    before: "Basic Care and Comfort",
    after: "Physiological Adaptation",
    note: "Topic move under Luke's #20 housekeeping approval (2026-12-27: closest existing topic; new topic only where nothing fits). Finding: W10 E / s14 #14: Venturi selection in COPD filed under Palliative (Claude-authored item: metadata only). Category move.",
  }),
  setValue({
    id: "claude_a_mc_oxygen_device_08",
    path: ["topic"],
    before: "Palliative & Supportive Care",
    after: "Respiratory & Infectious Disorders",
    note: "Topic move under Luke's #20 housekeeping approval (2026-12-27: closest existing topic; new topic only where nothing fits). Finding: W10 E / s14 #14: Venturi selection in COPD filed under Palliative (Claude-authored item: metadata only).",
  }),
  setValue({
    id: "claude_a_mc_addisonian_crisis_18",
    path: ["topic"],
    before: "Renal & Gastrointestinal Disorders",
    after: "Endocrine & Neurological Disorders",
    note: "Topic move under Luke's #20 housekeeping approval (2026-12-27: closest existing topic; new topic only where nothing fits). Finding: s12c: adrenal crisis filed under Renal & GI (Claude-authored item: metadata only).",
  }),
  setValue({
    id: "claude_rg02_ahtr_immediate_actions_01",
    path: ["category"],
    before: "Management of Care",
    after: "Reduction of Risk Potential",
    note: "Topic move under Luke's #20 housekeeping approval (2026-12-27: closest existing topic; new topic only where nothing fits). Finding: s12c: transfusion-reaction actions filed under Prioritization & Delegation (Claude-authored item: metadata only). Category move.",
  }),
  setValue({
    id: "claude_rg02_ahtr_immediate_actions_01",
    path: ["topic"],
    before: "Prioritization & Delegation",
    after: "Transfusion & Blood Products",
    note: "Topic move under Luke's #20 housekeeping approval (2026-12-27: closest existing topic; new topic only where nothing fits). Finding: s12c: transfusion-reaction actions filed under Prioritization & Delegation (Claude-authored item: metadata only).",
  }),
  setValue({
    id: "claude_a_sata_cultural_eol_38",
    path: ["category"],
    before: "Psychosocial Integrity",
    after: "Basic Care and Comfort",
    note: "Topic move under Luke's #20 housekeeping approval (2026-12-27: closest existing topic; new topic only where nothing fits). Finding: s26 Q60: cultural end-of-life care (Claude-authored item: metadata only). Category move.",
  }),
  setValue({
    id: "claude_a_sata_cultural_eol_38",
    path: ["topic"],
    before: "Therapeutic Communication",
    after: "Palliative & Supportive Care",
    note: "Topic move under Luke's #20 housekeeping approval (2026-12-27: closest existing topic; new topic only where nothing fits). Finding: s26 Q60: cultural end-of-life care (Claude-authored item: metadata only).",
  }),
]);
