import { runPatch, type PatchOp } from "../patch-raw";

const ops: PatchOp[] = [
  {
    "kind": "setValue",
    "id": "gpt_2026_07_03_2114_t2_04_kcl_duration_fib",
    "path": [
      "stem",
      "zh"
    ],
    "before": "医嘱 potassium chloride 40 mEq IV，用于纠正低钾。患者使用外周静脉通路。机构规定：potassium chloride 经外周静脉输注速度不得超过 10 mEq/hr。若护士使用外周静脉允许的最快速度，40 mEq 至少应输注多少小时？",
    "after": "医嘱静脉给予氯化钾 40 mEq 以纠正低钾。患者使用外周静脉通路。机构规定，经外周静脉输注氯化钾的速度不得超过 10 mEq/hr。若采用允许的最快速度，这 40 mEq 氯化钾至少应输注多少小时？"
  }
];

runPatch(ops);
