// MAINT-2026-12-24-FB01-W18-S21-CUES · #203 r2 Q55/Q8 feedback fixes (gemini-canonical)
// Preconditions from 70e2cc6f84dd4153d178f32576378fa6f99d706a
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gemini_jun05_b_cloze_dysphagia_19",
    path: ["rationale", "byChoice", {"refId": "1"}, "zh"],
    before: "完全直立坐姿是利用重力引导食物安全通过喉部的最佳姿势。",
    after: "按该患者的进食计划，完全坐直有助于食物在重力作用下经咽部进入食管，减少误入气道的风险。",
    note: "s21 Q8 r2 (GPT Pro exact-head RETURN on #203 at 70e2cc6f, sha b0a4da8e): D1 feedback ZH only (通过喉部 ambiguity), reviewer text verbatim. EN, options and scoring unchanged.",
  }),
]);
