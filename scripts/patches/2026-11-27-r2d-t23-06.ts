import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    "id": "gpt_format8b_abg_specimen_workflow",
    "path": [
      "rationale",
      "correct",
      "zh"
    ],
    "before": "该顺序为：核对身份并准备部位、采集动脉血、牢固压迫、排出空气并封帽混匀、床旁标记、立即送检。本题不把 Allen 试验作为普遍适用的许可规则。",
    "after": "该顺序为：核对身份并准备部位、采集动脉血、牢固压迫、排出空气并封帽混匀、床旁标记、立即送检。本题并未将艾伦试验（Allen test）作为所有患者接受动脉穿刺的必要条件。"
  }),
]);
