// MAINT-2026-12-24-FB01-W20-S24-MECH · s24 mechanical r2 (Q52 removed) (gpt-canonical)
// Preconditions from 49e3d10beb5b77719345be1f41ca416fc0590583
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gpt_u6_matrix_cloze_2026_06_09_matrix_shift_report_priority_14",
    path: ["stem", "en"],
    before: "The nurse receives shift report for four clients. For each finding, select whether the nurse should assess the client immediately or whether the finding can be addressed after immediate priorities.",
    after: "The nurse receives shift report for five clients. For each finding, select whether the nurse should assess the client immediately or whether the finding can be addressed after immediate priorities.",
    note: "s24 Q30: stem said four clients; the matrix lists five. Keys unchanged. (Pro ACCEPT r1)",
  }),
  setValue({
    id: "gpt_u6_matrix_cloze_2026_06_09_matrix_shift_report_priority_14",
    path: ["stem", "zh"],
    before: "护士接班时收到四名患者的交班信息。请判断每项发现是需要立即评估，还是可在处理紧急优先事项后再处理。",
    after: "护士接班时收到五名患者的交班信息。请判断每项发现是需要立即评估，还是可在处理紧急优先事项后再处理。",
    note: "s24 Q30: stem said four clients; the matrix lists five. Keys unchanged. (Pro ACCEPT r1)",
  }),
]);
