// MAINT-2026-12-24-FB01-W19-S22-MECH · s22 mechanical B1-B7 (hard-cases-canonical)
// Preconditions from 530422caaa93377570ffecce8b48a39f0f123e88
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gpt_case_gbs_respiratory_compromise_01_bowtie",
    path: ["topic"],
    before: "Cardiovascular Disorders",
    after: "Endocrine & Neurological Disorders",
    note: "s22 Q23: topic-only move within Physiological Adaptation; no content change.",
  }),
]);
