import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gpt_pharm_easy_medium_2026_06_21_b_fib_insulin_infusion_rate_01",
    path: ["stem", "zh"],
    before: "给药记录显示 regular insulin IV 3 units/hr。输液袋标签为 regular insulin 100 units 加入 100 mL 0.9% sodium chloride。输液泵应设置为多少 mL/hr？四舍五入到最接近的整数 mL/hr。",
    after: "给药记录显示，正规胰岛素的静脉输注速度为 3 单位/小时。输液袋标签注明：100 mL 0.9% 氯化钠溶液中含正规胰岛素 100 单位。输液泵应设为多少 mL/hr？请四舍五入到整数 mL/hr。",
  }),
]);
