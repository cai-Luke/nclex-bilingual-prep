import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "vit_05",
    path: ["category"],
    before: "Reduction of Risk Potential",
    after: "Physiological Adaptation",
    note: "MAINT-2026-12-13-FB01-S07: s07 #7: TBI with Cushing's triad; no licensed RRP topic fits",
  }),
  setValue({
    id: "vit_05",
    path: ["topic"],
    before: "Skin & Wound Care",
    after: "Endocrine & Neurological Disorders",
    note: "MAINT-2026-12-13-FB01-S07: s07 #7: TBI with Cushing's triad, not skin and wound care",
  }),
]);
