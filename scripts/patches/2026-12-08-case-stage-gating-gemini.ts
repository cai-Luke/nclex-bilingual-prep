/**
 * 2026-12-08 case-study stage gating repair (banks/gemini-canonical.json), revision 2.
 *
 * Structural metadata only: each op sets one embedded part's answerableAfterStageId.
 * No learner-facing text, option, key or rationale changes. Every changed case was
 * checked for case-level exposure: a learner can move between parts before Submit,
 * so every stage up to the case's highest gate is reachable while any part is open.
 * No changed case newly exposes (or exposes earlier in part order) a stage that
 * states or cues any part's key. Per-part reasons and the per-case review are in
 * audit/case-stage-gating-2026-12-08/.
 *
 * Run: npx tsx scripts/patches/2026-12-08-case-stage-gating-gemini.ts \
 *   --in banks/gemini-canonical.json --out banks/gemini-canonical.json --allow-canonical --reason "case stage gating repair 2026-12-08 r2"
 */
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gemini_gap_case_hypertension_lifestyle_02",
    path: ["caseStudy", "questions", { id: "gemini_gap_case_htn_lifestyle_02_q4" }, "answerableAfterStageId"],
    before: {"kind": "baseline"},
    after: "stage_htn_followup",
    note: "P4: 'evaluates the clinical results at the 3-month follow-up' needs the follow-up note (BP, weight, activity); stage was never shown",
  }),
  setValue({
    id: "gemini_gap_case_palliative_care_03",
    path: ["caseStudy", "questions", { id: "gemini_gap_case_palliative_care_03_q4" }, "answerableAfterStageId"],
    before: {"kind": "baseline"},
    after: "stage_hospice_followup",
    note: "P4: 'reassesses the client 4 hours later. Which findings indicate success' = the 4-hour progress note (sibling P2 already gated there)",
  }),
  setValue({
    id: "gemini_gap_case_postpartum_depression_04",
    path: ["caseStudy", "questions", { id: "gemini_gap_case_postpartum_depression_04_q2" }, "answerableAfterStageId"],
    before: {"kind": "baseline"},
    after: "stage_safety_assessment",
    note: "P2: 'Based on the nursing safety interview' needs the safety-interview stage; it states findings, not the action",
  }),
  setValue({
    id: "gemini_gap_case_pediatric_diabetes_03",
    path: ["caseStudy", "questions", { id: "gemini_gap_case_pediatric_diabetes_03_q4" }, "answerableAfterStageId"],
    before: {"kind": "baseline"},
    after: "stage_education",
    note: "P4: 'reviewing the exercise and school plan' needs the stage that says he plays soccer; the 'thigh' key depends on it",
  }),
  setValue({
    id: "gemini_gap_case_chronic_hf_05",
    path: ["caseStudy", "questions", { id: "gemini_gap_case_chronic_hf_05_q1" }, "answerableAfterStageId"],
    before: {"kind": "baseline"},
    after: "stage_exacerbation",
    note: "P1: 'Which finding from the telehealth call' needs the telehealth stage; it reports findings only",
  }),
]);
