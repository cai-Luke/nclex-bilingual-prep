import { runPatch, replaceText, setValue } from "../patch-raw";

runPatch([
  replaceText({
    id: "claude_a_matrix_neonatal_assessment_46",
    path: ["glossary", 1, "termZh"],
    before: "颅缝重叠（产瘤塑形）",
    after: "颅骨塑形（颅缝重叠）",
    note: "MAINT-2026-12-13-FB01-GAGENT: bench G5 产瘤 = caput succedaneum, not molding",
  }),
  setValue({
    id: "opus_bcc_rehab_2026_06_10_04",
    path: ["topic"],
    before: "Sleep & Rest",
    after: "Nutritional & Fluid Support",
    note: "MAINT-2026-12-13-FB01-GAGENT: s06 #1 topic",
  }),
]);
