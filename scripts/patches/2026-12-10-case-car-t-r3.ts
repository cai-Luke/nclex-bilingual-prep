import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "opus_car_t_crs_2026_06_11_case_01",
    path: ["caseStudy", "questions", {"id": "opus_car_t_crs_2026_06_11_case_01_q1"}, "stem"],
    before: {"en": "The nurse reviews the clinical cues from Stage 1. For each cue, indicate whether it supports early Cytokine Release Syndrome (CRS), neutropenic fever/sepsis risk, or is a nonspecific finding. Each row may have more than one correct category.", "zh": "护士复查阶段 1 的临床线索。对于每一个线索，指出它是支持早期细胞因子释放综合征 (CRS)、中性粒细胞减少性发热/败血症风险，还是非特异性发现。每一行可以有多个正确的类别。"},
    after: {"en": "The nurse reviews the clinical cues from Stage 1. For each cue, indicate whether it supports early Cytokine Release Syndrome (CRS), neutropenic fever/sepsis risk, or is an expected finding unrelated to the new fever. Each row may have more than one correct category.", "zh": "护士复查阶段 1 的临床线索。对于每一个线索，指出它是支持早期细胞因子释放综合征 (CRS)、中性粒细胞减少性发热/败血症风险，还是与新发热无关的预期发现。每一行可以有多个正确的类别。"},
    note: "Neon R137-01 / GPT r2 re-review: the stem still offered 'a nonspecific finding' after r2 narrowed column 3, inviting a penalized col3 pick on r3 (5/6 with the committed grader). Third clause now matches column 3 (Neon's wording).",
  }),
]);
