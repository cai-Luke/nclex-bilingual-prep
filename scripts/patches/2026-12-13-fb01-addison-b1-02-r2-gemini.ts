import { runPatch, replaceText, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gemini_b1_02",
    path: ["options", {"id": "B"}],
    before: {"id": "B", "en": "Increase salt intake during periods of excessive heat or humidity.", "zh": "在极度炎热或潮湿期间增加盐摄入量。"},
    after: {"id": "B", "en": "Follow the clinician's plan for replacing salt losses during hot weather or heavy sweating.", "zh": "在炎热天气或大量出汗时，按医护团队制定的方案补充盐分。"},
    note: "MAINT-2026-12-13-FB01-ADDISON r2: Workasaurus #162 return: salt is an individualized plan for heat/heavy sweating, tied to confirmed aldosterone deficiency (Endocrine Society 2016 §3.7-3.8)",
  }),
  setValue({
    id: "gemini_b1_02",
    path: ["rationale", "byChoice", {"refId": "B"}],
    before: {"refId": "B", "en": "Correct. Sodium loss occurs due to lack of aldosterone.", "zh": "正确。由于缺乏醛固酮，会发生钠流失。"},
    after: {"refId": "B", "en": "Correct. With confirmed aldosterone deficiency, salt losses in hot weather or heavy sweating can be significant, so the clinician may recommend extra salt; the client follows that individualized plan rather than a blanket rule.", "zh": "正确。确认存在醛固酮缺乏时，炎热天气或大量出汗可导致明显的盐分丢失，医护人员可能建议额外补盐；患者应遵循这一个体化方案，而不是一概而论。"},
    note: "MAINT-2026-12-13-FB01-ADDISON r2: Workasaurus #162 return: salt is an individualized plan for heat/heavy sweating, tied to confirmed aldosterone deficiency (Endocrine Society 2016 §3.7-3.8)",
  }),
  replaceText({
    id: "gemini_b1_02",
    path: ["rationale", "correct", "en"],
    before: "Salt intake may need to increase in heat, humidity or heavy sweating because of mineralocorticoid deficiency.",
    after: "For clients with confirmed aldosterone deficiency, the clinician may recommend extra salt in hot weather or with heavy sweating, and the client follows that plan.",
    note: "MAINT-2026-12-13-FB01-ADDISON r2: Workasaurus #162 return: salt is an individualized plan for heat/heavy sweating, tied to confirmed aldosterone deficiency (Endocrine Society 2016 §3.7-3.8)",
  }),
  replaceText({
    id: "gemini_b1_02",
    path: ["rationale", "correct", "zh"],
    before: "由于盐皮质激素缺乏，在炎热、潮湿或大量出汗时可能需要增加盐摄入。",
    after: "对于确认存在醛固酮缺乏的患者，医护人员可能建议在炎热天气或大量出汗时额外补盐，患者应遵循该方案。",
    note: "MAINT-2026-12-13-FB01-ADDISON r2: Workasaurus #162 return: salt is an individualized plan for heat/heavy sweating, tied to confirmed aldosterone deficiency (Endocrine Society 2016 §3.7-3.8)",
  }),
  setValue({
    id: "gemini_b1_02",
    path: ["testTakingStrategy"],
    before: {"en": "Remember 'Addison's: Add-a-son' (add hormones, and extra salt in heat). Once replacement is adjusted, potassium is followed with scheduled lab checks, not a blanket diet.", "zh": "记住“Addison's：Add-a-son”（需要补充激素，炎热时增加盐分）。替代治疗调整后，血钾通过定期化验监测，而不是一概限制饮食。"},
    after: {"en": "Remember 'Addison's: Add-a-son' (add back the missing hormones). Diet and salt changes follow the client's individualized plan, and potassium is followed with scheduled lab checks, not blanket rules.", "zh": "记住“Addison's：Add-a-son”（补充缺乏的激素）。饮食和补盐按患者的个体化方案执行，血钾通过定期化验监测，而不是一概而论。"},
    note: "MAINT-2026-12-13-FB01-ADDISON r2: Workasaurus #162 return: salt is an individualized plan for heat/heavy sweating, tied to confirmed aldosterone deficiency (Endocrine Society 2016 §3.7-3.8)",
  }),
]);
