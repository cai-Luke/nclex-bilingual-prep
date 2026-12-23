// MAINT-2026-12-23-FB01-W16-MAINT · W16 batch C maintenance (claude-canonical)
// Preconditions from 718b0671f27fa355ede68a683c0e21afa65a2bad
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "claude_a_cloze_aki_20",
    path: ["dropdowns"],
    before: [{"id": "1", "options": [{"id": "o3", "en": "hepatic failure", "zh": "肝功能衰竭"}, {"id": "o2", "en": "expected postoperative diuresis", "zh": "预期的术后利尿"}, {"id": "o1", "en": "acute kidney injury", "zh": "急性肾损伤"}], "correct": "o1"}, {"id": "2", "options": [{"id": "o1", "en": "fluid status assessment and possible diuretic or fluid challenge per protocol", "zh": "液体状态评估及可能的按方案利尿剂或液体挑战"}, {"id": "o3", "en": "immediate discharge with outpatient nephrology follow-up", "zh": "立即出院并门诊肾内科随访"}, {"id": "o2", "en": "a high-protein diet and iron supplementation", "zh": "高蛋白饮食和铁补充"}], "correct": "o1"}, {"id": "3", "options": [{"id": "o1", "en": "hyperkalemia and fluid overload", "zh": "高钾血症和体液过多"}, {"id": "o3", "en": "hypernatremia and pulmonary fibrosis", "zh": "高钠血症和肺纤维化"}, {"id": "o2", "en": "hypoglycemia and skin breakdown", "zh": "低血糖和皮肤破损"}], "correct": "o1"}],
    after: [{"id": "1", "options": [{"id": "o3", "en": "hepatic failure", "zh": "肝功能衰竭"}, {"id": "o2", "en": "expected postoperative diuresis", "zh": "预期的术后利尿"}, {"id": "o1", "en": "acute kidney injury", "zh": "急性肾损伤"}], "correct": "o1"}, {"id": "2", "options": [{"id": "o1", "en": "fluid status assessment and possible diuretic or fluid challenge per protocol", "zh": "液体状态评估及可能的按方案利尿剂或补液试验"}, {"id": "o3", "en": "immediate discharge with outpatient nephrology follow-up", "zh": "立即出院并门诊肾内科随访"}, {"id": "o2", "en": "a high-protein diet and iron supplementation", "zh": "高蛋白饮食和铁补充"}], "correct": "o1"}, {"id": "3", "options": [{"id": "o1", "en": "hyperkalemia and fluid overload", "zh": "高钾血症和体液过多"}, {"id": "o3", "en": "hypernatremia and pulmonary fibrosis", "zh": "高钠血症和肺纤维化"}, {"id": "o2", "en": "hypoglycemia and skin breakdown", "zh": "低血糖和皮肤破损"}], "correct": "o1"}],
    note: "MAINT-2026-12-23-FB01-W16-MAINT: s29 Q5 ZH: 液体挑战 → 补液试验 (fluid challenge). No key change.",
  }),
]);
