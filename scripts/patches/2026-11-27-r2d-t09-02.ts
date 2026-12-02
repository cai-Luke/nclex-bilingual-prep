import { runPatch, type PatchOp } from "../patch-raw";

const ops: PatchOp[] = [
  {
    "kind": "setValue",
    "id": "gpt_2026_07_03_2114_t1_04_heparin_rate_highlight",
    "path": [
      "highlight",
      "segments",
      0,
      "zh"
    ],
    "before": "用药医嘱：heparin 输注 18 units/kg/hr。",
    "after": "用药医嘱：肝素输注 18 units/kg/hr。"
  },
  {
    "kind": "setValue",
    "id": "gpt_2026_07_03_2114_t1_04_heparin_rate_highlight",
    "path": [
      "highlight",
      "segments",
      2,
      "zh"
    ],
    "before": "药房标签：heparin 25,000 units 溶于 500 mL D5W。",
    "after": "药房标签：500 mL D5W 中含肝素 25,000 units。"
  },
  {
    "kind": "setValue",
    "id": "gpt_2026_07_03_2114_t1_04_heparin_rate_highlight",
    "path": [
      "stem",
      "zh"
    ],
    "before": "请标出计算此按体重给药的 heparin 静脉输注初始输液泵速率（mL/hr）所需的信息。不要标出仅用于后续监测的信息。",
    "after": "请标出计算按体重静脉输注肝素时初始泵速（mL/hr）所需的信息。不要标出仅用于后续监测的信息。"
  },
  {
    "kind": "setValue",
    "id": "gpt_2026_07_03_2114_t1_04_heparin_rate_highlight",
    "path": [
      "testTakingStrategy",
      "zh"
    ],
    "before": "剂量计算类 highlight 题要区分“计算输入”和“临床监测线索”；只标出完成题目要求计算所需的数据。",
    "after": "做剂量计算标记题时，先区分计算所需的数据和临床监测信息，只标出本题计算要用的数据。"
  }
];

runPatch(ops);
