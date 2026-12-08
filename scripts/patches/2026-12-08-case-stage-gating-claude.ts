/**
 * 2026-12-08 case-study stage gating repair (banks/claude-canonical.json), revision 2.
 *
 * Structural metadata only: each op sets one embedded part's answerableAfterStageId.
 * No learner-facing text, option, key or rationale changes. Every changed case was
 * checked for case-level exposure: a learner can move between parts before Submit,
 * so every stage up to the case's highest gate is reachable while any part is open.
 * No changed case newly exposes (or exposes earlier in part order) a stage that
 * states or cues any part's key. Per-part reasons and the per-case review are in
 * audit/case-stage-gating-2026-12-08/.
 *
 * Run: npx tsx scripts/patches/2026-12-08-case-stage-gating-claude.ts \
 *   --in banks/claude-canonical.json --out banks/claude-canonical.json --allow-canonical --reason "case stage gating repair 2026-12-08 r2"
 */
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "opus2_case_code_status_01",
    path: ["caseStudy", "questions", { id: "opus2_case_code_status_q2" }, "answerableAfterStageId"],
    before: {"kind": "baseline"},
    after: "stage_1",
    note: "P2: 0800 anchor; stage_1 ends with Reeves' 0800 reply, no key disclosed",
  }),
  setValue({
    id: "opus2_case_code_status_01",
    path: ["caseStudy", "questions", { id: "opus2_case_code_status_q3" }, "answerableAfterStageId"],
    before: {"kind": "baseline"},
    after: "stage_2",
    note: "P3: 1030 anchor; stage_2 holds the 0930-1030 data",
  }),
  setValue({
    id: "opus2_case_code_status_01",
    path: ["caseStudy", "questions", { id: "opus2_case_code_status_q4" }, "answerableAfterStageId"],
    before: {"kind": "baseline"},
    after: "stage_2",
    note: "P4: 1100 anchor, but stage_3 shows the DNAR/DNI outcome; gate at stage_2 and let the stem carry the RRT trigger",
  }),
  setValue({
    id: "opus1_case_tha_discharge_lep_01",
    path: ["caseStudy", "questions", { id: "opus1_case_tha_discharge_lep_01_q4" }, "answerableAfterStageId"],
    before: {"kind": "baseline"},
    after: "stage_pod2",
    note: "P4: POD2 anchor",
  }),
  setValue({
    id: "opus1_case_tha_discharge_lep_01",
    path: ["caseStudy", "questions", { id: "opus1_case_tha_discharge_lep_01_q5" }, "answerableAfterStageId"],
    before: {"kind": "baseline"},
    after: "stage_pod2",
    note: "P5: POD2 anchor; the interpreter-scheduling key is only in stage_pod3",
  }),
  setValue({
    id: "opus20_case_cdiff_01",
    path: ["caseStudy", "questions", { id: "opus20_case_cdiff_01_q1" }, "answerableAfterStageId"],
    before: {"kind": "baseline"},
    after: "stage_1",
    note: "P1: Stage 1 data needed",
  }),
  setValue({
    id: "opus20_case_cdiff_01",
    path: ["caseStudy", "questions", { id: "opus20_case_cdiff_01_q2" }, "answerableAfterStageId"],
    before: {"kind": "baseline"},
    after: "stage_1",
    note: "P2: Stage 1 anchor",
  }),
  setValue({
    id: "opus20_case_cdiff_01",
    path: ["caseStudy", "questions", { id: "opus20_case_cdiff_01_q3" }, "answerableAfterStageId"],
    before: {"kind": "baseline"},
    after: "stage_2",
    note: "P3: Stage 2 anchor",
  }),
  setValue({
    id: "opus20_case_cdiff_01",
    path: ["caseStudy", "questions", { id: "opus20_case_cdiff_01_q4" }, "answerableAfterStageId"],
    before: {"kind": "baseline"},
    after: "stage_2",
    note: "P4: Stage 2 anchor; barrier cream is only mentioned in stage_3",
  }),
  setValue({
    id: "opus20_case_cdiff_01",
    path: ["caseStudy", "questions", { id: "opus20_case_cdiff_01_q5" }, "answerableAfterStageId"],
    before: {"kind": "baseline"},
    after: "stage_2",
    note: "P5: stage_3 says 'moisture barrier cream was applied at Stage 2' (P4 key) and the daughter's correct PPE (P3 key); never reachable before. P5/P6 stems carry their data, so cap at stage_2; stage_3 stays unrevealed",
  }),
  setValue({
    id: "opus20_case_cdiff_01",
    path: ["caseStudy", "questions", { id: "opus20_case_cdiff_01_q6" }, "answerableAfterStageId"],
    before: {"kind": "baseline"},
    after: "stage_2",
    note: "P6: stage_3 says 'moisture barrier cream was applied at Stage 2' (P4 key) and the daughter's correct PPE (P3 key); never reachable before. P5/P6 stems carry their data, so cap at stage_2; stage_3 stays unrevealed",
  }),
  setValue({
    id: "opus_case_warfarin_bridge_01",
    path: ["caseStudy", "questions", { id: "opus_case_warfarin_bridge_q1" }, "answerableAfterStageId"],
    before: {"kind": "baseline"},
    after: "stage_1",
    note: "P1: Stage 1 anchor; INR result is in stage_1",
  }),
  setValue({
    id: "opus_case_warfarin_bridge_01",
    path: ["caseStudy", "questions", { id: "opus_case_warfarin_bridge_q2" }, "answerableAfterStageId"],
    before: {"kind": "baseline"},
    after: "stage_1",
    note: "P2: Stage 1 anchor; reconciliation list is in stage_1",
  }),
  setValue({
    id: "opus_case_warfarin_bridge_01",
    path: ["caseStudy", "questions", { id: "opus_case_warfarin_bridge_q3" }, "answerableAfterStageId"],
    before: {"kind": "baseline"},
    after: "stage_1",
    note: "P3: stage_2 narrates the provider discontinuing ibuprofen and continuing the enoxaparin bridge (P1/P2 keys); stage_3 states successful injection demo (P3 cue). Stems of P3-P6 carry their situations, so cap the case at stage_1",
  }),
  setValue({
    id: "opus_case_warfarin_bridge_01",
    path: ["caseStudy", "questions", { id: "opus_case_warfarin_bridge_q4" }, "answerableAfterStageId"],
    before: {"kind": "baseline"},
    after: "stage_1",
    note: "P4: stage_2 narrates the provider discontinuing ibuprofen and continuing the enoxaparin bridge (P1/P2 keys); stage_3 states successful injection demo (P3 cue). Stems of P3-P6 carry their situations, so cap the case at stage_1",
  }),
  setValue({
    id: "opus_case_warfarin_bridge_01",
    path: ["caseStudy", "questions", { id: "opus_case_warfarin_bridge_q5" }, "answerableAfterStageId"],
    before: {"kind": "baseline"},
    after: "stage_1",
    note: "P5: stage_2 narrates the provider discontinuing ibuprofen and continuing the enoxaparin bridge (P1/P2 keys); stage_3 states successful injection demo (P3 cue). Stems of P3-P6 carry their situations, so cap the case at stage_1",
  }),
  setValue({
    id: "opus_case_warfarin_bridge_01",
    path: ["caseStudy", "questions", { id: "opus_case_warfarin_bridge_q6" }, "answerableAfterStageId"],
    before: {"kind": "baseline"},
    after: "stage_1",
    note: "P6: stage_2 narrates the provider discontinuing ibuprofen and continuing the enoxaparin bridge (P1/P2 keys); stage_3 states successful injection demo (P3 cue). Stems of P3-P6 carry their situations, so cap the case at stage_1",
  }),
  setValue({
    id: "opus22_case_postpartum_intrusive_thoughts_01",
    path: ["caseStudy", "questions", { id: "opus22_case_postpartum_intrusive_thoughts_01_q1" }, "answerableAfterStageId"],
    before: {"kind": "baseline"},
    after: "stage_1_intake",
    note: "P1: Stage 1 anchor",
  }),
  setValue({
    id: "opus22_case_postpartum_intrusive_thoughts_01",
    path: ["caseStudy", "questions", { id: "opus22_case_postpartum_intrusive_thoughts_01_q2" }, "answerableAfterStageId"],
    before: {"kind": "baseline"},
    after: "stage_1_intake",
    note: "P2: Stage 1 anchor",
  }),
  setValue({
    id: "opus22_case_postpartum_intrusive_thoughts_01",
    path: ["caseStudy", "questions", { id: "opus22_case_postpartum_intrusive_thoughts_01_q4" }, "answerableAfterStageId"],
    before: {"kind": "baseline"},
    after: "stage_2_follow_up",
    note: "P4: Stage 2 anchor; sibling P3 already at stage_2",
  }),
]);
