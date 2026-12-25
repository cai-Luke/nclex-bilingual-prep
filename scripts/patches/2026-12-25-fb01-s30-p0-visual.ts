// MAINT-2026-12-25-FB01-S30-P0 · s30 P0 clinical (lane A) (visual-canonical)
// Preconditions from e4161aa1f53e1b941f1b6d40e34176ca25047b7d
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "ekg_b2_mc_08",
    path: ["options", {"id": "B"}, "en"],
    before: "Beta-blocker or calcium channel blocker",
    after: "Beta blocker or nondihydropyridine calcium channel blocker",
    note: "s30 Q34, Astra Pro S30 independent adjudication (ASTRA-PRO-S30-INDEPENDENT-ADJUDICATION-2026-12-25.md, sha 1c52cc7a…) REPAIR: exact EN/ZH; key, IDs and order unchanged.",
  }),
  setValue({
    id: "ekg_b2_mc_08",
    path: ["options", {"id": "B"}, "zh"],
    before: "β受体阻滞剂或钙通道阻滞剂",
    after: "β 受体阻滞剂或非二氢吡啶类钙通道阻滞剂",
    note: "s30 Q34, Astra Pro S30 independent adjudication (ASTRA-PRO-S30-INDEPENDENT-ADJUDICATION-2026-12-25.md, sha 1c52cc7a…) REPAIR: exact EN/ZH; key, IDs and order unchanged.",
  }),
  setValue({
    id: "ekg_b2_mc_08",
    path: ["rationale", "correct", "en"],
    before: "In atrial fibrillation with rapid ventricular response (ventricular rate > 100 bpm), the immediate medical goal is rate control to preserve diastolic filling time and cardiac output. First-line agents include calcium channel blockers (e.g., diltiazem) or beta-blockers (e.g., metoprolol, esmolol). Anticoagulation/antiplatelet therapy is crucial long-term, but acute control of a rapid ventricular rate is the immediate priority. Epinephrine and atropine would increase the heart rate and are contraindicated.",
    after: "In stable atrial fibrillation with a rapid ventricular response and no preexcitation, a beta blocker can slow conduction through the AV node. Diltiazem or verapamil is another first-line option if left ventricular ejection fraction is above 40%. Assess stroke risk and the need for anticoagulation separately.",
    note: "s30 Q34, Astra Pro S30 independent adjudication (ASTRA-PRO-S30-INDEPENDENT-ADJUDICATION-2026-12-25.md, sha 1c52cc7a…) REPAIR: exact EN/ZH; key, IDs and order unchanged.",
  }),
  setValue({
    id: "ekg_b2_mc_08",
    path: ["rationale", "correct", "zh"],
    before: "在伴有快速心室率的心房颤动（心室率 > 100次/分）中，眼前的治疗目标是控制心率以维持舒张充盈时间和心输出量。首选药物包括钙通道阻滞剂（如地尔硫䓬）或β受体阻滞剂（如美托洛尔、艾司洛尔）。长期抗凝/抗血小板治疗非常关键，但急性控制快速心室率是眼下的首要任务。肾上腺素和阿托品会增加心率，属于禁忌药物。",
    after: "对于血流动力学稳定、伴快速心室率且无预激的房颤患者，β 受体阻滞剂可减慢房室结传导。若左心室射血分数大于 40%，地尔硫䓬或维拉帕米也是一线选择。应另行评估卒中风险及抗凝治疗的必要性。",
    note: "s30 Q34, Astra Pro S30 independent adjudication (ASTRA-PRO-S30-INDEPENDENT-ADJUDICATION-2026-12-25.md, sha 1c52cc7a…) REPAIR: exact EN/ZH; key, IDs and order unchanged.",
  }),
  setValue({
    id: "ekg_b2_mc_08",
    path: ["rationale", "byChoice", {"refId": "D"}, "en"],
    before: "Platelet inhibitors (like aspirin) or anticoagulants are important for stroke prevention, but they do not actively reduce the heart rate.",
    after: "Antiplatelet drugs do not slow the ventricular rate. For patients who need anticoagulation for AF, aspirin alone or with clopidogrel cannot substitute for it.",
    note: "s30 Q34, Astra Pro S30 independent adjudication (ASTRA-PRO-S30-INDEPENDENT-ADJUDICATION-2026-12-25.md, sha 1c52cc7a…) REPAIR: exact EN/ZH; key, IDs and order unchanged.",
  }),
  setValue({
    id: "ekg_b2_mc_08",
    path: ["rationale", "byChoice", {"refId": "D"}, "zh"],
    before: "血小板抑制剂（如阿司匹林）或抗凝剂对于防脑卒中很重要，但它们不能主动减慢心率。",
    after: "抗血小板药物不能减慢心室率。对因房颤需要抗凝的患者，单用阿司匹林或将其与氯吡格雷合用均不能替代抗凝治疗。",
    note: "s30 Q34, Astra Pro S30 independent adjudication (ASTRA-PRO-S30-INDEPENDENT-ADJUDICATION-2026-12-25.md, sha 1c52cc7a…) REPAIR: exact EN/ZH; key, IDs and order unchanged.",
  }),
  setValue({
    id: "ekg_b2_mc_08",
    path: ["rationale", "byChoice", {"refId": "B"}, "en"],
    before: "Correct. Beta-blockers and non-dihydropyridine calcium channel blockers are the standard first-line drugs used for rate control in acute AFib.",
    after: "Select an AV nodal blocker appropriate for the patient's blood pressure and ventricular function. Avoid AV nodal blockers in preexcited AF.",
    note: "s30 Q34, Astra Pro S30 independent adjudication (ASTRA-PRO-S30-INDEPENDENT-ADJUDICATION-2026-12-25.md, sha 1c52cc7a…) REPAIR: exact EN/ZH; key, IDs and order unchanged.",
  }),
  setValue({
    id: "ekg_b2_mc_08",
    path: ["rationale", "byChoice", {"refId": "B"}, "zh"],
    before: "正确。β受体阻滞剂和非二氢吡啶类钙通道阻滞剂是急性房颤率控制的标准一线药物。",
    after: "应根据患者的血压及心室功能选择合适的房室结阻滞药。房颤伴预激时应避免使用房室结阻滞药。",
    note: "s30 Q34, Astra Pro S30 independent adjudication (ASTRA-PRO-S30-INDEPENDENT-ADJUDICATION-2026-12-25.md, sha 1c52cc7a…) REPAIR: exact EN/ZH; key, IDs and order unchanged.",
  }),
  setValue({
    id: "ekg_b2_mc_08",
    path: ["rationale", "byChoice", {"refId": "A"}, "en"],
    before: "Epinephrine is a sympathetic stimulant that increases heart rate and contractility; it would dangerously accelerate the ventricular rate.",
    after: "Epinephrine can increase heart rate and does not provide ventricular rate control here.",
    note: "s30 Q34, Astra Pro S30 independent adjudication (ASTRA-PRO-S30-INDEPENDENT-ADJUDICATION-2026-12-25.md, sha 1c52cc7a…) REPAIR: exact EN/ZH; key, IDs and order unchanged.",
  }),
  setValue({
    id: "ekg_b2_mc_08",
    path: ["rationale", "byChoice", {"refId": "A"}, "zh"],
    before: "肾上腺素是交感神经兴奋剂，可增加心率和收缩力；这会危险地加速心室率。",
    after: "肾上腺素可加快心率，不能用于控制本例的心室率。",
    note: "s30 Q34, Astra Pro S30 independent adjudication (ASTRA-PRO-S30-INDEPENDENT-ADJUDICATION-2026-12-25.md, sha 1c52cc7a…) REPAIR: exact EN/ZH; key, IDs and order unchanged.",
  }),
  setValue({
    id: "ekg_b2_mc_08",
    path: ["rationale", "byChoice", {"refId": "C"}, "en"],
    before: "Atropine is an anticholinergic used to speed up the heart in bradycardia. It is contraindicated in tachycardia.",
    after: "Atropine can raise heart rate in symptomatic bradycardia. It does not treat this rapid ventricular response.",
    note: "s30 Q34, Astra Pro S30 independent adjudication (ASTRA-PRO-S30-INDEPENDENT-ADJUDICATION-2026-12-25.md, sha 1c52cc7a…) REPAIR: exact EN/ZH; key, IDs and order unchanged.",
  }),
  setValue({
    id: "ekg_b2_mc_08",
    path: ["rationale", "byChoice", {"refId": "C"}, "zh"],
    before: "阿托品是一种抗胆碱能药物，用于在心动过缓时加快心率。在心动过速中属禁忌。",
    after: "阿托品可用于提高有症状的心动过缓患者的心率，不能治疗本例的快速心室反应。",
    note: "s30 Q34, Astra Pro S30 independent adjudication (ASTRA-PRO-S30-INDEPENDENT-ADJUDICATION-2026-12-25.md, sha 1c52cc7a…) REPAIR: exact EN/ZH; key, IDs and order unchanged.",
  }),
  setValue({
    id: "ekg_b2_mc_08",
    path: ["testTakingStrategy", "en"],
    before: "Identify the patient's condition: AFib with rapid ventricular response (HR 145). Connect the clinical problem (tachycardia due to rapid conduction) to the pharmacological solution: blocking the AV node to slow conduction. Select metoprolol/diltiazem (beta/calcium blockers) which are AV node blocking agents.",
    after: "Identify the treatment goal, check stability and look for preexcitation before considering drugs that slow AV nodal conduction.",
    note: "s30 Q34, Astra Pro S30 independent adjudication (ASTRA-PRO-S30-INDEPENDENT-ADJUDICATION-2026-12-25.md, sha 1c52cc7a…) REPAIR: exact EN/ZH; key, IDs and order unchanged.",
  }),
  setValue({
    id: "ekg_b2_mc_08",
    path: ["testTakingStrategy", "zh"],
    before: "确定患者状况：伴有快速心室率的房颤（心率145）。将临床问题（传导过快引起的心动过速）与药物治疗方案联系起来：阻断房室结以减慢传导。选择美托洛尔/地尔硫䓬（β/钙通道阻滞剂），这类药物是房室结阻滞剂。",
    after: "先明确治疗目标，评估血流动力学是否稳定及有无预激，再考虑使用减慢房室结传导的药物。",
    note: "s30 Q34, Astra Pro S30 independent adjudication (ASTRA-PRO-S30-INDEPENDENT-ADJUDICATION-2026-12-25.md, sha 1c52cc7a…) REPAIR: exact EN/ZH; key, IDs and order unchanged.",
  }),
]);
