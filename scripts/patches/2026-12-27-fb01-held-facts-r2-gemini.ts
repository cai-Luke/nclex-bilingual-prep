// MAINT-2026-12-27-FB01-HELD-FACTS r2 · Astra Pro #241 RETURN (gemini-canonical)
// Preconditions from def19e7
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "trad_batchD_02",
    path: ["stem", "en"],
    before: "A nurse is reviewing the laboratory results of a client receiving heparin via continuous IV infusion for a pulmonary embolism. The facility's therapeutic aPTT target for this infusion is 60–80 seconds. Which of the following results should the nurse report to the provider? Select all that apply.",
    after: "A nurse is reviewing the laboratory results of a client receiving heparin via continuous IV infusion for a pulmonary embolism. The facility's therapeutic aPTT target for this infusion is 60–80 seconds. Which results should the nurse highlight in an urgent update to the provider about the safety of this infusion? Select all that apply.",
    note: "Astra Pro #241 RETURN at def19e7, heparin final question exact; aPTT 130 s kept.",
  }),
  setValue({
    id: "trad_batchD_02",
    path: ["stem", "zh"],
    before: "护士正在查看一名因肺栓塞接受肝素持续静脉输注患者的实验室检查结果。本机构规定此次肝素输注的治疗目标aPTT为60–80秒。护士应向医生汇报以下哪些结果？（多项选择）",
    after: "护士正在查看一名因肺栓塞接受肝素持续静脉输注患者的实验室检查结果。本机构规定此次肝素输注的治疗目标aPTT为60–80秒。护士就此次输注的安全性向医生作紧急汇报时，应重点报告以下哪些结果？（多项选择）",
    note: "Astra Pro #241 RETURN at def19e7, heparin final question ZH exact.",
  }),
  setValue({
    id: "trad_batchD_02",
    path: ["rationale", "byChoice"],
    before: [{"refId": "A", "en": "130 seconds is well above the facility's 60–80-second therapeutic target and increases bleeding risk.", "zh": "130 秒明显高于本机构 60–80 秒的治疗目标，出血风险增加。"}, {"refId": "B", "en": "This is reportable thrombocytopenia during heparin therapy. Evaluate for HIT using the platelet trend, timing, thrombosis, and alternative causes.", "zh": "这是肝素治疗期间应报告的血小板减少。应结合血小板变化趋势、发生时间、血栓及其他可能原因评估 HIT。"}, {"refId": "C", "en": "This white blood cell count is within the adult reference range. The result alone does not require reporting.", "zh": "该白细胞计数在成人参考范围内，单凭这一结果无需向医生报告。"}, {"refId": "D", "en": "INR is used to monitor warfarin, not heparin. 1.1 is a normal value for a client not on warfarin.", "zh": "INR 用于监测华法林，而非肝素。对于未服用华法林的患者，1.1 是正常值。"}, {"refId": "E", "en": "An unexpected fall to 32% from a previously normal baseline is below the normal range (approx 37–52%) and could signal bleeding.", "zh": "红细胞压积从既往正常水平意外下降至 32%，低于正常范围（约 37-52%），可能预示出血。"}],
    after: [{"refId": "A", "en": "130 seconds is well above the facility's 60–80-second therapeutic target and increases bleeding risk.", "zh": "130 秒明显高于本机构 60–80 秒的治疗目标，出血风险增加。"}, {"refId": "B", "en": "This is reportable thrombocytopenia during heparin therapy. Evaluate for HIT using the platelet trend, timing, thrombosis, and alternative causes.", "zh": "这是肝素治疗期间应报告的血小板减少。应结合血小板变化趋势、发生时间、血栓及其他可能原因评估 HIT。"}, {"refId": "C", "en": "This white blood cell count is within the adult reference range. The result alone does not require reporting.", "zh": "该白细胞计数在成人参考范围内，单凭这一结果无需向医生报告。"}, {"refId": "D", "en": "INR is used to monitor warfarin, not heparin. 1.1 is a normal value for a client not on warfarin.", "zh": "INR 用于监测华法林，而非肝素。对于未服用华法林的患者，1.1 是正常值。"}, {"refId": "E", "en": "An unexpected fall in hematocrit to 32% from a previously normal baseline may indicate occult bleeding and warrants prompt assessment.", "zh": "红细胞压积从既往正常水平意外降至 32%，可能提示隐匿性出血，需立即评估。"}],
    note: "Astra Pro #241 RETURN at def19e7, heparin byChoice E exact (no blanket 37-52% interval).",
  }),
]);
