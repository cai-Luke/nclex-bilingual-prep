import { runPatch, replaceText, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "trad_pa_09",
    path: ["topic"],
    before: "Cardiovascular Disorders",
    after: "Respiratory & Infectious Disorders",
    note: "MAINT-2026-12-13-FB01-S07: s07 #8: tension pneumothorax",
  }),
  replaceText({
    id: "trad_pa_09",
    path: ["rationale", "byChoice", {"refId": "A"}, "zh"],
    before: "简单气胸 and 张力性气胸",
    after: "简单气胸和张力性气胸",
    note: "MAINT-2026-12-13-FB01-S07: s07 #9: untranslated 'and'",
  }),
  setValue({
    id: "gemini_d8_06",
    path: ["category"],
    before: "Reduction of Risk Potential",
    after: "Physiological Adaptation",
    note: "MAINT-2026-12-13-FB01-S07: s07 #10: recognizing pulmonary embolism; no licensed RRP topic fits",
  }),
  setValue({
    id: "gemini_d8_06",
    path: ["topic"],
    before: "Procedural Complications & Dialysis",
    after: "Respiratory & Infectious Disorders",
    note: "MAINT-2026-12-13-FB01-S07: s07 #10: pulmonary embolism, not procedural complications or dialysis",
  }),
]);
