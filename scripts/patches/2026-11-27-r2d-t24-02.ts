import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    "id": "gpt_pharm_easy_medium_2026_06_21_b_sata_transfusion_reaction_11",
    "path": [
      "options",
      1,
      "zh"
    ],
    "before": "按政策用新管路以 0.9% sodium chloride 保持 IV 通路开放。",
    "after": "按机构规定，更换新的输液管路，用 0.9% 氯化钠溶液保持静脉通路通畅。"
  }),
]);
