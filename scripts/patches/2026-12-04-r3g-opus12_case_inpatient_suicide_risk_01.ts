import { runPatch, setValue } from "../patch-raw";

const id = "opus12_case_inpatient_suicide_risk_01";

runPatch([
  setValue({
    id,
    path: ["caseStudy", "questions", 0, "stem", "en"],
    before: "Stage 1: Which findings require the nurse to perform a direct suicide risk assessment? Select all that apply.",
    after: "Based on the admission history and morning assessment, which findings require the nurse to perform a direct suicide risk assessment? Select all that apply.",
  }),
  setValue({
    id,
    path: ["caseStudy", "questions", 0, "stem", "zh"],
    before: "阶段1：哪些发现要求护士进行直接的自杀风险评估？选择所有适用项。",
    after: "根据入院病史和晨间评估，哪些发现要求护士进行直接的自杀风险评估？选择所有适用项。",
  }),
  setValue({
    id,
    path: ["caseStudy", "questions", 0, "options", 2, "en"],
    before: "Remote history of a suicide attempt requiring ICU admission",
    after: "Remote suicide attempt by medication overdose",
  }),
  setValue({
    id,
    path: ["caseStudy", "questions", 0, "options", 2, "zh"],
    before: "远期有需要ICU治疗的自杀未遂史",
    after: "远期有服药过量自杀未遂史",
  }),
]);
