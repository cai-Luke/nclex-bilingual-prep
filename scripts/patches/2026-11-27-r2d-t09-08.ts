import { runPatch, type PatchOp } from "../patch-raw";

const ops: PatchOp[] = [
  {
    "kind": "setValue",
    "id": "gpt_2026_07_03_2114_t3_hypoglycemia_cloze_rule15_06",
    "path": [
      "stem",
      "zh"
    ],
    "before": "一名 type 1 diabetes 患者午餐前清醒、能吞咽，出现发抖和出汗。指尖血糖为 58 mg/dL。餐盘将在 25 分钟后送达。",
    "after": "一名 1 型糖尿病 患者午餐前清醒、能吞咽，出现发抖和出汗。指尖血糖为 58 mg/dL。餐盘将在 25 分钟后送达。"
  }
];

runPatch(ops);
