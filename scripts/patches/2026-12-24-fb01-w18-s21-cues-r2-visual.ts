// MAINT-2026-12-24-FB01-W18-S21-CUES · #203 r2 Q55/Q8 feedback fixes (visual-canonical)
// Preconditions from 70e2cc6f84dd4153d178f32576378fa6f99d706a
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "ekg_b1_sata_07",
    path: ["rationale", "correct", "en"],
    before: "At a sustained sinus tachycardia of 140 bpm, diastolic filling time is shortened, which can reduce stroke volume. Cardiac output can stay stable while the faster rate offsets the smaller stroke volume, so the heart rate alone does not show compromise; the nurse looks for signs that output and perfusion have actually fallen. Signs of compromise include pulmonary congestion (shortness of breath, crackles), hypotension (SBP < 90 mmHg), cerebral hypoperfusion (confusion, restlessness), and myocardial ischemia (chest pain). Warm, flushed skin with strong radial pulses indicates preserved peripheral perfusion. A urine output of 45 mL/hr over 4 hours does not by itself establish compromise: oliguria is judged against body weight (less than 0.5 mL/kg/hr), the client's weight is not given, and the urine-output criterion for acute kidney injury requires at least 6 hours, so the nurse keeps trending it.",
    after: "At 140 beats/min, shorter filling time can reduce stroke volume. The rate alone does not establish impaired perfusion. Hypotension, new confusion or restlessness, chest pressure, and dyspnea with crackles warrant prompt assessment. These findings do not establish the cause. Warm skin and strong pulses alone neither establish nor exclude shock. Interpret urine output with body weight and trends.",
    note: "s21 Q55 r2 (GPT Pro exact-head RETURN on #203 at 70e2cc6f, Project-Shrimp-PR201-203-Independent-Review-2026-12-23.md sha b0a4da8e): reviewer text verbatim. Options, key, A/E/F feedback unchanged.",
  }),
  setValue({
    id: "ekg_b1_sata_07",
    path: ["rationale", "correct", "zh"],
    before: "持续窦性心动过速达140次/分时，舒张期充盈时间缩短，可使搏出量减少。只要心率加快能够抵消搏出量的减少，心输出量仍可保持稳定，因此仅凭心率不能说明已受损；护士应寻找心输出量和灌注确已下降的体征。受损体征包括肺淤血（呼吸急促、湿啰音）、低血压（收缩压 < 90 mmHg）、脑灌注不足（意识模糊、烦躁）和心肌缺血（胸痛）。皮肤温暖潮红且桡动脉搏动有力提示外周灌注良好。过去4小时尿量为每小时45 mL本身不能确定受损：少尿应按体重判断（低于0.5 mL/kg/小时），本题未给出患者体重，且急性肾损伤的尿量标准要求持续至少6小时，因此护士应继续监测其趋势。",
    after: "心率为每分钟 140 次时，心室充盈时间缩短，搏出量可能减少。仅凭心率不能判定灌注不足。低血压、新发意识模糊或烦躁、胸部压迫感，以及呼吸困难伴湿啰音均应引起警惕，需立即评估。这些表现不能单独确定病因。仅凭皮肤温暖和脉搏有力，既不能诊断也不能排除休克。应结合体重和变化趋势评估尿量。",
    note: "s21 Q55 r2 (GPT Pro exact-head RETURN on #203 at 70e2cc6f, Project-Shrimp-PR201-203-Independent-Review-2026-12-23.md sha b0a4da8e): reviewer text verbatim. Options, key, A/E/F feedback unchanged.",
  }),
  setValue({
    id: "ekg_b1_sata_07",
    path: ["rationale", "byChoice", {"refId": "B"}, "en"],
    before: "A systolic blood pressure < 90 mmHg indicates hypotension resulting from decreased cardiac output.",
    after: "A systolic pressure of 88 mmHg is low and raises concern for impaired perfusion. Blood pressure alone cannot establish the cause.",
    note: "s21 Q55 r2 (GPT Pro exact-head RETURN on #203 at 70e2cc6f, Project-Shrimp-PR201-203-Independent-Review-2026-12-23.md sha b0a4da8e): reviewer text verbatim. Options, key, A/E/F feedback unchanged.",
  }),
  setValue({
    id: "ekg_b1_sata_07",
    path: ["rationale", "byChoice", {"refId": "B"}, "zh"],
    before: "收缩压 < 90 mmHg表明心输出量减少引起的低血压。",
    after: "收缩压为 88 mmHg，提示低血压，需警惕灌注不足。仅凭血压不能确定病因。",
    note: "s21 Q55 r2 (GPT Pro exact-head RETURN on #203 at 70e2cc6f, Project-Shrimp-PR201-203-Independent-Review-2026-12-23.md sha b0a4da8e): reviewer text verbatim. Options, key, A/E/F feedback unchanged.",
  }),
  setValue({
    id: "ekg_b1_sata_07",
    path: ["rationale", "byChoice", {"refId": "C"}, "en"],
    before: "Warm skin and strong pulses indicate intact, effective peripheral perfusion, not compromise.",
    after: "Warm skin and strong radial pulses alone do not establish impaired perfusion. They can also occur in distributive shock.",
    note: "s21 Q55 r2 (GPT Pro exact-head RETURN on #203 at 70e2cc6f, Project-Shrimp-PR201-203-Independent-Review-2026-12-23.md sha b0a4da8e): reviewer text verbatim. Options, key, A/E/F feedback unchanged.",
  }),
  setValue({
    id: "ekg_b1_sata_07",
    path: ["rationale", "byChoice", {"refId": "C"}, "zh"],
    before: "皮肤温暖且搏动有力提示外周灌注完整有效，而非受损。",
    after: "仅凭皮肤温暖和桡动脉搏动有力不能判定灌注不足。分布性休克时也可出现这些表现。",
    note: "s21 Q55 r2 (GPT Pro exact-head RETURN on #203 at 70e2cc6f, Project-Shrimp-PR201-203-Independent-Review-2026-12-23.md sha b0a4da8e): reviewer text verbatim. Options, key, A/E/F feedback unchanged.",
  }),
  setValue({
    id: "ekg_b1_sata_07",
    path: ["rationale", "byChoice", {"refId": "D"}, "en"],
    before: "Restlessness or confusion is an early sign of cerebral hypoxia secondary to decreased perfusion.",
    after: "New confusion or restlessness can signal reduced cerebral perfusion and requires prompt assessment.",
    note: "s21 Q55 r2 (GPT Pro exact-head RETURN on #203 at 70e2cc6f, Project-Shrimp-PR201-203-Independent-Review-2026-12-23.md sha b0a4da8e): reviewer text verbatim. Options, key, A/E/F feedback unchanged.",
  }),
  setValue({
    id: "ekg_b1_sata_07",
    path: ["rationale", "byChoice", {"refId": "D"}, "zh"],
    before: "烦躁或意识模糊是继发于灌注减少的脑缺氧早期征象。",
    after: "新发意识模糊或烦躁可能提示脑灌注不足，需立即评估。",
    note: "s21 Q55 r2 (GPT Pro exact-head RETURN on #203 at 70e2cc6f, Project-Shrimp-PR201-203-Independent-Review-2026-12-23.md sha b0a4da8e): reviewer text verbatim. Options, key, A/E/F feedback unchanged.",
  }),
  setValue({
    id: "ekg_b1_sata_07",
    path: ["testTakingStrategy", "en"],
    before: "Apply the principles of cardiac output: cardiac output (CO) = heart rate (HR) × stroke volume (SV). During tachycardia, diastole shortens and SV can fall; CO may stay stable while the faster rate compensates, but it drops once the rate can no longer offset the smaller SV. Select assessment findings that represent systemic signs of decreased cardiac output (lungs, brain, blood pressure, heart muscle) and eliminate findings that do not by themselves show reduced perfusion.",
    after: "Look for warning signs involving blood pressure, mental status, myocardial ischemia or acute heart failure. Assess the cause separately.",
    note: "s21 Q55 r2 (GPT Pro exact-head RETURN on #203 at 70e2cc6f, Project-Shrimp-PR201-203-Independent-Review-2026-12-23.md sha b0a4da8e): reviewer text verbatim. Options, key, A/E/F feedback unchanged.",
  }),
  setValue({
    id: "ekg_b1_sata_07",
    path: ["testTakingStrategy", "zh"],
    before: "应用心输出量原理：心输出量（CO）= 心率（HR）× 搏出量（SV）。在心动过速期间，舒张期缩短，搏出量可能减少；只要心率加快能够代偿，心输出量可保持稳定，但当心率加快不再能抵消搏出量的减少时，心输出量就会下降。选择代表心输出量减少的全身性评估发现（肺、脑、血压、心肌），排除本身不能说明灌注减少的发现。",
    after: "注意血压、意识状态、心肌缺血或急性心力衰竭方面的警示表现，并另行评估病因。",
    note: "s21 Q55 r2 (GPT Pro exact-head RETURN on #203 at 70e2cc6f, Project-Shrimp-PR201-203-Independent-Review-2026-12-23.md sha b0a4da8e): reviewer text verbatim. Options, key, A/E/F feedback unchanged.",
  }),
]);
