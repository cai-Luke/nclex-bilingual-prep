/**
 * 2026-12-08 case-study stage gating repair (banks/gemini-canonical.json).
 *
 * Structural metadata only: each op sets one embedded part's answerableAfterStageId
 * so the learner sees the stage(s) the part is set in. No learner-facing text,
 * option, key or rationale changes. Per-part reasons are in
 * audit/case-stage-gating-2026-12-08/plan.json.
 *
 * Run: npx tsx scripts/patches/2026-12-08-case-stage-gating-gemini.ts \
 *   --in banks/gemini-canonical.json --out banks/gemini-canonical.json --allow-canonical --reason "case stage gating repair 2026-12-08"
 */
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "opus_agvd_case_agvhd_01",
    path: ["caseStudy", "questions", { id: "opus_agvd_case_agvhd_01_q2" }, "answerableAfterStageId"],
    before: {"kind": "baseline"},
    after: "stage_1",
    note: "P2: Stage 1 anchor; stage 1 labs, no electrolyte orders shown",
  }),
  setValue({
    id: "opus_agvd_case_agvhd_01",
    path: ["caseStudy", "questions", { id: "opus_agvd_case_agvhd_01_q3" }, "answerableAfterStageId"],
    before: {"kind": "baseline"},
    after: "stage_2",
    note: "P3: Stage 2 anchor; stage 2 lists a fluid bolus order, which hints at the hypovolemia key (sibling P5 is already gated here)",
  }),
  setValue({
    id: "opus_agvd_case_agvhd_01",
    path: ["caseStudy", "questions", { id: "opus_agvd_case_agvhd_01_q4" }, "answerableAfterStageId"],
    before: {"kind": "baseline"},
    after: "stage_1",
    note: "P4: Stage 2 anchor, but stage 2 says the tacrolimus rate is reduced for the high trough (the key)",
  }),
  setValue({
    id: "gemini_gap_case_lead_poisoning_01",
    path: ["caseStudy", "questions", { id: "gemini_gap_case_lead_poisoning_01_q3" }, "answerableAfterStageId"],
    before: {"kind": "baseline"},
    after: "stage_lead_education",
    note: "P3: teaching part; stage 2 is the home-care and nutrition planning note it belongs to, and it was never shown. No key in it",
  }),
  setValue({
    id: "gemini_gap_case_lead_poisoning_01",
    path: ["caseStudy", "questions", { id: "gemini_gap_case_lead_poisoning_01_q4" }, "answerableAfterStageId"],
    before: {"kind": "baseline"},
    after: "stage_lead_education",
    note: "P4: same as P3",
  }),
  setValue({
    id: "gemini_gap_case_hypertension_lifestyle_02",
    path: ["caseStudy", "questions", { id: "gemini_gap_case_htn_lifestyle_02_q4" }, "answerableAfterStageId"],
    before: {"kind": "baseline"},
    after: "stage_htn_followup",
    note: "P4: 'evaluates the clinical results at the 3-month follow-up' needs the follow-up note (BP, weight, activity); stage was never shown",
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
  setValue({
    id: "gemini_gap_case_palliative_care_03",
    path: ["caseStudy", "questions", { id: "gemini_gap_case_palliative_care_03_q4" }, "answerableAfterStageId"],
    before: {"kind": "baseline"},
    after: "stage_hospice_followup",
    note: "P4: 'reassesses the client 4 hours later. Which findings indicate success' = the 4-hour progress note (sibling P2 already gated there)",
  }),
]);
