// MAINT-2026-12-25-FB01-S26-LANGUAGE · s26 language group (Q3, Q41, Q9, Q22, Q36, Q47, Q50, Q58) (lab-canonical)
// Preconditions from 1b6bef19c346fb70b35d770e7f41b85a3682b3b8
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gpt_u3_labtrend_2026_06_09_b_fib_creatinine_increase_10",
    path: ["stem", "en"],
    before: "A client receiving IV contrast yesterday has decreasing urine output. Use the renal lab trend in the visual. By how many mg/dL did the creatinine increase from 0 hr to 24 hr? Enter the numeric value to one decimal place.",
    after: "A client who received IV contrast yesterday has decreasing urine output. Use the renal lab trend in the visual. By how many mg/dL did the creatinine increase from 0 hr to 24 hr? Enter the numeric value to one decimal place.",
    note: "M4 Q41 EN only (ZH kept): Astra Pro s26 adjudication (sha ff25364d…) exact wording; key/IDs/order unchanged.",
  }),
]);
