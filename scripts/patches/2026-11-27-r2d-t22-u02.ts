import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    "id": "gpt_deepen_2026_06_22_bow_04",
    "path": [
      "bowtie",
      "parameters",
      "tokens",
      3,
      "zh"
    ],
    "before": "Snellen 视力表视力",
    "after": "用斯内伦视力表测得的视力"
  }),
]);
