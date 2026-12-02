import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    "id": "gpt_format10b_rapid_shallow_breathing_index",
    "path": [
      "rationale",
      "byChoice",
      0,
      "zh"
    ],
    "before": "300 mL = 0.300 L。RSBI = 24 ÷ 0.300 = 80 breaths/min/L。AARC 指南将 RSBI 定义为呼吸频率除以升为单位的潮气量，并建议不应要求把它作为判断自主呼吸试验准备度的唯一依据。",
    "after": "300 mL = 0.300 L。浅快呼吸指数（RSBI）= 24 ÷ 0.300 = 80 breaths/min/L。AARC 指南将该指数定义为呼吸频率除以潮气量（以升计），并建议不应将其作为判断患者能否进行自主呼吸试验的唯一依据。"
  }),
  setValue({
    "id": "gpt_format10b_rapid_shallow_breathing_index",
    "path": [
      "rationale",
      "correct",
      "zh"
    ],
    "before": "300 mL = 0.300 L。RSBI = 24 ÷ 0.300 = 80 breaths/min/L。AARC 指南将 RSBI 定义为呼吸频率除以升为单位的潮气量，并建议不应要求把它作为判断自主呼吸试验准备度的唯一依据。",
    "after": "300 mL = 0.300 L。浅快呼吸指数（RSBI）= 24 ÷ 0.300 = 80 breaths/min/L。AARC 指南将该指数定义为呼吸频率除以潮气量（以升计），并建议不应将其作为判断患者能否进行自主呼吸试验的唯一依据。"
  }),
  setValue({
    "id": "gpt_format10b_rapid_shallow_breathing_index",
    "path": [
      "stem",
      "zh"
    ],
    "before": "在一次自主呼吸评估中，呼吸频率为 24 次/分，潮气量为 300 mL。使用公式：RSBI = 呼吸频率 ÷ 以升为单位的潮气量。先把潮气量换算为升，再计算 breaths/min/L，并四舍五入至最接近的整数。",
    "after": "自主呼吸评估时，患者的呼吸频率为 24 次/分，潮气量为 300 mL。浅快呼吸指数（RSBI）= 呼吸频率 ÷ 潮气量（以升计）。请先将潮气量换算为升，再计算该指数，以次/分/升（breaths/min/L）表示，结果四舍五入至整数。"
  }),
]);
