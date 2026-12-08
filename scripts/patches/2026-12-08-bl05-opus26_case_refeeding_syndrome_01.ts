/**
 * BL-05 U040 (R3 X2C-01 + case stage gating), banks/claude-canonical.json.
 * Form cue: P3 keyed option zh kept PVCs/QTc while the three unkeyed options were Han-only; now 室性早搏 / 校正QT间期.
 * Stage gating: gates become [stage_18h, stage_18h, stage_36h, stage_36h, stage_60h, stage_60h] (stage_60h was
 * already reachable via P6). stage_36h no longer narrates oral sodium phosphate started and caloric advancement
 * held (P1 keys) and its phosphorus value drops the post_intervention marker; stage_60h no longer narrates the
 * provider notification and stat IV replacement (P3 key), the held calories (P1/P2) or the liaison counseling (P4).
 *
 * Run: npx tsx scripts/patches/2026-12-08-bl05-opus26_case_refeeding_syndrome_01.ts \
 *   --in banks/claude-canonical.json --out banks/claude-canonical.json --allow-canonical --reason "BL-05 zh form cue + case stage gating"
 */
import { runPatch, setValue } from "../patch-raw";

const id = "opus26_case_refeeding_syndrome_01";

runPatch([
  setValue({
    id,
    path: ["caseStudy","questions",{"id":"opus26_case_refeeding_syndrome_01_q3"},"options",{"id":"A"},"zh"],
    before: "立即将新出现的PVCs、QTc延长以及钾、磷、镁继续恶化通知医护提供者；预期立即静脉补充电解质医嘱。",
    after: "立即将新出现的室性早搏、校正QT间期延长以及钾、磷、镁继续恶化通知医护提供者；预期立即静脉补充电解质医嘱。",
    note: "form cue: PVCs/QTc -> 室性早搏/校正QT间期",
  }),
  setValue({
    id,
    path: ["caseStudy","stages",{"id":"stage_36h"},"exhibits",{"id":"stage_36h_update"},"content","en"],
    before: "Oral sodium phosphate was initiated per protocol for phosphorus 2.4 mg/dL, and caloric advancement was held. The client is tearful and says, 'I knew this would happen - the food is making me sick. I want to stop eating.' She reports worsening bloating and constipation and has not had a bowel movement since admission. She is observed hiding food in her napkin during lunch; the sitter intervenes.\n\nVital signs: T 97.2 °F (36.2 °C), HR 64, BP 92/60, RR 18, SpO2 98%. The telemetry monitor reports QTc 480 ms. Urine output over preceding 12 hours: 600 mL. Weight: 40.6 kg, a gain of 0.8 kg in less than 36 hours.\n\n36-hour labs: K 3.1 mEq/L, phosphorus 1.9 mg/dL, Mg 1.4 mg/dL, glucose 88 mg/dL, Ca 8.2 mg/dL.",
    after: "The client is tearful and says, 'I knew this would happen - the food is making me sick. I want to stop eating.' She reports worsening bloating and constipation and has not had a bowel movement since admission. She is observed hiding food in her napkin during lunch; the sitter intervenes.\n\nVital signs: T 97.2 °F (36.2 °C), HR 64, BP 92/60, RR 18, SpO2 98%. The telemetry monitor reports QTc 480 ms. Urine output over preceding 12 hours: 600 mL. Weight: 40.6 kg, a gain of 0.8 kg in less than 36 hours.\n\n36-hour labs: K 3.1 mEq/L, phosphorus 1.9 mg/dL, Mg 1.4 mg/dL, glucose 88 mg/dL, Ca 8.2 mg/dL.",
    note: "remove narrated P1 keys",
  }),
  setValue({
    id,
    path: ["caseStudy","stages",{"id":"stage_36h"},"exhibits",{"id":"stage_36h_update"},"content","zh"],
    before: "因磷2.4 mg/dL，已按方案开始口服磷酸钠，并暂停增加热量。患者哭泣并说：“我就知道会这样——这些食物让我生病。我想停止进食。”她报告腹胀和便秘加重，入院后尚未排便。午餐时观察到她把食物藏在餐巾中；看护进行干预。\n\n生命体征：体温97.2 °F (36.2 °C)，心率64次/分，血压92/60 mmHg，呼吸18次/分，SpO2 98%。心电监护仪报告QTc 480 ms。前12小时尿量：600 mL。体重：40.6 kg，不到36小时增加0.8 kg。\n\n36小时实验室：K 3.1 mEq/L，磷1.9 mg/dL，Mg 1.4 mg/dL，葡萄糖88 mg/dL，Ca 8.2 mg/dL。",
    after: "患者哭泣并说：“我就知道会这样——这些食物让我生病。我想停止进食。”她报告腹胀和便秘加重，入院后尚未排便。午餐时观察到她把食物藏在餐巾中；看护进行干预。\n\n生命体征：体温97.2 °F (36.2 °C)，心率64次/分，血压92/60 mmHg，呼吸18次/分，SpO2 98%。心电监护仪报告QTc 480 ms。前12小时尿量：600 mL。体重：40.6 kg，不到36小时增加0.8 kg。\n\n36小时实验室：K 3.1 mEq/L，磷1.9 mg/dL，Mg 1.4 mg/dL，葡萄糖88 mg/dL，Ca 8.2 mg/dL。",
    note: "zh parity",
  }),
  setValue({
    id,
    path: ["caseStudy","stages",{"id":"stage_36h"},"exhibits",{"id":"stage_36h_update"},"structuredMeasurements","panels",1,"rows",1,"values",0],
    before: {"columnId":"labs_36h","value":"1.9","unit":"mg/dL","context":"post_intervention"},
    after: {"columnId":"labs_36h","value":"1.9","unit":"mg/dL"},
    note: "drop the post_intervention marker on phosphorus (signals the P1 replacement)",
  }),
  setValue({
    id,
    path: ["caseStudy","stages",{"id":"stage_60h"},"exhibits",{"id":"stage_60h_update"},"content","en"],
    before: "The provider was notified of QTc prolongation and PVCs and ordered stat IV electrolyte replacements: potassium phosphate IV per pharmacy protocol for phosphorus below 2.0 mg/dL, magnesium sulfate 2 g IV, and potassium chloride 40 mEq IV. Caloric intake remains at 1,200 kcal/day without advancement. After supportive counseling from the psychiatric liaison team, the client is calmer and is eating about 75% of offered food. She says the bloating is a little better.\n\nVital signs: T 97.5 °F (36.4 °C), HR 68, BP 96/62, RR 16, SpO2 99%. The telemetry monitor reports QTc 440 ms. Urine output over preceding 12 hours: 550 mL. Weight: 40.9 kg. Mild 1+ pitting edema is present at both ankles. Lungs remain clear.\n\n60-hour labs: K 3.8 mEq/L, phosphorus 2.8 mg/dL, Mg 1.8 mg/dL, glucose 92 mg/dL, Ca 8.7 mg/dL. The provider is considering cautious caloric advancement to 1,400 kcal/day beginning tomorrow if electrolytes remain stable on the next draw.",
    after: "The client is calmer and is eating about 75% of offered food. She says the bloating is a little better.\n\nVital signs: T 97.5 °F (36.4 °C), HR 68, BP 96/62, RR 16, SpO2 99%. The telemetry monitor reports QTc 440 ms. Urine output over preceding 12 hours: 550 mL. Weight: 40.9 kg. Mild 1+ pitting edema is present at both ankles. Lungs remain clear.\n\n60-hour labs: K 3.8 mEq/L, phosphorus 2.8 mg/dL, Mg 1.8 mg/dL, glucose 92 mg/dL, Ca 8.7 mg/dL. The provider is considering cautious caloric advancement to 1,400 kcal/day beginning tomorrow if electrolytes remain stable on the next draw.",
    note: "remove narrated P3 key, held calories (P1/P2) and liaison counseling (P4)",
  }),
  setValue({
    id,
    path: ["caseStudy","stages",{"id":"stage_60h"},"exhibits",{"id":"stage_60h_update"},"content","zh"],
    before: "已将QTc延长和PVCs通知医护提供者，医嘱立即给予静脉电解质补充：磷低于2.0 mg/dL按药房方案给予磷酸钾静脉补充，硫酸镁2 g静脉补充，以及氯化钾40 mEq静脉补充。热量摄入仍维持在每日1,200千卡，未增加。精神科联络团队给予支持性咨询后，患者较平静，约吃下提供食物的75%。她表示腹胀“好一点”。\n\n生命体征：体温97.5 °F (36.4 °C)，心率68次/分，血压96/62 mmHg，呼吸16次/分，SpO2 99%。心电监护仪报告QTc 440 ms。前12小时尿量：550 mL。体重：40.9 kg。双踝轻度1+凹陷性水肿。双肺仍清。\n\n60小时实验室：K 3.8 mEq/L，磷2.8 mg/dL，Mg 1.8 mg/dL，葡萄糖92 mg/dL，Ca 8.7 mg/dL。若下一次抽血显示电解质仍稳定，医护提供者正考虑从明天开始谨慎将热量增加至每日1,400千卡。",
    after: "患者较平静，约吃下提供食物的75%。她表示腹胀“好一点”。\n\n生命体征：体温97.5 °F (36.4 °C)，心率68次/分，血压96/62 mmHg，呼吸16次/分，SpO2 99%。心电监护仪报告QTc 440 ms。前12小时尿量：550 mL。体重：40.9 kg。双踝轻度1+凹陷性水肿。双肺仍清。\n\n60小时实验室：K 3.8 mEq/L，磷2.8 mg/dL，Mg 1.8 mg/dL，葡萄糖92 mg/dL，Ca 8.7 mg/dL。若下一次抽血显示电解质仍稳定，医护提供者正考虑从明天开始谨慎将热量增加至每日1,400千卡。",
    note: "zh parity",
  }),
  setValue({
    id,
    path: ["caseStudy","questions",{"id":"opus26_case_refeeding_syndrome_01_q2"},"answerableAfterStageId"],
    before: {"kind":"baseline"},
    after: "stage_18h",
    note: "P2: 'At Stage 1'",
  }),
  setValue({
    id,
    path: ["caseStudy","questions",{"id":"opus26_case_refeeding_syndrome_01_q3"},"answerableAfterStageId"],
    before: {"kind":"baseline"},
    after: "stage_36h",
    note: "P3: 'At Stage 2'",
  }),
  setValue({
    id,
    path: ["caseStudy","questions",{"id":"opus26_case_refeeding_syndrome_01_q4"},"answerableAfterStageId"],
    before: {"kind":"baseline"},
    after: "stage_36h",
    note: "P4: 'At Stage 2'",
  }),
  setValue({
    id,
    path: ["caseStudy","questions",{"id":"opus26_case_refeeding_syndrome_01_q5"},"answerableAfterStageId"],
    before: {"kind":"baseline"},
    after: "stage_60h",
    note: "P5: 'At Stage 3'",
  }),
]);
