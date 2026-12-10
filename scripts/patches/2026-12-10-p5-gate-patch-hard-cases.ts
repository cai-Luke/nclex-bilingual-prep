import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "cs_stemi_vfib_04",
    path: ["caseStudy", "questions", {"id": "cs_stemi_vfib_04_part_3"}, "answerableAfterStageId"],
    before: {"kind": "baseline"},
    after: "stage_1415",
    note: "P5 triage (MAINT-2026-12-10-P5GATE): Part 3 fell back to the triage chart after Part 2 showed the arrest; stage_1415 (arrest assessment only, no drug classes or ROSC finding) is already reachable before Submit from Part 2.",
  }),
  setValue({
    id: "cs_stemi_vfib_04",
    path: ["caseStudy", "questions", {"id": "cs_stemi_vfib_04_part_4"}, "answerableAfterStageId"],
    before: {"kind": "baseline"},
    after: "stage_1415",
    note: "P5 triage (MAINT-2026-12-10-P5GATE): Part 4 fell back to the triage chart after Part 2 showed the arrest; stage_1415 (arrest assessment only, no drug classes or ROSC finding) is already reachable before Submit from Part 2.",
  }),
]);
