import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gpt_case_opioid_recovery_relapse_risk_01",
    path: ["caseStudy","questions",3,"options",0,"zh"],
    before: "在出院前提供具体帮助，让他联系赞助人或其他恢复支持者。",
    after: "在出院前提供具体帮助，让他联系互助会的同伴辅导员或其他恢复支持者。",
  }),
  setValue({
    id: "gpt_case_opioid_recovery_relapse_risk_01",
    path: ["caseStudy","questions",4,"options",4,"zh"],
    before: "出院前帮助他致电赞助人、确认 MAT 随访，并解决 NA 会议交通或远程参加问题。",
    after: "出院前帮助他致电互助会的同伴辅导员、确认 MAT 随访，并解决 NA 会议交通或远程参加问题。",
  }),
  setValue({
    id: "gpt_case_opioid_recovery_relapse_risk_01",
    path: ["caseStudy","questions",0,"glossary",1,"defZh"],
    before: "帮助患者维持戒断和应对压力的人或项目，如赞助人、家人、互助会或 MAT 项目。",
    after: "帮助患者维持戒断和应对压力的人或项目，如互助会的同伴辅导员、家人、互助会或 MAT 项目。",
  }),
  setValue({
    id: "gpt_case_opioid_recovery_relapse_risk_01",
    path: ["caseStudy","questions",0,"highlight","segments",0,"zh"],
    before: "Marcus 说：“有时候我觉得如果不用再面对这些，会不会更容易。”",
    after: "马库斯说：“有时候我觉得如果不用再面对这些，会不会更容易。”",
  }),
  setValue({
    id: "gpt_case_opioid_recovery_relapse_risk_01",
    path: ["caseStudy","questions",0,"highlight","segments",6,"zh"],
    before: "他尚未联系 Tanya 或互助会的同伴辅导员。",
    after: "他尚未联系塔尼娅或互助会的同伴辅导员。",
  }),
]);
