// MAINT-2026-12-24-FB01-W18-S21-SAFETY · #200 r2 single-field fix (visual-canonical)
// Preconditions from f8d4d2840113514bebecc91322db854eeabd67ec
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "ekg_b3_mc_02",
    path: ["rationale", "byChoice", {"refId": "A"}, "zh"],
    before: "本次给药不符合题述暂缓给药标准，并可能进一步减慢房室传导。",
    after: "患者的 PR 间期已超过本院规定的界值，此时仍给予美托洛尔会违反暂缓给药规定，并可能进一步减慢房室传导。",
    note: "s21 Q7 r2 (GPT Pro exact-head RETURN on #200 at f8d4d284, PR200-PRO-RETURN.md sha ee8887c8): A feedback ZH only, reviewer text verbatim. EN, option C ZH and all other fields unchanged.",
  }),
]);
