import { runPatch, type PatchOp } from "../patch-raw";

const ops: PatchOp[] = [
  {
    "kind": "setValue",
    "id": "gpt_case_client_advocacy_refusal_01_bowtie",
    "path": [
      "bowtie",
      "parameters",
      "tokens",
      1,
      "zh"
    ],
    "before": "Ellison 太太的表述显示她感到被倾听且未受胁迫",
    "after": "埃利森太太表示，有人倾听她的意见，她也没有受到胁迫"
  },
  {
    "kind": "setValue",
    "id": "gpt_case_client_advocacy_refusal_01_bowtie",
    "path": [
      "bowtie",
      "parameters",
      "tokens",
      2,
      "zh"
    ],
    "before": "照护计划和医嘱持续符合 Ellison 太太表达的意愿",
    "after": "照护计划和医嘱始终符合埃利森太太表达的意愿"
  },
  {
    "kind": "setValue",
    "id": "gpt_case_client_advocacy_refusal_01_bowtie",
    "path": [
      "stem",
      "zh"
    ],
    "before": "阶段 3 综合题：Ellison 太太已多次拒绝 PEG 置管，并有完整决策能力的记录。医师曾建议仍安排会诊的问题已被处理。姑息治疗团队确认她有能力且意愿一致，并已安排家庭会议。请完成弓形图。",
    "after": "阶段 3 综合题：埃利森太太（Mrs. Ellison）已多次拒绝 PEG 置管，并有完整决策能力的记录。医师曾建议仍安排会诊的问题已被处理。姑息治疗团队确认她有能力且意愿一致，并已安排家庭会议。请完成弓形图。"
  }
];

runPatch(ops);
