import { runPatch, replaceText, setValue } from "../patch-raw";

runPatch([
  replaceText({
    id: "gpt_canonical_mc_sterile_field_048",
    path: ["glossary", 2, "termZh"],
    before: "防腐消毒剂",
    after: "消毒剂",
    note: "MAINT-2026-12-13-FB01-GAGENT: antiseptic = 消毒; matches the item's own 消毒液",
  }),
  replaceText({
    id: "gpt_format10c_ect_continuation_maintenance_plan",
    path: ["stem", "zh"],
    before: "有效的急性指数 ECT 疗程后",
    after: "有效的急性期首轮 ECT 疗程后",
    note: "MAINT-2026-12-13-FB01-GAGENT: s06 #19 index course ≠ 指数",
  }),
  replaceText({
    id: "gpt_format10c_ect_continuation_maintenance_plan",
    path: ["rationale", "byChoice", {"refId": "1:o2"}, "zh"],
    before: "急性指数疗程已结束",
    after: "急性期首轮疗程已结束",
    note: "MAINT-2026-12-13-FB01-GAGENT: s06 #19",
  }),
  replaceText({
    id: "gpt_format10c_ect_continuation_maintenance_plan",
    path: ["rationale", "byChoice", {"refId": "3:o2"}, "zh"],
    before: "原指数疗程同意",
    after: "原首轮疗程的同意书",
    note: "MAINT-2026-12-13-FB01-GAGENT: s06 #19",
  }),
  replaceText({
    id: "gpt_format10c_ect_continuation_maintenance_plan",
    path: ["glossary", 0, "termZh"],
    before: "指数 ECT 疗程",
    after: "首轮 ECT 疗程",
    note: "MAINT-2026-12-13-FB01-GAGENT: s06 #19",
  }),
  replaceText({
    id: "gpt_format10c_ect_continuation_maintenance_plan",
    path: ["dropdowns", 0, "options", {"id": "o2"}, "zh"],
    before: "急性指数疗程",
    after: "急性期首轮疗程",
    note: "MAINT-2026-12-13-FB01-GAGENT: s06 #19",
  }),
  replaceText({
    id: "gpt_format10c_ect_continuation_maintenance_plan",
    path: ["dropdowns", 2, "options", {"id": "o2"}, "zh"],
    before: "原始指数疗程",
    after: "原始首轮疗程",
    note: "MAINT-2026-12-13-FB01-GAGENT: s06 #19",
  }),
  setValue({
    id: "gpt_u6_matrix_cloze_2026_06_09_matrix_vancomycin_monitoring_01",
    path: ["topic"],
    before: "Dosage Calculations",
    after: "Medication Safety & Admin",
    note: "MAINT-2026-12-13-FB01-GAGENT: s06 #7 topic (no calculation)",
  }),
]);
