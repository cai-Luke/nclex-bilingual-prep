// MAINT-2026-12-25-FB01-S27-Q21 · s27 q21 (gemini-canonical)
// Preconditions from 1b6bef19c346fb70b35d770e7f41b85a3682b3b8
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gemini_d10_09",
    path: ["stem", "en"],
    before: "A pregnant client at 34 weeks gestation presents with a headache and 'seeing spots'. Her blood pressure is 162/110 mmHg and urinalysis shows 3+ protein.",
    after: "At 34 weeks’ gestation, a client has a persistent headache, visual spots, 3+ proteinuria and a blood pressure of 162/110 mm Hg that remains in the severe range on repeat measurement. The obstetric team is treating the hypertension urgently. IV magnesium sulfate is infusing. Complete the nursing safety plan.",
    note: "Astra Pro s27 independent adjudication (ASTRA-PRO-S27-INDEPENDENT-ADJUDICATION-2026-12-25.md, sha b90caeba…) Q21 REPAIR: exact EN/ZH; key, IDs and order unchanged.",
  }),
  setValue({
    id: "gemini_d10_09",
    path: ["stem", "zh"],
    before: "一名孕 34 周的孕妇出现头痛和“眼前冒金星”。她的血压为 162/110 mmHg，尿检显示尿蛋白 3+。",
    after: "一名孕 34 周的患者持续头痛、眼前出现光斑，尿蛋白 3+，血压为 162/110 mm Hg，复测仍处于重度高血压范围。产科团队正紧急处理高血压，患者正在静脉输注硫酸镁。请完成护理安全计划。",
    note: "Astra Pro s27 independent adjudication (ASTRA-PRO-S27-INDEPENDENT-ADJUDICATION-2026-12-25.md, sha b90caeba…) Q21 REPAIR: exact EN/ZH; key, IDs and order unchanged.",
  }),
  setValue({
    id: "gemini_d10_09",
    path: ["clozeStem", "en"],
    before: "The priority nursing action is to initiate {{1}} and monitor for {{2}}.",
    after: "The immediate safety priorities are {{1}} and monitoring for {{2}}.",
    note: "Astra Pro s27 independent adjudication (ASTRA-PRO-S27-INDEPENDENT-ADJUDICATION-2026-12-25.md, sha b90caeba…) Q21 REPAIR: exact EN/ZH; key, IDs and order unchanged.",
  }),
  setValue({
    id: "gemini_d10_09",
    path: ["clozeStem", "zh"],
    before: "首要的护理措施是开始 {{1}} 并监测 {{2}}。",
    after: "护士当前应优先安排{{1}}，并监测有无{{2}}。",
    note: "Astra Pro s27 independent adjudication (ASTRA-PRO-S27-INDEPENDENT-ADJUDICATION-2026-12-25.md, sha b90caeba…) Q21 REPAIR: exact EN/ZH; key, IDs and order unchanged.",
  }),
  setValue({
    id: "gemini_d10_09",
    path: ["dropdowns", {"id": "1"}, "options", {"id": "o1"}, "zh"],
    before: "癫痫预防措施",
    after: "预防抽搐相关损伤的安全措施",
    note: "Astra Pro s27 independent adjudication (ASTRA-PRO-S27-INDEPENDENT-ADJUDICATION-2026-12-25.md, sha b90caeba…) Q21 REPAIR: exact EN/ZH; key, IDs and order unchanged.",
  }),
  setValue({
    id: "gemini_d10_09",
    path: ["dropdowns", {"id": "1"}, "options", {"id": "o2"}, "en"],
    before: "fluid bolus",
    after: "a fluid bolus",
    note: "Astra Pro s27 independent adjudication (ASTRA-PRO-S27-INDEPENDENT-ADJUDICATION-2026-12-25.md, sha b90caeba…) Q21 REPAIR: exact EN/ZH; key, IDs and order unchanged.",
  }),
  setValue({
    id: "gemini_d10_09",
    path: ["dropdowns", {"id": "1"}, "options", {"id": "o2"}, "zh"],
    before: "液体推注",
    after: "快速静脉补液",
    note: "Astra Pro s27 independent adjudication (ASTRA-PRO-S27-INDEPENDENT-ADJUDICATION-2026-12-25.md, sha b90caeba…) Q21 REPAIR: exact EN/ZH; key, IDs and order unchanged.",
  }),
  setValue({
    id: "gemini_d10_09",
    path: ["rationale", "correct", "en"],
    before: "Severe preeclampsia puts the client at high risk for eclampsia (seizures). Seizure precautions are vital. Magnesium sulfate is typically given for prevention, requiring close monitoring for toxicity (e.g., loss of DTRs).",
    after: "Severe preeclampsia increases seizure risk. Use seizure precautions while urgent blood pressure treatment continues. Magnesium sulfate helps prevent eclamptic seizures. Monitor respirations, deep tendon reflexes and urine output during the infusion. Depressed reflexes or respiratory depression require immediate assessment for toxicity.",
    note: "Astra Pro s27 independent adjudication (ASTRA-PRO-S27-INDEPENDENT-ADJUDICATION-2026-12-25.md, sha b90caeba…) Q21 REPAIR: exact EN/ZH; key, IDs and order unchanged.",
  }),
  setValue({
    id: "gemini_d10_09",
    path: ["rationale", "correct", "zh"],
    before: "重度子痫前期使患者处于子痫（抽搐）的高风险中。癫痫预防措施至关重要。通常给予硫酸镁进行预防，这需要密切监测中毒情况（例如深反射消失）。",
    after: "重度子痫前期会增加抽搐风险。紧急降压的同时，应采取预防抽搐相关损伤的安全措施。硫酸镁有助于预防子痫发作。输注期间应监测呼吸、深腱反射和尿量。反射减弱或呼吸抑制时应立即评估有无镁中毒。",
    note: "Astra Pro s27 independent adjudication (ASTRA-PRO-S27-INDEPENDENT-ADJUDICATION-2026-12-25.md, sha b90caeba…) Q21 REPAIR: exact EN/ZH; key, IDs and order unchanged.",
  }),
  setValue({
    id: "gemini_d10_09",
    path: ["testTakingStrategy", "en"],
    before: "Prioritize safety (seizure risk) in high-risk obstetric clients.",
    after: "Separate treatment of severe hypertension from seizure prevention. Link drug monitoring to the therapy actually being given.",
    note: "Astra Pro s27 independent adjudication (ASTRA-PRO-S27-INDEPENDENT-ADJUDICATION-2026-12-25.md, sha b90caeba…) Q21 REPAIR: exact EN/ZH; key, IDs and order unchanged.",
  }),
  setValue({
    id: "gemini_d10_09",
    path: ["testTakingStrategy", "zh"],
    before: "在高风险产科患者中优先考虑安全（抽搐风险）。",
    after: "区分重度高血压的处理与子痫发作的预防，并根据患者实际接受的药物治疗确定监测重点。",
    note: "Astra Pro s27 independent adjudication (ASTRA-PRO-S27-INDEPENDENT-ADJUDICATION-2026-12-25.md, sha b90caeba…) Q21 REPAIR: exact EN/ZH; key, IDs and order unchanged.",
  }),
  setValue({
    id: "gemini_d10_09",
    path: ["glossary", 0, "defZh"],
    before: "妊娠期出现的高血压和蛋白尿",
    after: "按 NICE 标准，妊娠 20 周后新发高血压，并新出现蛋白尿、母体器官功能障碍或子宫胎盘功能障碍中的至少一项。",
    note: "Astra Pro s27 independent adjudication (ASTRA-PRO-S27-INDEPENDENT-ADJUDICATION-2026-12-25.md, sha b90caeba…) Q21 REPAIR: exact EN/ZH; key, IDs and order unchanged.",
  }),
]);
