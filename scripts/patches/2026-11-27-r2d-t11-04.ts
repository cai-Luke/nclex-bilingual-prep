import { runPatch, type PatchOp } from "../patch-raw";

const ops: PatchOp[] = [
  {
    "kind": "setValue",
    "id": "gpt_case_opioid_recovery_relapse_risk_01_bowtie",
    "path": [
      "bowtie",
      "actions",
      "tokens",
      2,
      "zh"
    ],
    "before": "与 Marcus 和 Tanya 宣教受监督疼痛方案及纳洛酮/过量应对",
    "after": "向马库斯和塔尼娅讲解在监督下实施的疼痛管理方案，以及如何使用纳洛酮和应对药物过量"
  },
  {
    "kind": "setValue",
    "id": "gpt_case_opioid_recovery_relapse_risk_01_bowtie",
    "path": [
      "stem",
      "zh"
    ],
    "before": "出院时，Marcus 的神经阻滞正在减退，疼痛升至 5/10，他已恢复丁丙诺啡/纳洛酮，并坦诚承认有渴求但表示不打算使用。他尚未联系赞助人、尚未确认 MAT 随访、不确定如何参加 NA，并询问疼痛加重和 Tanya 的纳洛酮套装。请完成蝴蝶结题：选择最可能的状况、两个优先措施和两个需要监测的参数。",
    "after": "出院时，马库斯（Marcus）的神经阻滞作用正在减退，疼痛升至 5/10。他已恢复使用丁丙诺啡/纳洛酮，坦言有用药渴求，但表示没有再次使用阿片类药物的打算。他尚未联系自己的康复互助导师，也未确认药物辅助治疗（MAT）的随访安排。他不确定如何参加匿名戒毒互助会（NA），并询问疼痛加重时该怎么办，以及塔尼娅（Tanya）的纳洛酮急救包该如何使用。请完成蝴蝶结题，选出最可能的状况、两项优先措施及两个监测指标。"
  }
];

runPatch(ops);
