import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "cs_ckd_01",
    path: ["caseStudy", "questions", {"id": "cs_ckd_01_q4"}, "options", {"id": "D"}, "zh"],
    before: "静脉滴注 500 mL 生理盐水。",
    after: "静脉快速输注 500 mL 生理盐水。",
    note: "P2 CKD P4. 滴注 (drip) -> 快速输注 (bolus), keeping the large-volume distractor meaning.",
  }),
]);
