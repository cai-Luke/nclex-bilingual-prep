// MAINT-2026-12-27-FB01-SMALL-REWRITES · small rewrites with reviewer wording (docket 11, 14) (gemini-canonical)
// Preconditions from 604054b50c32ad17529adc5f7d6183faaca1160a
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gen_bcc_batch2_5",
    path: ["stem"],
    before: {"en": "A nurse is caring for a group of clients with various musculoskeletal conditions. For each condition, indicate whether heat therapy or cold therapy is the appropriate intervention.", "zh": "护士正在护理一组患有各种肌肉骨骼疾病的患者。对于每种情况，请指出热疗或冷疗是否为合适的干预措施。"},
    after: {"en": "A nurse is caring for a group of clients with various musculoskeletal conditions. For each condition, select the more appropriate therapy for the stated treatment goal.", "zh": "护士正在护理一组患有各种肌肉骨骼疾病的患者。对于每种情况，请根据所述治疗目标，选择热疗或冷疗中更合适的一项。"},
    note: "Astra Pro S26 adjudication (2026-12-25) M10 instruction, exact text; owner docket v4 item 11; Luke approved #20 bundle 2026-12-27. First sentence unchanged.",
  }),
  setValue({
    id: "gen_bcc_batch2_5",
    path: ["matrix", "rows"],
    before: [{"id": "r1", "en": "Acute ankle sprain (within 24 hours)", "zh": "急性踝关节扭伤（24小时内）"}, {"id": "r2", "en": "Chronic osteoarthritis pain", "zh": "慢性骨关节炎疼痛"}, {"id": "r3", "en": "Active localized inflammation/edema", "zh": "活动性局部炎症/水肿"}, {"id": "r4", "en": "Lower back muscle spasm", "zh": "腰部肌肉痉挛"}],
    after: [{"id": "r1", "en": "Acute ankle sprain (within 24 hours)", "zh": "急性踝关节扭伤（24小时内）"}, {"id": "r2", "en": "Chronic osteoarthritis with joint stiffness before gentle movement, without acute swelling.", "zh": "慢性骨关节炎患者在进行轻柔活动前感到关节僵硬，无急性肿胀。"}, {"id": "r3", "en": "Active localized inflammation/edema", "zh": "活动性局部炎症/水肿"}, {"id": "r4", "en": "Recurrent lower-back muscle spasm with stiffness, without recent injury, swelling or acute inflammation.", "zh": "反复出现腰背部肌肉痉挛并伴僵硬，近期无外伤、肿胀或急性炎症。"}],
    note: "Astra Pro S26 adjudication (2026-12-25) R8.4 r2 and r4, exact text; owner docket v4 item 11; Luke approved #20 bundle 2026-12-27. Keys c2,c1,c2,c1 unchanged.",
  }),
  setValue({
    id: "gen_bcc_batch2_5",
    path: ["testTakingStrategy"],
    before: {"en": "Think: Cold for 'New' (acute), Heat for 'Old' (chronic) or 'Tight' (spasms).", "zh": "思考：冷疗用于“新”（急性），热疗用于“旧”（慢性）或“紧”（痉挛）。"},
    after: {"en": "Match the intervention to the treatment goal. Cold may help reduce acute swelling, while heat may relieve muscle spasm and stiffness. Check for contraindications before either treatment.", "zh": "根据治疗目标选择措施。冷疗有助于减轻急性肿胀，热疗有助于缓解肌肉痉挛和僵硬。采用任何一种治疗前均应评估有无禁忌证。"},
    note: "Astra Pro S26 adjudication (2026-12-25) R8.4 strategy, exact text; owner docket v4 item 11; Luke approved #20 bundle 2026-12-27.",
  }),
]);
