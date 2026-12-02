import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    "id": "gpt_pharm_easy_medium_2026_06_21_b_bowtie_vancomycin_infusion_reaction_06",
    "path": [
      "stem",
      "zh"
    ],
    "before": "开始输注 vancomycin 10 分钟后，患者诉瘙痒。护士发现面部、颈部和上胸部潮红。血压 96/58 mm Hg；呼吸 18 次/分，无喘鸣。完成蝴蝶结题。",
    "after": "开始输注 万古霉素（vancomycin） 10 分钟后，患者诉瘙痒。护士发现面部、颈部和上胸部潮红。血压 96/58 mm Hg；呼吸 18 次/分，无喘鸣。完成蝴蝶结题。"
  }),
]);
