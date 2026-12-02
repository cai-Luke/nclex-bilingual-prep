import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gpt_pharm_easy_medium_2026_06_21_a_highlight_cefazolin_allergy_08",
    path: ["highlight", "segments", 1, "zh"],
    before: "患者报告上次手术使用 cefazolin 后出现喉咙紧缩和荨麻疹。",
    after: "患者说，上次手术时用头孢唑林后出现喉咙发紧和荨麻疹。",
  }),
  setValue({
    id: "gpt_pharm_easy_medium_2026_06_21_a_highlight_cefazolin_allergy_08",
    path: ["highlight", "segments", 4, "zh"],
    before: "患者小时候完成过 amoxicillin 疗程，但不记得剂量。",
    after: "患者小时候用完了一个疗程的阿莫西林，但不记得剂量。",
  }),
  setValue({
    id: "gpt_pharm_easy_medium_2026_06_21_a_highlight_cefazolin_allergy_08",
    path: ["rationale", "byChoice", 0, "zh"],
    before: "cefazolin 后出现气道症状加荨麻疹，再次给药前需要澄清。",
    after: "使用头孢唑林后出现气道症状和荨麻疹，再次给药前需核实反应史。",
  }),
  setValue({
    id: "gpt_pharm_easy_medium_2026_06_21_a_highlight_cefazolin_allergy_08",
    path: ["rationale", "byChoice", 1, "zh"],
    before: "铁剂恶心是另一种药物的不耐受，不是 cefazolin 过敏。",
    after: "服铁剂后恶心属于对另一种药物的不耐受，不能据此判断患者对头孢唑林过敏。",
  }),
  setValue({
    id: "gpt_pharm_easy_medium_2026_06_21_a_highlight_cefazolin_allergy_08",
    path: ["rationale", "correct", "zh"],
    before: "曾在使用同一种抗生素后出现喉咙紧缩和荨麻疹，提示可能有严重即刻型超敏反应史，给 cefazolin 前必须跟进。铁剂恶心、抗生素导致稀便、不记得童年剂量，都不是同等的即刻过敏线索。",
    after: "使用同一种抗生素后曾出现喉咙发紧和荨麻疹，提示患者可能有严重的即刻型超敏反应史。给予头孢唑林前必须进一步核实。服铁剂后恶心、用抗生素后排稀便或不记得儿时用药剂量，都不属于这类即刻过敏线索。",
  }),
  setValue({
    id: "gpt_pharm_easy_medium_2026_06_21_a_highlight_cefazolin_allergy_08",
    path: ["stem", "zh"],
    before: "护士准备给予第一剂 cefazolin。标出给药前需要进一步跟进的病史发现。",
    after: "护士准备给予首剂头孢唑林。请标出给药前需要进一步核实的病史。",
  }),
]);
