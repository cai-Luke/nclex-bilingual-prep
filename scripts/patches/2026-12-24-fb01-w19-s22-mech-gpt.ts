// MAINT-2026-12-24-FB01-W19-S22-MECH · s22 mechanical B1-B7 (gpt-canonical)
// Preconditions from 530422caaa93377570ffecce8b48a39f0f123e88
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gpt_case_svc_syndrome_01_bowtie",
    path: ["rationale", "byChoice", {"refId": "act_lower_hob"}, "en"],
    before: "Lowering the head of bed would worsen venous pressure above the obstruction and previously caused desaturation in this client.",
    after: "Lowering the head of bed would worsen venous pressure above the obstruction.",
    note: "s22 Q47: remove history the stem never supplies (no prior HOB-lowering desaturation, no positional worsening). Keys unchanged.",
  }),
  setValue({
    id: "gpt_case_svc_syndrome_01_bowtie",
    path: ["rationale", "byChoice", {"refId": "act_lower_hob"}, "zh"],
    before: "降低床头会加重阻塞上方静脉压力，而且该患者先前已因此出现氧饱和度下降。",
    after: "降低床头会加重阻塞上方静脉压力。",
    note: "s22 Q47: remove history the stem never supplies (no prior HOB-lowering desaturation, no positional worsening). Keys unchanged.",
  }),
  setValue({
    id: "gpt_case_svc_syndrome_01_bowtie",
    path: ["rationale", "byChoice", {"refId": "cond_svc_airway"}, "en"],
    before: "This condition explains the bilateral upper-body venous congestion, chest-wall collaterals, known mediastinal mass, positional worsening, hypoxemia, and new stridor.",
    after: "This condition explains the bilateral upper-body venous congestion, chest-wall collaterals, known mediastinal mass, hypoxemia, and new stridor.",
    note: "s22 Q47: remove history the stem never supplies (no prior HOB-lowering desaturation, no positional worsening). Keys unchanged.",
  }),
  setValue({
    id: "gpt_case_svc_syndrome_01_bowtie",
    path: ["rationale", "byChoice", {"refId": "cond_svc_airway"}, "zh"],
    before: "该情况能解释双侧上半身静脉淤血、胸壁侧支静脉、已知纵隔肿块、体位相关加重、低氧以及新发喘鸣。",
    after: "该情况能解释双侧上半身静脉淤血、胸壁侧支静脉、已知纵隔肿块、低氧以及新发喘鸣。",
    note: "s22 Q47: remove history the stem never supplies (no prior HOB-lowering desaturation, no positional worsening). Keys unchanged.",
  }),
]);
