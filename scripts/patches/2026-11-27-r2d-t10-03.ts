import { runPatch, type PatchOp } from "../patch-raw";

const ops: PatchOp[] = [
  {
    "kind": "setValue",
    "id": "gpt_case_caregiver_role_strain_dementia_01_bowtie",
    "path": [
      "bowtie",
      "actions",
      "tokens",
      0,
      "zh"
    ],
    "before": "不先接纳 Diane 的痛苦，而是立即列出社区资源。",
    "after": "在回应黛安的痛苦感受之前，立即向她列举社区资源。"
  },
  {
    "kind": "setValue",
    "id": "gpt_case_caregiver_role_strain_dementia_01_bowtie",
    "path": [
      "bowtie",
      "actions",
      "tokens",
      3,
      "zh"
    ],
    "before": "仅根据 Diane 提高音量就指责她故意虐待。",
    "after": "仅凭黛安提高了嗓门就指责她故意虐待患者。"
  },
  {
    "kind": "setValue",
    "id": "gpt_case_caregiver_role_strain_dementia_01_bowtie",
    "path": [
      "bowtie",
      "parameters",
      "tokens",
      1,
      "zh"
    ],
    "before": "Diane 的睡眠、食欲和体重、工作能力，以及参与照护者支持和自身健康随访的情况",
    "after": "黛安的睡眠、食欲、体重和工作能力，以及她参与照护者支持服务和接受个人健康随访的情况"
  },
  {
    "kind": "setValue",
    "id": "gpt_case_caregiver_role_strain_dementia_01_bowtie",
    "path": [
      "bowtie",
      "parameters",
      "tokens",
      2,
      "zh"
    ],
    "before": "单独监测 Margaret 的氧饱和度。",
    "after": "仅监测玛格丽特的氧饱和度。"
  },
  {
    "kind": "setValue",
    "id": "gpt_case_caregiver_role_strain_dementia_01_bowtie",
    "path": [
      "rationale",
      "byChoice",
      1,
      "zh"
    ],
    "before": "故意虐待作为主要解释较不可能，因为没有损伤模式，Diane 的挫败主要指向自责，并且她正在寻求帮助；但安全和报告评估仍然重要。",
    "after": "故意虐待作为主要解释较不可能，因为没有损伤模式，黛安的挫败主要指向自责，并且她正在寻求帮助；但安全和报告评估仍然重要。"
  },
  {
    "kind": "setValue",
    "id": "gpt_case_caregiver_role_strain_dementia_01_bowtie",
    "path": [
      "rationale",
      "byChoice",
      6,
      "zh"
    ],
    "before": "资源很重要，但在接纳 Diane 的痛苦前就列清单会绕过情绪线索，并可能降低参与度。",
    "after": "资源很重要，但先列清单却没有先回应黛安的痛苦感受，就忽略了她的情绪，也可能使她不愿参与。"
  },
  {
    "kind": "setValue",
    "id": "gpt_case_caregiver_role_strain_dementia_01_bowtie",
    "path": [
      "rationale",
      "correct",
      "zh"
    ],
    "before": "最可能状况是照护者角色压力。Diane 的疲惫、体重下降、误工、内疚、应对受损以及愿意接受帮助，更符合照护者角色压力，而不是其他选项。优先行动是采用非限制性措施降低走失和炉灶危险，并请初级保健医生复核睡前苯海拉明使用情况。监测应聚焦具体安全改造，以及 Diane 的睡眠、营养、工作功能、支持参与和自身健康随访。",
    "after": "最可能状况是照护者角色压力。黛安的疲惫、体重下降、误工、内疚、应对受损以及愿意接受帮助，更符合照护者角色压力，而不是其他选项。优先行动是采用非限制性措施降低走失和炉灶危险，并请初级保健医生复核睡前苯海拉明使用情况。监测应聚焦具体安全改造，以及 黛安的睡眠、营养、工作功能、支持参与和自身健康随访。"
  },
  {
    "kind": "setValue",
    "id": "gpt_case_caregiver_role_strain_dementia_01_bowtie",
    "path": [
      "stem",
      "zh"
    ],
    "before": "初次居家护理访视结束时，Margaret 有中度痴呆，并出现走失加重、炉灶使用风险、体重下降、失禁相关皮肤刺激、近期未报告跌倒、给药困难以及睡前使用苯海拉明。Diane 是唯一照护者，报告严重睡眠剥夺、体重下降、误工、内疚和害怕被评判。她在激动发作中提高了音量，但没有打、推、威胁或身体限制 Margaret，并且主动请求居家护理帮助。请完成弓形题：选择最可能状况、两个优先行动和两个需要监测的参数。",
    "after": "初次居家护理访视结束时，玛格丽特（Margaret）患有中度痴呆，并出现走失加重、炉灶使用风险、体重下降、失禁相关皮肤刺激、近期未报告跌倒、给药困难以及睡前使用苯海拉明。黛安（Diane）是唯一照护者，报告严重睡眠剥夺、体重下降、误工、内疚和害怕被评判。玛格丽特烦躁时，黛安曾提高嗓门，但没有打她、推她、威胁她或对她实施身体约束，并且主动请求居家护理帮助。请完成弓形题：选择最可能状况、两个优先行动和两个需要监测的参数。"
  }
];

runPatch(ops);
