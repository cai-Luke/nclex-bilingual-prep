// MAINT-2026-12-20-FB01-W10-DKA · s05 Q6 DKA potassium safety; keys, IDs, order, visual and scorer unchanged
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gpt_u3_labtrend_2026_06_09_b_matrix_dka_potassium_glucose_04",
    path: ["matrix","rows",{"id":"r2"},"en"],
    before: "The potassium trend requires prompt follow-up before continuing insulin unchanged.",
    after: "The potassium trend means insulin should not continue unchanged; it needs to be paused and the low potassium escalated under the applicable DKA protocol or orders.",
    note: "W10 s05 Q6 safety (Luke-approved DKA draft 2026-12-20): K 3.1 mEq/L (= mmol/L; chart unit) during IV insulin; teach pausing insulin, escalating/replacing K under protocol or orders, rechecking, resuming only when K > 3.5 mEq/L (mmol/L) (2024 hyperglycemic crises consensus, doi:10.2337/dci24-0032).",
  }),
  setValue({
    id: "gpt_u3_labtrend_2026_06_09_b_matrix_dka_potassium_glucose_04",
    path: ["matrix","rows",{"id":"r2"},"zh"],
    before: "血钾趋势需要立即跟进，不能不加改变地继续胰岛素。",
    after: "血钾趋势表明不应不加调整地继续胰岛素；应按适用的 DKA 方案或医嘱暂停胰岛素，并上报低血钾。",
    note: "W10 s05 Q6 safety (Luke-approved DKA draft 2026-12-20): K 3.1 mEq/L (= mmol/L; chart unit) during IV insulin; teach pausing insulin, escalating/replacing K under protocol or orders, rechecking, resuming only when K > 3.5 mEq/L (mmol/L) (2024 hyperglycemic crises consensus, doi:10.2337/dci24-0032).",
  }),
  setValue({
    id: "gpt_u3_labtrend_2026_06_09_b_matrix_dka_potassium_glucose_04",
    path: ["matrix","rows",{"id":"r4"},"en"],
    before: "The client may need potassium replacement according to provider orders and ongoing monitoring.",
    after: "The client needs potassium replacement under the DKA protocol or provider orders, with repeat potassium checks, before insulin resumes.",
    note: "W10 s05 Q6 safety (Luke-approved DKA draft 2026-12-20): K 3.1 mEq/L (= mmol/L; chart unit) during IV insulin; teach pausing insulin, escalating/replacing K under protocol or orders, rechecking, resuming only when K > 3.5 mEq/L (mmol/L) (2024 hyperglycemic crises consensus, doi:10.2337/dci24-0032).",
  }),
  setValue({
    id: "gpt_u3_labtrend_2026_06_09_b_matrix_dka_potassium_glucose_04",
    path: ["matrix","rows",{"id":"r4"},"zh"],
    before: "患者可能需要按医嘱补钾并持续监测。",
    after: "患者需要按 DKA 方案或医嘱补钾，并复查血钾，然后才能恢复胰岛素。",
    note: "W10 s05 Q6 safety (Luke-approved DKA draft 2026-12-20): K 3.1 mEq/L (= mmol/L; chart unit) during IV insulin; teach pausing insulin, escalating/replacing K under protocol or orders, rechecking, resuming only when K > 3.5 mEq/L (mmol/L) (2024 hyperglycemic crises consensus, doi:10.2337/dci24-0032).",
  }),
  setValue({
    id: "gpt_u3_labtrend_2026_06_09_b_matrix_dka_potassium_glucose_04",
    path: ["rationale","correct","en"],
    before: "Glucose is improving, but potassium is falling to a low level during insulin therapy. This requires prompt potassium-focused follow-up rather than simply continuing therapy unchanged.",
    after: "Glucose is improving, but potassium has fallen to 3.1 mEq/L during IV insulin. Insulin moves potassium into cells, so continuing it unchanged could worsen hypokalemia and trigger dysrhythmias. Under the applicable DKA protocol or provider orders, insulin is paused, the low potassium is reported, potassium is replaced as ordered, cardiac rhythm is monitored and potassium is rechecked. Insulin resumes only when potassium is above 3.5 mEq/L (3.5 mmol/L) under that plan.",
    note: "W10 s05 Q6 safety (Luke-approved DKA draft 2026-12-20): K 3.1 mEq/L (= mmol/L; chart unit) during IV insulin; teach pausing insulin, escalating/replacing K under protocol or orders, rechecking, resuming only when K > 3.5 mEq/L (mmol/L) (2024 hyperglycemic crises consensus, doi:10.2337/dci24-0032).",
  }),
  setValue({
    id: "gpt_u3_labtrend_2026_06_09_b_matrix_dka_potassium_glucose_04",
    path: ["rationale","correct","zh"],
    before: "血糖在改善，但胰岛素治疗期间血钾降至偏低水平。这需要立即针对血钾进行跟进，而不是简单地不变继续治疗。",
    after: "血糖在改善，但静脉胰岛素治疗期间血钾已降至 3.1 mEq/L。胰岛素会促使钾进入细胞内，因此不加调整地继续使用可能加重低钾血症并诱发心律失常。应按适用的 DKA 方案或医嘱暂停胰岛素、上报低血钾、按医嘱补钾、监测心律并复查血钾。只有在血钾高于 3.5 mEq/L（即 3.5 mmol/L）后，才按该方案恢复胰岛素。",
    note: "W10 s05 Q6 safety (Luke-approved DKA draft 2026-12-20): K 3.1 mEq/L (= mmol/L; chart unit) during IV insulin; teach pausing insulin, escalating/replacing K under protocol or orders, rechecking, resuming only when K > 3.5 mEq/L (mmol/L) (2024 hyperglycemic crises consensus, doi:10.2337/dci24-0032).",
  }),
  setValue({
    id: "gpt_u3_labtrend_2026_06_09_b_matrix_dka_potassium_glucose_04",
    path: ["rationale","byChoice",{"refId":"r2"},"en"],
    before: "Potassium is falling during insulin therapy and has reached a low value, requiring follow-up.",
    after: "Potassium fell from 4.6 to 3.1 mEq/L during insulin therapy. Below 3.5 mEq/L, insulin is paused and the result escalated under the DKA protocol or orders rather than continued unchanged.",
    note: "W10 s05 Q6 safety (Luke-approved DKA draft 2026-12-20): K 3.1 mEq/L (= mmol/L; chart unit) during IV insulin; teach pausing insulin, escalating/replacing K under protocol or orders, rechecking, resuming only when K > 3.5 mEq/L (mmol/L) (2024 hyperglycemic crises consensus, doi:10.2337/dci24-0032).",
  }),
  setValue({
    id: "gpt_u3_labtrend_2026_06_09_b_matrix_dka_potassium_glucose_04",
    path: ["rationale","byChoice",{"refId":"r2"},"zh"],
    before: "胰岛素治疗期间血钾下降并已达到低值，需要跟进。",
    after: "胰岛素治疗期间血钾从 4.6 降至 3.1 mEq/L。血钾低于 3.5 mEq/L 时，应按 DKA 方案或医嘱暂停胰岛素并上报结果，而不是不加调整地继续使用。",
    note: "W10 s05 Q6 safety (Luke-approved DKA draft 2026-12-20): K 3.1 mEq/L (= mmol/L; chart unit) during IV insulin; teach pausing insulin, escalating/replacing K under protocol or orders, rechecking, resuming only when K > 3.5 mEq/L (mmol/L) (2024 hyperglycemic crises consensus, doi:10.2337/dci24-0032).",
  }),
  setValue({
    id: "gpt_u3_labtrend_2026_06_09_b_matrix_dka_potassium_glucose_04",
    path: ["rationale","byChoice",{"refId":"r4"},"en"],
    before: "Potassium replacement and monitoring are expected considerations when potassium falls during DKA therapy.",
    after: "Potassium is replaced as the DKA protocol or provider orders direct, with cardiac monitoring and repeat potassium checks; insulin resumes only once potassium is above 3.5 mEq/L.",
    note: "W10 s05 Q6 safety (Luke-approved DKA draft 2026-12-20): K 3.1 mEq/L (= mmol/L; chart unit) during IV insulin; teach pausing insulin, escalating/replacing K under protocol or orders, rechecking, resuming only when K > 3.5 mEq/L (mmol/L) (2024 hyperglycemic crises consensus, doi:10.2337/dci24-0032).",
  }),
  setValue({
    id: "gpt_u3_labtrend_2026_06_09_b_matrix_dka_potassium_glucose_04",
    path: ["rationale","byChoice",{"refId":"r4"},"zh"],
    before: "DKA 治疗期间血钾下降时，补钾和监测是预期需要考虑的措施。",
    after: "应按 DKA 方案或医嘱补钾，同时监测心律并复查血钾；只有在血钾高于 3.5 mEq/L 后才恢复胰岛素。",
    note: "W10 s05 Q6 safety (Luke-approved DKA draft 2026-12-20): K 3.1 mEq/L (= mmol/L; chart unit) during IV insulin; teach pausing insulin, escalating/replacing K under protocol or orders, rechecking, resuming only when K > 3.5 mEq/L (mmol/L) (2024 hyperglycemic crises consensus, doi:10.2337/dci24-0032).",
  }),
]);
