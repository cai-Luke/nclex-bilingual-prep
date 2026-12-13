import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "claude_a_fib_infant_acetaminophen_45",
    path: ["testTakingStrategy"],
    before: {"en": "Dosage calc: (weight × dose per kg) ÷ concentration × volume = answer. Always verify units are consistent before calculating.", "zh": "剂量计算：（体重×每公斤剂量）÷浓度×体积=答案。计算前始终核查单位一致性。"},
    after: {"en": "Dosage calc: (weight × dose per kg) ÷ drug amount in the labeled volume × that volume = answer (here, ÷ 160 mg × 5 mL). Always verify units are consistent before calculating.", "zh": "剂量计算：（体重×每公斤剂量）÷标示体积中的药量×该体积=答案（本题为 ÷160毫克×5毫升）。计算前始终核查单位一致性。"},
    note: "MAINT-2026-12-13-FB01-ASTRA-T1: Astra s20/035: '÷ concentration × volume' double-counts if concentration is read as mg/mL; key 3 mL unchanged",
  }),
]);
