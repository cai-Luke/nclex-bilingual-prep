/**
 * 2026-12-08 case-study stage gating repair (banks/hard-cases-canonical.json), revision 2.
 *
 * Structural metadata only: each op sets one embedded part's answerableAfterStageId.
 * No learner-facing text, option, key or rationale changes. Every changed case was
 * checked for case-level exposure: a learner can move between parts before Submit,
 * so every stage up to the case's highest gate is reachable while any part is open.
 * No changed case newly exposes (or exposes earlier in part order) a stage that
 * states or cues any part's key. Per-part reasons and the per-case review are in
 * audit/case-stage-gating-2026-12-08/.
 *
 * Run: npx tsx scripts/patches/2026-12-08-case-stage-gating-hard-cases.ts \
 *   --in banks/hard-cases-canonical.json --out banks/hard-cases-canonical.json --allow-canonical --reason "case stage gating repair 2026-12-08 r2"
 */
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "claude_cs_jun06_chest_tube_rrp_01",
    path: ["caseStudy", "questions", { id: "claude_cs_jun06_chest_tube_rrp_01_part_3" }, "answerableAfterStageId"],
    before: {"kind": "baseline"},
    after: "stage_1330",
    note: "P3: 'At 1330' = the 1330 update",
  }),
  setValue({
    id: "cs_sepsis_shock_01",
    path: ["caseStudy", "questions", { id: "cs_sepsis_shock_01_part_2" }, "answerableAfterStageId"],
    before: {"kind": "baseline"},
    after: "stage_1600",
    note: "P2: 'provider has confirmed septic shock' rests on the 1600 update (MAP 61 after bolus), which was never shown",
  }),
  setValue({
    id: "cs_sepsis_shock_01",
    path: ["caseStudy", "questions", { id: "cs_sepsis_shock_01_part_3" }, "answerableAfterStageId"],
    before: {"kind": "baseline"},
    after: "stage_1600",
    note: "P3: 'Initial laboratory results' are the 1600 labs",
  }),
  setValue({
    id: "opus_scc_case_01",
    path: ["caseStudy", "questions", { id: "opus_scc_case_01_q3" }, "answerableAfterStageId"],
    before: {"kind": "baseline"},
    after: "stage_1",
    note: "P3: 'At Stage 1'",
  }),
  setValue({
    id: "opus_scc_case_01",
    path: ["caseStudy", "questions", { id: "opus_scc_case_01_q4" }, "answerableAfterStageId"],
    before: {"kind": "baseline"},
    after: "stage_2",
    note: "P4: 'Review the Clinical Course at Stage 2'",
  }),
  setValue({
    id: "opus_scc_case_01",
    path: ["caseStudy", "questions", { id: "opus_scc_case_01_q5" }, "answerableAfterStageId"],
    before: {"kind": "baseline"},
    after: "stage_2",
    note: "P5: 'At Stage 2' daughter's question",
  }),
  setValue({
    id: "opus_icit_case_01",
    path: ["caseStudy", "questions", { id: "opus_icit_case_01_q5" }, "answerableAfterStageId"],
    before: {"kind": "baseline"},
    after: "opus_icit_stage_2",
    note: "P5: 'At Stage 2, the oncologist writes an order'",
  }),
  setValue({
    id: "opus_icit_case_01",
    path: ["caseStudy", "questions", { id: "opus_icit_case_01_q6" }, "answerableAfterStageId"],
    before: {"kind": "baseline"},
    after: "opus_icit_stage_2",
    note: "P6: stage_3 lists troponin/liver-enzyme q6-12h and glucose q4-6h monitoring and permanent ICI discontinuation (P4/P5 keys), never reachable before; P6 rows carry the values, so cap at stage_2",
  }),
  setValue({
    id: "opus_tpn_case_mucositis_01",
    path: ["caseStudy", "questions", { id: "opus_tpn_case_mucositis_01_q2" }, "answerableAfterStageId"],
    before: {"kind": "baseline"},
    after: "stage_1",
    note: "P2: 'At Stage 1'; stage 1 says the nurse re-contacts the provider about the glucose trend. Sibling P1 already shows stage 1 first",
  }),
  setValue({
    id: "opus_tpn_case_mucositis_01",
    path: ["caseStudy", "questions", { id: "opus_tpn_case_mucositis_01_q4" }, "answerableAfterStageId"],
    before: {"kind": "baseline"},
    after: "stage_2",
    note: "P4: 'At Stage 2'",
  }),
  setValue({
    id: "opus_tpn_case_mucositis_01",
    path: ["caseStudy", "questions", { id: "opus_tpn_case_mucositis_01_q5" }, "answerableAfterStageId"],
    before: {"kind": "baseline"},
    after: "stage_2",
    note: "P5: stage_3 narrates PICC removal and new access, vancomycin, insulin drip with reduced TPN rate, and analgesia before rinses (P2/P3/P4 keys), never reachable before; P5 rows carry the values, so cap at stage_2",
  }),
  setValue({
    id: "opus3_iv_potassium_safety_case_01",
    path: ["caseStudy", "questions", { id: "opus3_iv_potassium_safety_case_01_q1" }, "answerableAfterStageId"],
    before: {"kind": "baseline"},
    after: "stage1",
    note: "P1: 'each finding in Stage 1'",
  }),
  setValue({
    id: "opus3_iv_potassium_safety_case_01",
    path: ["caseStudy", "questions", { id: "opus3_iv_potassium_safety_case_01_q2" }, "answerableAfterStageId"],
    before: {"kind": "baseline"},
    after: "stage1",
    note: "P2: 'After reviewing the Stage 1 order'",
  }),
  setValue({
    id: "opus4_case_postop_sbar_01",
    path: ["caseStudy", "questions", { id: "opus4_case_postop_sbar_01_q1" }, "answerableAfterStageId"],
    before: {"kind": "baseline"},
    after: "stage_1_0900_1100",
    note: "P1: 'Stage 1'",
  }),
  setValue({
    id: "opus4_case_postop_sbar_01",
    path: ["caseStudy", "questions", { id: "opus4_case_postop_sbar_01_q4" }, "answerableAfterStageId"],
    before: {"kind": "baseline"},
    after: "stage_1_0900_1100",
    note: "P4: stage_2 lists what the nurse organizes for the SBAR call (P3 key), newly reachable from P4; P4-P6 stems carry the 1200 facts, so cap at stage_1",
  }),
  setValue({
    id: "opus4_case_postop_sbar_01",
    path: ["caseStudy", "questions", { id: "opus4_case_postop_sbar_01_q5" }, "answerableAfterStageId"],
    before: {"kind": "baseline"},
    after: "stage_1_0900_1100",
    note: "P5: stage_2 lists what the nurse organizes for the SBAR call (P3 key), newly reachable from P4; P4-P6 stems carry the 1200 facts, so cap at stage_1",
  }),
  setValue({
    id: "opus4_case_postop_sbar_01",
    path: ["caseStudy", "questions", { id: "opus4_case_postop_sbar_01_q6" }, "answerableAfterStageId"],
    before: {"kind": "baseline"},
    after: "stage_1_0900_1100",
    note: "P6: stage_2 lists what the nurse organizes for the SBAR call (P3 key), newly reachable from P4; P4-P6 stems carry the 1200 facts, so cap at stage_1",
  }),
  setValue({
    id: "opus12_case_inpatient_suicide_risk_01",
    path: ["caseStudy", "questions", { id: "opus12_case_inpatient_suicide_risk_01_q2" }, "answerableAfterStageId"],
    before: {"kind": "baseline"},
    after: "stage1",
    note: "P2: 'Stage 1'; 1:1 observation only appears in stage 2",
  }),
  setValue({
    id: "opus12_case_inpatient_suicide_risk_01",
    path: ["caseStudy", "questions", { id: "opus12_case_inpatient_suicide_risk_01_q4" }, "answerableAfterStageId"],
    before: {"kind": "baseline"},
    after: "stage2",
    note: "P4: 'Stage 2'",
  }),
  setValue({
    id: "opus12_case_inpatient_suicide_risk_01",
    path: ["caseStudy", "questions", { id: "opus12_case_inpatient_suicide_risk_01_q5" }, "answerableAfterStageId"],
    before: {"kind": "baseline"},
    after: "stage2",
    note: "P5: stage3 says the psychiatrist continues 1:1 observation (P2 key), never reachable before; P5/P6 stems and rows carry the stage 3 facts, so cap at stage2",
  }),
  setValue({
    id: "opus12_case_inpatient_suicide_risk_01",
    path: ["caseStudy", "questions", { id: "opus12_case_inpatient_suicide_risk_01_q6" }, "answerableAfterStageId"],
    before: {"kind": "baseline"},
    after: "stage2",
    note: "P6: stage3 says the psychiatrist continues 1:1 observation (P2 key), never reachable before; P5/P6 stems and rows carry the stage 3 facts, so cap at stage2",
  }),
  setValue({
    id: "gpt_case_aki_2026_06_16_case_prerenal_aki_hyperkalemia_01",
    path: ["caseStudy", "questions", { id: "gpt_case_aki_2026_06_16_case_prerenal_aki_hyperkalemia_01_q2" }, "answerableAfterStageId"],
    before: {"kind": "baseline"},
    after: "stage1",
    note: "P2: 'At Stage 1' medication review",
  }),
  setValue({
    id: "gpt_case_aki_2026_06_16_case_prerenal_aki_hyperkalemia_01",
    path: ["caseStudy", "questions", { id: "gpt_case_aki_2026_06_16_case_prerenal_aki_hyperkalemia_01_q3" }, "answerableAfterStageId"],
    before: {"kind": "baseline"},
    after: "stage2",
    note: "P3: 'At Stage 2'",
  }),
]);
