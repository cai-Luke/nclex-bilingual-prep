// MAINT-2026-12-24-FB01-W19-S22-MECH · s22 mechanical B1-B7 (gemini-canonical)
// Preconditions from 530422caaa93377570ffecce8b48a39f0f123e88
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gemini_c10_05",
    path: ["dropdowns", {"id": "1"}, "options", {"id": "o2"}, "zh"],
    before: "趋势伦伯卧位（头低脚高位）",
    after: "特伦德伦堡卧位（头低脚高位）",
    note: "s22 Q25: standard ZH term for Trendelenburg (matches existing bank usage 特伦德伦堡卧位). Option ID and key unchanged.",
  }),
  setValue({
    id: "gemini_c7_01",
    path: ["topic"],
    before: "Cardiovascular & Endocrine Medications",
    after: "Psychotropic Medications",
    note: "s22 Q56: topic-only move within Pharmacological and Parenteral Therapies (lithium); no content change.",
  }),
]);
