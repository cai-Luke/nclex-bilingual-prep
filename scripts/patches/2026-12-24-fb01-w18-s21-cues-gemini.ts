// MAINT-2026-12-24-FB01-W18-S21-CUES · fb01-w18-claude-s21 Pro-adjudicated cue repairs with exact text (gemini-canonical)
// Preconditions from f8c984ce1b428954b8f8800c1be004d8efb3e56d
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gemini_jun05_b_cloze_dysphagia_19",
    path: ["dropdowns", {"id": "2"}, "options", {"id": "o1"}, "zh"],
    before: "收下颌（下巴触胸）",
    after: "收下颌",
    note: "s21 Q8 REPAIR (Workasaurus s21 independent adjudication 2026-12-23 (sha 6ad8bad2), C4 ZH only): 下巴触胸 added mandatory chin-to-chest contact; use 收下颌. Item redesign (C4) not attempted. Key unchanged.",
  }),
]);
