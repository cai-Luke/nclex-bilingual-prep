import { runPatch, type PatchOp } from "../patch-raw";

const ops: PatchOp[] = [
  {
    "kind": "setValue",
    "id": "gpt_case_aki_2026_06_16_case_prerenal_aki_hyperkalemia_01",
    "path": [
      "caseStudy",
      "exhibits",
      0,
      "content",
      "zh"
    ],
    "before": "三个月前基线肌酐 1.4 mg/dL，eGFR 48 mL/min/1.73 m²。居家用药：二甲双胍 1000 mg 每日两次、赖诺普利 20 mg 每日一次、布洛芬按需；机构 MAR 证实两天前给予布洛芬 400 mg。入院时患者干燥、疲乏，仅对人物定向，反复询问自己在哪里，嘴唇干裂、黏膜发黏，弥漫性腹部绞痛、恶心，数小时未排尿。医嘱包括建立外周 IV、0.9% 氯化钠 500 mL bolus、连续心电监测、12 导联 ECG、BMP、CBC、尿常规显微镜检查、床旁血糖、膀胱扫描，并在肾功能复评前暂停二甲双胍和赖诺普利。",
    "after": "三个月前基线肌酐 1.4 mg/dL，eGFR 48 mL/min/1.73 m²。居家用药：二甲双胍 1000 mg 每日两次、赖诺普利 20 mg 每日一次、布洛芬按需；机构 MAR 证实两天前给予布洛芬 400 mg。入院时患者干燥、疲乏，仅对人物定向，反复询问自己在哪里，嘴唇干裂、黏膜发黏，弥漫性腹部绞痛、恶心，数小时未排尿。医嘱包括建立外周静脉通路、快速静脉输注 500 mL 生理盐水、连续心电监测、12 导联 ECG、BMP、CBC、尿常规显微镜检查、床旁血糖、膀胱扫描，并在肾功能复评前暂停二甲双胍和赖诺普利。"
  },
  {
    "kind": "setValue",
    "id": "gpt_case_aki_2026_06_16_case_prerenal_aki_hyperkalemia_01",
    "path": [
      "caseStudy",
      "stages",
      0,
      "exhibits",
      0,
      "content",
      "zh"
    ],
    "before": "第一袋 0.9% 氯化钠 500 mL bolus 在 30 分钟内输入。随后医嘱第二袋 500 mL bolus，再以 150 mL/hr 持续输注。置入 Foley 导尿管后引流出 30 mL 深色浓缩尿。接下来 90 分钟总尿量 18 mL，约 0.15 mL/kg/hr。复测生命体征：HR 106，BP 92/58，RR 18，SpO₂ 97%。高尖 T 波持续存在。复查居家用药：二甲双胍、赖诺普利和 PRN 布洛芬。二甲双胍和赖诺普利已暂停，但医嘱未处理布洛芬。",
    "after": "首次快速输注 500 mL 生理盐水，30 分钟内输完。随后医嘱再快速输注 500 mL，再以 150 mL/hr 持续输注生理盐水。置入留置导尿管后引流出 30 mL 深色浓缩尿。接下来 90 分钟总尿量 18 mL，约 0.15 mL/kg/hr。复测生命体征：HR 106，BP 92/58，RR 18，SpO₂ 97%。高尖 T 波持续存在。复查居家用药：二甲双胍、赖诺普利和 PRN 布洛芬。二甲双胍和赖诺普利已暂停，但医嘱未处理布洛芬。"
  },
  {
    "kind": "setValue",
    "id": "gpt_case_aki_2026_06_16_case_prerenal_aki_hyperkalemia_01",
    "path": [
      "caseStudy",
      "questions",
      3,
      "rationale",
      "correct",
      "zh"
    ],
    "before": "高钾血症合并 ECG 传导改变时，葡萄糖酸钙应首先使用，因为它能迅速稳定心肌膜，但不会降低血清钾。随后按方案给予胰岛素合并葡萄糖，使钾转入细胞。由于该患者有酸中毒，医嘱中的碳酸氢钠也可使用；但口服 SPS 应提出疑问，因为患者明显恶心且意识水平下降，口服既不安全也不可靠。即使给予了葡萄糖，胰岛素仍可导致延迟性低血糖，因此用药后必须继续监测血糖。",
    "after": "高钾血症合并 ECG 传导改变时，葡萄糖酸钙应首先使用，因为它能迅速稳定心肌膜，但不会降低血清钾。随后按方案给予胰岛素合并葡萄糖，使钾转入细胞。由于该患者有酸中毒，医嘱中的碳酸氢钠也可使用；但应核实口服聚苯乙烯磺酸钠的医嘱，因为患者明显恶心且意识水平下降，口服既不安全也不可靠。即使给予了葡萄糖，胰岛素仍可导致延迟性低血糖，因此用药后必须继续监测血糖。"
  },
  {
    "kind": "setValue",
    "id": "gpt_case_aki_2026_06_16_case_prerenal_aki_hyperkalemia_01",
    "path": [
      "caseStudy",
      "questions",
      4,
      "matrix",
      "rows",
      5,
      "zh"
    ],
    "before": "继续严格出入量记录，并通过 Foley 导尿管每小时测量尿量。",
    "after": "继续严格记录出入量，并通过留置导尿管每小时测量尿量。"
  }
];

runPatch(ops);
