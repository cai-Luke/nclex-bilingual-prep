import { runPatch, type PatchOp } from "../patch-raw";

const ops: PatchOp[] = [
  {
    "kind": "setValue",
    "id": "gpt_case_overdue_preventive_screening_01_bowtie",
    "path": [
      "bowtie",
      "parameters",
      "tokens",
      3,
      "zh"
    ],
    "before": "Maria 是否使用专业医学术语",
    "after": "玛丽亚是否使用专业医学术语"
  },
  {
    "kind": "setValue",
    "id": "gpt_case_overdue_preventive_screening_01_bowtie",
    "path": [
      "rationale",
      "byChoice",
      1,
      "zh"
    ],
    "before": "把 Maria 标记为不依从会忽视导致延迟就医的可识别、可干预障碍。",
    "after": "把玛丽亚归为不依从，会忽视那些可以识别和干预、并能解释她为何延迟就医的障碍。"
  },
  {
    "kind": "setValue",
    "id": "gpt_case_overdue_preventive_screening_01_bowtie",
    "path": [
      "rationale",
      "correct",
      "zh"
    ],
    "before": "已明确的问题是健康素养受限和预防保健延迟，并伴随持续障碍；不是故意不依从，也不是需要立即药物处理的急性慢病问题。优先措施是弥补关于新症状报告的关键回授缺口，并确认具体随访计划已记录且有支持。最相关的结果是 Maria 是否完成已安排筛查，以及后续回授是否准确完整。",
    "after": "已明确的问题是健康素养受限和预防保健延迟，并伴随持续障碍；不是故意不依从，也不是需要立即药物处理的急性慢病问题。优先措施是弥补关于新症状报告的关键回授缺口，并确认具体随访计划已记录且有支持。最相关的结果是 玛丽亚是否按预约参加筛查，以及后续回授是否准确完整。"
  },
  {
    "kind": "setValue",
    "id": "gpt_case_overdue_preventive_screening_01_bowtie",
    "path": [
      "stem",
      "zh"
    ],
    "before": "Maria 已到阶段 3 随访；她的恐惧、费用、排班和照护障碍已被处理。流感疫苗和第一剂重组带状疱疹疫苗已接种。结肠镜已安排，财务顾问已核对其具体保险覆盖；Pap/HPV 联合检测安排在结肠镜准备宣教同一天；回授显示 Maria 若在结肠镜前出现新症状会等待再报告。请完成弓形题图示。",
    "after": "在第 3 阶段的随访中，玛丽亚（Maria）先前在恐惧、费用、时间安排和照护责任方面的障碍已得到处理。她已接种流感疫苗和第一剂重组带状疱疹疫苗。结肠镜检查已预约，财务顾问已核对其保险计划的具体保障范围。宫颈细胞学与 HPV 联合检测已安排在结肠镜检查准备宣教的同次就诊。请玛丽亚用自己的话复述时，她表示如果在结肠镜检查前出现新症状，她会等一等再报告。请完成弓形题。"
  }
];

runPatch(ops);
