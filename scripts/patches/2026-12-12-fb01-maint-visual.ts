import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "ekg_b2_mc_07",
    path: ["testTakingStrategy"],
    before: {"en": "Identify the pathognomonic visual description of 'saw-tooth' pattern which always corresponds to Atrial Flutter. To determine the conduction ratio, divide the atrial rate (300) by the ventricular rate (75), which yields 4, confirming 4:1 conduction.", "zh": "识别特征性的“锯齿状”模式视觉描述，它总是对应于心房扑动。要确定传导比例，中心房率（300）除以心室率（75），结果为4，证实是 4:1 传导。"},
    after: {"en": "Identify the pathognomonic visual description of 'saw-tooth' pattern which is characteristic of atrial flutter. To determine the conduction ratio, divide the atrial rate (300) by the ventricular rate (75), which yields 4, confirming 4:1 conduction.", "zh": "识别特征性的“锯齿状”模式视觉描述，这是心房扑动的特征。要确定传导比例，将心房率（300）除以心室率（75），结果为4，证实是 4:1 传导。"},
    note: "MAINT-2026-12-12-FB01-MAINT MAINT-2026-12-12-FB01-MAINT ZH: 中心房率 garble; also drops 'always' (EN/ZH).",
  }),
]);
