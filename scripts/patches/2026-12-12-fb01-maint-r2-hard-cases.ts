import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "case_dka_01",
    path: ["caseStudy", "questions", {"id": "case_dka_01_q1"}, "rationale", "correct"],
    before: {"en": "Kussmaul respirations and fruity breath are classic compensatory mechanisms for metabolic acidosis in DKA. High urine specific gravity occurs due to osmotic diuresis and dehydration.", "zh": "库斯莫尔呼吸和烂苹果味呼吸是 DKA 代谢性酸中毒的经典代偿机制。由于渗透性利尿和脱水，会出现尿比重升高。"},
    after: {"en": "Kussmaul respirations are the respiratory compensation for metabolic acidosis in DKA, and a fruity breath odor comes from acetone produced by ketosis. High urine specific gravity occurs due to osmotic diuresis and dehydration.", "zh": "库斯莫尔呼吸是 DKA 代谢性酸中毒的呼吸代偿；烂苹果味呼吸则来自酮症产生的丙酮。由于渗透性利尿和脱水，会出现尿比重升高。"},
    note: "MAINT-2026-12-12-FB01-MAINT r2 case_dka_01 P1 (Sol + GPT): fruity breath is acetone from ketosis, not a compensatory mechanism. Matrix key unchanged.",
  }),
]);
