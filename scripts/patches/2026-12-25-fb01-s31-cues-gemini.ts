// MAINT-2026-12-25-FB01-S31-CUES · s31 cue removal (Q18, Q28, Q29) (gemini-canonical)
// Preconditions from 8c0fbdda083ca6538841fa3cf7ba3d4ed613bc52
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gemini_ppt_ngn_2026_06_22_q2",
    path: ["stem"],
    before: {"en": "A client with severe hypokalemia is prescribed intravenous potassium chloride 40 mEq in 250 mL of normal saline to be administered via a central venous catheter using an infusion pump with continuous cardiac monitoring. Select the primary safety concern, two priority nursing actions, and two clinical parameters to monitor to ensure safe administration.", "zh": "一名患者因严重低钾血症被开具了静脉输注氯化钾 40 mEq（加入 250 mL 生理盐水）的医嘱，要求通过中心静脉导管、使用输液泵并在连续心电监护下给药。请选择首要的安全关注点、两项优先护理措施以及两个要监测的临床参数，以确保安全给药。"},
    after: {"en": "An adult with severe hypokalemia is prescribed 40 mEq of potassium chloride in 250 mL of 0.9% sodium chloride through a central venous catheter. The prescribed infusion rate has been verified against the unit's protocol. Select the most relevant risk among those listed, two priority nursing actions and two parameters to monitor during the infusion.", "zh": "一名重度低钾血症成人患者需经中心静脉导管输注含氯化钾40 mEq的0.9%氯化钠溶液250 mL。已按病区规程核实医嘱规定的输注速度。请选择所列风险中最相关的一项、两项优先护理措施及输注期间需监测的两项指标。"},
    note: "s31 Q18 C1, Astra Pro independent adjudication 2026-12-25 (REPAIR): key, IDs and order unchanged.",
  }),
  setValue({
    id: "gemini_ppt_ngn_2026_06_22_q2",
    path: ["bowtie", "condition", "prompt"],
    before: {"en": "Primary safety concern", "zh": "首要的安全关注点"},
    after: {"en": "Most relevant risk listed", "zh": "所列风险中最相关的一项"},
    note: "s31 Q18 C1, Astra Pro independent adjudication 2026-12-25 (REPAIR): key, IDs and order unchanged.",
  }),
  setValue({
    id: "gemini_ppt_ngn_2026_06_22_q2",
    path: ["rationale", "byChoice", {"refId": "act_filter"}],
    before: {"refId": "act_filter", "en": "Line filters are not required or indicated for potassium infusions and do not prevent local irritation.", "zh": "输注钾不需要或不适用管路过滤器，且这不能预防局部刺激。"},
    after: {"refId": "act_filter", "en": "Filter requirements depend on the formulation and applicable policy. A 0.22-micron filter is not universally required for all potassium infusions.", "zh": "是否使用过滤器应依据具体制剂说明及适用规程。并非所有静脉补钾都必须使用0.22微米过滤器。"},
    note: "s31 Q18 C1, Astra Pro independent adjudication 2026-12-25 (REPAIR): key, IDs and order unchanged.",
  }),
  setValue({
    id: "gemini_ppt_ngn_2026_06_22_q2",
    path: ["rationale", "byChoice", {"refId": "act_verify_patency"}],
    before: {"refId": "act_verify_patency", "en": "Confirming central-line patency is crucial before infusing concentrated potassium to reduce extravasation and rapid-infusion risks.", "zh": "输注高浓度钾之前确认中心静脉导管通畅，对于降低外渗和快速输注风险至关重要。"},
    after: {"refId": "act_verify_patency", "en": "Verify catheter patency to reduce the risk of leakage and tissue injury. The infusion device controls the delivery rate.", "zh": "核实导管通畅，以降低渗漏及组织损伤风险。输液设备用于控制给药速度。"},
    note: "s31 Q18 C1, Astra Pro independent adjudication 2026-12-25 (REPAIR): key, IDs and order unchanged.",
  }),
  setValue({
    id: "gemini_ppt_ngn_2026_06_22_q2",
    path: ["rationale", "correct"],
    before: {"en": "Intravenous potassium chloride is a high-alert, vein-irritating medication that can cause severe tissue injury if extravasation occurs and life-threatening dysrhythmias if infused too rapidly. It must never be administered by IV push. A concentrated 40 mEq/250 mL infusion should be administered through a central venous catheter using an infusion pump with continuous cardiac monitoring. The nurse verifies central-line patency, monitors the insertion site and tubing for leakage or local injury, and monitors ECG rhythm for potassium-related dysrhythmias. Filter needles/line filters are not required for potassium. Fluid overload is not the primary safety concern for this 250 mL infusion.", "zh": "静脉输注氯化钾是一种高危、强烈刺激静脉的药物；若发生外渗可造成严重组织损伤，若输注过快可导致危及生命的心律失常。绝不能通过静脉推注给药。40 mEq/250 mL 的高浓度输注应通过中心静脉导管、使用输液泵并在连续心电监护下进行。护士需核实中心静脉导管通畅，监测穿刺部位和管路是否有渗漏或局部损伤，并通过心电图监测与血钾相关的心律失常。输钾不需要过滤针或管路过滤器。对于这 250 mL 的输注，液体负荷过重不是首要安全问题。"},
    after: {"en": "Intravenous potassium chloride is a high-alert, vein-irritating medication that can cause severe tissue injury if extravasation occurs and life-threatening dysrhythmias if infused too rapidly. It must never be administered by IV push. The infusion is given at a controlled rate using an infusion device, with cardiac assessment and repeat serum potassium measurement as indicated. The nurse verifies catheter patency, monitors the insertion site and tubing for leakage or local injury, and monitors ECG rhythm for potassium-related dysrhythmias. Filter requirements depend on the formulation and applicable policy. Fluid overload is not the most relevant listed risk for this 250 mL infusion.", "zh": "静脉输注氯化钾是一种高危、强烈刺激静脉的药物；若发生外渗可造成严重组织损伤，若输注过快可导致危及生命的心律失常。绝不能通过静脉推注给药。应使用输液设备以受控速度输注，并根据需要进行心脏评估和复查血钾。护士需核实导管通畅，监测穿刺部位和管路是否有渗漏或局部损伤，并通过心电图监测与血钾相关的心律失常。是否使用过滤器取决于具体制剂及适用规程。对于这 250 mL 的输注，液体负荷过重不是所列风险中最相关的一项。"},
    note: "s31 Q18 C1, Astra Pro independent adjudication 2026-12-25 (REPAIR): key, IDs and order unchanged.",
  }),
]);
