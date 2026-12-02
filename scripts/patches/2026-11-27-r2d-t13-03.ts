import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gpt_pharm_easy_medium_2026_06_21_b_fib_vancomycin_rate_02",
    path: ["stem", "zh"],
    before: "医嘱为 vancomycin 1 g 加入 250 mL 0.9% sodium chloride，90 分钟输完。护士应将泵设置为多少 mL/hr？四舍五入到最接近的整数 mL/hr。",
    after: "医嘱要求在 90 分钟内输完含万古霉素 1 g 的 0.9% 氯化钠溶液 250 mL。护士应将输液泵设为多少 mL/hr？请四舍五入到整数 mL/hr。",
  }),
]);
