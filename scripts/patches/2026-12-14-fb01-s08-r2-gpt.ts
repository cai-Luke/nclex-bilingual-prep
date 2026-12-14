import { runPatch, replaceText } from "../patch-raw";

runPatch([
  replaceText({
    id: "gpt_visual_smoke_2026_06_12_matrix_io_totals_06",
    path: ["visual", "intake", 1, "label"],
    before: "PO ice chips",
    after: "PO water",
    note: "MAINT-2026-12-14-FB01-S08 r2: Workasaurus r2 (s08 row 6): oral water instead of ice chips, so the half-volume ice convention is not in play; totals and keys unchanged",
  }),
  replaceText({
    id: "gpt_visual_smoke_2026_06_12_matrix_io_totals_06",
    path: ["rationale", "byChoice", {"refId": "r1"}, "en"],
    before: "adds the IV fluid and ice chips.",
    after: "adds the IV fluid and oral water.",
    note: "MAINT-2026-12-14-FB01-S08 r2: Workasaurus r2 (s08 row 6): oral water instead of ice chips, so the half-volume ice convention is not in play; totals and keys unchanged",
  }),
  replaceText({
    id: "gpt_visual_smoke_2026_06_12_matrix_io_totals_06",
    path: ["rationale", "byChoice", {"refId": "r1"}, "zh"],
    before: "相加静脉液和冰屑。",
    after: "相加静脉液和口服饮水。",
    note: "MAINT-2026-12-14-FB01-S08 r2: Workasaurus r2 (s08 row 6): oral water instead of ice chips, so the half-volume ice convention is not in play; totals and keys unchanged",
  }),
]);
