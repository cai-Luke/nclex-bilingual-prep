import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    "id": "gpt_pharm_easy_medium_2026_06_21_b_fib_morphine_volume_03",
    "path": [
      "stem",
      "zh"
    ],
    "before": "医嘱为现在给予 morphine 2 mg IV 治疗重度疼痛。药瓶标签为 morphine 4 mg/mL。护士应抽取多少 mL？四舍五入到最接近的十分之一 mL。",
    "after": "医嘱为立即静脉给予吗啡（morphine）2 mg 治疗重度疼痛。药瓶标签为吗啡 4 mg/mL。护士应抽取多少 mL？四舍五入到最接近的十分之一 mL。"
  }),
]);
