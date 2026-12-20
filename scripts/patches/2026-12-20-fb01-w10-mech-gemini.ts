// MAINT-2026-12-20-FB01-W10-MECH · Wave 10 (s14, s05) EN/ZH parity and wording fixes; no key, scoring or clinical-meaning change
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gemini_u5_fib_or_2026_06_09_fib_bmi_05",
    path: ["testTakingStrategy","en"],
    before: "The BMI formula is weight (kg) / [height (m)]². Make sure to square the height before dividing the weight.",
    after: "The BMI formula is weight (kg) / [height (m)]². Square the height first, then divide the weight by that value.",
    note: "W10 s05 Q17 finder zh_defect (confirmed): ZH strategy reversed the BMI division; EN clarified in parallel.",
  }),
  setValue({
    id: "gemini_u5_fib_or_2026_06_09_fib_bmi_05",
    path: ["testTakingStrategy","zh"],
    before: "BMI公式为 体重(kg) / [身高(m)]²。在除以体重之前，务必先将身高进行平方计算。",
    after: "BMI公式为 体重(kg) / [身高(m)]²。务必先将身高进行平方，再用体重除以该数值。",
    note: "W10 s05 Q17 finder zh_defect (confirmed): ZH strategy reversed the BMI division; EN clarified in parallel.",
  }),
  setValue({
    id: "trad_batchD_04",
    path: ["options",{"id":"D"},"zh"],
    before: "遵循麻醉禁食指导；除非另有医嘱，通常可在镇静前2小时以内停止清流质。",
    after: "遵循麻醉禁食指导；除非另有医嘱，通常可继续饮用清流质，直至镇静前2小时。",
    note: "W10 s05 finder zh_defect: ZH said stop clear liquids within the last 2 hours; align with EN (clear liquids may continue until 2 hours before sedation).",
  }),
  setValue({
    id: "gen_psi_batch1_1",
    path: ["stem","zh"],
    before: "一名新诊断为晚期癌症的患者对护士说：“我不知道为什么大家都这么担心我。我感觉很好，明天就要回去工作了。” 护士的哪种回答最具治疗性？",
    after: "一名新诊断为终末期癌症的患者对护士说：“我不知道为什么大家都这么担心我。我感觉很好，明天就要回去工作了。” 护士的哪种回答最具治疗性？",
    note: "W10 s05 Q42 finder zh_defect: EN 'terminal cancer' rendered as 晚期 (advanced); use 终末期.",
  }),
  setValue({
    id: "gemini_p7_05",
    path: ["stem","en"],
    before: "A nurse is preparing to care for clients with different infections. For each condition, click to specify the appropriate type of isolation precautions.",
    after: "A nurse is preparing to care for clients with different infections. For each condition, click to specify the appropriate type of isolation precautions. A condition may require more than one type of precaution.",
    note: "W10 s05 Q44 finder english_friction: multiple_per_row matrix gave no multi-select cue; generic instruction, no key or scoring change.",
  }),
  setValue({
    id: "gemini_p7_05",
    path: ["stem","zh"],
    before: "护士正准备为患有不同感染的患者提供护理。对于每种疾病，请点击以指明适当的隔离预防措施类型。",
    after: "护士正准备为患有不同感染的患者提供护理。对于每种疾病，请点击以指明适当的隔离预防措施类型。某种疾病可能需要不止一种类型的预防措施。",
    note: "W10 s05 Q44: ZH parallel of the multi-select instruction.",
  }),
]);
