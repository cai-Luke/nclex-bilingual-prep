import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gpt_case_acute_hemolytic_transfusion_reaction_01_bowtie",
    path: ["stem","zh"],
    before: "一名患者开始输注红细胞后 12 分钟内出现发热、寒战、双侧腰痛、低血压、血红蛋白尿和濒危感。停止输血 30 分钟后，患者低血压加重，少尿且尿呈葡萄酒色，穿刺部位渗血，血小板 104 ×10³/µL，纤维蛋白原 140 mg/dL，INR 1.8，aPTT 52 秒，LDH 1,840 U/L，胆红素 4.2 mg/dL，结合珠蛋白 <10 mg/dL。请选择最可能的病情、两个优先措施和两个需要监测的参数来完成 bow-tie。",
    after: "一名患者开始输注红细胞后 12 分钟内出现发热、寒战、双侧腰痛、低血压、血红蛋白尿，并有大难临头感。停止输血 30 分钟后，患者低血压加重，少尿且尿呈葡萄酒色，穿刺部位渗血，血小板 104 ×10³/µL，纤维蛋白原 140 mg/dL，INR 1.8，aPTT 52 秒，LDH 1,840 U/L，胆红素 4.2 mg/dL，结合珠蛋白 <10 mg/dL。请选择最可能的病情、两项优先措施及两项监测指标，完成蝴蝶结图（bow-tie）。",
  }),
]);
