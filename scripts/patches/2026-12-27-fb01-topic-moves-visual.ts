// MAINT-2026-12-27-FB01-TOPIC-MOVES · topic moves (#20) (visual-canonical)
// Preconditions from 604054b50c32ad17529adc5f7d6183faaca1160a
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "ekg_b4_mc_05",
    path: ["topic"],
    before: "Dosage Calculations",
    after: "Cardiovascular & Endocrine Medications",
    note: "Topic move under Luke's #20 housekeeping approval (2026-12-27: closest existing topic; new topic only where nothing fits). Finding: s13: antiarrhythmic choice, no calculation.",
  }),
  setValue({
    id: "ekg_b1_mc_05",
    path: ["topic"],
    before: "Dosage Calculations",
    after: "Cardiovascular & Endocrine Medications",
    note: "Topic move under Luke's #20 housekeeping approval (2026-12-27: closest existing topic; new topic only where nothing fits). Finding: s04: beta-blocker overdose antidote, no calculation.",
  }),
  setValue({
    id: "ekg_b5_mc_02",
    path: ["topic"],
    before: "Dosage Calculations",
    after: "Cardiovascular & Endocrine Medications",
    note: "Topic move under Luke's #20 housekeeping approval (2026-12-27: closest existing topic; new topic only where nothing fits). Finding: s23 T1: digoxin toxicity, no calculation.",
  }),
  setValue({
    id: "ekg_b2_mc_08",
    path: ["topic"],
    before: "Anticoagulant Therapy",
    after: "Cardiovascular & Endocrine Medications",
    note: "Topic move under Luke's #20 housekeeping approval (2026-12-27: closest existing topic; new topic only where nothing fits). Finding: s30 Q34: rate-control drugs, not anticoagulation.",
  }),
  setValue({
    id: "ekg_b1_sata_03",
    path: ["topic"],
    before: "Renal & Gastrointestinal Disorders",
    after: "Cardiovascular Disorders",
    note: "Topic move under Luke's #20 housekeeping approval (2026-12-27: closest existing topic; new topic only where nothing fits). Finding: s09: bradycardia filed under Renal & GI.",
  }),
  setValue({
    id: "ekg_b1_mc_06",
    path: ["topic"],
    before: "Renal & Gastrointestinal Disorders",
    after: "Cardiovascular Disorders",
    note: "Topic move under Luke's #20 housekeeping approval (2026-12-27: closest existing topic; new topic only where nothing fits). Finding: s23 T1: sinus tachycardia causes filed under Renal & GI.",
  }),
  setValue({
    id: "ekg_b5_sata_08",
    path: ["topic"],
    before: "Endocrine & Neurological Disorders",
    after: "Cardiovascular Disorders",
    note: "Topic move under Luke's #20 housekeeping approval (2026-12-27: closest existing topic; new topic only where nothing fits). Finding: s30 T7 Q15: cardiac tamponade filed under Endocrine & Neurological.",
  }),
  setValue({
    id: "ekg_b5_mc_03",
    path: ["topic"],
    before: "Electrolyte Imbalances",
    after: "Cardiovascular Disorders",
    note: "Topic move under Luke's #20 housekeeping approval (2026-12-27: closest existing topic; new topic only where nothing fits). Finding: s10: TCA overdose QRS/QT, not an electrolyte disorder.",
  }),
]);
