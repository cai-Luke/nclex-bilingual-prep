import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gpt_pharm_easy_medium_2026_06_21_a_bowtie_insulin_hypoglycemia_06",
    path: ["bowtie", "actions", "tokens", 0, "zh"],
    before: "再给予额外 lispro 校正剂量",
    after: "追加一个校正剂量的赖脯胰岛素",
  }),
  setValue({
    id: "gpt_pharm_easy_medium_2026_06_21_a_bowtie_insulin_hypoglycemia_06",
    path: ["rationale", "byChoice", 0, "zh"],
    before: "lispro 后餐食延迟，并出现发抖、出汗、虚弱，符合低血糖。",
    after: "使用赖脯胰岛素后未能按时进餐，随后出现发抖、出汗和乏力，这些表现符合低血糖。",
  }),
  setValue({
    id: "gpt_pharm_easy_medium_2026_06_21_a_bowtie_insulin_hypoglycemia_06",
    path: ["stem", "zh"],
    before: "一名患者已接受定时 insulin lispro，但餐盘延迟。30 分钟后患者清醒，发抖、出汗，并说：“我觉得很虚弱。”完成蝴蝶结题。",
    after: "患者已按时使用赖脯胰岛素，但餐食延迟送达。30 分钟后，患者意识清醒，发抖、出汗，并说：“我觉得浑身没劲。”请完成蝴蝶结图。",
  }),
]);
