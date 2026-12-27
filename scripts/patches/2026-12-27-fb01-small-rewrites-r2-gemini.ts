// MAINT-2026-12-27-FB01-SMALL-REWRITES r2 · Astra Pro #252 RETURN (gemini-canonical)
// Preconditions from b15e307
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gen_bcc_batch2_5",
    path: ["stem"],
    before: {"en": "A nurse is caring for a group of clients with various musculoskeletal conditions. For each condition, select the more appropriate therapy for the stated treatment goal.", "zh": "护士正在护理一组患有各种肌肉骨骼疾病的患者。对于每种情况，请根据所述治疗目标，选择热疗或冷疗中更合适的一项。"},
    after: {"en": "A nurse is caring for a group of clients with various musculoskeletal conditions. For each situation, choose the more appropriate therapy for short-term symptom relief.", "zh": "护士正在护理一组患有各种肌肉骨骼疾病的患者。请根据每行所述情况，在冷疗和热疗中选择更适合短期缓解症状的一项。"},
    note: "Astra Pro #252 RETURN at b15e307: Q31 stem exact; common objective (short-term symptom relief) replaces the r1 \"stated treatment goal\" wording. Rows, columns, order, mode and key unchanged.",
  }),
]);
