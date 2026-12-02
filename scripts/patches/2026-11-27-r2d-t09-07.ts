import { runPatch, type PatchOp } from "../patch-raw";

const ops: PatchOp[] = [
  {
    "kind": "setValue",
    "id": "gpt_2026_07_03_2114_t3_fetal_cloze_late_deceleration_05",
    "path": [
      "dropdowns",
      0,
      "options",
      0,
      "zh"
    ],
    "before": "由脐带受压引起的 variable decelerations",
    "after": "脐带受压引起的变异减速（variable decelerations）"
  },
  {
    "kind": "setValue",
    "id": "gpt_2026_07_03_2114_t3_fetal_cloze_late_deceleration_05",
    "path": [
      "dropdowns",
      0,
      "options",
      2,
      "zh"
    ],
    "before": "由胎头受压引起的 early decelerations",
    "after": "胎头受压引起的早期减速（early decelerations）"
  },
  {
    "kind": "setValue",
    "id": "gpt_2026_07_03_2114_t3_fetal_cloze_late_deceleration_05",
    "path": [
      "dropdowns",
      1,
      "options",
      2,
      "zh"
    ],
    "before": "增加 oxytocin 速度以促进产程进展",
    "after": "加快催产素输注速度以促进产程进展"
  },
  {
    "kind": "setValue",
    "id": "gpt_2026_07_03_2114_t3_fetal_cloze_late_deceleration_05",
    "path": [
      "rationale",
      "byChoice",
      0,
      "zh"
    ],
    "before": "模式由时间关系区分：胎心率最低点出现在宫缩峰值之后，说明是 late decelerations，而不是 early 或 variable decelerations。",
    "after": "可根据减速与宫缩的时间关系区分类型。胎心率最低点出现在宫缩峰值之后，提示晚期减速，而非早期减速或变异减速。"
  },
  {
    "kind": "setValue",
    "id": "gpt_2026_07_03_2114_t3_fetal_cloze_late_deceleration_05",
    "path": [
      "rationale",
      "byChoice",
      1,
      "zh"
    ],
    "before": "侧卧位是立即可做的护理措施，可改善 uteroplacental perfusion，并随后复评胎儿反应。",
    "after": "可立即协助产妇侧卧以改善子宫胎盘灌注，随后再评估胎儿的反应。"
  },
  {
    "kind": "setValue",
    "id": "gpt_2026_07_03_2114_t3_fetal_cloze_late_deceleration_05",
    "path": [
      "rationale",
      "correct",
      "zh"
    ],
    "before": "胎心率逐渐下降、最低点出现在宫缩峰值之后，并在宫缩结束后才恢复，符合 late deceleration。护士首先进行宫内复苏措施，如协助侧卧并复评；增加 oxytocin 可能加重子宫胎盘压力。",
    "after": "胎心率逐渐下降，最低点出现在宫缩峰值之后，并在宫缩结束后才恢复，符合晚期减速。护士应先采取宫内复苏措施，例如协助产妇侧卧并重新评估。增加催产素的输注量可能加重子宫胎盘循环负担。"
  },
  {
    "kind": "setValue",
    "id": "gpt_2026_07_03_2114_t3_fetal_cloze_late_deceleration_05",
    "path": [
      "stem",
      "zh"
    ],
    "before": "在 oxytocin 加强宫缩期间，胎心率基线为 140 次/分，变异性 moderate。最近四次宫缩中，胎心率均在宫缩开始后逐渐下降，在宫缩峰值之后达到最低点，并在宫缩结束后才回到基线。",
    "after": "使用催产素加强宫缩期间，胎心率基线为 140 次/分，基线变异为中等。最近四次宫缩中，胎心率均在宫缩开始后逐渐下降，在宫缩峰值之后达到最低点，并在宫缩结束后才回到基线。"
  }
];

runPatch(ops);
