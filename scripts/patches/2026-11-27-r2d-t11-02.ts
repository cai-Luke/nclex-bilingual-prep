import { runPatch, type PatchOp } from "../patch-raw";

const ops: PatchOp[] = [
  {
    "kind": "setValue",
    "id": "gpt_case_lateral_incivility_01_bowtie",
    "path": [
      "bowtie",
      "actions",
      "tokens",
      0,
      "zh"
    ],
    "before": "让 Priya 立即向住院医报告 BP、头痛和漏监测时间段",
    "after": "请普里娅立即向住院医师报告患者的血压、头痛及漏测血压的时段"
  },
  {
    "kind": "setValue",
    "id": "gpt_case_lateral_incivility_01_bowtie",
    "path": [
      "bowtie",
      "parameters",
      "tokens",
      0,
      "zh"
    ],
    "before": "Vega 太太的血清肌酐趋势",
    "after": "维加太太的血清肌酐变化趋势"
  },
  {
    "kind": "setValue",
    "id": "gpt_case_lateral_incivility_01_bowtie",
    "path": [
      "rationale",
      "byChoice",
      1,
      "zh"
    ],
    "before": "Priya 需要指导，但该事件不能仅用她知识不足解释；交接本身失败了。",
    "after": "普里娅需要指导，但单凭她的知识不足无法解释这起事件，交接班本身也出了问题。"
  },
  {
    "kind": "setValue",
    "id": "gpt_case_lateral_incivility_01_bowtie",
    "path": [
      "stem",
      "zh"
    ],
    "before": "2200，Priya 报告 Vega 太太 BP 为 186/102，并有头痛。她刚发现今天氨氯地平已加量，住院医要求 24 小时内每 4 小时监测 BP，若 SBP > 180 则通知；而由于一次不完整且轻慢的交接，1800 的监测已漏做。请完成蝴蝶结图。",
    "after": "22:00，普里娅（Priya）报告维加太太（Mrs. Vega）血压为 186/102，并伴头痛。她刚发现，患者今天已增加氨氯地平剂量。住院医师要求在 24 小时内每 4 小时监测一次血压，若收缩压 > 180 则通知医师。由于交接班时信息不全、态度轻慢，18:00 的血压监测被遗漏了。请完成蝴蝶结图。"
  }
];

runPatch(ops);
