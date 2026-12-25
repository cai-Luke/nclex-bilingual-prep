// MAINT-2026-12-25-FB01-S31-TRIAGE · s31 triage and lisinopril (Q16, Q14) (gemini-canonical)
// Preconditions from 8c0fbdda083ca6538841fa3cf7ba3d4ed613bc52
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gemini_c9_02",
    path: ["stem"],
    before: {"en": "The nurse in the emergency department (ED) is triaging several clients. Which clients require immediate (Level 1 or 2) intervention according to the Emergency Severity Index (ESI)? Select all that apply.", "zh": "急诊科 (ED) 护士正在对几位患者进行分诊。根据急诊严重指数 (ESI)，哪些患者需要立即（1 级或 2 级）干预？请选择所有适用项。"},
    after: {"en": "Which clients should be triaged at ESI Level 1 or Level 2 based on the findings provided? Select all that apply.", "zh": "根据所提供的评估结果，哪些患者应分诊为 ESI 1 级或 2 级？请选择所有适用项。"},
    note: "s31 Q16, Astra Pro adjudication 2026-12-25 B1+A2 (REPAIR): key A,C,D and option IDs/order unchanged.",
  }),
  setValue({
    id: "gemini_c9_02",
    path: ["options", {"id": "B"}],
    before: {"id": "B", "en": "A 45-year-old reporting epigastric pain and nausea after eating a large meal.", "zh": "一位 45 岁的患者，自述在大餐后出现上腹部疼痛和恶心。"},
    after: {"id": "B", "en": "A 45-year-old with a minor superficial abrasion, controlled bleeding, normal vital signs and no other injuries.", "zh": "一名45岁患者有轻微的浅表擦伤，出血已控制，生命体征正常，无其他损伤。"},
    note: "s31 Q16, Astra Pro adjudication 2026-12-25 B1+A2 (REPAIR): key A,C,D and option IDs/order unchanged.",
  }),
  setValue({
    id: "gemini_c9_02",
    path: ["options", {"id": "E"}],
    before: {"id": "E", "en": "A 75-year-old with a possible hip fracture after a fall, reporting pain as 8/10.", "zh": "一位 75 岁的患者，跌倒后可能发生髋部骨折，自述疼痛评分为 8/10。"},
    after: {"id": "E", "en": "A 45-year-old with mild unilateral lower-leg pain and swelling for 2 days after a long car trip. Vital signs are normal, there is no chest pain or shortness of breath, and laboratory testing and venous ultrasonography are anticipated.", "zh": "一名45岁患者长途乘车后出现单侧小腿轻度疼痛和肿胀，已持续2天。生命体征正常，无胸痛或呼吸困难，预计需要实验室检查及下肢静脉超声检查。"},
    note: "s31 Q16, Astra Pro adjudication 2026-12-25 B1+A2 (REPAIR): key A,C,D and option IDs/order unchanged.",
  }),
  setValue({
    id: "gemini_c9_02",
    path: ["rationale", "correct"],
    before: {"en": "Clients with stroke symptoms, signs of shock, and acute respiratory distress are high-acuity (ESI Level 2) because they have life- or organ-threatening conditions.", "zh": "患有中风症状、休克体征 和急性呼吸窘迫 的患者属于高敏锐度（ESI 2 级），因为他们患有危及生命或器官的疾病。"},
    after: {"en": "Sudden focal neurologic deficits, signs of possible circulatory compromise and increased work of breathing warrant high-priority triage because of the risk of rapid deterioration or organ injury. ESI Level 1 applies when immediate lifesaving intervention is required.", "zh": "突发局灶性神经功能缺损、可能出现循环功能障碍的体征，以及呼吸做功增加，均提示病情危急，需要优先分诊，因为患者可能迅速恶化或发生器官损伤。需要立即采取挽救生命措施时，应分为ESI 1级。"},
    note: "s31 Q16, Astra Pro adjudication 2026-12-25 B1+A2 (REPAIR): key A,C,D and option IDs/order unchanged.",
  }),
  setValue({
    id: "gemini_c9_02",
    path: ["rationale", "byChoice", {"refId": "B"}],
    before: {"refId": "B", "en": "ESI Level 3 or 4: Epigastric pain after a meal is often stable, though it requires diagnostic testing.", "zh": "ESI 3 或 4 级：餐后上腹部疼痛通常较稳定，尽管需要诊断测试。"},
    after: {"refId": "B", "en": "Lower acuity (ESI Level 4 or 5): a minor superficial abrasion with controlled bleeding and normal vital signs is not a high-risk situation and needs few or no resources.", "zh": "较低急危程度（ESI 4 或 5 级）：出血已控制、生命体征正常的轻微浅表擦伤不属于高危情况，所需医疗资源很少或不需要。"},
    note: "s31 Q16, Astra Pro adjudication 2026-12-25 B1+A2 (REPAIR): key A,C,D and option IDs/order unchanged.",
  }),
  setValue({
    id: "gemini_c9_02",
    path: ["rationale", "byChoice", {"refId": "D"}],
    before: {"refId": "D", "en": "ESI Level 2: Respiratory distress in an asthmatic child is a high-risk situation for respiratory failure.", "zh": "ESI 2 级：哮喘患儿的呼吸窘迫是呼吸衰竭的高风险情况。"},
    after: {"refId": "D", "en": "High priority: wheezing with intercostal muscle use shows increased work of breathing in a child with asthma, who can deteriorate rapidly to respiratory failure. A child who needs immediate lifesaving intervention meets ESI Level 1 criteria.", "zh": "高度优先：哮喘患儿出现喘鸣并使用肋间肌辅助呼吸，提示呼吸做功增加，可能迅速恶化为呼吸衰竭。需要立即采取挽救生命措施的患儿符合 ESI 1 级标准。"},
    note: "s31 Q16, Astra Pro adjudication 2026-12-25 B1+A2 (REPAIR): key A,C,D and option IDs/order unchanged.",
  }),
  setValue({
    id: "gemini_c9_02",
    path: ["rationale", "byChoice", {"refId": "E"}],
    before: {"refId": "E", "en": "ESI Level 3: A possible hip fracture with stable vital signs is urgent but not an immediate life threat.", "zh": "ESI 3 级：生命体征平稳的疑似髋部骨折属于紧急情况，但不会立即危及生命。"},
    after: {"refId": "E", "en": "The client has no apparent immediate high-risk features and is expected to require at least two types of resources, supporting ESI Level 3. New respiratory symptoms or instability would require immediate reassessment.", "zh": "该患者目前未见需要立即处理的高危表现，预计需要至少两类医疗资源，符合 ESI 3 级。若出现新的呼吸系统症状或生命体征不稳定，应立即重新评估。"},
    note: "s31 Q16, Astra Pro adjudication 2026-12-25 B1+A2 (REPAIR): key A,C,D and option IDs/order unchanged.",
  }),
  setValue({
    id: "trad_ppt_22",
    path: ["stem"],
    before: {"en": "The nurse is teaching a client about lisinopril. Which adverse effects should the nurse instruct the client to report? Select all that apply.", "zh": "护士正在教导患者有关赖诺普利的信息。护士应指示患者报告哪些不良反应？（多项选择）"},
    after: {"en": "A client is starting lisinopril for hypertension. Which findings are characteristic adverse effects of lisinopril? Select all that apply.", "zh": "一名患者因高血压开始服用赖诺普利。以下哪些表现属于赖诺普利的典型不良反应？请选择所有适用项。"},
    note: "s31 Q14, Astra Pro adjudication 2026-12-25 B3 (REPAIR): key A,B,D and option IDs/order unchanged.",
  }),
  setValue({
    id: "trad_ppt_22",
    path: ["rationale", "byChoice", {"refId": "B"}],
    before: {"refId": "B", "en": "Angioedema (swelling of lips/tongue) is a life-threatening adverse effect.", "zh": "血管性水肿（嘴唇/舌头肿胀）是危及生命的不良反应。"},
    after: {"refId": "B", "en": "Swelling of the lips or tongue may indicate life-threatening angioedema. Stop taking lisinopril and seek emergency medical care immediately.", "zh": "嘴唇或舌头肿胀可能提示危及生命的血管性水肿。应停止服用赖诺普利并立即寻求紧急医疗救助。"},
    note: "s31 Q14, Astra Pro adjudication 2026-12-25 B3 (REPAIR): key A,B,D and option IDs/order unchanged.",
  }),
  setValue({
    id: "trad_ppt_22",
    path: ["rationale", "byChoice", {"refId": "E"}],
    before: {"refId": "E", "en": "ACE inhibitors do not typically cause rapid fluid weight gain.", "zh": "ACE 抑制剂通常不会引起快速的液体体重增加。"},
    after: {"refId": "E", "en": "Rapid weight gain may indicate fluid retention and warrants prompt assessment, especially in a client with heart failure. It is not a typical direct effect of lisinopril.", "zh": "体重迅速增加可能提示液体潴留，应及时评估，尤其是心力衰竭患者。这并非赖诺普利的典型直接不良反应。"},
    note: "s31 Q14, Astra Pro adjudication 2026-12-25 B3 (REPAIR): key A,B,D and option IDs/order unchanged.",
  }),
  setValue({
    id: "trad_ppt_22",
    path: ["testTakingStrategy"],
    before: {"en": "Distinguish symptoms the client can report, such as persistent dry cough, swelling of the lips and tongue, or dizziness upon standing, from a lab finding such as elevated potassium.", "zh": "区分患者可以报告的症状（如持续性干咳、嘴唇和舌头肿胀或站立时头晕）与实验室检查结果（如血钾升高）。"},
    after: {"en": "Identify characteristic ACE inhibitor effects and distinguish them from other findings that may independently require evaluation. Remember that ACE inhibitors can increase serum potassium.", "zh": "识别 ACE 抑制剂的典型不良反应，并将其与其他同样可能需要评估的异常表现区分开来。记住 ACE 抑制剂可能使血钾升高。"},
    note: "s31 Q14, Astra Pro adjudication 2026-12-25 B3 (REPAIR): key A,B,D and option IDs/order unchanged.",
  }),
]);
