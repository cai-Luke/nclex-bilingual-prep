import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    "id": "iot_fluid_challenge_output_divergence",
    "path": [
      "stem",
      "zh"
    ],
    "before": "一名伴有低血压和 creatinine 升高的成人正按方案接受液体负荷试验，并在每个时间段重新评估尿量。请判断以下每项陈述是否得到记录支持。",
    "after": "一名伴有低血压和肌酐升高的成人正按方案接受液体负荷试验，并在每个时间段重新评估尿量。请判断以下每项陈述是否得到记录支持。"
  }),
]);
