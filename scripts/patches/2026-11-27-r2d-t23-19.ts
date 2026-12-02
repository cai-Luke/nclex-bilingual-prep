import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    "id": "gpt_pharm_easy_medium_2026_06_21_b_fib_acetaminophen_peds_volume_04",
    "path": [
      "stem",
      "zh"
    ],
    "before": "医嘱为一名体重 18 kg 的儿童一次口服 acetaminophen 15 mg/kg。药液标签为 acetaminophen 160 mg/5 mL。护士应给多少 mL？四舍五入到最接近的十分之一 mL。",
    "after": "医嘱为一名体重 18 kg 的儿童一次口服对乙酰氨基酚（acetaminophen） 15 mg/kg。药液标签为对乙酰氨基酚 160 mg/5 mL。护士应给多少 mL？四舍五入到最接近的十分之一 mL。"
  }),
]);
