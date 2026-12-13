import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gemini_b1_02",
    path: ["options", {"id": "A"}],
    before: {"id": "A", "en": "Maintain a low-potassium diet.", "zh": "保持低钾饮食。"},
    after: {"id": "A", "en": "Keep scheduled electrolyte checks and follow any dietary restriction the provider prescribes.", "zh": "按时复查电解质，并遵循医生开具的任何饮食限制。"},
    note: "MAINT-2026-12-13-FB01-ADDISON: Workasaurus review: no blanket low-potassium diet once replacement is adjusted; mineralocorticoid for confirmed aldosterone deficiency (Endocrine Society 2016 §3.7-3.8)",
  }),
  setValue({
    id: "gemini_b1_02",
    path: ["options", {"id": "D"}],
    before: {"id": "D", "en": "Expect lifelong replacement of glucocorticoids and mineralocorticoids.", "zh": "预计需要终生替代糖皮质激素和盐皮质激素。"},
    after: {"id": "D", "en": "Expect lifelong glucocorticoid replacement, plus mineralocorticoid replacement when aldosterone deficiency is confirmed.", "zh": "预计需要终生替代糖皮质激素；确认存在醛固酮缺乏时，还需替代盐皮质激素。"},
    note: "MAINT-2026-12-13-FB01-ADDISON: Workasaurus review: no blanket low-potassium diet once replacement is adjusted; mineralocorticoid for confirmed aldosterone deficiency (Endocrine Society 2016 §3.7-3.8)",
  }),
  setValue({
    id: "gemini_b1_02",
    path: ["rationale", "correct"],
    before: {"en": "Management of Addison's disease involves preventing crisis and managing electrolyte imbalances. Low-potassium diet is needed as these clients are prone to hyperkalemia. Salt intake must increase with stress/heat due to mineralocorticoid deficiency. Medical alerts are vital for emergencies. Replacement is lifelong. Rapid weight gain can indicate over-replacement.", "zh": "艾迪生病的管理包括预防危机和管理电解质紊乱。由于此类患者易发生高钾血症，因此需要低钾饮食。由于盐皮质激素缺乏，在压力/高温下必须增加盐摄入量。医疗警示对急救至关重要。替代治疗是终生的。体重快速增加可能表示替代过度。"},
    after: {"en": "Management of Addison's disease aims to prevent adrenal crisis and keep fluid and electrolytes balanced. Hyperkalemia can occur before treatment, but once glucocorticoid replacement (and mineralocorticoid replacement for confirmed aldosterone deficiency) is adjusted, potassium is followed with scheduled electrolyte checks rather than a standing low-potassium diet, and the client follows any restriction the provider prescribes. Salt intake may need to increase in heat, humidity or heavy sweating because of mineralocorticoid deficiency. A medical alert identifies the condition in an emergency. Replacement is lifelong. Rapid weight gain can indicate over-replacement.", "zh": "艾迪生病的管理目标是预防肾上腺危象，并维持体液和电解质平衡。治疗前可能出现高钾血症，但在糖皮质激素替代（以及确认醛固酮缺乏者的盐皮质激素替代）调整后，血钾通过定期复查电解质来监测，而不是长期低钾饮食；患者应遵循医生开具的任何饮食限制。由于盐皮质激素缺乏，在炎热、潮湿或大量出汗时可能需要增加盐摄入。医疗警示可在紧急情况下识别该疾病。替代治疗是终生的。体重快速增加可能提示替代过度。"},
    note: "MAINT-2026-12-13-FB01-ADDISON: Workasaurus review: no blanket low-potassium diet once replacement is adjusted; mineralocorticoid for confirmed aldosterone deficiency (Endocrine Society 2016 §3.7-3.8)",
  }),
  setValue({
    id: "gemini_b1_02",
    path: ["rationale", "byChoice", {"refId": "A"}],
    before: {"refId": "A", "en": "Correct. Hyperkalemia is common in Addison's.", "zh": "正确。高钾血症在艾迪生病中很常见。"},
    after: {"refId": "A", "en": "Correct. Electrolytes are monitored and treatment is adjusted for the individual; a blanket low-potassium diet is not routine once replacement is established.", "zh": "正确。应个体化监测电解质并调整治疗；替代治疗稳定后，并不常规要求长期低钾饮食。"},
    note: "MAINT-2026-12-13-FB01-ADDISON: Workasaurus review: no blanket low-potassium diet once replacement is adjusted; mineralocorticoid for confirmed aldosterone deficiency (Endocrine Society 2016 §3.7-3.8)",
  }),
  setValue({
    id: "gemini_b1_02",
    path: ["rationale", "byChoice", {"refId": "D"}],
    before: {"refId": "D", "en": "Correct. Primary adrenal insufficiency requires permanent replacement.", "zh": "正确。原发性肾上腺功能不全需要永久替代。"},
    after: {"refId": "D", "en": "Correct. Primary adrenal insufficiency requires permanent glucocorticoid replacement, with mineralocorticoid replacement for confirmed aldosterone deficiency.", "zh": "正确。原发性肾上腺功能不全需要终生替代糖皮质激素，确认醛固酮缺乏者还需替代盐皮质激素。"},
    note: "MAINT-2026-12-13-FB01-ADDISON: Workasaurus review: no blanket low-potassium diet once replacement is adjusted; mineralocorticoid for confirmed aldosterone deficiency (Endocrine Society 2016 §3.7-3.8)",
  }),
  setValue({
    id: "gemini_b1_02",
    path: ["testTakingStrategy"],
    before: {"en": "Remember 'Addison's: Add-a-son (need to add hormones/sodium)' and recall that potassium moves opposite to sodium in this condition.", "zh": "记住“Addison's：Add-a-son（需要增加激素/钠）”，并回想在这种情况下钾的变动方向与钠相反。"},
    after: {"en": "Remember 'Addison's: Add-a-son' (add hormones, and extra salt in heat). Once replacement is adjusted, potassium is followed with scheduled lab checks, not a blanket diet.", "zh": "记住“Addison's：Add-a-son”（需要补充激素，炎热时增加盐分）。替代治疗调整后，血钾通过定期化验监测，而不是一概限制饮食。"},
    note: "MAINT-2026-12-13-FB01-ADDISON: Workasaurus review: no blanket low-potassium diet once replacement is adjusted; mineralocorticoid for confirmed aldosterone deficiency (Endocrine Society 2016 §3.7-3.8)",
  }),
  setValue({
    id: "gemini_b1_02",
    path: ["topic"],
    before: "Renal & Gastrointestinal Disorders",
    after: "Endocrine & Neurological Disorders",
    note: "MAINT-2026-12-13-FB01-ADDISON: s06 #17 topic",
  }),
]);
