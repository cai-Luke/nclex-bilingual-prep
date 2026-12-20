// MAINT-2026-12-20-FB01-W11-S15-MECH · fb01-w11-gagent-s15
// Preconditions from 3a4f98730767c64e322e68de876eff45e1ee859d
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gpt_format7c_heart_failure_action_plan_bowtie",
    path: ["rationale", "byChoice", 2, "en"],
    before: "Incorrect: new edema and rapid weight gain indicate congestion rather than isolated conditioning.",
    after: "Incorrect: new edema and rapid weight gain indicate congestion rather than isolated deconditioning.",
    note: "s15 Q46 M3. Match the deconditioning distractor and 单纯体能下降.",
  }),
  setValue({
    id: "gpt_deepen_2026_06_22_esc_02",
    path: ["rationale", "byChoice", 10, "en"],
    before: "The transporter's arrival time is less important than the allergy-related risk and escalation status.",
    after: "The name of the assigned transporter does not bear on the allergy-related risk or the escalation status, so it is not a priority parameter.",
    note: "s15 Q2 M4. Explain why the name in p8 is irrelevant to escalation.",
  }),
  setValue({
    id: "gpt_deepen_2026_06_22_esc_02",
    path: ["rationale", "byChoice", 10, "zh"],
    before: "转运人员到达时间不如过敏相关风险和升级状态重要。",
    after: "被安排转运人员的姓名与过敏相关风险或升级状态无关，因此不是需要优先监测的参数。",
    note: "s15 Q2 M4. Match the transporter name in p8 and its English feedback.",
  }),
  setValue({
    id: "gpt_canonical_matrix_lithium_034",
    path: ["topic"],
    before: "Cardiovascular & Endocrine Medications",
    after: "Psychotropic Medications",
    note: "s15 Q45 M7. Classify the named drug under the licensed psychotropic topic.",
  }),
]);
