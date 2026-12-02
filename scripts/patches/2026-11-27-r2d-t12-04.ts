import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gpt_deepen_2026_06_23_bow_02",
    path: ["stem", "zh"],
    before: "一名产后疑似败血症患者静脉穿刺点渗血，并出现新的瘀点。本题规则规定：血小板减少、PT/aPTT 延长、纤维蛋白原 < 100 mg/dL、D-二聚体明显升高的组合，应先按 DIC 处理。实验室：血小板 48 ×10³/µL，PT 24 秒，aPTT 62 秒，纤维蛋白原 72 mg/dL，D-二聚体 9,800 ng/mL。完成 bowtie。",
    after: "一名疑似脓毒症的产后患者出现静脉穿刺部位渗血和新发瘀点。根据题中给定的规则，若同时出现血小板减少、PT/aPTT 延长、纤维蛋白原 < 100 mg/dL 和 D-二聚体明显升高，在证实其他病因前应按 DIC 处理。化验结果为血小板 48 ×10³/µL，PT 24 秒，aPTT 62 秒，纤维蛋白原 72 mg/dL，D-二聚体 9,800 ng/mL。请完成蝴蝶结图。",
  }),
]);
