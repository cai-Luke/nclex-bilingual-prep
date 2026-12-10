import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gpt_case_premium_next_case_caregiver_adaptation_dementia_03",
    path: ["caseStudy", "questions", {"id": "gpt_case_premium_next_case_caregiver_adaptation_dementia_03_or_plan"}, "rationale", "byChoice", {"refId": "E"}],
    before: {"refId": "E", "en": "Teaching follows C because the wandering plan lists the escalation contacts agreed on in C.", "zh": "宣教在 C 之后进行，因为徘徊应对计划要写明在 C 中商定的情况升级联系人。"},
    after: {"refId": "E", "en": "Teaching follows the family and social-work support step because the wandering plan lists the escalation contacts agreed on during that step.", "zh": "宣教在商定家庭与社工支持及联系人之后进行，因为徘徊应对计划要写明该步骤中商定的情况升级联系人。"},
    note: "Neon R136-02: the bare 'C' named a stored option ID; ordered-response badges follow the deranged display order, so badge C never shows stored C. The step is named instead.",
  }),
]);
