import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    "id": "gpt_pharm_easy_medium_2026_06_21_a_fib_kcl_rate_04",
    "path": [
      "stem",
      "zh"
    ],
    "before": "给药记录显示 potassium chloride 20 mEq 已稀释于 100 mL 生理盐水中，需用泵 2 小时输完。护士应将泵设置为多少 mL/hr？四舍五入到最接近的整数 mL/hr。",
    "after": "给药记录显示 氯化钾（potassium chloride） 20 mEq 已稀释于 100 mL 生理盐水中，需用泵 2 小时输完。护士应将泵设置为多少 mL/hr？四舍五入到最接近的整数 mL/hr。"
  }),
]);
