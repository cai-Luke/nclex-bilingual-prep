import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gemini_p1_10",
    path: ["rationale", "byChoice", {"refId": "C"}],
    before: {"refId": "C", "en": "Additional doses/series are needed in adulthood even if vaccinated as a child, with the primary series starting at age 50.", "zh": "即使在童年时期接种过，成年后也需要额外的剂量/系列，主要系列从 50 岁开始。"},
    after: {"refId": "C", "en": "Childhood doses are not described as lifelong protection. Whether an adult needs a pneumococcal vaccine depends on documented vaccination history: adults 50 and older who have never received a conjugate vaccine, or whose history is unknown, should receive one, and others follow catch-up guidance based on what they already received.", "zh": "童年接种的剂量并不被视为终身保护。成人是否需要接种肺炎球菌疫苗，取决于有记录的既往接种史：从未接种过结合疫苗或接种史不明的 50 岁及以上成人应接种一剂，其他人则根据既往已接种的疫苗按补种指南执行。"},
    note: "MAINT-2026-12-12-FB01-MAINT r3 (GPT r2 return): gemini_p1_10 option feedback qualified by documented vaccination history; no categorical adult series, no 'primary series at 50'. Key B unchanged.",
  }),
  setValue({
    id: "gemini_p1_10",
    path: ["rationale", "byChoice", {"refId": "A"}],
    before: {"refId": "A", "en": "It is recommended for all adults 50+, not just those with high-risk conditions like lung disease.", "zh": "建议所有 50 岁以上的成年人接种，而不仅仅是患有肺病等高危疾病的患者。"},
    after: {"refId": "A", "en": "Routine vaccination is recommended for adults 50 and older, depending on their vaccination history, not only for those with high-risk conditions such as lung disease.", "zh": "常规接种建议适用于 50 岁及以上成人（视其既往接种史而定），而不仅仅是患有肺病等高危疾病的患者。"},
    note: "MAINT-2026-12-12-FB01-MAINT r3 (GPT r2 return): gemini_p1_10 option feedback qualified by documented vaccination history; no categorical adult series, no 'primary series at 50'. Key B unchanged.",
  }),
]);
