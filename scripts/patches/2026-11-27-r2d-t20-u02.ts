import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    "id": "gpt_case_pe_2026_06_16_case_pulmonary_embolism_01_bowtie",
    "path": [
      "bowtie",
      "actions",
      "tokens",
      1,
      "zh"
    ],
    "before": "将患者置于平卧位或Trendelenburg位以升高血压",
    "after": "为升高血压，让患者取平卧位或头低足高位。"
  }),
  setValue({
    "id": "gpt_case_pe_2026_06_16_case_pulmonary_embolism_01_bowtie",
    "path": [
      "rationale",
      "byChoice",
      6,
      "zh"
    ],
    "before": "Trendelenburg位可能加重右心室扩张，并在梗阻性PE生理状态下降低左心室充盈。",
    "after": "在肺栓塞导致血流受阻时，头低足高位可能加重右心室扩张，并减少左心室充盈。"
  }),
]);
