import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gpt_gap_2026_06_12_nonmcq_balanced_b_case_wound_teachback_04",
    path: ["caseStudy", "questions", {"id": "gpt_gap_2026_06_12_nonmcq_balanced_b_case_wound_teachback_04_q1"}, "answerableAfterStageId"],
    before: {"kind": "baseline"},
    after: "stage_1_observation",
    note: "P5 triage (MAINT-2026-12-10-P5GATE, finder #94): Part 1 asks for Stage 1 data but showed baseline; stage_1_observation lists the observed behaviours without classifying them and is already reachable from Part 2.",
  }),
]);
