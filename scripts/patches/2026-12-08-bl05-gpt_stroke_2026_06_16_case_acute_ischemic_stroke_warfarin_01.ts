/**
 * BL-05 U039 (R3 X2C-29 + case stage gating), banks/hard-cases-canonical.json.
 * Form cue: P2 blank 3 unkeyed options kept Latin drug names in zh (aspirin, alteplase) while the keyed option
 * was Han-only; both are now given their standard Chinese generic names.
 * Stage gating: gates become [stage_1, stage_1, stage_1, stage_2, stage_3, stage_4]. Narrated answers are removed
 * from stages reachable before Submit: stage_2 no longer states alteplase ineligibility, the CTA order or the
 * CTA/CTP result (P2/P3 keys); its post-nicardipine BP panel (168/94, post_intervention) is removed (P4 outcome);
 * stage_3 no longer narrates the pre-transfer P4 actions, the NPO-until-screen order (P4 key) or the
 * CT-sooner-for-deterioration clause (P5 key); stage_4 no longer narrates the nurse notifying the team (P5 key).
 *
 * Run: npx tsx scripts/patches/2026-12-08-bl05-gpt_stroke_2026_06_16_case_acute_ischemic_stroke_warfarin_01.ts \
 *   --in banks/hard-cases-canonical.json --out banks/hard-cases-canonical.json --allow-canonical --reason "BL-05 zh form cue + case stage gating"
 */
import { runPatch, setValue } from "../patch-raw";

const id = "gpt_stroke_2026_06_16_case_acute_ischemic_stroke_warfarin_01";

