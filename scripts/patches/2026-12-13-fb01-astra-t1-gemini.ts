import { runPatch, replaceText, setValue } from "../patch-raw";

runPatch([
  replaceText({
    id: "gemini_p3_07",
    path: ["rationale", "correct", "zh"],
    before: "目前的美国麻醉医师协会（ASA）指南允许在手术前2小时内饮用透明液体。",
    after: "目前的美国麻醉医师协会（ASA）指南允许健康成人在手术前2小时以前饮用透明液体，即术前最后2小时内应禁饮。",
    note: "MAINT-2026-12-13-FB01-ASTRA-T1: Astra s15/047: ZH said clear liquids are allowed within the last 2 h, reversing the fasting interval",
  }),
  setValue({
    id: "gemini_d9_07",
    path: ["rationale", "byChoice", {"refId": "D"}],
    before: {"refId": "D", "en": "Incorrect calculation. This would be the rate for the 2nd 16 hours.", "zh": "计算错误。这将是后 16 小时的速率。"},
    after: {"refId": "D", "en": "Incorrect. 8,000 mL ÷ 8 hr = 1,000 mL/hr starts the 8-hour clock at hospital arrival instead of at the time of injury. (The rate for the second 16 hours would be 8,000 ÷ 16 = 500 mL/hr.)", "zh": "计算错误。8,000 毫升 ÷ 8 小时 = 1,000 毫升/小时，是把 8 小时从入院时开始计算，而不是从受伤时开始。（后 16 小时的速率应为 8,000 ÷ 16 = 500 毫升/小时。）"},
    note: "MAINT-2026-12-13-FB01-ASTRA-T1: Astra s25/009: feedback called 1,000 mL/hr the second-16-hour rate; that rate is 500 mL/hr",
  }),
  replaceText({
    id: "gemini_d1_05_matrix_hypermagnesemia",
    path: ["stem", "en"],
    before: "5.2 mEq/L (2.15 mmol/L)",
    after: "5.2 mEq/L (2.6 mmol/L)",
    note: "MAINT-2026-12-13-FB01-ASTRA-T1: Astra s17/031: Mg is divalent, so 5.2 mEq/L = 2.6 mmol/L",
  }),
  replaceText({
    id: "gemini_d1_05_matrix_hypermagnesemia",
    path: ["stem", "zh"],
    before: "5.2 mEq/L (2.15 mmol/L)",
    after: "5.2 mEq/L (2.6 mmol/L)",
    note: "MAINT-2026-12-13-FB01-ASTRA-T1: Astra s17/031: Mg is divalent, so 5.2 mEq/L = 2.6 mmol/L",
  }),
  replaceText({
    id: "trad_pa_03",
    path: ["rationale", "byChoice", {"refId": "C"}, "zh"],
    before: "去皮层强直姿势是",
    after: "去大脑强直姿势是",
    note: "MAINT-2026-12-13-FB01-ASTRA-T1: Astra s25/023: ZH said decorticate for decerebrate",
  }),
]);
