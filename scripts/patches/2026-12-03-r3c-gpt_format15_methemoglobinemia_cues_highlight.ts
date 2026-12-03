import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gpt_format15_methemoglobinemia_cues_highlight",
    path: ["highlight","segments",1,"zh"],
    before: "给予补充氧后，口唇蓝灰色仍持续，SpO₂ 仍为 85%。",
    after: "给予补充氧后，口唇蓝灰色仍持续，脉搏血氧饱和度仍为 85%。",
  }),
  setValue({
    id: "gpt_format15_methemoglobinemia_cues_highlight",
    path: ["highlight","segments",2,"zh"],
    before: "动脉 PaO₂ 为 112 mm Hg，而脉搏血氧仪读数为 85%。",
    after: "动脉血氧分压为 112 mm Hg，而脉搏血氧仪读数为 85%。",
  }),
]);
