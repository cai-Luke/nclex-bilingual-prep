// MAINT-2026-12-22-FB01-W14-S18-REDESIGN · fb01-w14-gagent-s18 redesigns (gemini-canonical)
// Preconditions from 6a497467a329f6b85a0860637275355ed4c0f3f7
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gemini_d6_gestational_diabetes_gtt_03",
    path: ["itemType"],
    before: "fill_in_blank",
    after: "multiple_choice",
    note: "s18 Q52 REDESIGN (Workasaurus adjudication 2026-12-22, option i; Luke scope 20:58Z): explicit local 140 mg/dL cutoff + result 142; fill_in_blank → multiple_choice on interpretation and the 100-g 3-h diagnostic OGTT (two-step). Source: ADA Standards 2026 Table 2.8.",
  }),
  setValue({
    id: "gemini_d6_gestational_diabetes_gtt_03",
    path: ["stem"],
    before: {"en": "The nurse is explaining the 1-hour oral glucose tolerance test (OGTT) to a pregnant client at 24 weeks gestation. The nurse informs the client that a blood glucose level greater than or equal to ____ mg/dL (7.8 mmol/L) is considered a positive screen and requires further diagnostic testing. (Record your answer as a whole number.)", "zh": "护士正在向一名怀孕 24 周的患者解释 1 小时口服葡萄糖耐量试验 (OGTT)。护士告知患者，血糖水平大于或等于 ____ mg/dL (7.8 mmol/L) 被视为筛选阳性，需要进一步的诊断检查。（以整数记录答案。）"},
    after: {"en": "A client at 26 weeks' gestation completes a nonfasting 50-g, 1-hour glucose challenge test as the first step of two-step screening for gestational diabetes. The facility uses a screening cutoff of 140 mg/dL (7.8 mmol/L). The result is 142 mg/dL (7.9 mmol/L). Which interpretation and next step should the nurse anticipate?", "zh": "一名孕 26 周的孕妇完成了非空腹 50 g、1 小时葡萄糖负荷试验，作为妊娠期糖尿病两步法筛查的第一步。本机构的筛查界值为 140 mg/dL (7.8 mmol/L)。结果为 142 mg/dL (7.9 mmol/L)。护士应预期哪种结果解读和下一步？"},
    note: "s18 Q52 REDESIGN (Workasaurus adjudication 2026-12-22, option i; Luke scope 20:58Z): explicit local 140 mg/dL cutoff + result 142; fill_in_blank → multiple_choice on interpretation and the 100-g 3-h diagnostic OGTT (two-step). Source: ADA Standards 2026 Table 2.8.",
  }),
  setValue({
    id: "gemini_d6_gestational_diabetes_gtt_03",
    path: ["blanks"],
    before: [{"id": "b1", "prompt": {"en": "mg/dL", "zh": "mg/dL"}, "acceptable": ["140"], "numeric": {"value": 140, "tolerance": 0, "unit": "mg/dL"}}],
    after: undefined,
    note: "s18 Q52 REDESIGN (Workasaurus adjudication 2026-12-22, option i; Luke scope 20:58Z): explicit local 140 mg/dL cutoff + result 142; fill_in_blank → multiple_choice on interpretation and the 100-g 3-h diagnostic OGTT (two-step). Source: ADA Standards 2026 Table 2.8.",
  }),
  setValue({
    id: "gemini_d6_gestational_diabetes_gtt_03",
    path: ["options"],
    before: undefined,
    after: [{"id": "A", "en": "Positive screen; a fasting 100-g, 3-hour oral glucose tolerance test is needed to diagnose gestational diabetes.", "zh": "筛查阳性；需进行空腹 100 g、3 小时口服葡萄糖耐量试验以诊断妊娠期糖尿病。"}, {"id": "B", "en": "Gestational diabetes is confirmed; insulin therapy will be started.", "zh": "已确诊妊娠期糖尿病；将开始胰岛素治疗。"}, {"id": "C", "en": "Negative screen; no further glucose testing is needed during this pregnancy.", "zh": "筛查阴性；本次妊娠无需进一步血糖检测。"}, {"id": "D", "en": "Inconclusive result; the 50-g challenge test should be repeated in 4 weeks.", "zh": "结果不确定；应在 4 周后重复 50 g 负荷试验。"}],
    note: "s18 Q52 REDESIGN (Workasaurus adjudication 2026-12-22, option i; Luke scope 20:58Z): explicit local 140 mg/dL cutoff + result 142; fill_in_blank → multiple_choice on interpretation and the 100-g 3-h diagnostic OGTT (two-step). Source: ADA Standards 2026 Table 2.8.",
  }),
  setValue({
    id: "gemini_d6_gestational_diabetes_gtt_03",
    path: ["correct"],
    before: undefined,
    after: ["A"],
    note: "s18 Q52 REDESIGN (Workasaurus adjudication 2026-12-22, option i; Luke scope 20:58Z): explicit local 140 mg/dL cutoff + result 142; fill_in_blank → multiple_choice on interpretation and the 100-g 3-h diagnostic OGTT (two-step). Source: ADA Standards 2026 Table 2.8.",
  }),
  setValue({
    id: "gemini_d6_gestational_diabetes_gtt_03",
    path: ["rationale"],
    before: {"correct": {"en": "A 1-hour OGTT result of 140 mg/dL (7.8 mmol/L) or higher is typically considered a positive screening result for gestational diabetes, necessitating a follow-up 3-hour OGTT for definitive diagnosis.", "zh": "1 小时 OGTT 结果为 140 mg/dL (7.8 mmol/L) 或更高通常被视为妊娠期糖尿病的阳性筛选结果，需要进行后续 3 小时 OGTT 以明确诊断。"}, "byChoice": [{"refId": "b1", "en": "140 mg/dL is the standard threshold used in obstetric practice for the initial 50-gram glucose challenge test.", "zh": "140 mg/dL 是产科实践中用于初始 50 克葡萄糖负荷试验的标准阈值。"}]},
    after: {"correct": {"en": "In the two-step approach, a 50-g challenge result at or above the facility's cutoff is a positive screen, not a diagnosis. Because 142 mg/dL is above the stated 140 mg/dL cutoff, the next step is a fasting 100-g, 3-hour oral glucose tolerance test to determine whether gestational diabetes is present.", "zh": "在两步法中，50 g 负荷试验结果达到或超过机构界值属于筛查阳性，而非诊断。142 mg/dL 高于题中所给的 140 mg/dL 界值，因此下一步是空腹 100 g、3 小时口服葡萄糖耐量试验，以确定是否存在妊娠期糖尿病。"}, "byChoice": [{"refId": "A", "en": "A positive screen leads to the diagnostic 100-g, 3-hour test.", "zh": "筛查阳性后应进行诊断性 100 g、3 小时试验。"}, {"refId": "B", "en": "A screening result does not diagnose gestational diabetes, so treatment is not started on this result alone.", "zh": "筛查结果不能诊断妊娠期糖尿病，因此不能仅凭此结果开始治疗。"}, {"refId": "C", "en": "142 mg/dL is above the stated cutoff, so the screen is positive, not negative.", "zh": "142 mg/dL 高于题中界值，因此筛查为阳性，而非阴性。"}, {"refId": "D", "en": "A positive screen is followed by diagnostic testing, not by repeating the screen later.", "zh": "筛查阳性后应进行诊断性检测，而不是稍后重复筛查。"}]},
    note: "s18 Q52 REDESIGN (Workasaurus adjudication 2026-12-22, option i; Luke scope 20:58Z): explicit local 140 mg/dL cutoff + result 142; fill_in_blank → multiple_choice on interpretation and the 100-g 3-h diagnostic OGTT (two-step). Source: ADA Standards 2026 Table 2.8.",
  }),
  setValue({
    id: "gemini_d6_gestational_diabetes_gtt_03",
    path: ["testTakingStrategy"],
    before: {"en": "Recall standard laboratory thresholds for prenatal screening. 140 mg/dL is the key cutoff for the 1-hour glucose screen.", "zh": "回想产前检查的标准实验室阈值。140 mg/dL 是 1 小时血糖筛查的关键界限。"},
    after: {"en": "Separate screening from diagnosis: a positive 50-g challenge leads to the 100-g, 3-hour diagnostic test.", "zh": "区分筛查与诊断：50 g 负荷试验阳性后，进行 100 g、3 小时诊断性试验。"},
    note: "s18 Q52 REDESIGN (Workasaurus adjudication 2026-12-22, option i; Luke scope 20:58Z): explicit local 140 mg/dL cutoff + result 142; fill_in_blank → multiple_choice on interpretation and the 100-g 3-h diagnostic OGTT (two-step). Source: ADA Standards 2026 Table 2.8.",
  }),
]);
