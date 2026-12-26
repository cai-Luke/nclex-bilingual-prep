// MAINT-2026-12-26-FB01-S23-TEXT · s23 bounded text lane L1 (Q5, Q50, Q12, Q45, Q16) (visual-canonical)
// Preconditions from d3dbdb523dd982d030d1a980b02fea461fafb24a
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "ekg_b5_mc_02",
    path: ["rationale", "correct", "en"],
    before: "The client is exhibiting classic signs of digoxin toxicity (nausea, anorexia, visual disturbances like yellow-green halos, and bradycardia). Digoxin slows conduction through the AV node, causing bradycardia or heart blocks. The nurse's priority action is to withhold the medication (hold digoxin) and notify the healthcare provider to check digoxin and electrolyte levels. Administering more digoxin is contraindicated. Cardioversion is not indicated for stable bradycardia.",
    after: "Nausea, loss of appetite, yellow-green halos and bradycardia suggest digoxin toxicity. Withhold the dose, assess perfusion, continue cardiac monitoring and promptly notify the provider. Check the digoxin concentration, electrolytes and renal function. Escalate immediately if perfusion is impaired.",
    note: "s23 Q12, Astra Pro S23 independent adjudication (Project-Shrimp-S23-Independent-Adjudication-d3dbdb5.md, sha a763a255…) Observation 2: exact EN/ZH; key, IDs, order and scoring unchanged.",
  }),
  setValue({
    id: "ekg_b5_mc_02",
    path: ["rationale", "correct", "zh"],
    before: "该患者表现出地高辛中毒的经典体征（恶心、食欲不振、黄绿色光晕等视觉障碍以及心动过缓）。地高辛会减慢通过房室结的传导，引起心动过缓或房室传导阻滞。护士的首要措施是暂停给药（停用地高辛）并通知医生，以检查地高辛浓度和电解质水平。继续给予地高辛是禁忌的。电复律不适用于稳定的心动过缓。",
    after: "恶心、食欲减退、黄绿色光晕和心动过缓提示可能发生地高辛中毒。应暂停本次给药，评估灌注，持续心电监护并立即通知医生。检查地高辛血药浓度、电解质和肾功能。若灌注受损，应立即启动紧急处置。",
    note: "s23 Q12, Astra Pro S23 independent adjudication (Project-Shrimp-S23-Independent-Adjudication-d3dbdb5.md, sha a763a255…) Observation 2: exact EN/ZH; key, IDs, order and scoring unchanged.",
  }),
  setValue({
    id: "ekg_b5_mc_02",
    path: ["rationale", "byChoice", {"refId": "A"}, "en"],
    before: "Cardioversion is contraindicated for digoxin-induced arrhythmias because it can precipitate ventricular fibrillation.",
    after: "Cardioversion does not treat sinus bradycardia. When digoxin toxicity is suspected, delay elective cardioversion because of the risk of ventricular arrhythmias.",
    note: "s23 Q12, Astra Pro S23 independent adjudication (Project-Shrimp-S23-Independent-Adjudication-d3dbdb5.md, sha a763a255…) Observation 2: exact EN/ZH; key, IDs, order and scoring unchanged.",
  }),
  setValue({
    id: "ekg_b5_mc_02",
    path: ["rationale", "byChoice", {"refId": "A"}, "zh"],
    before: "地高辛引起的心律失常禁用电复律，因为它可能会诱发心室颤动。",
    after: "电复律不能治疗窦性心动过缓。怀疑地高辛中毒时，应推迟择期电复律，因为有发生室性心律失常的风险。",
    note: "s23 Q12, Astra Pro S23 independent adjudication (Project-Shrimp-S23-Independent-Adjudication-d3dbdb5.md, sha a763a255…) Observation 2: exact EN/ZH; key, IDs, order and scoring unchanged.",
  }),
  setValue({
    id: "ekg_b5_mc_02",
    path: ["rationale", "byChoice", {"refId": "B"}, "en"],
    before: "While hypokalemia increases digoxin toxicity risk, dietary potassium changes are too slow. The immediate action is withholding the drug; potassium level must be checked via lab draw.",
    after: "Check the potassium level before deciding whether replacement is needed. Dietary changes do not address the immediate risk.",
    note: "s23 Q12, Astra Pro S23 independent adjudication (Project-Shrimp-S23-Independent-Adjudication-d3dbdb5.md, sha a763a255…) Observation 2: exact EN/ZH; key, IDs, order and scoring unchanged.",
  }),
  setValue({
    id: "ekg_b5_mc_02",
    path: ["rationale", "byChoice", {"refId": "B"}, "zh"],
    before: "虽然低钾血症会增加地高辛中毒风险，但饮食补钾速度太慢。眼前的措施是停药；且必须通过抽血化验检查钾水平。",
    after: "应先检查血钾，再判断是否需要补钾。调整饮食无法处理眼前的风险。",
    note: "s23 Q12, Astra Pro S23 independent adjudication (Project-Shrimp-S23-Independent-Adjudication-d3dbdb5.md, sha a763a255…) Observation 2: exact EN/ZH; key, IDs, order and scoring unchanged.",
  }),
  setValue({
    id: "ekg_b5_mc_02",
    path: ["rationale", "byChoice", {"refId": "D"}, "en"],
    before: "Correct. Holding the medication and notifying the provider is the standard initial nursing action for suspected drug toxicity.",
    after: "Withholding the next digoxin dose prevents further exposure while the team urgently evaluates suspected toxicity.",
    note: "s23 Q12, Astra Pro S23 independent adjudication (Project-Shrimp-S23-Independent-Adjudication-d3dbdb5.md, sha a763a255…) Observation 2: exact EN/ZH; key, IDs, order and scoring unchanged.",
  }),
  setValue({
    id: "ekg_b5_mc_02",
    path: ["rationale", "byChoice", {"refId": "D"}, "zh"],
    before: "正确。暂停给药并通知医生是怀疑药物中毒时的标准初始护理措施。",
    after: "暂停下一次地高辛给药，可在团队紧急评估疑似中毒时避免继续用药。",
    note: "s23 Q12, Astra Pro S23 independent adjudication (Project-Shrimp-S23-Independent-Adjudication-d3dbdb5.md, sha a763a255…) Observation 2: exact EN/ZH; key, IDs, order and scoring unchanged.",
  }),
  setValue({
    id: "ekg_b5_mc_02",
    path: ["testTakingStrategy", "en"],
    before: "Identify the symptoms: nausea, anorexia, yellow-green halos, bradycardia. Connect these directly to digoxin toxicity (digoxin has a narrow therapeutic index: 0.5-2.0 ng/mL). The safety-first action for suspected toxicity is to hold the drug and contact the provider. Eliminate therapeutic or active feeding options.",
    after: "Link the gastrointestinal and visual symptoms with the slow pulse. Suspect digoxin toxicity and act promptly even before the concentration is available.",
    note: "s23 Q12, Astra Pro S23 independent adjudication (Project-Shrimp-S23-Independent-Adjudication-d3dbdb5.md, sha a763a255…) Observation 2: exact EN/ZH; key, IDs, order and scoring unchanged.",
  }),
  setValue({
    id: "ekg_b5_mc_02",
    path: ["testTakingStrategy", "zh"],
    before: "确定症状：恶心、食欲减退、黄绿色光晕、心动过缓。将这些直接与地高辛中毒联系起来（地高辛治疗窗窄：0.5-2.0 ng/mL）。怀疑中毒时的安全首选措施是停药并联系医生。排除给药或主动喂食的选项。",
    after: "将胃肠道症状和视觉异常与脉搏缓慢联系起来。怀疑地高辛中毒时，即使血药浓度结果尚未出来，也应及时采取措施。",
    note: "s23 Q12, Astra Pro S23 independent adjudication (Project-Shrimp-S23-Independent-Adjudication-d3dbdb5.md, sha a763a255…) Observation 2: exact EN/ZH; key, IDs, order and scoring unchanged.",
  }),
  setValue({
    id: "ekg_b5_mc_02",
    path: ["glossary", 0, "defZh"],
    before: "因体内地高辛蓄积，血药浓度过高引起的以胃肠道、神经系统及心律失常为主的毒性反应",
    after: "地高辛引起的毒性反应，可表现为胃肠道症状、视觉异常或心律失常。即使血药浓度未超出常用参考范围，也可能发生。",
    note: "s23 Q12, Astra Pro S23 independent adjudication (Project-Shrimp-S23-Independent-Adjudication-d3dbdb5.md, sha a763a255…) Observation 2: exact EN/ZH; key, IDs, order and scoring unchanged.",
  }),
]);
