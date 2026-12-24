// MAINT-2026-12-24-FB01-S22-ECG · claude/fb01-s22-ecg-q12-q42 (visual-canonical)
// Preconditions from 2623a5c
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "ekg_b3_mc_09",
    path: ["visual"],
    before: {"kind": "rhythm_strip", "rhythm": "avb_3", "rateBpm": 32, "durationSec": 6, "seed": 309, "calibrationPulse": true, "caption": {"en": "Complete heart block at 32 bpm requiring pacing", "zh": "心率为32次/分、需要起搏的完全性心脏传导阻滞"}},
    after: undefined,
    note: "S22 Q12: remove rhythm strip; caption \"requiring pacing\" named the keyed treatment (Pro preferred change)",
  }),
  setValue({
    id: "ekg_b4_sata_09",
    path: ["visual"],
    before: {"kind": "rhythm_strip", "rhythm": "asystole", "rateBpm": 0, "durationSec": 6, "seed": 409, "calibrationPulse": true, "caption": {"en": "Cardiac arrest with asystole baseline", "zh": "伴心室停搏基线的心脏骤停"}},
    after: undefined,
    note: "S22 Q42: remove rhythm strip; stem already gives apparent asystole and the strip is dispensable for the management task (Pro: remove if text-only)",
  }),
]);
