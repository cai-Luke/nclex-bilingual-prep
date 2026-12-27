// MAINT-2026-12-27-FB01-HELD-SAFETY r2 · Astra Pro #240 RETURN (gemini-canonical)
// Preconditions from 813c23e
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gap_50_ppt_08",
    path: ["stem"],
    before: {"en": "A client is prescribed a drug with a half-life of 6 hours. The client takes a single dose of 400 mg. Assume first-order elimination and consider the amount remaining 24 hours after the dose.", "zh": "患者被开具了半衰期为 6 小时的药物。患者服用单次剂量 400 毫克。假设药物按一级动力学消除，请考虑服药 24 小时后体内的剩余量。"},
    after: {"en": "A client took a single 400 mg dose of a drug 24 hours ago. For this calculation, assume immediate and complete absorption, a constant elimination half-life of 6 hours and no further doses.", "zh": "患者于 24 小时前单次服用某药 400 毫克。本题假设药物立即被完全吸收，消除半衰期恒为 6 小时，且此后未再给药。"},
    note: "Astra Pro #240 RETURN at 813c23e, S32 Q41 stem exact (expected fingerprint 55c614441bd7dba5).",
  }),
  setValue({
    id: "gemini_d7_06",
    path: ["rationale", "correct"],
    before: {"en": "Invasive procedures such as urinary catheterization should be avoided in neutropenic clients due to the high risk of infection. Rectal temperatures and suppositories are also contraindicated.", "zh": "由于感染风险高，中性粒细胞减少症病人应避免有创操作，如导尿。直肠测温和栓剂也是禁忌的。"},
    after: {"en": "Avoid unnecessary invasive procedures in clients with neutropenia to reduce infection risk. This client has no indication for an indwelling urinary catheter. Avoid rectal temperature measurement and rectal suppositories.", "zh": "为降低感染风险，中性粒细胞减少患者应避免不必要的有创操作。该患者没有留置导尿指征。应避免经直肠测温和使用直肠栓剂。"},
    note: "Astra Pro #240 RETURN at 813c23e, S26 Q27 rationale.correct exact (fingerprint unchanged).",
  }),
]);
