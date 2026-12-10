import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gpt_case_premium_next_case_caregiver_adaptation_dementia_03",
    path: ["caseStudy", "title"],
    before: {"en": "Caregiver Strain Home Visit", "zh": "照护者压力家庭访视"},
    after: {"en": "Home Visit: Client with Dementia and Spouse", "zh": "家庭访视：痴呆症患者及其配偶"},
    note: "P4 answer_cued finding: the title 'Caregiver Strain Home Visit' matched P4 cloze_risk's first blank (caregiver role strain). Neutral title, per the accepted title-neutralization approach.",
  }),
  setValue({
    id: "gpt_case_premium_next_case_caregiver_adaptation_dementia_03",
    path: ["caseStudy", "questions", {"id": "gpt_case_premium_next_case_caregiver_adaptation_dementia_03_or_plan"}, "options", {"id": "D"}],
    before: {"id": "D", "en": "Request provider follow-up for nighttime agitation, sleep disruption, and missed medication doses.", "zh": "请求医务人员跟进夜间躁动、睡眠受扰和漏服药物情况。"},
    after: {"id": "D", "en": "Document the visit and send the provider a summary asking for review of nighttime agitation, sleep disruption, and missed medication doses.", "zh": "记录本次访视，并向医务人员发送摘要，请求复核夜间躁动、睡眠受扰和漏服药物情况。"},
    note: "P4 grader finding, adjudicated: nothing in the case made the family/social-work step (C) a prerequisite for provider follow-up (D), so C/D order was arbitrary. D becomes the closing documentation and provider summary, which matches the item's own strategy (safety, supports, teach, document).",
  }),
  setValue({
    id: "gpt_case_premium_next_case_caregiver_adaptation_dementia_03",
    path: ["caseStudy", "questions", {"id": "gpt_case_premium_next_case_caregiver_adaptation_dementia_03_or_plan"}, "correct"],
    before: ["A", "B", "C", "D", "E"],
    after: ["A", "B", "C", "E", "D"],
    note: "Key follows the redesigned D. E (teaching the wandering plan, which names whom to call) depends on C (who has agreed to help).",
  }),
  setValue({
    id: "gpt_case_premium_next_case_caregiver_adaptation_dementia_03",
    path: ["caseStudy", "questions", {"id": "gpt_case_premium_next_case_caregiver_adaptation_dementia_03_or_plan"}, "rationale", "correct"],
    before: {"en": "The nurse first determines immediate safety, then addresses obvious hazards, mobilizes supports, requests clinical follow-up, and teaches the practical plan for continuity.", "zh": "护士先判断即时安全，再处理明显危险，调动支持资源，请求临床跟进，并讲解实际计划以保证连续性。"},
    after: {"en": "The nurse first determines whether the client and spouse are safe at home today, then removes the hazards that can be fixed during the visit. With permission, the son and social worker are brought into the support plan, so the wandering response plan the nurse then teaches can name whom to call during escalation. The visit ends with documentation and a provider summary: the agitation, sleep disruption, and missed doses need review but are not an immediate danger today.", "zh": "护士首先判断患者和配偶今天是否能安全留在家中，然后清除访视期间可以处理的危险。征得同意后，让儿子和社工参与支持计划，这样护士随后讲解的徘徊应对计划才能写明情况升级时联系谁。访视最后进行记录并向医务人员发送摘要：躁动、睡眠受扰和漏服药物需要复核，但今天不构成即时危险。"},
    note: "Rationale for the new order.",
  }),
  setValue({
    id: "gpt_case_premium_next_case_caregiver_adaptation_dementia_03",
    path: ["caseStudy", "questions", {"id": "gpt_case_premium_next_case_caregiver_adaptation_dementia_03_or_plan"}, "rationale", "byChoice", {"refId": "D"}],
    before: {"refId": "D", "en": "Nighttime agitation, sleep disruption, and missed medications require provider review but follow immediate safety actions.", "zh": "夜间躁动、睡眠受扰和漏服药物需要医务人员复核，但应在即时安全措施之后进行。"},
    after: {"refId": "D", "en": "The provider summary is needed, but these problems are not immediate dangers, so it closes the visit after the safety, support, and teaching steps.", "zh": "需要向医务人员发送摘要，但这些问题不是即时危险，因此在安全、支持和宣教步骤之后作为访视的收尾。"},
    note: "Explain D.",
  }),
  setValue({
    id: "gpt_case_premium_next_case_caregiver_adaptation_dementia_03",
    path: ["caseStudy", "questions", {"id": "gpt_case_premium_next_case_caregiver_adaptation_dementia_03_or_plan"}, "rationale", "byChoice", {"refId": "E"}],
    before: {"refId": "E", "en": "Teaching is most useful after immediate hazards and support contacts are identified.", "zh": "在识别即时危险和支持联系人后，宣教最有实际作用。"},
    after: {"refId": "E", "en": "Teaching follows the support plan because the wandering response plan names whom to call during escalation, which depends on who has agreed to help.", "zh": "宣教在支持计划之后进行，因为徘徊应对计划要写明情况升级时联系谁，这取决于谁同意提供帮助。"},
    note: "Explain the C-before-E dependency.",
  }),
]);
