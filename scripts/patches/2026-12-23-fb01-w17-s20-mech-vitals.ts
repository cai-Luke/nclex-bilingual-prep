// MAINT-2026-12-23-FB01-W17-S20-MECH · s20 mechanical + bow_03 cue (vitals-canonical)
// Preconditions from 2bb4c1662913d3d253f561c26eaa7b8b44862f5b
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "vit_06",
    path: ["rationale"],
    before: {"correct": {"en": "The chart shows decompensated shock. While the heart rate remains extremely high, the mean arterial pressure (MAP) and systolic blood pressure (SBP) have precipitously dropped below critical thresholds (MAP < 65). The body's compensatory mechanisms have failed to maintain blood pressure.", "zh": "图表显示了失代偿性休克。虽然心率仍然极高，但平均动脉压（MAP）和收缩压（SBP）已急剧降至临界阈值以下（MAP < 65）。身体的代偿机制未能维持血压。"}, "byChoice": [{"refId": "A", "en": "Falling MAP alongside extreme tachycardia indicates failed compensation.", "zh": "MAP下降伴随极度心动过速表明代偿失败。"}, {"refId": "C", "en": "Effective compensation would maintain the MAP above 65 mmHg.", "zh": "有效的代偿将维持MAP在65 mmHg以上。"}, {"refId": "D", "en": "A vasovagal response causes bradycardia, not extreme tachycardia.", "zh": "血管迷走神经反应引起心动过缓，而不是极度心动过速。"}, {"refId": "B", "en": "If bleeding resolved, the HR would normalize and BP would stabilize.", "zh": "如果出血停止，HR将恢复正常，血压将稳定。"}]},
    after: {"correct": {"en": "The chart shows decompensated shock. While the heart rate remains extremely high, the mean arterial pressure (MAP) has precipitously dropped below critical thresholds (MAP < 65). The body's compensatory mechanisms have failed to maintain blood pressure.", "zh": "图表显示了失代偿性休克。虽然心率仍然极高，但平均动脉压（MAP）已急剧降至临界阈值以下（MAP < 65）。身体的代偿机制未能维持血压。"}, "byChoice": [{"refId": "A", "en": "Falling MAP alongside extreme tachycardia indicates failed compensation.", "zh": "MAP下降伴随极度心动过速表明代偿失败。"}, {"refId": "C", "en": "Effective compensation would maintain the MAP above 65 mmHg.", "zh": "有效的代偿将维持MAP在65 mmHg以上。"}, {"refId": "D", "en": "A vasovagal response causes bradycardia, not extreme tachycardia.", "zh": "血管迷走神经反应引起心动过缓，而不是极度心动过速。"}, {"refId": "B", "en": "If bleeding resolved, the HR would normalize and BP would stabilize.", "zh": "如果出血停止，HR将恢复正常，血压将稳定。"}]},
    note: "MAINT-2026-12-23-FB01-W17-S20-MECH: s20 Q21: rationale no longer claims an SBP drop; the visual shows HR and MAP only. No key change.",
  }),
]);
