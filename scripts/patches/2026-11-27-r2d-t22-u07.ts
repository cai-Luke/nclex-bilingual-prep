import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    "id": "gpt_deepen_2026_06_23_bcc_04",
    "path": [
      "highlight",
      "segments",
      3,
      "zh"
    ],
    "before": "Foley 引流袋低于膀胱水平，且未接触地面。",
    "after": "留置气囊导尿管的引流袋低于膀胱水平，且未接触地面。"
  }),
]);
