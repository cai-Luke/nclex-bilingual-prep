// MAINT-2026-12-24-FB01-W18-S21-SCOPE · #201 r2 Q28 main-rationale fix (gemini-canonical)
// Preconditions from dd18a129a8e65967e11ab32bab16d4d6039407b7
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "trad_batchB_02",
    path: ["rationale", "correct", "en"],
    before: "LPNs can care for stable clients with predictable outcomes. They can administer oral and most parenteral medications (except IV push in most jurisdictions), perform sterile procedures, and suction established tracheostomies. Initial assessments and high-acuity tasks like IV push meds are typically reserved for RNs.",
    after: "In this setting, a trained LPN working under RN supervision may give an oral antibiotic, perform a sterile pressure-injury dressing change and suction an established tracheostomy as routine care for stable clients. The RN performs the initial comprehensive assessment and gives IV push analgesia. Follow local scope, facility policy and demonstrated competence.",
    note: "s21 Q28 r2 (GPT Pro exact-head RETURN on #201 at dd18a129, Project-Shrimp-PR201-203-Independent-Review-2026-12-23.md sha b0a4da8e): main rationale only, reviewer text verbatim. Stem, options, byChoice and strategy unchanged.",
  }),
  setValue({
    id: "trad_batchB_02",
    path: ["rationale", "correct", "zh"],
    before: "LPN 可以护理结果可预测的稳定患者。他们可以提供口服和大多数非经肠道药物（在大多数辖区内除静脉推注外），执行无菌操作，并为已建立的气管切开处吸痰。初始评估和静脉推注药物等病情危重或护理复杂的任务通常由 RN 负责。",
    after: "在本机构，经过相应培训的 LPN 可在 RN 监督下为病情稳定的患者提供常规护理，包括给予口服抗生素、为压力性损伤进行无菌换药和为已有气管切开通道的患者吸痰。首次全面护理评估和静脉推注镇痛药由 RN 执行。分派任务时须遵循当地执业范围和机构规定，并确认受派人员已具备相应能力。",
    note: "s21 Q28 r2 (GPT Pro exact-head RETURN on #201 at dd18a129, Project-Shrimp-PR201-203-Independent-Review-2026-12-23.md sha b0a4da8e): main rationale only, reviewer text verbatim. Stem, options, byChoice and strategy unchanged.",
  }),
]);
