import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    "id": "gpt_pph_2026_06_16_case_01_bowtie",
    "path": [
      "bowtie",
      "parameters",
      "tokens",
      1,
      "zh"
    ],
    "before": "新生儿 Apgar 评分",
    "after": "新生儿阿普加评分"
  }),
  setValue({
    "id": "gpt_pph_2026_06_16_case_01_bowtie",
    "path": [
      "testTakingStrategy",
      "zh"
    ],
    "before": "做 bowtie 题时，先用最决定性的线索锁定病情。本题决定性线索是子宫张力；随后选择能直接控制并追踪该病情的措施和监测项目。",
    "after": "做蝴蝶结题时，先根据最关键的线索判断病情。本题决定性线索是子宫张力；随后选择能直接控制并追踪该病情的措施和监测项目。"
  }),
]);
