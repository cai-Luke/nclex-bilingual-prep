// MAINT-2026-12-27-FB01-TOPIC-MOVES · topic moves (#20) (hard-cases-canonical)
// Preconditions from 604054b50c32ad17529adc5f7d6183faaca1160a
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "sa_arthritis_matrix_01",
    path: ["category"],
    before: "Physiological Adaptation",
    after: "Basic Care and Comfort",
    note: "Topic move under Luke's #20 housekeeping approval (2026-12-27: closest existing topic; new topic only where nothing fits). Finding: s03: RA vs OA features filed under Cardiovascular; no musculoskeletal topic, closest is Mobility. Category move.",
  }),
  setValue({
    id: "sa_arthritis_matrix_01",
    path: ["topic"],
    before: "Cardiovascular Disorders",
    after: "Mobility & Immobility",
    note: "Topic move under Luke's #20 housekeeping approval (2026-12-27: closest existing topic; new topic only where nothing fits). Finding: s03: RA vs OA features filed under Cardiovascular; no musculoskeletal topic, closest is Mobility.",
  }),
]);
