// MAINT-2026-12-18-FB01-W9-MECH · preconditions from 8d2f0ba7ee3de7c17ca7274add3f7325f4e0962a
// Claude-triaged mechanical fixes from Clanker runs fb01-w9-gagent-s13 and fb01-w9-gptdot-s04. No key changes.
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "vit_03",
    path: ["rationale", "correct", "en"],
    before: "The chart shows a classic pattern of internal bleeding/hemorrhage: the heart rate is steadily rising while the blood pressure (SBP and MAP) is progressively falling. Even with a dry dressing, these trends strongly suggest internal postoperative hemorrhage, which is a medical emergency requiring immediate provider notification.",
    after: "The chart shows a classic pattern of internal bleeding/hemorrhage: the heart rate is steadily rising while the mean arterial pressure (MAP) is progressively falling. Even with a dry dressing, these trends strongly suggest internal postoperative hemorrhage, which is a medical emergency requiring immediate provider notification.",
    note: "s13: chart shows HR and MAP only; no SBP series.",
  }),
  setValue({
    id: "vit_03",
    path: ["rationale", "correct", "zh"],
    before: "图表显示了内出血/出血的经典模式：心率稳步上升，而血压（SBP和MAP）逐渐下降。即使敷料干燥，这些趋势也强烈提示术后内出血，这是一种需要立即通知医生的医疗紧急情况。",
    after: "图表显示了内出血/出血的经典模式：心率稳步上升，而平均动脉压（MAP）逐渐下降。即使敷料干燥，这些趋势也强烈提示术后内出血，这是一种需要立即通知医生的医疗紧急情况。",
    note: "s13: chart shows HR and MAP only.",
  }),
]);
