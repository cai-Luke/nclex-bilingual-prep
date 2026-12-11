import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gpt_gap_2026_06_12_nonmcq_balanced_b_case_wound_teachback_04",
    path: ["caseStudy", "stages", {"id": "stage_3_followup"}],
    before: {"id": "stage_3_followup", "title": {"en": "Stage 3: Follow-up measurement and revised plan", "zh": "第 3 阶段：随访测量与修订计划"}, "exhibits": [{"id": "measurement", "title": {"en": "Current wound note", "zh": "当前伤口记录"}, "content": {"en": "Current measurement: length 3.2 cm, width 2.1 cm, shallow depth 0.2 cm. Home health nurse re-teaches hand hygiene, clean field setup away from pets, normal-saline cleansing, prescribed dressing placement, offloading boot use, and when to call the wound clinic. Spouse performs a correct return demonstration after coaching.", "zh": "当前测量：长 3.2 cm，宽 2.1 cm，浅深度 0.2 cm。居家护士重新宣教手卫生、远离宠物建立清洁操作区、生理盐水清洁、放置处方敷料、使用减压靴以及何时联系伤口门诊。经过指导后，配偶正确回示操作。"}}]},
    after: {"id": "stage_3_followup", "title": {"en": "Stage 3: Follow-up home visit", "zh": "第 3 阶段：随访居家访视"}, "exhibits": [{"id": "measurement", "title": {"en": "Current wound note", "zh": "当前伤口记录"}, "content": {"en": "Follow-up home visit, 1 week later. Current measurement: length 3.2 cm, width 2.1 cm, shallow depth 0.2 cm. The wound-care provider saw the client after the previous visit; the daily order for normal-saline cleansing and the prescribed dressing is unchanged. The spouse is present for today's dressing-change teaching.", "zh": "随访居家访视（1 周后）。当前测量：长 3.2 cm，宽 2.1 cm，浅深度 0.2 cm。上次访视后，伤口护理提供者已为患者诊视；每日生理盐水清洁和使用处方敷料的医嘱不变。配偶在场，参加今天的换药宣教。"}}]},
    note: "MAINT-2026-12-11-WOUND (#95 cap, stage split): Stage 3 narrated the re-teaching sequence P5 keys (setup and hand hygiene, saline, dressing, offloading, when to call) and the coached return demonstration that P2's second blank keys, so PR #112 capped P4/P5 at stage_2. It now holds only the follow-up data: timing, the measurement P4 needs, the provider follow-up with the unchanged order, and the spouse's presence for teaching. Title 'revised plan' removed. Stage and exhibit IDs kept.",
  }),
  setValue({
    id: "gpt_gap_2026_06_12_nonmcq_balanced_b_case_wound_teachback_04",
    path: ["caseStudy", "questions", {"id": "gpt_gap_2026_06_12_nonmcq_balanced_b_case_wound_teachback_04_q4"}, "answerableAfterStageId"],
    before: "stage_2_teachback",
    after: "stage_3_followup",
    note: "MAINT-2026-12-11-WOUND (#95): P4 uses the Stage 3 measurement; gate stage_2_teachback -> stage_3_followup.",
  }),
  setValue({
    id: "gpt_gap_2026_06_12_nonmcq_balanced_b_case_wound_teachback_04",
    path: ["caseStudy", "questions", {"id": "gpt_gap_2026_06_12_nonmcq_balanced_b_case_wound_teachback_04_q5"}, "answerableAfterStageId"],
    before: "stage_2_teachback",
    after: "stage_3_followup",
    note: "MAINT-2026-12-11-WOUND (#95): P5 orders the Stage 3 visit's teaching; gate stage_2_teachback -> stage_3_followup.",
  }),
  setValue({
    id: "gpt_gap_2026_06_12_nonmcq_balanced_b_case_wound_teachback_04",
    path: ["caseStudy", "questions", {"id": "gpt_gap_2026_06_12_nonmcq_balanced_b_case_wound_teachback_04_q4"}, "stem"],
    before: {"en": "The baseline wound area was length 2.8 cm × width 1.8 cm. Stage 3 measurement is length 3.2 cm × width 2.1 cm. By how many square centimeters has the wound surface area increased? Round to the nearest hundredth if needed.", "zh": "基础伤口面积为长 2.8 cm × 宽 1.8 cm。第 3 阶段测量为长 3.2 cm × 宽 2.1 cm。伤口表面积增加了多少平方厘米？如需要，四舍五入到百分位。"},
    after: {"en": "The baseline measurement was length 2.8 cm × width 1.8 cm. The Stage 3 measurement is length 3.2 cm × width 2.1 cm. Using length × width to estimate wound surface area, by how many square centimeters has the estimated area increased? Round to the nearest hundredth if needed.", "zh": "基础测量为长 2.8 cm × 宽 1.8 cm。第 3 阶段测量为长 3.2 cm × 宽 2.1 cm。以长 × 宽估算伤口表面积，估算面积增加了多少平方厘米？如需要，四舍五入到百分位。"},
    note: "MAINT-2026-12-11-WOUND (#96): length × width is labelled an estimate of surface area (it overstates the area of an irregular wound; Langemo et al., Adv Skin Wound Care 2008;21(1):42-45, PMID 18156829). Answer 1.68 unchanged.",
  }),
  setValue({
    id: "gpt_gap_2026_06_12_nonmcq_balanced_b_case_wound_teachback_04",
    path: ["caseStudy", "questions", {"id": "gpt_gap_2026_06_12_nonmcq_balanced_b_case_wound_teachback_04_q4"}, "rationale"],
    before: {"correct": {"en": "Baseline area is 2.8 × 1.8 = 5.04 cm². Current area is 3.2 × 2.1 = 6.72 cm². Increase = 6.72 − 5.04 = 1.68 cm².", "zh": "基础面积为 2.8 × 1.8 = 5.04 cm²。当前面积为 3.2 × 2.1 = 6.72 cm²。增加量 = 6.72 − 5.04 = 1.68 cm²。"}, "byChoice": [{"refId": "b1", "en": "Compare wound area using length times width for each date, then subtract baseline from current.", "zh": "分别用长乘宽计算两次伤口面积，再用当前面积减去基础面积。"}]},
    after: {"correct": {"en": "Using length × width as the estimate, baseline area is 2.8 × 1.8 = 5.04 cm² and current area is 3.2 × 2.1 = 6.72 cm², an increase of 1.68 cm². Length × width is a bedside estimate that overstates the true area of an irregular wound, so trends should use the same method each time.", "zh": "以长 × 宽估算，基础面积为 2.8 × 1.8 = 5.04 cm²，当前面积为 3.2 × 2.1 = 6.72 cm²，增加 1.68 cm²。长 × 宽是床旁估算方法，会高估不规则伤口的实际面积，因此趋势比较应每次使用相同方法。"}, "byChoice": [{"refId": "b1", "en": "Compare wound area using length times width for each date, then subtract baseline from current.", "zh": "分别用长乘宽计算两次伤口面积，再用当前面积减去基础面积。"}]},
    note: "MAINT-2026-12-11-WOUND (#96): rationale says the L×W area is an estimate and why the same method is used for trends. byChoice unchanged.",
  }),
  setValue({
    id: "gpt_gap_2026_06_12_nonmcq_balanced_b_case_wound_teachback_04",
    path: ["caseStudy", "questions", {"id": "gpt_gap_2026_06_12_nonmcq_balanced_b_case_wound_teachback_04_q4"}, "blanks"],
    before: [{"id": "b1", "prompt": {"en": "increase in cm²", "zh": "增加的平方厘米数"}, "acceptable": ["1.68", "1.68 cm2", "1.68 cm²"], "numeric": {"value": 1.68, "tolerance": 0.01, "unit": "cm²"}}],
    after: [{"id": "b1", "prompt": {"en": "increase in estimated area, cm²", "zh": "估算面积增加的平方厘米数"}, "acceptable": ["1.68", "1.68 cm2", "1.68 cm²"], "numeric": {"value": 1.68, "tolerance": 0.01, "unit": "cm²"}}],
    note: "MAINT-2026-12-11-WOUND (#96): blank prompt names the estimated area. acceptable/numeric unchanged.",
  }),
  setValue({
    id: "gpt_gap_2026_06_12_nonmcq_balanced_b_case_wound_teachback_04",
    path: ["stem"],
    before: {"en": "Review the unfolding case about home wound-care teaching and a failed caregiver teach-back.", "zh": "查看关于居家伤口护理宣教和照护者回示失败的展开病例。"},
    after: {"en": "Review the unfolding case about home wound-care teaching and a caregiver teach-back.", "zh": "查看关于居家伤口护理宣教和照护者回示的展开病例。"},
    note: "MAINT-2026-12-11-WOUND (cue sweep): parent stem said 'a failed caregiver teach-back', which is P2's first-blank key, visible on every part. 'failed' removed.",
  }),
]);
