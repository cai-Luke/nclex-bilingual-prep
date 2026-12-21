// MAINT-2026-12-21-FB01-W13-S17-MECH · Wave 13 s17 EN/ZH mechanical fixes (gpt-canonical); no key, scoring or clinical-meaning change
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gpt_2026_07_03_2114_t3_hypoglycemia_cloze_rule15_06",
    path: ["stem", "zh"],
    before: "一名 1 型糖尿病 患者午餐前清醒、能吞咽，出现发抖和出汗。指尖血糖为 58 mg/dL。餐盘将在 25 分钟后送达。",
    after: "一名 1 型糖尿病患者午餐前清醒、能吞咽，出现发抖和出汗。指尖血糖为 58 mg/dL。餐盘将在 25 分钟后送达。",
    note: "W13 s17 Q22 finder zh_defect: ZH left \"carbohydrate\"/\"hypoglycemia\" in English; use 碳水化合物/低血糖 as the glossary does.",
  }),
  setValue({
    id: "gpt_2026_07_03_2114_t3_hypoglycemia_cloze_rule15_06",
    path: ["dropdowns", {"id": "carbohydrate"}, "options", {"id": "protein"}, "zh"],
    before: "不含 carbohydrate 的高蛋白点心",
    after: "不含碳水化合物的高蛋白点心",
    note: "W13 s17 Q22 finder zh_defect: ZH left \"carbohydrate\"/\"hypoglycemia\" in English; use 碳水化合物/低血糖 as the glossary does.",
  }),
  setValue({
    id: "gpt_2026_07_03_2114_t3_hypoglycemia_cloze_rule15_06",
    path: ["dropdowns", {"id": "carbohydrate"}, "options", {"id": "fast15"}, "zh"],
    before: "15 g 快速起效 carbohydrate",
    after: "15 g 快速起效碳水化合物",
    note: "W13 s17 Q22 finder zh_defect: ZH left \"carbohydrate\"/\"hypoglycemia\" in English; use 碳水化合物/低血糖 as the glossary does.",
  }),
  setValue({
    id: "gpt_2026_07_03_2114_t3_hypoglycemia_cloze_rule15_06",
    path: ["rationale", "correct", "zh"],
    before: "清醒且能吞咽、血糖低于 70 mg/dL 的患者，应立即给予快速起效 carbohydrate，然后 15 分钟后复查血糖。等待餐盘会延误对有症状 hypoglycemia 的处理。",
    after: "清醒且能吞咽、血糖低于 70 mg/dL 的患者，应立即给予快速起效碳水化合物，然后 15 分钟后复查血糖。等待餐盘会延误对有症状低血糖的处理。",
    note: "W13 s17 Q22 finder zh_defect: ZH left \"carbohydrate\"/\"hypoglycemia\" in English; use 碳水化合物/低血糖 as the glossary does.",
  }),
  setValue({
    id: "gpt_2026_07_03_2114_t3_hypoglycemia_cloze_rule15_06",
    path: ["rationale", "byChoice", {"refId": "carbohydrate"}, "zh"],
    before: "因为患者能吞咽，口服快速起效 carbohydrate 是首要处理。",
    after: "因为患者能吞咽，口服快速起效碳水化合物是首要处理。",
    note: "W13 s17 Q22 finder zh_defect: ZH left \"carbohydrate\"/\"hypoglycemia\" in English; use 碳水化合物/低血糖 as the glossary does.",
  }),
  setValue({
    id: "gpt_2026_07_03_2114_t3_hypoglycemia_cloze_rule15_06",
    path: ["rationale", "byChoice", {"refId": "recheck"}, "zh"],
    before: "15 分钟后复查可判断是否需要追加 carbohydrate 或升级处理。",
    after: "15 分钟后复查可判断是否需要追加碳水化合物或升级处理。",
    note: "W13 s17 Q22 finder zh_defect: ZH left \"carbohydrate\"/\"hypoglycemia\" in English; use 碳水化合物/低血糖 as the glossary does.",
  }),
  setValue({
    id: "gpt_2026_07_03_2114_t3_hypoglycemia_cloze_rule15_06",
    path: ["testTakingStrategy", "zh"],
    before: "hypoglycemia 题先判断患者是否能安全吞咽；若可以，立即用快速 carbohydrate 处理并尽快复评。",
    after: "低血糖题先判断患者是否能安全吞咽；若可以，立即用快速起效碳水化合物处理并尽快复评。",
    note: "W13 s17 Q22 finder zh_defect: ZH left \"carbohydrate\"/\"hypoglycemia\" in English; use 碳水化合物/低血糖 as the glossary does.",
  }),
]);
