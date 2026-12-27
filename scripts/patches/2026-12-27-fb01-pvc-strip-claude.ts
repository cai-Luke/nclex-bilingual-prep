// MAINT-2026-12-27-FB01-PVC-STRIP · PVC strip redraw (s26 Q40) and refeeding strip (claude-canonical)
// Preconditions from 604054b50c32ad17529adc5f7d6183faaca1160a
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "opus26_case_refeeding_syndrome_01",
    path: ["caseStudy", "questions", {"id": "opus26_case_refeeding_syndrome_01_q3"}, "visual"],
    before: {"kind": "rhythm_strip", "rhythm": "pvc", "rateBpm": 64, "durationSec": 6, "seed": 401, "calibrationPulse": true, "prSec": 0.16, "qrsSec": 0.08, "qtSec": 0.48, "caption": {"en": "Lead II telemetry strip at Stage 2", "zh": "阶段2 II导联心律条"}},
    after: {"kind": "rhythm_strip", "rhythm": "pvc", "rateBpm": 64, "durationSec": 6, "seed": 401, "calibrationPulse": true, "prSec": 0.16, "qrsSec": 0.08, "qtSec": 0.48, "caption": {"en": "Lead II telemetry strip at Stage 2", "zh": "阶段2 II导联心律条"}, "ectopicCount": 2},
    note: "Held item s26 Q40 (#9), Luke 2026-12-27: the U6 renderer fix also corrects this strip; ectopicCount 2 so the drawn strip matches the item's \"new PVCs\". Visual spec only; no text change.",
  }),
]);
