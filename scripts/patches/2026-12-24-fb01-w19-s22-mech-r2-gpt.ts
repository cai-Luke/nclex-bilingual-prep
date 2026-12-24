// MAINT-2026-12-24-FB01-W19-S22-MECH · #204 r2 Q47 cond_heart_failure (gpt-canonical)
// Preconditions from 81ecaa61193fd460a6f82d401ad23fed76c2de4a
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gpt_case_svc_syndrome_01_bowtie",
    path: ["rationale", "byChoice", {"refId": "cond_heart_failure"}, "en"],
    before: "Heart failure does not fit the anatomy: there are no crackles or lower-extremity edema, and the congestion is concentrated above the diaphragm.",
    after: "The reported upper-body venous congestion and chest-wall collaterals in the setting of a mediastinal mass favor SVC obstruction rather than acute heart failure.",
    note: "s22 Q47 r2 (independent exact-head RETURN on #204 at 81ecaa61): cond_heart_failure asserted negatives the stem never gives; reviewer text verbatim. Key unchanged.",
  }),
  setValue({
    id: "gpt_case_svc_syndrome_01_bowtie",
    path: ["rationale", "byChoice", {"refId": "cond_heart_failure"}, "zh"],
    before: "心力衰竭不符合解剖分布：无湿啰音或下肢水肿，淤血集中在横膈以上。",
    after: "结合已知纵隔肿块，所报告的上半身静脉淤血及胸壁侧支静脉更支持上腔静脉阻塞，而非急性心力衰竭。",
    note: "s22 Q47 r2 (independent exact-head RETURN on #204 at 81ecaa61): cond_heart_failure asserted negatives the stem never gives; reviewer text verbatim. Key unchanged.",
  }),
]);
