// MAINT-2026-12-24-FB01-S21-Q8-D1 · claude/fb01-s21-q8-d1 (gemini-canonical)
// Preconditions from 2623a5c
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gemini_jun05_b_cloze_dysphagia_19",
    path: ["rationale", "byChoice", {"refId": "1"}, "en"],
    before: "Sitting fully upright is the optimal posture to allow gravity to guide food safely past the larynx.",
    after: "Sitting fully upright as planned may reduce this client’s risk of aspiration. During a normal swallow, the larynx closes to protect the airway as food passes through the pharynx into the esophagus.",
    note: "s21 Q8 D1 feedback (Pro s22 adjudication 69332f34, separate s21 follow-up); keys and fingerprint unchanged",
  }),
  setValue({
    id: "gemini_jun05_b_cloze_dysphagia_19",
    path: ["rationale", "byChoice", {"refId": "1"}, "zh"],
    before: "按该患者的进食计划，完全坐直有助于食物在重力作用下经咽部进入食管，减少误入气道的风险。",
    after: "按计划完全坐直可能降低该患者的误吸风险。正常吞咽时，喉部闭合以保护气道，食物经咽部进入食管。",
    note: "s21 Q8 D1 feedback (Pro s22 adjudication 69332f34, separate s21 follow-up); keys and fingerprint unchanged",
  }),
]);
