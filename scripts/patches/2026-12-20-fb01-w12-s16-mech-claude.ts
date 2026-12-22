// MAINT-2026-12-20-FB01-W12-S16-MECH · fb01-w12-gagent-s16
// Preconditions from d1ca1df8e0b80603e5172ca3b1e162d63cb5c542, re-verified identical at a88ec8f9f640bd67da10c3b03f0b4c0de16354a9
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "claude_moc_deleg_uap_hl_01",
    path: ["highlight", "segments", { id: "s4" }, "en"],
    before: "Reposition the client every 2 hours and apply prescribed lotion.",
    after: "Reposition the client every 2 hours and apply non-medicated moisturizing lotion.",
    note: "s16 Q42 M2. The keyed UAP task must not be a prescribed (medicated) topical. Key s1-s4 unchanged.",
  }),
  setValue({
    id: "claude_moc_deleg_uap_hl_01",
    path: ["highlight", "segments", { id: "s4" }, "zh"],
    before: "每2小时为患者翻身并涂抹医嘱规定的润肤露。",
    after: "每2小时为患者翻身并涂抹非药用保湿润肤露。",
    note: "s16 Q42 M2. ZH matches the non-medicated EN wording.",
  }),
]);
