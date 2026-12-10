import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gpt_case_clozapine_toxicity_01",
    path: ["caseStudy", "questions", {"id": "gpt_case_clozapine_toxicity_01_q3"}, "rationale", "byChoice", {"refId": "C"}],
    before: {"refId": "C", "en": "Incorrect. Fever and sore throat with ANC 980/µL are a neutropenia emergency, not a separate viral illness; both toxicities need provider notification now.", "zh": "错误。ANC 980/µL 并伴发热和咽痛属于中性粒细胞减少急症，不是另一种病毒性疾病；两种毒性都需要立即通知医嘱开立者。"},
    after: {"refId": "C", "en": "Incorrect. Fever and sore throat with an ANC of 980/µL require urgent evaluation for infection. A viral cause is possible, but assuming one could delay care. Notify the provider immediately about both the febrile neutropenia and suspected myocarditis.", "zh": "错误。患者出现发热、咽痛，且 ANC 为 980/µL，需要紧急评估是否存在感染。病因可能是病毒感染，但贸然作此判断可能延误处理。应立即将发热性中性粒细胞减少和疑似心肌炎这两个问题一并报告给医嘱开立者。"},
    note: "GPT r2 re-review: 'not a separate viral illness' excluded a viral cause outright; viral infection and neutropenia can coexist. The error in C is assuming a viral cause. GPT's exact EN/ZH wording.",
  }),
]);
