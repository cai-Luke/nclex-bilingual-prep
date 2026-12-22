// MAINT-2026-12-20-FB01-W12-S16-MECH · fb01-w12-gagent-s16
// Preconditions from d1ca1df8e0b80603e5172ca3b1e162d63cb5c542, re-verified identical at a88ec8f9f640bd67da10c3b03f0b4c0de16354a9
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gemini_b8_10",
    path: ["stem", "zh"],
    before: "哪种行为最符合虚构型（表演型）人格障碍患者的特征？",
    after: "哪种行为最符合表演型人格障碍患者的特征？",
    note: "s16 Q15 M1. Remove 虚构型 (factitious/fictitious); histrionic is 表演型, as the glossary uses.",
  }),
  setValue({
    id: "gemini_b8_10",
    path: ["options", { id: "C" }, "zh"],
    before: "表现出一种脱离社会模式的特征",
    after: "表现出脱离社会关系的模式",
    note: "s16 Q15 M1. Match EN \"a pattern of detachment from social relationships\".",
  }),
]);
