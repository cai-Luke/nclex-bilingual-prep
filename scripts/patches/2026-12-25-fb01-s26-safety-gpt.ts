// MAINT-2026-12-25-FB01-S26-SAFETY · s26 safety group (Q12, Q57, Q1, Q5, Q16, Q48) (gpt-canonical)
// Preconditions from 1b6bef19c346fb70b35d770e7f41b85a3682b3b8
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gpt_u6_matrix_cloze_2026_06_09_matrix_potassium_shift_insulin_15",
    path: ["rationale", "byChoice", {"refId": "r1"}],
    before: {"refId": "r1", "en": "A potassium of 3.1 mEq/L is hypokalemic and can worsen with insulin, increasing dysrhythmia risk.", "zh": "血钾 3.1 mEq/L 属于低钾，继续胰岛素可进一步降低血钾并增加心律失常风险。"},
    after: {"refId": "r1", "en": "A potassium of 3.1 mEq/L increases the risk of dysrhythmias. Notify the provider immediately and follow the IV insulin protocol for holding the infusion, replacing potassium and rechecking the level before resuming treatment.", "zh": "血钾为 3.1 mEq/L 会增加心律失常风险。应立即通知医务人员，并按静脉胰岛素治疗流程暂停输注、补钾和复查血钾，确认符合恢复治疗的条件后再继续输注。"},
    note: "R1 Q12 s26 SAFETY: Astra Pro s26 adjudication (sha ff25364d…) exact EN/ZH; key/IDs/order unchanged.",
  }),
  setValue({
    id: "gpt_u6_matrix_cloze_2026_06_09_matrix_potassium_shift_insulin_15",
    path: ["rationale", "byChoice", {"refId": "r5"}],
    before: {"refId": "r5", "en": "A potassium of 2.9 mEq/L is dangerously low; insulin can worsen hypokalemia and should not be intensified without follow-up and replacement orders.", "zh": "血钾 2.9 mEq/L 危险偏低；胰岛素会加重低钾，未经跟进和补钾医嘱不应增加剂量。"},
    after: {"refId": "r5", "en": "At 2.9 mEq/L, do not increase the insulin rate. Hold the infusion according to the safety protocol, notify the provider immediately, and arrange prescribed potassium replacement and repeat testing before insulin is resumed.", "zh": "血钾为 2.9 mEq/L 时，不得增加胰岛素输注速度。应按安全流程暂停输注，立即通知医务人员，按医嘱补钾并复查血钾，确认符合恢复输注的条件后再继续治疗。"},
    note: "R1 Q12 s26 SAFETY: Astra Pro s26 adjudication (sha ff25364d…) exact EN/ZH; key/IDs/order unchanged.",
  }),
  setValue({
    id: "gpt_u6_matrix_cloze_2026_06_09_matrix_potassium_shift_insulin_15",
    path: ["rationale", "correct"],
    before: {"en": "Insulin lowers glucose and shifts potassium into cells. Falling potassium to hypokalemic levels or dysrhythmias requires prompt follow-up before continuing or increasing insulin, while improving glucose and thirst are expected treatment responses.", "zh": "胰岛素降低血糖，并使钾转移入细胞。血钾降至低钾范围或出现心律失常，需要在继续或增加胰岛素前迅速跟进；血糖和口渴改善属于预期治疗反应。"},
    after: {"en": "Insulin lowers glucose and shifts potassium into cells. Both potassium values of 3.1 and 2.9 mEq/L require immediate action to prevent further hypokalemia. New frequent ventricular ectopy also requires immediate assessment. Improving glucose and thirst are expected responses.", "zh": "胰岛素降低血糖，并使钾移入细胞内。血钾为 3.1 或 2.9 mEq/L 时均需立即处理，以防低钾血症进一步加重。新发频繁室性异位搏动也需立即评估。血糖下降和口渴减轻属于预期治疗反应。"},
    note: "R1 Q12 s26 SAFETY: Astra Pro s26 adjudication (sha ff25364d…) exact EN/ZH; key/IDs/order unchanged.",
  }),
  setValue({
    id: "gpt_u6_matrix_cloze_2026_06_09_matrix_potassium_shift_insulin_15",
    path: ["testTakingStrategy"],
    before: {"en": "Remember that insulin moves potassium into cells; low or falling potassium becomes a priority even while hyperglycemia is being treated.", "zh": "记住胰岛素会把钾移入细胞；治疗高血糖时，低钾或钾持续下降会成为优先问题。"},
    after: {"en": "Check potassium and cardiac rhythm before continuing or increasing IV insulin. A falling glucose level does not establish that treatment is safe to continue.", "zh": "在继续静脉输注胰岛素或增加输注速度前，应核查血钾和心律。血糖下降本身不能证明继续治疗是安全的。"},
    note: "R1 Q12 s26 SAFETY: Astra Pro s26 adjudication (sha ff25364d…) exact EN/ZH; key/IDs/order unchanged.",
  }),
  setValue({
    id: "gpt_deepen_2026_06_22_b_pharm_05",
    path: ["stem"],
    before: {"en": "A client who received rapid-acting insulin is awake, able to swallow, and has a capillary blood glucose of 54 mg/dL. The unit hypoglycemia protocol states: give 15 g of fast-acting carbohydrate, then recheck capillary blood glucose in the specified time and repeat treatment until the glucose is at least 70 mg/dL. The nurse should recheck the glucose in how many minutes?", "zh": "一名接受速效胰岛素的患者清醒、能吞咽，指尖血糖为 54 mg/dL。科室低血糖流程规定：给予 15 g 快速作用碳水化合物，然后在规定时间复查指尖血糖，并重复处理直到血糖至少达到 70 mg/dL。护士应在多少分钟后复查血糖？"},
    after: {"en": "A client who received rapid-acting insulin is awake, able to swallow, and permitted oral intake. Capillary blood glucose is 54 mg/dL. The nurse gives 15 g of fast-acting carbohydrate. How many minutes later should the nurse first recheck the client's capillary blood glucose?", "zh": "一名接受速效胰岛素治疗的患者清醒、能够吞咽，并可经口进食。指尖血糖为 54 mg/dL。护士给予 15 g 快速作用的碳水化合物。护士应在多少分钟后首次复查患者的指尖血糖？"},
    note: "R7 Q1 s26 SAFETY: Astra Pro s26 adjudication (sha ff25364d…) exact EN/ZH; key/IDs/order unchanged.",
  }),
  setValue({
    id: "gpt_deepen_2026_06_22_b_pharm_05",
    path: ["rationale", "correct"],
    before: {"en": "For an awake client who can swallow, the protocol uses fast carbohydrate and reassessment in 15 minutes. This checks whether insulin-related hypoglycemia has corrected before repeating treatment or giving a meal/snack.", "zh": "对于清醒且能吞咽的患者，流程是给予快速碳水化合物并在 15 分钟后复查。这样可判断胰岛素相关低血糖是否纠正，再决定是否重复处理或进食。"},
    after: {"en": "For this alert client who can swallow, reassess glucose 15 minutes after giving fast-acting carbohydrate. Repeat treatment if hypoglycemia persists and follow the unit's escalation protocol as needed.", "zh": "对于这名清醒且能够吞咽的患者，应在给予快速作用的碳水化合物 15 分钟后复查血糖。若低血糖持续，应再次处理，并根据需要按科室流程升级处理。"},
    note: "R7 Q1 s26 SAFETY: Astra Pro s26 adjudication (sha ff25364d…) exact EN/ZH; key/IDs/order unchanged.",
  }),
  setValue({
    id: "gpt_deepen_2026_06_22_b_pharm_05",
    path: ["rationale", "byChoice", {"refId": "b1"}],
    before: {"refId": "b1", "en": "The exact reassessment interval in the stated protocol is 15 minutes; shorter intervals may not show response, and longer intervals delay treatment of persistent hypoglycemia.", "zh": "题干流程规定的准确复查间隔是 15 分钟；更短可能看不出反应，更长会延误持续性低血糖的处理。"},
    after: {"refId": "b1", "en": "The standard 15–15 rule calls for a glucose recheck 15 minutes after the initial carbohydrate treatment.", "zh": "按常用的“15–15 原则”，首次给予碳水化合物后，应在 15 分钟时复查血糖。"},
    note: "R7 Q1 s26 SAFETY: Astra Pro s26 adjudication (sha ff25364d…) exact EN/ZH; key/IDs/order unchanged.",
  }),
  setValue({
    id: "gpt_deepen_2026_06_22_b_pharm_05",
    path: ["testTakingStrategy"],
    before: {"en": "Use the protocol's timing cue. For insulin-related hypoglycemia in a conscious client, treat first, then reassess at the stated short interval before moving on.", "zh": "抓住流程中的时间提示。清醒患者发生胰岛素相关低血糖时，先处理，再在题干规定的短间隔后复查。"},
    after: {"en": "Recall the 15–15 rule for an alert client who can take oral carbohydrate, and reassess before deciding whether more treatment is needed.", "zh": "对于清醒且能经口摄入碳水化合物的患者，记住“15–15 原则”，先复查血糖，再判断是否需要继续处理。"},
    note: "R7 Q1 s26 SAFETY: Astra Pro s26 adjudication (sha ff25364d…) exact EN/ZH; key/IDs/order unchanged.",
  }),
  setValue({
    id: "gpt_pharm_easy_medium_2026_06_21_b_highlight_apixaban_bleeding_rec_07",
    path: ["rationale", "byChoice", {"refId": "s3"}],
    before: {"refId": "s3", "en": "Chronic NSAID use with apixaban raises bleeding risk.", "zh": "服用阿哌沙班期间长期使用非甾体抗炎药会增加出血风险。"},
    after: {"refId": "s3", "en": "Taking ibuprofen, an NSAID, with apixaban can increase bleeding risk even when the ibuprofen was started recently.", "zh": "布洛芬属于非甾体抗炎药，即使刚开始服用，与阿哌沙班合用也可能增加出血风险。"},
    note: "R8.2 Q16 s26 SAFETY: Astra Pro s26 adjudication (sha ff25364d…) exact EN/ZH; key/IDs/order unchanged.",
  }),
  setValue({
    id: "gpt_deepen_2026_06_22_b_moc1_01",
    path: ["rationale", "byChoice", {"refId": "c_rrt_postop_bleeding"}],
    before: {"refId": "c_rrt_postop_bleeding", "en": "Correct. Hypotension, tachycardia, new confusion, pallor, and a saturated dressing meet the escalation criteria stated in the stem.", "zh": "正确。低血压、心动过速、新发意识混乱、苍白和敷料浸透符合题干给出的上报规则。"},
    after: {"refId": "c_rrt_postop_bleeding", "en": "Correct. Systolic BP of 82 mm Hg, heart rate of 132/min and new confusion meet three of the stated rapid-response criteria. Pallor and a saturated abdominal dressing further support suspected postoperative hemorrhage.", "zh": "正确。收缩压 82 mm Hg、心率 132 次/分和新发意识混乱符合题干所列的三项快速反应启动标准。皮肤苍白和腹部敷料浸血进一步支持疑似术后出血的判断。"},
    note: "R8.3 Q48 s26 SAFETY: Astra Pro s26 adjudication (sha ff25364d…) exact EN/ZH; key/IDs/order unchanged.",
  }),
  setValue({
    id: "gpt_deepen_2026_06_22_b_moc1_01",
    path: ["rationale", "byChoice", {"refId": "p_dressing_bleeding"}, "en"],
    before: "Correct. Ongoing bleeding is the load-bearing cue to report to the rapid response team and surgeon.",
    after: "Correct. Ongoing bleeding is the key cue to report to the rapid response team and surgeon.",
    note: "M2 Q48 s26 SAFETY: Astra Pro s26 adjudication (sha ff25364d…) exact EN/ZH; key/IDs/order unchanged.",
  }),
]);
