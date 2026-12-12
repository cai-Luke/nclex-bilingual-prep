import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "case_preeclampsia_magnesium_01",
    path: ["caseStudy", "questions", {"id": "preeclampsia_severe_features_sata"}, "rationale", "correct"],
    before: {"en": "Severe-range blood pressure, persistent neurologic symptoms, thrombocytopenia, and liver involvement with right upper-quadrant pain are severe features. Proteinuria supports preeclampsia but is not itself a severe feature, and the fetal tracing described is reassuring.", "zh": "重度范围血压、持续神经系统症状、血小板减少，以及伴右上腹痛的肝脏受累均为重度特征。尿蛋白支持子痫前期，但本身不是重度特征；所描述的胎心监护较为 reassuring。"},
    after: {"en": "Severe-range blood pressure, persistent neurologic symptoms, thrombocytopenia, and liver involvement with right upper-quadrant pain are severe features. Proteinuria supports preeclampsia but is not itself a severe feature, and the fetal tracing described is reassuring.", "zh": "重度范围血压、持续神经系统症状、血小板减少，以及伴右上腹痛的肝脏受累均为重度特征。尿蛋白支持子痫前期，但本身不是重度特征；所描述的胎心监护令人放心。"},
    note: "MAINT-2026-12-12-FB01-MAINT ZH: untranslated 'reassuring' (FB01 Instinct sweep c4).",
  }),
  setValue({
    id: "case_dka_01",
    path: ["caseStudy", "questions", {"id": "case_dka_01_q1"}, "rationale", "correct"],
    before: {"en": "Kussmaul respirations and fruity breath are classic compensatory mechanisms for metabolic acidosis in DKA. High urine specific gravity occurs due to osmotic diuresis and dehydration.", "zh": "库斯莫尔呼吸和烂苹果味呼吸是 DKA 代谢性酸中毒的经典代偿机制。由于渗透性利尿 and 脱水，会出现尿比重升高。"},
    after: {"en": "Kussmaul respirations and fruity breath are classic compensatory mechanisms for metabolic acidosis in DKA. High urine specific gravity occurs due to osmotic diuresis and dehydration.", "zh": "库斯莫尔呼吸和烂苹果味呼吸是 DKA 代谢性酸中毒的经典代偿机制。由于渗透性利尿和脱水，会出现尿比重升高。"},
    note: "MAINT-2026-12-12-FB01-MAINT ZH: untranslated 'and' (FB01 Instinct sweep c5).",
  }),
  setValue({
    id: "cs_ngn_006_tbi",
    path: ["caseStudy", "questions", {"id": "q6_2"}, "rationale", "correct"],
    before: {"en": "Cushing's Triad is a medical emergency indicating late-stage ICP and imminent herniation.", "zh": "柯兴氏三联征是一种医疗紧急情况，提示颅内压晚期 and 即将发生的脑疝。"},
    after: {"en": "Cushing's Triad is a medical emergency indicating late-stage ICP and imminent herniation.", "zh": "柯兴氏三联征是一种医疗紧急情况，提示颅内压增高晚期及即将发生的脑疝。"},
    note: "MAINT-2026-12-12-FB01-MAINT ZH: untranslated 'and' and awkward phrasing, sentence rewritten (FB01 Instinct sweep c5).",
  }),
]);
