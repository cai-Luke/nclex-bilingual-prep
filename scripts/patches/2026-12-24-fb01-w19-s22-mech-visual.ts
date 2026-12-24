// MAINT-2026-12-24-FB01-W19-S22-MECH · s22 mechanical B1-B7 (visual-canonical)
// Preconditions from 530422caaa93377570ffecce8b48a39f0f123e88
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "ekg_b3_mc_09",
    path: ["topic"],
    before: "Electrolyte Imbalances",
    after: "Cardiovascular Disorders",
    note: "s22 Q12: topic-only move within Physiological Adaptation; no content change.",
  }),
  setValue({
    id: "ekg_b4_sata_09",
    path: ["topic"],
    before: "Electrolyte Imbalances",
    after: "Cardiovascular Disorders",
    note: "s22 Q42: topic-only move within Physiological Adaptation; no content change.",
  }),
  setValue({
    id: "ekg_pacer_failure_to_capture_2026_07_01",
    path: ["topic"],
    before: "Electrolyte Imbalances",
    after: "Cardiovascular Disorders",
    note: "s22 Q48: topic-only move within Physiological Adaptation; no content change.",
  }),
]);
