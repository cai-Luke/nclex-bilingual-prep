import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    "id": "gpt_pharm_easy_medium_2026_06_21_a_fib_cefazolin_rate_03",
    "path": [
      "stem",
      "zh"
    ],
    "before": "医嘱为 cefazolin 1 g 加入 50 mL 生理盐水，30 分钟输完。护士应将泵设置为多少 mL/hr？四舍五入到最接近的整数 mL/hr。",
    "after": "医嘱为 头孢唑林（cefazolin） 1 g 加入 50 mL 生理盐水，30 分钟输完。护士应将泵设置为多少 mL/hr？四舍五入到最接近的整数 mL/hr。"
  }),
]);