runPatch([
  setValue({
    id,
    path: ["caseStudy","questions",{"id":"gpt_stroke_2026_06_16_case_acute_ischemic_stroke_warfarin_01_q2"},"dropdowns",2,"options",{"id":"o3"},"zh"],
    before: "立即给予 aspirin 进行二级预防",
    after: "立即给予阿司匹林进行二级预防",
    note: "form cue: aspirin -> 阿司匹林",
  }),
  setValue({
    id,
    path: ["caseStudy","questions",{"id":"gpt_stroke_2026_06_16_case_acute_ischemic_stroke_warfarin_01_q2"},"dropdowns",2,"options",{"id":"o2"},"zh"],
    before: "一边等待既往门诊 INR，一边准备 alteplase",
    after: "一边等待既往门诊 INR，一边准备阿替普酶",
    note: "form cue: alteplase -> 阿替普酶",
  }),
  setValue({
    id,
    path: ["caseStudy","stages",{"id":"stage_2"},"exhibits",{"id":"stage_2_thrombectomy_preparation"},"title","en"],
    before: "CTA and pre-procedure preparation",
    after: "Pre-procedure preparation",
    note: "exhibit no longer reports CTA",
  }),
  setValue({
    id,
    path: ["caseStudy","stages",{"id":"stage_2"},"exhibits",{"id":"stage_2_thrombectomy_preparation"},"title","zh"],
    before: "CTA 结果与术前准备",
    after: "术前准备",
    note: "exhibit no longer reports CTA",
  }),
  setValue({
    id,
    path: ["caseStudy","stages",{"id":"stage_2"},"exhibits",{"id":"stage_2_thrombectomy_preparation"},"content","en"],
    before: "The neurologist states the client is not a candidate for IV alteplase because of the INR and orders CTA head and neck to evaluate for large-vessel occlusion and potential mechanical thrombectomy. CTA shows complete left MCA M1 occlusion with robust collateral flow. CT perfusion shows a large ischemic penumbra with a small infarct core. Neurointerventionalist agrees the client is a candidate for mechanical thrombectomy. The clinician assesses this specific urgent decision using supported communication, including short statements, pictures and verified yes/no responses. Despite support, the client cannot demonstrate understanding of the procedure’s material benefits and risks or communicate a consistent choice. The wife is the verified healthcare agent under his durable power of attorney and is available for the consent discussion.\n\nProvider order: start IV nicardipine at 5 mg/hr and titrate to the institutional pre-thrombectomy BP threshold, commonly ≤185/110 mmHg. Dysphagia screening is pending. Preparation and treatment under these orders are about to begin.",
    after: "The client is being prepared for emergent mechanical thrombectomy. The clinician assesses this specific urgent decision using supported communication, including short statements, pictures and verified yes/no responses. Despite support, the client cannot demonstrate understanding of the procedure’s material benefits and risks or communicate a consistent choice. The wife is the verified healthcare agent under his durable power of attorney and is available for the consent discussion.\n\nProvider order: start IV nicardipine at 5 mg/hr and titrate to the institutional pre-thrombectomy BP threshold, commonly ≤185/110 mmHg. Dysphagia screening is pending. Preparation and treatment under these orders are about to begin.",
    note: "remove P2 key (alteplase ineligible because of INR), P2 blank 3 / P3 key (CTA pivot) and CTA/CTP result; keep the procedure, capacity/consent and orders P4 needs",
  }),
  setValue({
    id,
    path: ["caseStudy","stages",{"id":"stage_2"},"exhibits",{"id":"stage_2_thrombectomy_preparation"},"content","zh"],
    before: "神经科医生说明患者因 INR 不符合 IV alteplase 条件，并医嘱行头颈 CTA，以评估是否有大血管闭塞及机械取栓可能性。CTA 显示左侧 MCA M1 段完全闭塞，侧支循环良好。CT 灌注显示大范围缺血半暗带、梗死核心较小。神经介入医师同意患者符合机械取栓条件。临床医师采用简短陈述、图片和经核实的是/否回应等支持性沟通方式，评估患者对这项紧急决策的能力。虽提供支持，患者仍无法展示对操作主要收益与风险的理解，亦无法传达一致选择。妻子为经核实、由医疗持久授权文件指定的医疗代理人，可参与同意讨论。\n\n医嘱：IV nicardipine 5 mg/hr 起始，并滴定至本机构取栓前血压阈值，通常为 ≤185/110 mmHg。吞咽筛查仍待完成。即将根据这些医嘱开始准备及治疗。",
    after: "患者正在为紧急机械取栓做准备。临床医师采用简短陈述、图片和经核实的是/否回应等支持性沟通方式，评估患者对这项紧急决策的能力。虽提供支持，患者仍无法展示对操作主要收益与风险的理解，亦无法传达一致选择。妻子为经核实、由医疗持久授权文件指定的医疗代理人，可参与同意讨论。\n\n医嘱：IV nicardipine 5 mg/hr 起始，并滴定至本机构取栓前血压阈值，通常为 ≤185/110 mmHg。吞咽筛查仍待完成。即将根据这些医嘱开始准备及治疗。",
    note: "zh parity of the en edit",
  }),
  setValue({
    id,
    path: ["caseStudy","stages",{"id":"stage_2"},"exhibits",{"id":"stage_2_thrombectomy_preparation"},"structuredMeasurements"],
    before: {"panels":[{"kind":"vitals","columns":[{"id":"current","label":{"en":"Current","zh":"当前"}}],"rows":[{"key":"sbp","label":{"en":"Systolic BP","zh":"收缩压"},"values":[{"columnId":"current","value":"168","unit":"mmHg","context":"post_intervention"}]},{"key":"dbp","label":{"en":"Diastolic BP","zh":"舒张压"},"values":[{"columnId":"current","value":"94","unit":"mmHg","context":"post_intervention"}]}]}]},
    after: undefined,
    note: "remove the 168/94 post_intervention BP panel: it is the post-nicardipine value (P4 outcome) shown before the infusion starts",
  }),
  setValue({
    id,
    path: ["caseStudy","stages",{"id":"stage_3"},"exhibits",{"id":"stage_3_post_procedure_baseline"},"content","en"],
    before: "Before transfer, the prescribed nicardipine infusion was started. After 20 minutes, BP is 168/94 mmHg. Client remains NPO. Two patent IV lines are in place. Continuous cardiac monitoring is active and the stroke flow sheet is current. Proxy consent was verified before the procedure.\n\nMechanical thrombectomy is successful. Angiography confirms restored flow in the left MCA, TICI 2b/3. On neuro-ICU arrival: T 98.8 °F (37.1 °C), HR 82/min irregularly irregular, BP 156/88 mmHg on nicardipine 5 mg/hr, RR 14/min, SpO2 98% on 2 L nasal cannula. Post-procedure provider order: maintain systolic BP below 180 mmHg for the first 24 hours.\n\nNeurologic status has improved: the client produces two- to three-word phrases with effort, follows two-step commands, and briefly lifts the right leg off the bed before it drifts down. Right arm remains plegic. Right facial droop persists but is less pronounced. NIHSS is 9. Pupils are equal and reactive. Warfarin is held. No anticoagulants or antiplatelet agents have been administered. Orders include neuro checks every 15 minutes for 2 hours then every 30 minutes for 6 hours, BP monitoring every 15 minutes during nicardipine titration, right femoral groin-site checks every 15 minutes for 2 hours, strict NPO until dysphagia screen, and repeat non-contrast CT in 24 hours or sooner for any neurologic deterioration.",
    after: "Mechanical thrombectomy is successful. Angiography confirms restored flow in the left MCA, TICI 2b/3. On neuro-ICU arrival: T 98.8 °F (37.1 °C), HR 82/min irregularly irregular, BP 156/88 mmHg on nicardipine 5 mg/hr, RR 14/min, SpO2 98% on 2 L nasal cannula. Post-procedure provider order: maintain systolic BP below 180 mmHg for the first 24 hours.\n\nNeurologic status has improved: the client produces two- to three-word phrases with effort, follows two-step commands, and briefly lifts the right leg off the bed before it drifts down. Right arm remains plegic. Right facial droop persists but is less pronounced. NIHSS is 9. Pupils are equal and reactive. Warfarin is held. No anticoagulants or antiplatelet agents have been administered. Orders include neuro checks every 15 minutes for 2 hours then every 30 minutes for 6 hours, BP monitoring every 15 minutes during nicardipine titration, right femoral groin-site checks every 15 minutes for 2 hours, and repeat non-contrast CT in 24 hours.",
    note: "remove narrated P4 keyed actions (nicardipine started, NPO, two IVs, monitoring, proxy consent), the NPO-until-screen order (P4 key) and CT-sooner-for-deterioration (P5 key)",
  }),
  setValue({
    id,
    path: ["caseStudy","stages",{"id":"stage_3"},"exhibits",{"id":"stage_3_post_procedure_baseline"},"content","zh"],
    before: "转运前已开始医嘱尼卡地平输注。20 分钟后 BP 为 168/94 mmHg。患者继续 NPO。已有两条通畅静脉通路。持续心电监护已连接，卒中流程记录已更新。 操作前已核实代理人同意。\n\n机械取栓成功。血管造影确认左侧 MCA 血流恢复，TICI 2b/3。到达神经 ICU 时：T 98.8 °F (37.1 °C)，HR 82 次/分且绝对不规则，BP 156/88 mmHg，nicardipine 5 mg/hr 输注中，RR 14 次/分，鼻导管 2 L/min 下 SpO2 98%。术后医嘱：前 24 小时维持收缩压低于 180 mmHg。\n\n神经状态已有改善：患者能费力说出 2–3 个词的短句，能执行两步指令，右腿可短暂抬离床面后下垂。右臂仍瘫痪。右侧面瘫仍在但较轻。NIHSS 为 9。瞳孔等大且对光反应存在。Warfarin 暂停。未给予抗凝或抗血小板药。医嘱包括：前 2 小时每 15 分钟神经检查，随后 6 小时每 30 分钟；nicardipine 滴定期间每 15 分钟测 BP；右股动脉穿刺部位前 2 小时每 15 分钟检查；吞咽筛查前严格 NPO；24 小时复查非增强 CT，若有任何神经恶化则提前复查。",
    after: "机械取栓成功。血管造影确认左侧 MCA 血流恢复，TICI 2b/3。到达神经 ICU 时：T 98.8 °F (37.1 °C)，HR 82 次/分且绝对不规则，BP 156/88 mmHg，nicardipine 5 mg/hr 输注中，RR 14 次/分，鼻导管 2 L/min 下 SpO2 98%。术后医嘱：前 24 小时维持收缩压低于 180 mmHg。\n\n神经状态已有改善：患者能费力说出 2–3 个词的短句，能执行两步指令，右腿可短暂抬离床面后下垂。右臂仍瘫痪。右侧面瘫仍在但较轻。NIHSS 为 9。瞳孔等大且对光反应存在。Warfarin 暂停。未给予抗凝或抗血小板药。医嘱包括：前 2 小时每 15 分钟神经检查，随后 6 小时每 30 分钟；nicardipine 滴定期间每 15 分钟测 BP；右股动脉穿刺部位前 2 小时每 15 分钟检查；24 小时复查非增强 CT。",
    note: "zh parity of the en edit",
  }),
  setValue({
    id,
    path: ["caseStudy","stages",{"id":"stage_4"},"exhibits",{"id":"stage_4_ich_management"},"content","en"],
    before: "The nurse immediately notifies the neurointerventionalist and neurology team. Emergent non-contrast CT head shows a 3 cm left frontoparietal intraparenchymal hemorrhage with surrounding edema and 4 mm left-to-right midline shift. Provider gives a stat order to titrate nicardipine to maintain systolic BP below 140 mmHg. Neurosurgery is consulted. Client is intubated for airway protection; GCS is 7. Wife is updated by the attending neurologist and goals-of-care discussion is initiated.\n\nRepeat labs: INR 1.6, hemoglobin 12.8 g/dL, platelets 174 ×10³/µL. Provider orders IV vitamin K 10 mg and four-factor prothrombin complex concentrate for residual warfarin effect. Head of bed is elevated to 30 degrees. Seizure precautions are in place. Continuous ICP monitoring is being arranged.",
    after: "Emergent non-contrast CT head shows a 3 cm left frontoparietal intraparenchymal hemorrhage with surrounding edema and 4 mm left-to-right midline shift. Provider gives a stat order to titrate nicardipine to maintain systolic BP below 140 mmHg. Neurosurgery is consulted. Client is intubated for airway protection; GCS is 7. Wife is updated by the attending neurologist and goals-of-care discussion is initiated.\n\nRepeat labs: INR 1.6, hemoglobin 12.8 g/dL, platelets 174 ×10³/µL. Provider orders IV vitamin K 10 mg and four-factor prothrombin complex concentrate for residual warfarin effect. Head of bed is elevated to 30 degrees. Seizure precautions are in place. Continuous ICP monitoring is being arranged.",
    note: "remove narrated P5 key (notify neurointerventionalist/neurology)",
  }),
  setValue({
    id,
    path: ["caseStudy","stages",{"id":"stage_4"},"exhibits",{"id":"stage_4_ich_management"},"content","zh"],
    before: "护士立即通知神经介入医师和神经科团队。急诊头颅非增强 CT 显示左额顶叶脑实质内出血 3 cm，周围水肿，并有 4 mm 左向右中线移位。医师紧急医嘱滴定 nicardipine，使收缩压维持低于 140 mmHg。已会诊神经外科。患者因保护气道需要已插管；GCS 为 7。主治神经科医生已更新妻子并开始讨论治疗目标。\n\n复查实验室：INR 1.6，血红蛋白 12.8 g/dL，血小板 174 ×10³/µL。医师医嘱 IV vitamin K 10 mg 和四因子凝血酶原复合物，以逆转残余 warfarin 作用。床头抬高 30 度。已采取癫痫预防措施。正在安排连续 ICP 监测。",
    after: "急诊头颅非增强 CT 显示左额顶叶脑实质内出血 3 cm，周围水肿，并有 4 mm 左向右中线移位。医师紧急医嘱滴定 nicardipine，使收缩压维持低于 140 mmHg。已会诊神经外科。患者因保护气道需要已插管；GCS 为 7。主治神经科医生已更新妻子并开始讨论治疗目标。\n\n复查实验室：INR 1.6，血红蛋白 12.8 g/dL，血小板 174 ×10³/µL。医师医嘱 IV vitamin K 10 mg 和四因子凝血酶原复合物，以逆转残余 warfarin 作用。床头抬高 30 度。已采取癫痫预防措施。正在安排连续 ICP 监测。",
    note: "zh parity",
  }),
  setValue({
    id,
    path: ["caseStudy","questions",{"id":"gpt_stroke_2026_06_16_case_acute_ischemic_stroke_warfarin_01_q1"},"answerableAfterStageId"],
    before: {"kind":"baseline"},
    after: "stage_1",
    note: "P1: 'At Stage 1'",
  }),
  setValue({
    id,
    path: ["caseStudy","questions",{"id":"gpt_stroke_2026_06_16_case_acute_ischemic_stroke_warfarin_01_q3"},"answerableAfterStageId"],
    before: {"kind":"baseline"},
    after: "stage_1",
    note: "P3: 'At Stage 1'",
  }),
  setValue({
    id,
    path: ["caseStudy","questions",{"id":"gpt_stroke_2026_06_16_case_acute_ischemic_stroke_warfarin_01_q5"},"answerableAfterStageId"],
    before: {"kind":"baseline"},
    after: "stage_3",
    note: "P5: 'At Stage 3'; post-procedure baseline and deterioration",
  }),
  setValue({
    id,
    path: ["caseStudy","questions",{"id":"gpt_stroke_2026_06_16_case_acute_ischemic_stroke_warfarin_01_q6"},"answerableAfterStageId"],
    before: {"kind":"baseline"},
    after: "stage_4",
    note: "P6: 'At Stage 4'",
  }),
]);
