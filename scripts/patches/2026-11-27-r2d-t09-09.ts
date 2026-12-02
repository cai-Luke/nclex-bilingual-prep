import { runPatch, type PatchOp } from "../patch-raw";

const ops: PatchOp[] = [
  {
    "kind": "setValue",
    "id": "gpt_2026_07_03_2114_t3_insulin_correction_fib_04",
    "path": [
      "rationale",
      "correct",
      "zh"
    ],
    "before": "血糖 312 mg/dL 落在 correction-scale 的 301-350 mg/dL 范围内，因此护士按题干医嘱给予 insulin lispro 8 units。",
    "after": "血糖 312 mg/dL 落在校正剂量表的 301-350 mg/dL 区间，按题中医嘱应给予赖脯胰岛素 8 单位。"
  },
  {
    "kind": "setValue",
    "id": "gpt_2026_07_03_2114_t3_insulin_correction_fib_04",
    "path": [
      "stem",
      "zh"
    ],
    "before": "餐前 correction-scale 医嘱写明：blood glucose 151-200 mg/dL = insulin lispro 2 units；201-250 = 4 units；251-300 = 6 units；301-350 = 8 units；若高于 350 需通知 provider。患者餐前血糖为 312 mg/dL，餐盘已到。护士应给予多少 units 的 insulin lispro？",
    "after": "餐前校正量胰岛素医嘱规定，按血糖范围给予赖脯胰岛素：151-200 mg/dL 给 2 单位，201-250 给 4 单位，251-300 给 6 单位，301-350 给 8 单位。血糖高于 350 时通知诊疗人员。患者餐前血糖为 312 mg/dL，餐盘已送到。护士应给予多少单位赖脯胰岛素？"
  },
  {
    "kind": "setValue",
    "id": "gpt_2026_07_03_2114_t3_insulin_correction_fib_04",
    "path": [
      "testTakingStrategy",
      "zh"
    ],
    "before": "做 sliding-scale 题时不要在范围之间自行插值；找到包含该血糖值的那一行即可。",
    "after": "做按血糖区间调整胰岛素剂量的题目时，找到实测血糖所在的一行，不要在各区间之间自行推算剂量。"
  }
];

runPatch(ops);
