import { runPatch, type PatchOp } from "../patch-raw";

const ops: PatchOp[] = [
  {
    "kind": "setValue",
    "id": "gpt_2026_07_03_2114_t1_05_alcohol_withdrawal_dropdown",
    "path": [
      "dropdowns",
      1,
      "options",
      2,
      "zh"
    ],
    "before": "实施癫痫发作预防措施，并按医嘱执行 benzodiazepine protocol",
    "after": "实施癫痫发作预防措施，并按医嘱执行苯二氮䓬类药物给药方案"
  },
  {
    "kind": "setValue",
    "id": "gpt_2026_07_03_2114_t1_05_alcohol_withdrawal_dropdown",
    "path": [
      "rationale",
      "correct",
      "zh"
    ],
    "before": "题干给出适用的机构规则：幻觉和既往 withdrawal seizure 史提示高风险。震颤、自主神经兴奋、恶心和视幻觉支持严重酒精戒断。优先措施是在允许无人陪同活动前实施癫痫发作预防措施，并按医嘱执行 benzodiazepine protocol。",
    "after": "根据机构的酒精戒断处理方案，出现幻觉且既往有戒断性癫痫发作史，提示患者风险高。震颤、自主神经兴奋、恶心和视幻觉支持严重酒精戒断。允许患者独自下床活动前，应先实施癫痫发作预防措施，并按医嘱执行苯二氮䓬类药物给药方案。"
  },
  {
    "kind": "setValue",
    "id": "gpt_2026_07_03_2114_t1_05_alcohol_withdrawal_dropdown",
    "path": [
      "stem",
      "zh"
    ],
    "before": "患者在最后一次饮酒后 8 小时入院。患者报告每日饮用烈酒，且曾有 withdrawal seizure。评估发现震颤、血压 158/96 mm Hg、心率 112/min、恶心，并说：“毯子上有虫子在爬。”机构 alcohol-withdrawal protocol 规定：出现幻觉或有 withdrawal seizure 史属于高风险，需要先实施 seizure precautions，并按医嘱 benzodiazepine protocol 处理，然后再考虑无人陪同下床活动。",
    "after": "患者在最后一次饮酒后 8 小时入院，自述每天饮用烈酒，以前曾发生戒断性癫痫发作。评估发现患者震颤，血压 158/96 mm Hg，心率 112/min，感到恶心，并说：“毯子上有虫子在爬。”本机构的酒精戒断处理方案规定，出现幻觉或有戒断性癫痫发作史者属高风险。允许患者独自下床活动前，须先实施癫痫发作预防措施，并按医嘱执行苯二氮䓬类药物给药方案。"
  }
];

runPatch(ops);
