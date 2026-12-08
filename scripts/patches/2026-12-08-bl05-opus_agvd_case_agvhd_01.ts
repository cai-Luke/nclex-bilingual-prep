/**
 * BL-05 U041 (R3 X2C-07 + case stage gating), banks/gemini-canonical.json.
 * Form cue: P1 keyed option zh carried the (aGVHD) gloss while the three unkeyed options were Han-only; gloss dropped.
 * Stage gating: gates become [stage_1, stage_1, stage_2, stage_2, stage_2, stage_3] (stage_3 was already reachable
 * via P6). stage_1 no longer states the team diagnosis of aGVHD of skin/GI/liver (P1 key); stage_2 no longer
 * states the grade III aGVHD upgrade (P1) or that the tacrolimus rate is reduced (P4 key).
 * Sibling rationale fields (post-submit) that cited the removed text: P3 option q3_opt_b "(an already placed
 * order)" and P6 row_bili "the case's active-disease staging band" are reworded to match the chart.
 *
 * Run: npx tsx scripts/patches/2026-12-08-bl05-opus_agvd_case_agvhd_01.ts \
 *   --in banks/gemini-canonical.json --out banks/gemini-canonical.json --allow-canonical --reason "BL-05 zh form cue + case stage gating"
 */
import { runPatch, setValue } from "../patch-raw";

const id = "opus_agvd_case_agvhd_01";

