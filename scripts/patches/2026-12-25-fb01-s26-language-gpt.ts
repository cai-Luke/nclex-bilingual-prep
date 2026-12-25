// MAINT-2026-12-25-FB01-S26-LANGUAGE · s26 language group (Q3, Q41, Q9, Q22, Q36, Q47, Q50, Q58) (gpt-canonical)
// Preconditions from 1b6bef19c346fb70b35d770e7f41b85a3682b3b8
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gpt_balance5_2026_07_16_bt_perioperative_care_17",
    path: ["bowtie", "actions", "tokens", {"id": "q17_a1"}],
    before: {"id": "q17_a1", "en": "Stop the ignition step and do not activate electrosurgery", "zh": "停止点火步骤，不得启动电外科设备"},
    after: {"id": "q17_a1", "en": "Withhold electrosurgery and do not activate the unit", "zh": "暂缓使用电外科设备，不得启动设备"},
    note: "M1 Q3 Astra Pro s26 adjudication (sha ff25364d…) exact wording; key/IDs/order unchanged.",
  }),
  setValue({
    id: "gpt_balance5_2026_07_16_bt_perioperative_care_17",
    path: ["rationale", "byChoice", {"refId": "q17_c3"}],
    before: {"refId": "q17_c3", "en": "Infection prevention matters, but the immediate load-bearing hazard is surgical fire.", "zh": "预防感染很重要，但当前关键危险是手术火灾。"},
    after: {"refId": "q17_c3", "en": "Infection prevention matters, but the immediate hazard is surgical fire.", "zh": "预防感染很重要，但当前最紧迫的危险是手术火灾。"},
    note: "M1 Q3 Astra Pro s26 adjudication (sha ff25364d…) exact wording; key/IDs/order unchanged.",
  }),
  setValue({
    id: "gpt_canonical_cloze_mania_safety_115",
    path: ["rationale", "byChoice", {"refId": "1"}, "zh"],
    before: "低刺激和界限可减少升级并保护同伴。",
    after: "减少环境刺激并设定明确界限，有助于防止患者的激越行为进一步加重，并保护其他患者。",
    note: "M7 Q9 ZH only: Astra Pro s26 adjudication (sha ff25364d…) exact wording; key/IDs/order unchanged.",
  }),
  setValue({
    id: "gpt_canonical_sata_preeclampsia_031",
    path: ["rationale", "byChoice", {"refId": "C"}, "zh"],
    before: "轻度依赖性踝部水肿可见于妊娠，单独出现时紧急性较低。",
    after: "妊娠期可出现轻度下垂性踝部水肿，若仅有这一表现，通常不需紧急处理。",
    note: "M14 Q58 C feedback ZH only: Astra Pro s26 adjudication (sha ff25364d…) exact wording; key/IDs/order unchanged.",
  }),
]);
