// MAINT-2026-12-22-FB01-W14-S18-MECH · fb01-w14-gagent-s18 (gpt-canonical)
// Preconditions from a8211731116f7e828a52f90aafa991f63e308130
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gpt_balance2_2026_07_15_bt_confidentiality_hipaa_03",
    path: ["stem", "zh"],
    before: "一名护士在私人社交媒体群组中发帖：“你们绝对想不到今天 812 房那名 19 岁创伤患者的情况”，并附上显示患者独特纹身的照片，但没有显示脸部或姓名。一名同事举报了该帖子。完成蝴蝶结图。",
    after: "一名护士在私人社交媒体群组中发帖：“你们绝对想不到今天 812 房那名 19 岁创伤患者的情况”，并附上入院日期和一张显示患者独特纹身的照片，但没有显示脸部或姓名。一名同事举报了该帖子。完成蝴蝶结图。",
    note: "s18 Q15 M1 zh_defect: ZH stem omitted EN \"includes the admission date\", an identifier the c1 feedback relies on (年龄、房号、日期…).",
  }),
  setValue({
    id: "gpt_balance6b_2026_07_16_bt_procedural_complications_dialysis_14_r2",
    path: ["bowtie", "parameters", "tokens", {"id": "q14_p05"}, "en"],
    before: "A fixed antibiotic duration chosen by the learner",
    after: "A fixed antibiotic duration chosen by the client",
    note: "s18 Q39 M3 english_friction: \"chosen by the learner\" / 由答题者 is meta-exam wording; the scenario actor is the client, as the a05 feedback already says. Distractor role and key unchanged.",
  }),
  setValue({
    id: "gpt_balance6b_2026_07_16_bt_procedural_complications_dialysis_14_r2",
    path: ["bowtie", "parameters", "tokens", {"id": "q14_p05"}, "zh"],
    before: "由答题者选择的固定抗生素疗程",
    after: "由患者自行选择的固定抗生素疗程",
    note: "s18 Q39 M3 english_friction: \"chosen by the learner\" / 由答题者 is meta-exam wording; the scenario actor is the client, as the a05 feedback already says. Distractor role and key unchanged.",
  }),
  setValue({
    id: "gpt_gap_2026_06_12_nonmcq_balanced_b_fib_pressure_area_trend_06",
    path: ["topic"],
    before: "Sleep & Rest",
    after: "Skin & Wound Care",
    note: "s18 Q48 M4 topic_mismatch: a sacral pressure-injury area calculation is not Sleep & Rest. Skin & Wound Care is licensed for Basic Care and Comfort (SHARED_TOPIC_CATEGORY); category unchanged.",
  }),
]);
