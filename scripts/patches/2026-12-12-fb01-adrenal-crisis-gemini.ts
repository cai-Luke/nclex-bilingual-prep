import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gemini_b1_05",
    path: ["correct"],
    before: ["C"],
    after: ["A"],
    note: "MAINT-2026-12-12-FB01-ADRENAL (FULLBANK-01 Workasaurus s01, unsafe): key taught saline 200 mL/hr before hydrocortisone. Society for Endocrinology adrenal crisis guidance: inject hydrocortisone 100 mg IV/IM immediately, followed by rapid rehydration with 0.9% saline.",
  }),
  setValue({
    id: "gemini_b1_05",
    path: ["rationale"],
    before: {"correct": {"en": "In an adrenal crisis, the most immediate threat to life is circulatory collapse and hypovolemic shock. Restoring fluid volume with Normal Saline (or D5NS) is the priority to maintain blood pressure. Hormone replacement (hydrocortisone) is critical but follows immediate volume resuscitation.", "zh": "在肾上腺危象中，对生命最直接的威胁是循环衰竭和低血容量性休克。使用生理盐水（或 D5NS）恢复血容量是维持血压的首要任务。激素替代（氢化可的松）虽然至关重要，但在即刻容量复苏之后进行。"}, "byChoice": [{"refId": "A", "en": "Critical for treating the underlying cause, but ABCs/volume come first in shock.", "zh": "对治疗根本原因至关重要，但在休克中 ABC/容量优先。"}, {"refId": "C", "en": "Correct. Priority is treating hypovolemia.", "zh": "正确。首要任务是治疗血容量不足。"}, {"refId": "B", "en": "Necessary but does not treat the acute shock state.", "zh": "必要，但不能治疗急性休克状态。"}, {"refId": "D", "en": "Important for checking hyperkalemia effects, but volume is the most immediate priority.", "zh": "对于检查高钾血症的影响很重要，但容量是最直接的首要任务。"}]},
    after: {"correct": {"en": "Vomiting, diarrhea and hypotension in a client with Addison's disease indicate adrenal crisis. The first action is IV hydrocortisone 100 mg, given immediately and without waiting for laboratory results; rapid IV rehydration with 0.9% saline follows at once. Hydrocortisone treats the cause of the shock: without cortisol, fluids alone often cannot restore blood pressure, and high-dose hydrocortisone also supplies the mineralocorticoid effect the client lacks. A saline infusion at 200 mL/hr is not volume resuscitation and must not delay the steroid.", "zh": "艾迪生病患者出现呕吐、腹泻和低血压，提示肾上腺危象。首要措施是立即静脉给予氢化可的松 100 mg，不应等待实验室结果；随即用 0.9% 生理盐水快速静脉补液。氢化可的松针对休克的病因：缺乏皮质醇时，单靠补液往往无法恢复血压，而大剂量氢化可的松还能提供患者所缺乏的盐皮质激素作用。以 200 mL/h 滴注生理盐水并不是容量复苏，也不能因此推迟给予激素。"}, "byChoice": [{"refId": "A", "en": "Correct. Immediate parenteral hydrocortisone is the first-line, life-saving treatment for adrenal crisis and should not wait for tests or fluids.", "zh": "正确。立即经静脉给予氢化可的松是肾上腺危象的一线救命治疗，不应等待检查结果或补液。"}, {"refId": "C", "en": "Saline is needed, but 200 mL/hr is a maintenance-type rate, not rapid rehydration, and it does not replace the missing cortisol. Give hydrocortisone first, then rehydrate rapidly.", "zh": "需要补充生理盐水，但 200 mL/h 只相当于维持速度，并非快速补液，也不能替代缺乏的皮质醇。应先给予氢化可的松，再快速补液。"}, {"refId": "B", "en": "Electrolytes are useful, but treatment must not be delayed for blood work.", "zh": "电解质检查有用，但不能因抽血检查而延误治疗。"}, {"refId": "D", "en": "An ECG helps assess hyperkalemia, but it does not treat the crisis and should not delay hydrocortisone.", "zh": "心电图有助于评估高钾血症的影响，但不能治疗危象，也不应延误氢化可的松的给药。"}]},
    note: "MAINT-2026-12-12-FB01-ADRENAL (FULLBANK-01 Workasaurus s01, unsafe): key taught saline 200 mL/hr before hydrocortisone. Society for Endocrinology adrenal crisis guidance: inject hydrocortisone 100 mg IV/IM immediately, followed by rapid rehydration with 0.9% saline.",
  }),
  setValue({
    id: "gemini_b1_05",
    path: ["testTakingStrategy"],
    before: {"en": "Use the ABCs. In shock states, 'Circulation' (fluids) is the priority intervention.", "zh": "使用 ABC 原则。在休克状态下，“循环”（液体）是首要干预措施。"},
    after: {"en": "Treat the cause when the cause is the threat. In adrenal crisis, the missing hormone is replaced first, then fluids are given rapidly; assessment and tests do not delay the steroid.", "zh": "当病因本身就是威胁时，先针对病因治疗。肾上腺危象时，首先补充缺乏的激素，随即快速补液；评估和检查不能延误激素治疗。"},
    note: "MAINT-2026-12-12-FB01-ADRENAL (FULLBANK-01 Workasaurus s01, unsafe): key taught saline 200 mL/hr before hydrocortisone. Society for Endocrinology adrenal crisis guidance: inject hydrocortisone 100 mg IV/IM immediately, followed by rapid rehydration with 0.9% saline.",
  }),
]);
