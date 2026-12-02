import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gpt_balance5_2026_07_16_hl_psychotropic_medications_10",
    path: ["rationale","byChoice",4,"zh"],
    before: "该血压稳定，不能提示 valproate 相关胰腺炎。",
    after: "该患者血压稳定，这一结果不能提示丙戊酸类药物相关性胰腺炎。",
  }),
  setValue({
    id: "gpt_balance5_2026_07_16_hl_psychotropic_medications_10",
    path: ["stem","zh"],
    before: "一名因双相情感障碍服用 divalproex 的患者报告了几项新情况。请标出需要及时评估 valproate 相关胰腺炎的药品说明书症状线索。",
    after: "一名因双相情感障碍服用双丙戊酸钠的患者报告了几项新情况。请标出药品说明书列出的症状中，哪些提示需要及时评估患者是否发生了丙戊酸类药物相关性胰腺炎。",
  }),
]);
