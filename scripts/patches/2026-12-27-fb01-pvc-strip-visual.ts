// MAINT-2026-12-27-FB01-PVC-STRIP · PVC strip redraw (s26 Q40) and refeeding strip (visual-canonical)
// Preconditions from 604054b50c32ad17529adc5f7d6183faaca1160a
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "ekg_b4_mc_02",
    path: ["visual"],
    before: {"kind": "rhythm_strip", "rhythm": "pvc", "rateBpm": 70, "durationSec": 6, "seed": 402, "calibrationPulse": true, "caption": {"en": "ECG indicating multiple premature ventricular complexes", "zh": "心电图显示多个室性期前收缩"}},
    after: {"kind": "rhythm_strip", "rhythm": "pvc", "rateBpm": 70, "durationSec": 6, "seed": 402, "calibrationPulse": true, "caption": {"en": "Lead II telemetry strip", "zh": "II导联遥测心律条"}, "ectopicCount": 2},
    note: "Held item s26 Q40 (#9), Luke 2026-12-27: new strip with clearly early PVCs, PVC name removed from stem and caption so the strip must be read, key stays potassium. ectopicCount 2 (two isolated PVCs in 6 s, each premature with a compensatory pause); caption neutralized. New wording by Claude; needs non-Claude review.",
  }),
  setValue({
    id: "ekg_b4_mc_02",
    path: ["stem"],
    before: {"en": "A client's monitor demonstrates frequent premature ventricular contractions (PVCs) at a rate of 6 per minute. Which laboratory value should the nurse review as a clinical priority to identify a common reversible metabolic trigger for this arrhythmia?", "zh": "患者的监护仪显示频繁的室性期前收缩（室早/PVC），频率为每分钟6次。护士应优先查看哪项实验室检查值，以识别引起此心律失常的常见可逆性代谢诱因？"},
    after: {"en": "A client's telemetry shows the rhythm in the strip. Which laboratory value should the nurse review first to identify a common reversible trigger for this rhythm change?", "zh": "患者的遥测监护显示如图所示的心律。护士应首先查看哪项实验室检查值，以识别引起此心律变化的常见可逆诱因？"},
    note: "Held item s26 Q40 (#9), Luke 2026-12-27: new strip with clearly early PVCs, PVC name removed from stem and caption so the strip must be read, key stays potassium. stem no longer names PVCs or their frequency. New wording by Claude; needs non-Claude review.",
  }),
  setValue({
    id: "ekg_b4_mc_02",
    path: ["rationale", "correct"],
    before: {"en": "Hypokalemia (low potassium) and hypomagnesemia (low magnesium) are common metabolic causes of ventricular irritability and ectopy, presenting as frequent PVCs, which can progress to ventricular tachycardia or fibrillation. Checking the serum potassium level is a priority nursing action when frequent PVCs are observed.", "zh": "低钾血症（低钾）和低镁血症（低镁）是导致心室易激惹和异位搏动的常见代谢性原因，表现为频繁的室早（PVC），并可能进展为室性心动过速或室颤。当观察到频繁的室早时，查看血清钾水平是首要的护理措施。"},
    after: {"en": "The strip shows sinus rhythm interrupted by two early, wide, bizarre QRS complexes with no preceding P wave, each followed by a compensatory pause: premature ventricular contractions (PVCs). Hypokalemia and hypomagnesemia are common reversible metabolic causes of ventricular irritability, and frequent PVCs can progress to ventricular tachycardia or fibrillation. Reviewing the serum potassium level is the priority.", "zh": "心律条显示窦性心律中出现两个提前、宽大畸形、前面没有P波的QRS波群，每个之后都有代偿间歇，即室性期前收缩（室早/PVC）。低钾血症和低镁血症是导致心室易激惹的常见可逆性代谢原因，频繁的室早可能进展为室性心动过速或室颤。因此应优先查看血清钾水平。"},
    note: "Held item s26 Q40 (#9), Luke 2026-12-27: new strip with clearly early PVCs, PVC name removed from stem and caption so the strip must be read, key stays potassium. rationale now describes what the strip shows. New wording by Claude; needs non-Claude review.",
  }),
  setValue({
    id: "ekg_b4_mc_02",
    path: ["testTakingStrategy"],
    before: {"en": "Recall which electrolytes are critical for myocardial electrical stability. Potassium and magnesium are the primary regulators of cardiac conduction and ventricular irritability. Select potassium as it is the most direct cause of PVCs listed.", "zh": "回忆哪些电解质对心肌电生理稳定性至关重要。钾和镁是心脏传导和心室易激惹的主要调节者。选择钾，因为它是所列选项中室早最直接的原因。"},
    after: {"en": "First read the strip: early, wide QRS complexes with no P wave and a pause afterward are PVCs. Then recall which electrolyte most directly affects ventricular irritability: potassium.", "zh": "先读心律条：提前出现、宽大、前无P波且随后有间歇的QRS波群是室早。然后回想哪种电解质最直接影响心室易激惹：钾。"},
    note: "Held item s26 Q40 (#9), Luke 2026-12-27: new strip with clearly early PVCs, PVC name removed from stem and caption so the strip must be read, key stays potassium. strategy now requires reading the strip. New wording by Claude; needs non-Claude review.",
  }),
]);
