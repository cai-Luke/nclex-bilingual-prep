/**
 * BL-03 (R3 T10 return-1) U051: ekg_b1_sata_07 (banks/visual-canonical.json).
 * Builds on commit f165034 (2026-12-04-r3k-ekg_b1_sata_07.ts, Claude-authored, checked by a Codex
 * checker in R3-R T10): keeps its LaTeX-to-text formula fix in testTakingStrategy/en. Replaces the held
 * rationale ops: no universal absolute oliguria cutoff, 45 mL/hr not called adequate without weight, the
 * 6-hour KDIGO urine-output criterion, and no claim that output must fall at 140 bpm. Sibling fields
 * testTakingStrategy/en|zh carried the same inevitability claim and are qualified (OpenStax 19.4).
 * Producer: Claude Code (Opus 5.5) Team A producer subagent. Reviewer: pending Team B (Codex).
 * P15 declarative field-path setValue ops; before values read from origin/main ab89009.
 */
import { pathToFileURL } from "node:url";
import { runPatch, setValue, type PatchOp } from "../patch-raw";

const ID = "ekg_b1_sata_07";

export const ops: PatchOp[] = [
  setValue({
    id: ID,
    path: ["testTakingStrategy","en"],
    before: "Apply the principles of cardiac output: $CO = HR \times SV$. During tachycardia, diastole decreases, lowering SV and CO. Select assessment findings that represent systemic signs of decreased cardiac output (lungs, brain, blood pressure, heart muscle) and eliminate normal peripheral parameters.",
    after: "Apply the principles of cardiac output: cardiac output (CO) = heart rate (HR) × stroke volume (SV). During tachycardia, diastole shortens and SV can fall; CO may stay stable while the faster rate compensates, but it drops once the rate can no longer offset the smaller SV. Select assessment findings that represent systemic signs of decreased cardiac output (lungs, brain, blood pressure, heart muscle) and eliminate findings that do not by themselves show reduced perfusion.",
  }),
  setValue({
    id: ID,
    path: ["testTakingStrategy","zh"],
    before: "应用心输出量原理：心输出量（CO）= 心率（HR）× 搏出量（SV）。在心动过速期间，舒张期缩短，从而降低了搏出量和心输出量。选择代表心输出量减少的全身性评估发现（肺、脑、血压、心肌），排除正常的外周参数。",
    after: "应用心输出量原理：心输出量（CO）= 心率（HR）× 搏出量（SV）。在心动过速期间，舒张期缩短，搏出量可能减少；只要心率加快能够代偿，心输出量可保持稳定，但当心率加快不再能抵消搏出量的减少时，心输出量就会下降。选择代表心输出量减少的全身性评估发现（肺、脑、血压、心肌），排除本身不能说明灌注减少的发现。",
  }),
  setValue({
    id: ID,
    path: ["rationale","correct","en"],
    before: "At high heart rates (sustained sinus tachycardia > 140 bpm), diastolic filling time is significantly reduced, which decreases stroke volume and cardiac output. Signs of compromise include pulmonary congestion (shortness of breath, crackles), hypotension (SBP < 90 mmHg), cerebral hypoperfusion (confusion, restlessness), and myocardial ischemia (chest pain). Flushed warm skin and normal urine output (>30 mL/hr) do not suggest compromise.",
    after: "At a sustained sinus tachycardia of 140 bpm, diastolic filling time is shortened, which can reduce stroke volume. Cardiac output can stay stable while the faster rate offsets the smaller stroke volume, so the heart rate alone does not show compromise; the nurse looks for signs that output and perfusion have actually fallen. Signs of compromise include pulmonary congestion (shortness of breath, crackles), hypotension (SBP < 90 mmHg), cerebral hypoperfusion (confusion, restlessness), and myocardial ischemia (chest pain). Warm, flushed skin with strong radial pulses indicates preserved peripheral perfusion. A urine output of 45 mL/hr over 4 hours does not by itself establish compromise: oliguria is judged against body weight (less than 0.5 mL/kg/hr), the client's weight is not given, and the urine-output criterion for acute kidney injury requires at least 6 hours, so the nurse keeps trending it.",
  }),
  setValue({
    id: ID,
    path: ["rationale","correct","zh"],
    before: "在心率较高（持续窦性心动过速 > 140次/分）时，舒张期充盈时间明显缩短，从而降低搏出量和心输出量。受损体征包括肺淤血（呼吸急促、湿啰音）、低血压（收缩压 < 90 mmHg）、脑灌注不足（意识模糊、烦躁）和心肌缺血（胸痛）。皮肤潮红温暖和尿量正常（>30 mL/小时）不提示受损。",
    after: "持续窦性心动过速达140次/分时，舒张期充盈时间缩短，可使搏出量减少。只要心率加快能够抵消搏出量的减少，心输出量仍可保持稳定，因此仅凭心率不能说明已受损；护士应寻找心输出量和灌注确已下降的体征。受损体征包括肺淤血（呼吸急促、湿啰音）、低血压（收缩压 < 90 mmHg）、脑灌注不足（意识模糊、烦躁）和心肌缺血（胸痛）。皮肤温暖潮红且桡动脉搏动有力提示外周灌注良好。过去4小时尿量为每小时45 mL本身不能确定受损：少尿应按体重判断（低于0.5 mL/kg/小时），本题未给出患者体重，且急性肾损伤的尿量标准要求持续至少6小时，因此护士应继续监测其趋势。",
  }),
  setValue({
    id: ID,
    path: ["rationale","byChoice",5,"en"],
    before: "A urine output of 45 mL/hour is above the oliguria threshold (>30 mL/hr) and represents adequate renal perfusion.",
    after: "A urine output of 45 mL/hour over 4 hours does not by itself establish that perfusion is compromised. Oliguria is defined by body weight (less than 0.5 mL/kg/hour), and the client's weight is not given; for a 100-kg client, 45 mL/hour would be 0.45 mL/kg/hour, so the rate cannot be called adequate without the weight either. The urine-output criterion for acute kidney injury also requires the low rate to last at least 6 hours, longer than this 4-hour observation. Unlike the other findings, it is not direct evidence of compromise; the nurse continues to trend hourly output against the client's weight.",
  }),
  setValue({
    id: ID,
    path: ["rationale","byChoice",5,"zh"],
    before: "尿量每小时45 mL高于少尿阈值（>30 mL/小时），代表肾灌注充足。",
    after: "过去4小时尿量为每小时45 mL本身不能确定灌注已受损。少尿按体重定义（低于0.5 mL/kg/小时），而本题未给出患者体重；对于体重100 kg的患者，每小时45 mL相当于0.45 mL/kg/小时，因此在不知道体重时也不能称其为充足。急性肾损伤的尿量标准还要求低尿量持续至少6小时，长于本次4小时的观察。与其他发现不同，它不是受损的直接证据；护士应结合患者体重继续监测每小时尿量的趋势。",
  }),
];

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) runPatch(ops);
