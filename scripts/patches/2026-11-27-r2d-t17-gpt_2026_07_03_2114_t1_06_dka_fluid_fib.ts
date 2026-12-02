import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gpt_2026_07_03_2114_t1_06_dka_fluid_fib",
    path: ["stem","zh"],
    before: "某机构 DKA 医嘱集规定：“成人如无液体容量相关禁忌，第一小时输注 0.9% sodium chloride 15 mL/kg。”一名 DKA 患者体重 64 kg，未列出禁忌。第一小时应输注多少 mL？",
    after: "某机构的 DKA 医嘱集规定：“成人如无液体容量相关禁忌，第一小时按 15 mL/kg 输注 0.9% 氯化钠溶液。”一名 DKA 患者体重 64 kg，未列出禁忌。第一小时应输注多少 mL？",
  }),
]);
