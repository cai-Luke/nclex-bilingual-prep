import { runPatch, replaceText, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "trad_batchD_16",
    path: ["topic"],
    before: "Maternal-Newborn Care & Teaching",
    after: "Laboratory & Diagnostic Tests",
    note: "MAINT-2026-12-14-FB01-S08: s08 #1: CKD laboratory findings, not maternal-newborn",
  }),
  setValue({
    id: "gemini_d5_06",
    path: ["topic"],
    before: "Legal & Ethical Principles",
    after: "Discharge Planning & Handoff",
    note: "MAINT-2026-12-14-FB01-S08: s08 #8: insulin discharge teaching and home-health referral",
  }),
  replaceText({
    id: "gemini_backfill_or_cardio_01",
    path: ["rationale", "byChoice", {"refId": "A"}, "zh"],
    before: "急救代码团队",
    after: "急救团队",
    note: "MAINT-2026-12-14-FB01-S08: s08 #4 sweep: \"code team\" is 急救团队, not 代码",
  }),
]);
