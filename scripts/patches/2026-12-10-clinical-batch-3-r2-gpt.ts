import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gpt_case_premium_next_case_caregiver_adaptation_dementia_03",
    path: ["caseStudy", "questions", {"id": "gpt_case_premium_next_case_caregiver_adaptation_dementia_03_or_plan"}, "options", {"id": "C"}],
    before: {"id": "C", "en": "Ask permission to involve the adult son and social worker in a same-week support plan.", "zh": "征得同意后，让成年儿子和社工参与本周内的支持计划。"},
    after: {"id": "C", "en": "Ask the client and spouse for permission to involve the adult son and social worker, and agree on who will help during nighttime escalation.", "zh": "征求患者和配偶同意，让成年儿子和社工参与，并商定夜间情况升级时由谁协助。"},
    note: "GPT R1: C now states its product (agreed escalation contacts), and the ZH asks for consent instead of describing involvement after consent.",
  }),
  setValue({
    id: "gpt_case_premium_next_case_caregiver_adaptation_dementia_03",
    path: ["caseStudy", "questions", {"id": "gpt_case_premium_next_case_caregiver_adaptation_dementia_03_or_plan"}, "options", {"id": "E"}],
    before: {"id": "E", "en": "Teach a written and picture-based wandering response plan, including whom to call during escalation.", "zh": "使用文字和图片讲解徘徊应对计划，包括情况升级时联系谁。"},
    after: {"id": "E", "en": "Teach a written and picture-based wandering response plan that lists the escalation contacts agreed on during the visit.", "zh": "使用文字和图片讲解徘徊应对计划，并写明本次访视中商定的情况升级联系人。"},
    note: "GPT R1: E now uses the contacts agreed in C, so the C-before-E dependency is in the learner-facing actions.",
  }),
  setValue({
    id: "gpt_case_premium_next_case_caregiver_adaptation_dementia_03",
    path: ["caseStudy", "questions", {"id": "gpt_case_premium_next_case_caregiver_adaptation_dementia_03_or_plan"}, "options", {"id": "D"}],
    before: {"id": "D", "en": "Document the visit and send the provider a summary asking for review of nighttime agitation, sleep disruption, and missed medication doses.", "zh": "记录本次访视，并向医务人员发送摘要，请求复核夜间躁动、睡眠受扰和漏服药物情况。"},
    after: {"id": "D", "en": "Document the visit and send the provider a summary of the findings and the agreed plan, requesting review of nighttime agitation, sleep disruption, and missed medication doses.", "zh": "记录本次访视，并向医务人员发送包含评估发现和商定计划的摘要，请求复核夜间躁动、睡眠受扰和漏服药物情况。"},
    note: "GPT R1: D reports the agreed plan, so it follows C and E by content, not by an unsupported nonurgent premise.",
  }),
  setValue({
    id: "gpt_case_premium_next_case_caregiver_adaptation_dementia_03",
    path: ["caseStudy", "questions", {"id": "gpt_case_premium_next_case_caregiver_adaptation_dementia_03_or_plan"}, "rationale"],
    before: {"correct": {"en": "The nurse first determines whether the client and spouse are safe at home today, then removes the hazards that can be fixed during the visit. With permission, the son and social worker are brought into the support plan, so the wandering response plan the nurse then teaches can name whom to call during escalation. The visit ends with documentation and a provider summary: the agitation, sleep disruption, and missed doses need review but are not an immediate danger today.", "zh": "护士首先判断患者和配偶今天是否能安全留在家中，然后清除访视期间可以处理的危险。征得同意后，让儿子和社工参与支持计划，这样护士随后讲解的徘徊应对计划才能写明情况升级时联系谁。访视最后进行记录并向医务人员发送摘要：躁动、睡眠受扰和漏服药物需要复核，但今天不构成即时危险。"}, "byChoice": [{"refId": "D", "en": "The provider summary is needed, but these problems are not immediate dangers, so it closes the visit after the safety, support, and teaching steps.", "zh": "需要向医务人员发送摘要，但这些问题不是即时危险，因此在安全、支持和宣教步骤之后作为访视的收尾。"}, {"refId": "E", "en": "Teaching follows the support plan because the wandering response plan names whom to call during escalation, which depends on who has agreed to help.", "zh": "宣教在支持计划之后进行，因为徘徊应对计划要写明情况升级时联系谁，这取决于谁同意提供帮助。"}, {"refId": "B", "en": "A disabled smoke alarm and tripping hazards are immediate modifiable risks in the home.", "zh": "烟雾报警器关闭和绊倒隐患是居家环境中可立即处理的风险。"}, {"refId": "C", "en": "With permission, family and social work support can reduce caregiver isolation and arrange respite.", "zh": "在获得同意后，家庭和社工支持可减少照护者孤立，并安排喘息照护。"}, {"refId": "A", "en": "Immediate safety assessment must occur before routine education or referral planning.", "zh": "即时安全评估必须先于常规宣教或转介计划。"}]},
    after: {"correct": {"en": "The nurse first assesses whether the client and spouse can safely stay at home today; if they could not, the nurse would escalate at once instead of continuing this plan. The nurse then corrects the hazards that can be fixed during the visit. Next, with the client's and spouse's permission, the son and social worker are involved and the escalation contacts are agreed, so the wandering response plan taught next can list them. The visit closes with documentation and a provider summary that reports the findings and the agreed plan and requests review of the agitation, sleep disruption, and missed doses.", "zh": "护士首先评估患者和配偶今天是否能安全留在家中；如果不能，护士会立即升级处理，而不是继续这一计划。随后，护士处理访视期间可以纠正的危险。接着，在患者和配偶同意后，让儿子和社工参与并商定情况升级时的联系人，这样随后讲解的徘徊应对计划才能写明这些联系人。访视最后进行记录，并向医务人员发送摘要，报告评估发现和商定的计划，并请求复核躁动、睡眠受扰和漏服药物情况。"}, "byChoice": [{"refId": "D", "en": "The summary closes the visit because it reports the findings together with the agreed plan. If the safety assessment had found an immediate danger, the nurse would escalate right away instead.", "zh": "摘要作为访视的收尾，因为它要同时报告评估发现和商定的计划。如果安全评估发现即时危险，护士会立即升级处理。"}, {"refId": "E", "en": "Teaching follows C because the wandering plan lists the escalation contacts agreed on in C.", "zh": "宣教在 C 之后进行，因为徘徊应对计划要写明在 C 中商定的情况升级联系人。"}, {"refId": "B", "en": "A disabled smoke alarm and tripping hazards are immediate modifiable risks in the home.", "zh": "烟雾报警器关闭和绊倒隐患是居家环境中可立即处理的风险。"}, {"refId": "C", "en": "With the client's and spouse's permission, family and social work support can reduce caregiver isolation and arrange respite; this step also sets the contacts for nighttime escalation.", "zh": "在患者和配偶同意后，家庭和社工支持可减少照护者孤立并安排喘息照护；这一步也确定了夜间情况升级时的联系人。"}, {"refId": "A", "en": "Immediate safety assessment must occur before routine education or referral planning.", "zh": "即时安全评估必须先于常规宣教或转介计划。"}]},
    note: "GPT R1: removes 'not an immediate danger today' (the chart gives the concerns, not the assessment's outcome) and grounds C→E→D in the actions' content. Also Neon's optional byChoice E precision.",
  }),
]);