runPatch([
  setValue({
    id,
    path: ["caseStudy","questions",{"id":"opus_agvd_case_agvhd_01_q1"},"options",{"id":"q1_opt_a"},"zh"],
    before: "患者正经历累及皮肤、胃肠道和肝脏的急性移植物抗宿主病（aGVHD）。",
    after: "患者正经历累及皮肤、胃肠道和肝脏的急性移植物抗宿主病。",
    note: "form cue: drop Latin gloss",
  }),
  setValue({
    id,
    path: ["caseStudy","stages",{"id":"stage_1"},"exhibits",{"id":"exhibit_stage1_01"},"content","en"],
    before: "Stool studies return negative for Clostridioides difficile toxin, stool culture shows no enteric pathogens, blood cytomegalovirus PCR is undetectable, and adenovirus PCR is negative. \n\nThe transplant team clinically diagnoses acute graft-versus-host disease (aGVHD) involving the skin (stage 2, ~30% body surface area rash), the gastrointestinal tract (stage 1, diarrhea volume 500-999 mL/day), and the liver (stage 1, bilirubin 2.0-3.0 mg/dL), grading the overall disease as grade II aGVHD.\n\nThe provider orders:\n- Methylprednisolone 2 mg/kg/day IV divided into two doses\n- Continuation of tacrolimus with an increase in the infusion rate to achieve therapeutic trough levels\n- Skin biopsy from a representative rash area\n- Strict intake and output monitoring with stool volume charting every shift\n- Daily weights\n- Consult with the dietitian for a low-residue diet\n\nVital signs at this point:\nTemperature: 99.7 °F (37.6 °C)\nHeart rate: 102 beats/min\nBlood pressure: 104/64 mmHg\nRespiratory rate: 18 breaths/min\nOxygen saturation: 97% on room air\n\nRepeat labs:\nPotassium: 3.1 mEq/L\nMagnesium: 1.4 mg/dL\n\nStool output over the preceding 24 hours totals 900 mL. The rash has not changed significantly. The patient reports continued cramping and now has four episodes of diarrhea in 8 hours. Oral intake has decreased further. Intravenous fluids are initiated at 125 mL/hr of lactated Ringer solution per provider order.",
    after: "Stool studies return negative for Clostridioides difficile toxin, stool culture shows no enteric pathogens, blood cytomegalovirus PCR is undetectable, and adenovirus PCR is negative. \n\nThe provider orders:\n- Methylprednisolone 2 mg/kg/day IV divided into two doses\n- Continuation of tacrolimus with an increase in the infusion rate to achieve therapeutic trough levels\n- Skin biopsy from a representative rash area\n- Strict intake and output monitoring with stool volume charting every shift\n- Daily weights\n- Consult with the dietitian for a low-residue diet\n\nVital signs at this point:\nTemperature: 99.7 °F (37.6 °C)\nHeart rate: 102 beats/min\nBlood pressure: 104/64 mmHg\nRespiratory rate: 18 breaths/min\nOxygen saturation: 97% on room air\n\nRepeat labs:\nPotassium: 3.1 mEq/L\nMagnesium: 1.4 mg/dL\n\nStool output over the preceding 24 hours totals 900 mL. The rash has not changed significantly. The patient reports continued cramping and now has four episodes of diarrhea in 8 hours. Oral intake has decreased further. Intravenous fluids are initiated at 125 mL/hr of lactated Ringer solution per provider order.",
    note: "remove narrated P1 key",
  }),
  setValue({
    id,
    path: ["caseStudy","stages",{"id":"stage_1"},"exhibits",{"id":"exhibit_stage1_01"},"content","zh"],
    before: "粪便检查结果回报：艰难梭菌毒素阴性，粪便培养未见肠道致病菌，血液巨细胞病毒PCR未检出，腺病毒PCR阴性。\n\n移植团队临床诊断为急性移植物抗宿主病（aGVHD），受累器官包括皮肤（2期，约30%体表面积皮疹）、胃肠道（1期，腹泻量 500-999 mL/天）和肝脏（1期，胆红素 2.0-3.0 mg/dL），整体疾病分级为II度 aGVHD。\n\n医生医嘱：\n- 甲泼尼龙 2 mg/kg/天 静脉注射，分两次给药\n- 继续使用他克莫司，并增加输注速率以达到治疗谷浓度\n- 取具有代表性的皮疹区域进行皮肤活检\n- 严格监测出入量，每班记录粪便量\n- 每日称重\n- 请营养师会诊以提供低渣饮食\n\n此时生命体征：\n体温：99.7 °F (37.6 °C)\n心率：102次/分\n血压：104/64 mmHg\n呼吸频率：18次/分\n血氧饱和度：室内空气下97%\n\n复查实验室结果：\n钾：3.1 mEq/L\n镁：1.4 mg/dL\n\n过去24小时内总粪便量为900 mL。皮疹无明显变化。患者主诉持续绞痛，在过去8小时内有4次腹泻。经口进食进一步减少。按医嘱开始以125 mL/hr的速率静脉滴注乳酸林格氏液。",
    after: "粪便检查结果回报：艰难梭菌毒素阴性，粪便培养未见肠道致病菌，血液巨细胞病毒PCR未检出，腺病毒PCR阴性。\n\n医生医嘱：\n- 甲泼尼龙 2 mg/kg/天 静脉注射，分两次给药\n- 继续使用他克莫司，并增加输注速率以达到治疗谷浓度\n- 取具有代表性的皮疹区域进行皮肤活检\n- 严格监测出入量，每班记录粪便量\n- 每日称重\n- 请营养师会诊以提供低渣饮食\n\n此时生命体征：\n体温：99.7 °F (37.6 °C)\n心率：102次/分\n血压：104/64 mmHg\n呼吸频率：18次/分\n血氧饱和度：室内空气下97%\n\n复查实验室结果：\n钾：3.1 mEq/L\n镁：1.4 mg/dL\n\n过去24小时内总粪便量为900 mL。皮疹无明显变化。患者主诉持续绞痛，在过去8小时内有4次腹泻。经口进食进一步减少。按医嘱开始以125 mL/hr的速率静脉滴注乳酸林格氏液。",
    note: "zh parity",
  }),
  setValue({
    id,
    path: ["caseStudy","stages",{"id":"stage_2"},"exhibits",{"id":"exhibit_stage2_01"},"content","en"],
    before: "36 hours into corticosteroid therapy: The patient's diarrhea has worsened despite methylprednisolone. Stool output over the past 24 hours is 2,200 mL, now with visible blood streaking in the stool. The rash has spread to the trunk and proximal extremities, now involving approximately 50% of body surface area. The patient reports worsening abdominal cramping, rated 7/10, and has intermittent nausea with one episode of non-bloody emesis. \n\nVital signs:\nTemperature: 100.6 °F (38.1 °C)\nHeart rate: 118 beats/min\nBlood pressure: 92/56 mmHg\nRespiratory rate: 22 breaths/min\nOxygen saturation: 96% on room air\n\nShe appears more fatigued, with dry mucous membranes, decreased skin turgor, and reduced urine output of only 180 mL over the past 8 hours.\n\nRepeat labs:\nPotassium: 2.8 mEq/L\nMagnesium: 1.1 mg/dL\nSodium: 134 mEq/L\nAlbumin: 2.2 g/dL\nTotal bilirubin: 3.6 mg/dL\nDirect bilirubin: 2.8 mg/dL\nALT: 94 U/L\nAST: 88 U/L\nCreatinine: 1.6 mg/dL\nBlood urea nitrogen: 38 mg/dL\nTacrolimus trough: 18.4 ng/mL\nGlucose: 248 mg/dL\nHemoglobin: 7.9 g/dL\n\nThe transplant team now upgrades the staging to overall grade III aGVHD with rapid clinical worsening early in corticosteroid therapy. Orders are placed for an IV fluid bolus of 500 mL normal saline, continuous cardiac monitoring because of severe hypokalemia, electrolyte replacement with IV potassium chloride 40 mEq in 100 mL normal saline infused over 4 hours and IV magnesium sulfate 2 g over 2 hours, blood glucose monitoring every 6 hours with an insulin sliding scale, a red blood cell transfusion, continuation of methylprednisolone, and a hepatology consult. The team discusses early escalation because of rapid clinical worsening and places an order for ruxolitinib pending pharmacy/transplant-team review. Tacrolimus infusion rate is reduced in response to the supratherapeutic trough level. NPO (nothing by mouth) status is ordered to rest the gut, with total parenteral nutrition to be initiated.",
    after: "36 hours into corticosteroid therapy: The patient's diarrhea has worsened despite methylprednisolone. Stool output over the past 24 hours is 2,200 mL, now with visible blood streaking in the stool. The rash has spread to the trunk and proximal extremities, now involving approximately 50% of body surface area. The patient reports worsening abdominal cramping, rated 7/10, and has intermittent nausea with one episode of non-bloody emesis. \n\nVital signs:\nTemperature: 100.6 °F (38.1 °C)\nHeart rate: 118 beats/min\nBlood pressure: 92/56 mmHg\nRespiratory rate: 22 breaths/min\nOxygen saturation: 96% on room air\n\nShe appears more fatigued, with dry mucous membranes, decreased skin turgor, and reduced urine output of only 180 mL over the past 8 hours.\n\nRepeat labs:\nPotassium: 2.8 mEq/L\nMagnesium: 1.1 mg/dL\nSodium: 134 mEq/L\nAlbumin: 2.2 g/dL\nTotal bilirubin: 3.6 mg/dL\nDirect bilirubin: 2.8 mg/dL\nALT: 94 U/L\nAST: 88 U/L\nCreatinine: 1.6 mg/dL\nBlood urea nitrogen: 38 mg/dL\nTacrolimus trough: 18.4 ng/mL\nGlucose: 248 mg/dL\nHemoglobin: 7.9 g/dL\n\nOrders are placed for an IV fluid bolus of 500 mL normal saline, continuous cardiac monitoring because of severe hypokalemia, electrolyte replacement with IV potassium chloride 40 mEq in 100 mL normal saline infused over 4 hours and IV magnesium sulfate 2 g over 2 hours, blood glucose monitoring every 6 hours with an insulin sliding scale, a red blood cell transfusion, continuation of methylprednisolone, and a hepatology consult. The team discusses early escalation because of rapid clinical worsening and places an order for ruxolitinib pending pharmacy/transplant-team review. NPO (nothing by mouth) status is ordered to rest the gut, with total parenteral nutrition to be initiated.",
    note: "remove P1 diagnosis restatement and narrated P4 key",
  }),
  setValue({
    id,
    path: ["caseStudy","stages",{"id":"stage_2"},"exhibits",{"id":"exhibit_stage2_01"},"content","zh"],
    before: "接受皮质类固醇治疗36小时后：尽管使用了甲泼尼龙，患者的腹泻仍加重。过去24小时的粪便量为2,200 mL，目前粪便中可见血丝。皮疹已蔓延至躯干和四肢近端，目前累及约50%的体表面积。患者主诉腹部绞痛加剧，评分为7/10分，并伴有间歇性恶心和一次非血性呕吐。\n\n生命体征：\n体温：100.6 °F (38.1 °C)\n心率：118次/分\n血压：92/56 mmHg\n呼吸频率：22次/分\n血氧饱和度：室内空气下96%\n\n患者显得更加疲乏，黏膜干燥，皮肤弹性下降，过去8小时内尿量减少，仅为180 mL。\n\n复查实验室结果：\n钾：2.8 mEq/L\n镁：1.1 mg/dL\n钠：134 mEq/L\n白蛋白：2.2 g/dL\n总胆红素：3.6 mg/dL\n直接胆红素：2.8 mg/dL\nALT：94 U/L\nAST：88 U/L\n肌酐：1.6 mg/dL\n血尿素氮：38 mg/dL\n他克莫司谷浓度：18.4 ng/mL\n血糖：248 mg/dL\n血红蛋白：7.9 g/dL\n\n移植团队目前将分级升级为总体III度aGVHD，提示在皮质类固醇治疗早期出现快速的临床恶化。下达的医嘱包括：静脉推注500 mL生理盐水；因严重低钾血症进行持续心电监护；电解质补充：静脉滴注氯化钾40 mEq（加入100 mL生理盐水，4小时滴完）及硫酸镁2 g（2小时滴完）；每6小时监测血糖并根据滑动标尺给予胰岛素；输注红细胞；继续使用甲泼尼龙；请肝病科会诊。团队由于临床病情快速恶化，讨论了尽早升级治疗方案，并开具了芦可替尼医嘱，等待药房和移植团队的审核。针对超治疗水平的他克莫司谷浓度，降低了其输注速率。下达禁食（NPO）医嘱以让肠道休息，并计划开始全胃肠外营养（TPN）。",
    after: "接受皮质类固醇治疗36小时后：尽管使用了甲泼尼龙，患者的腹泻仍加重。过去24小时的粪便量为2,200 mL，目前粪便中可见血丝。皮疹已蔓延至躯干和四肢近端，目前累及约50%的体表面积。患者主诉腹部绞痛加剧，评分为7/10分，并伴有间歇性恶心和一次非血性呕吐。\n\n生命体征：\n体温：100.6 °F (38.1 °C)\n心率：118次/分\n血压：92/56 mmHg\n呼吸频率：22次/分\n血氧饱和度：室内空气下96%\n\n患者显得更加疲乏，黏膜干燥，皮肤弹性下降，过去8小时内尿量减少，仅为180 mL。\n\n复查实验室结果：\n钾：2.8 mEq/L\n镁：1.1 mg/dL\n钠：134 mEq/L\n白蛋白：2.2 g/dL\n总胆红素：3.6 mg/dL\n直接胆红素：2.8 mg/dL\nALT：94 U/L\nAST：88 U/L\n肌酐：1.6 mg/dL\n血尿素氮：38 mg/dL\n他克莫司谷浓度：18.4 ng/mL\n血糖：248 mg/dL\n血红蛋白：7.9 g/dL\n\n下达的医嘱包括：静脉推注500 mL生理盐水；因严重低钾血症进行持续心电监护；电解质补充：静脉滴注氯化钾40 mEq（加入100 mL生理盐水，4小时滴完）及硫酸镁2 g（2小时滴完）；每6小时监测血糖并根据滑动标尺给予胰岛素；输注红细胞；继续使用甲泼尼龙；请肝病科会诊。团队由于临床病情快速恶化，讨论了尽早升级治疗方案，并开具了芦可替尼医嘱，等待药房和移植团队的审核。下达禁食（NPO）医嘱以让肠道休息，并计划开始全胃肠外营养（TPN）。",
    note: "zh parity",
  }),
  setValue({
    id,
    path: ["caseStudy","questions",{"id":"opus_agvd_case_agvhd_01_q3"},"rationale","byChoice",{"refId":"q3_opt_b"},"en"],
    before: "Incorrect. The supratherapeutic tacrolimus level contributing to nephrotoxicity is important but is managed by reducing the infusion rate (an already placed order), which is not an immediate rescue intervention compared to correcting imminent hypovolemic shock.",
    after: "Incorrect. The supratherapeutic tacrolimus level contributing to nephrotoxicity is important but is managed by reducing the infusion rate per provider order, which is not an immediate rescue intervention compared to correcting imminent hypovolemic shock.",
    note: "sibling: chart no longer shows the reduction",
  }),
  setValue({
    id,
    path: ["caseStudy","questions",{"id":"opus_agvd_case_agvhd_01_q3"},"rationale","byChoice",{"refId":"q3_opt_b"},"zh"],
    before: "错误。他克莫司浓度超标导致肾毒性固然重要，但通过降低输注速率（已下达医嘱）来处理，与纠正即将发生的低血容量休克相比，这并不是直接的抢救干预。",
    after: "错误。他克莫司浓度超标导致肾毒性固然重要，但通过按医嘱降低输注速率来处理，与纠正即将发生的低血容量休克相比，这并不是直接的抢救干预。",
    note: "zh parity",
  }),
  setValue({
    id,
    path: ["caseStudy","questions",{"id":"opus_agvd_case_agvhd_01_q6"},"rationale","byChoice",{"refId":"row_bili"},"en"],
    before: "Bilirubin falls from 3.6 to 2.4 mg/dL: an improving trajectory, but the value remains within the case's active-disease staging band.",
    after: "Bilirubin falls from 3.6 to 2.4 mg/dL: an improving trajectory, but the value is still well above the normal range.",
    note: "sibling: staging band no longer in chart",
  }),
  setValue({
    id,
    path: ["caseStudy","questions",{"id":"opus_agvd_case_agvhd_01_q6"},"rationale","byChoice",{"refId":"row_bili"},"zh"],
    before: "胆红素从3.6降至2.4 mg/dL，趋势改善，但仍处于本病例所列的活动性疾病分期范围。",
    after: "胆红素从3.6降至2.4 mg/dL，趋势改善，但仍明显高于正常范围。",
    note: "zh parity",
  }),
  setValue({
    id,
    path: ["caseStudy","questions",{"id":"opus_agvd_case_agvhd_01_q1"},"answerableAfterStageId"],
    before: {"kind":"baseline"},
    after: "stage_1",
    note: "P1: 'At Stage 1' (negative studies)",
  }),
  setValue({
    id,
    path: ["caseStudy","questions",{"id":"opus_agvd_case_agvhd_01_q2"},"answerableAfterStageId"],
    before: {"kind":"baseline"},
    after: "stage_1",
    note: "P2: 'At Stage 1' (orders, repeat K/Mg)",
  }),
  setValue({
    id,
    path: ["caseStudy","questions",{"id":"opus_agvd_case_agvhd_01_q3"},"answerableAfterStageId"],
    before: {"kind":"baseline"},
    after: "stage_2",
    note: "P3: 'At Stage 2'",
  }),
  setValue({
    id,
    path: ["caseStudy","questions",{"id":"opus_agvd_case_agvhd_01_q4"},"answerableAfterStageId"],
    before: {"kind":"baseline"},
    after: "stage_2",
    note: "P4: 'At Stage 2'",
  }),
]);
