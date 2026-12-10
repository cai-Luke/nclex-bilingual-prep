import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gemini_gap_case_pediatric_croup_02",
    path: ["caseStudy", "questions", {"id": "gemini_gap_case_pediatric_croup_02_q3"}, "dropdowns"],
    before: [{"id": "1", "options": [{"id": "o1", "en": "return of stridor and respiratory distress", "zh": "喉鸣和呼吸困难再次出现"}, {"id": "o2", "en": "prolonged hypotension and bradycardia", "zh": "持续的低血压和心动过缓"}, {"id": "o3", "en": "decreased level of consciousness and pupillary changes", "zh": "意识水平下降和瞳孔改变"}], "correct": "o1"}, {"id": "2", "options": [{"id": "o2", "en": "approximately 12 to 24 hours", "zh": "大约12至24小时"}, {"id": "o3", "en": "up to 3 to 5 days", "zh": "长达3至5天"}, {"id": "o1", "en": "approximately 1 to 2 hours", "zh": "大约1至2小时"}], "correct": "o1"}],
    after: [{"id": "1", "options": [{"id": "o1", "en": "return of stridor and respiratory distress", "zh": "喉鸣和呼吸困难复发"}, {"id": "o2", "en": "prolonged hypotension and bradycardia", "zh": "持续的低血压和心动过缓"}, {"id": "o3", "en": "decreased level of consciousness and pupillary changes", "zh": "意识水平下降和瞳孔改变"}], "correct": "o1"}, {"id": "2", "options": [{"id": "o2", "en": "approximately 12 to 24 hours", "zh": "大约12至24小时"}, {"id": "o3", "en": "up to 3 to 5 days", "zh": "长达3至5天"}, {"id": "o1", "en": "approximately 1 to 2 hours", "zh": "大约1至2小时"}], "correct": "o1"}],
    note: "MAINT-2026-12-10-CSB4A r2 (Neon note): ZH repeated 出现 inside the cloze sentence; now matches byChoice 1 (复发).",
  }),
]);
