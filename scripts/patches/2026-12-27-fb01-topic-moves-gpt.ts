// MAINT-2026-12-27-FB01-TOPIC-MOVES · topic moves (#20) (gpt-canonical)
// Preconditions from 604054b50c32ad17529adc5f7d6183faaca1160a
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gpt_gap_2026_06_10_b_or_wheelchair_transfer_03",
    path: ["topic"],
    before: "Sleep & Rest",
    after: "Mobility & Immobility",
    note: "Topic move under Luke's #20 housekeeping approval (2026-12-27: closest existing topic; new topic only where nothing fits). Finding: s04: wheelchair transfer filed under Sleep & Rest.",
  }),
  setValue({
    id: "gpt_gap_2026_06_12_nonmcq_balanced_matrix_opioid_sedation_05",
    path: ["topic"],
    before: "Dosage Calculations",
    after: "Medication Safety & Admin",
    note: "Topic move under Luke's #20 housekeeping approval (2026-12-27: closest existing topic; new topic only where nothing fits). Finding: s31 Q12: post-opioid reassessment, no calculation.",
  }),
  setValue({
    id: "gpt_canonical_fib_oxygen_tank_duration_055",
    path: ["category"],
    before: "Basic Care and Comfort",
    after: "Physiological Adaptation",
    note: "Topic move under Luke's #20 housekeeping approval (2026-12-27: closest existing topic; new topic only where nothing fits). Finding: W10 E / s14 #13: E-cylinder supply duration filed under Palliative; Astra #253 r2 routes it to respiratory care, keeping the medication-calculation boundary. Category move.",
  }),
  setValue({
    id: "gpt_canonical_fib_oxygen_tank_duration_055",
    path: ["topic"],
    before: "Palliative & Supportive Care",
    after: "Respiratory & Infectious Disorders",
    note: "Topic move under Luke's #20 housekeeping approval (2026-12-27: closest existing topic; new topic only where nothing fits). Finding: W10 E / s14 #13: E-cylinder supply duration filed under Palliative; Astra #253 r2 routes it to respiratory care, keeping the medication-calculation boundary.",
  }),
  setValue({
    id: "gpt_format11a_acute_primary_angle_closure",
    path: ["topic"],
    before: "Endocrine & Neurological Disorders",
    after: "Eye & Sensory Disorders",
    note: "Topic move under Luke's #20 housekeeping approval (2026-12-27: closest existing topic; new topic only where nothing fits). Finding: consistency with the new eye topic.",
  }),
  setValue({
    id: "gpt_format11b_retinal_detachment_emergency_cues",
    path: ["topic"],
    before: "Endocrine & Neurological Disorders",
    after: "Eye & Sensory Disorders",
    note: "Topic move under Luke's #20 housekeeping approval (2026-12-27: closest existing topic; new topic only where nothing fits). Finding: consistency with the new eye topic.",
  }),
  setValue({
    id: "sata_fall_risk_interventions_005",
    path: ["topic"],
    before: "Standard Precautions & Hygiene",
    after: "Patient & Environment Safety",
    note: "Topic move under Luke's #20 housekeeping approval (2026-12-27: closest existing topic; new topic only where nothing fits). Finding: s10: fall prevention filed under Standard Precautions & Hygiene.",
  }),
  setValue({
    id: "gpt_u6_matrix_cloze_2026_06_09_cloze_myasthenic_crisis_17",
    path: ["topic"],
    before: "Renal & Gastrointestinal Disorders",
    after: "Endocrine & Neurological Disorders",
    note: "Topic move under Luke's #20 housekeeping approval (2026-12-27: closest existing topic; new topic only where nothing fits). Finding: s10: myasthenic crisis filed under Renal & GI.",
  }),
]);
