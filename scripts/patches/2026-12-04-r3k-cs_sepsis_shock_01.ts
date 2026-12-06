/**
 * R3-R T10 U049: class K repair for cs_sepsis_shock_01 (banks/hard-cases-canonical.json).
 * Producer: Claude Opus 5.5 (claude-opus-5-5), OPUS_PRODUCES route per CT-5(f). Checker: Codex gpt-6.2-astra high.
 * Declared surface (CT-8): scratch/repair-r3-2026-12-02/R3-R/T10/producer/U049/DECLARED-SURFACE.json.
 * P15 declarative field-path setValue ops only; before values are the session-base (H3) values.
 */
import { pathToFileURL } from "node:url";
import { runPatch, setValue, type PatchOp } from "../patch-raw";

const ID = "cs_sepsis_shock_01";

export const ops: PatchOp[] = [
  setValue({
    id: ID,
    path: ["caseStudy","questions",0,"rationale","correct","en"],
    before: "The client's fever, tachycardia, and tachypnea meet the criteria for SIRS. Hypotension and altered mental status are critical indicators of sepsis-induced organ dysfunction, signifying progression towards septic shock. The history of diabetes is a risk factor for infection but is not a direct finding of the current inflammatory response or organ failure. Note: The Sepsis-3 consensus (2016) defines sepsis by organ dysfunction rather than requiring SIRS criteria, using SOFA/qSOFA scoring. SIRS remains foundational for NCLEX-RN education and continues to appear in entry-level nursing curricula.",
    after: "The client's fever, tachycardia, and tachypnea meet the criteria for SIRS. Hypotension and altered mental status are critical indicators of sepsis-induced organ dysfunction, signifying progression towards septic shock. The history of diabetes is a risk factor for infection but is not a direct finding of the current inflammatory response or organ failure. Note: The Sepsis-3 consensus (2016) defines sepsis by organ dysfunction rather than requiring SIRS criteria; it identifies organ dysfunction by an acute rise in the SOFA score of 2 points or more, and uses the bedside qSOFA score only to flag patients with suspected infection who are at greater risk of a poor outcome. SIRS remains foundational for NCLEX-RN education and continues to appear in entry-level nursing curricula.",
  }),
  setValue({
    id: ID,
    path: ["caseStudy","questions",0,"rationale","correct","zh"],
    before: "客户的发烧、心动过速和呼吸急促符合SIRS的标准。低血压和精神状态改变是脓毒症引起的器官功能障碍的关键指标，标志着病情正向脓毒性休克发展。糖尿病史是感染的风险因素，但不是当前炎症反应或器官衰竭的直接发现。注意：第三版脓毒症国际共识（Sepsis-3，2016年）以器官功能障碍（SOFA/qSOFA评分）而非SIRS标准定义脓毒症。SIRS仍是NCLEX-RN护理教育的基础内容，在初级护理课程中继续出现。",
    after: "客户的发烧、心动过速和呼吸急促符合SIRS的标准。低血压和精神状态改变是脓毒症引起的器官功能障碍的关键指标，标志着病情正向脓毒性休克发展。糖尿病史是感染的风险因素，但不是当前炎症反应或器官衰竭的直接发现。注意：第三版脓毒症国际共识（Sepsis-3，2016年）以器官功能障碍而非SIRS标准定义脓毒症；它以SOFA评分急性升高2分或以上判定器官功能障碍，床旁qSOFA评分仅用于识别疑似感染且预后不良风险较高的患者。SIRS仍是NCLEX-RN护理教育的基础内容，在初级护理课程中继续出现。",
  }),
  setValue({
    id: ID,
    path: ["caseStudy","exhibits",0,"content","en"],
    before: "Vital Signs:\n- Temperature: 102.0 °F (38.9 °C)\n- Heart Rate: 118 beats/minute\n- Respiratory Rate: 24 breaths/minute\n- Blood Pressure: 94/52 mmHg\n- SpO2: 91% on room air\n\nNeurological:\n- Alert to person only, disoriented to time and place. Restless.\n\nSkin:\n- Warm, flushed, and dry.\n\nUrine:\n- Dark amber, cloudy, with a strong odor.",
    after: "Vital Signs:\n- Temperature: 102.0 °F (38.9 °C)\n- Heart Rate: 118 beats/minute\n- Respiratory Rate: 24 breaths/minute\n- Blood Pressure: 94/52 mmHg\n- SpO2: 91% on room air\n\nNeurological:\n- Oriented to person only, disoriented to time and place. Restless.\n\nSkin:\n- Warm, flushed, and dry.\n\nUrine:\n- Dark amber, cloudy, with a strong odor.",
  }),
  setValue({
    id: ID,
    path: ["caseStudy","questions",2,"stem","en"],
    before: "After two hours of aggressive fluid resuscitation and initiation of antibiotics and a norepinephrine infusion, which of the following findings would indicate clinical improvement? Select all that apply.",
    after: "Initial laboratory results showed a lactate level of 4.2 mmol/L and a serum creatinine of 1.8 mg/dL. After two hours of aggressive fluid resuscitation and initiation of antibiotics and a norepinephrine infusion, which of the following findings would indicate clinical improvement? Select all that apply.",
  }),
  setValue({
    id: ID,
    path: ["caseStudy","questions",2,"stem","zh"],
    before: "经过两小时的积极液体复苏、开始使用抗生素和去甲肾上腺素输注后，以下哪些发现表明临床状况有所改善？请选择所有适用项。",
    after: "初步实验室结果显示乳酸水平为4.2 mmol/L，血清肌酐为1.8 mg/dL。经过两小时的积极液体复苏、开始使用抗生素和去甲肾上腺素输注后，以下哪些发现表明临床状况有所改善？请选择所有适用项。",
  }),
];

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) runPatch(ops);
