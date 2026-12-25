// MAINT-2026-12-25-FB01-S31-CAPNOGRAM · s31 Q41 esophageal intubation capnogram (gpt-canonical)
// Preconditions from 8c0fbdda083ca6538841fa3cf7ba3d4ed613bc52
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "cap_gpt_2026_07_02_t01_002",
    path: ["stem"],
    before: {"en": "Immediately after endotracheal intubation during a rapid response, bag-valve ventilation through the tube produces no visible chest rise. The nurse hears gurgling over the epigastrium and no bilateral breath sounds. The capnogram is shown. Which actions should the nurse expect? Select all that apply.", "zh": "快速反应团队施救时，患者刚接受气管插管，经导管用球囊通气时未见胸廓起伏。护士在上腹部听到咕噜声，双肺均未闻及呼吸音。呼气末二氧化碳波形图如下。护士应预期采取哪些措施？请选择所有适用项。"},
    after: {"en": "Immediately after intubation of an adult with a pulse, the team ventilates through the tube. Mask ventilation was straightforward before intubation. The capnograph is functioning, and a rapid equipment check reveals no disconnection or leak. Based on the capnogram shown, which actions should the nurse expect? Select all that apply.", "zh": "一名仍有脉搏的成人患者刚完成气管插管，团队正经导管通气。插管前面罩通气顺利。二氧化碳监测仪工作正常，快速检查未发现管路脱接或漏气。根据所示呼气末二氧化碳波形图，护士应预期采取哪些措施？请选择所有适用项。"},
    note: "s31 Q41, Astra Pro adjudication 2026-12-25 C6+A5 (REPAIR): key A,B,E, option IDs/order and flat visual payload unchanged.",
  }),
  setValue({
    id: "cap_gpt_2026_07_02_t01_002",
    path: ["options", {"id": "C"}],
    before: {"id": "C", "en": "Continue ventilating through the tube because condensation in the tube confirms correct placement.", "zh": "继续通过该管通气，因为管内水汽凝结可确认位置正确。"},
    after: {"id": "C", "en": "Continue ventilating through the tube while checking its depth and securing it.", "zh": "继续经导管通气，同时核对插管深度并固定导管。"},
    note: "s31 Q41, Astra Pro adjudication 2026-12-25 C6+A5 (REPAIR): key A,B,E, option IDs/order and flat visual payload unchanged.",
  }),
  setValue({
    id: "cap_gpt_2026_07_02_t01_002",
    path: ["rationale", "correct"],
    before: {"en": "A flat waveform immediately after intubation, combined with no chest rise, epigastric gurgling, and absent bilateral breath sounds, supports esophageal rather than tracheal placement. Ventilation should be restored with bag-mask oxygenation while the team prepares to remove and replace the tube.", "zh": "插管后立即出现平直波形，同时未见胸廓起伏、上腹部可闻及咕噜声、双肺均无呼吸音，这些表现提示导管进入了食管而非气管。应通过球囊面罩给氧恢复通气，同时团队准备拔出导管并重新插管。"},
    after: {"en": "The trace shows no detectable exhaled CO₂ following intubation. Tracheal placement remains unconfirmed, and esophageal intubation must be urgently excluded. With no immediately correctable equipment fault or identified danger from removal, assist with tube removal and restore ventilation by bag-mask with 100% oxygen while preparing for another airway attempt.", "zh": "插管后波形图显示未检测到呼出二氧化碳，因此尚不能确认导管位于气管内，必须紧急排除食管插管。若未发现可立即纠正的设备故障，也无已知拔管危险，应协助拔管，使用100%氧气进行球囊面罩通气以恢复通气，同时准备再次建立气道。"},
    note: "s31 Q41, Astra Pro adjudication 2026-12-25 C6+A5 (REPAIR): key A,B,E, option IDs/order and flat visual payload unchanged.",
  }),
  setValue({
    id: "cap_gpt_2026_07_02_t01_002",
    path: ["rationale", "byChoice", {"refId": "B"}],
    before: {"refId": "B", "en": "Correct. The safest response is to stop ventilating through the misplaced tube and oxygenate by bag-mask while the airway is corrected.", "zh": "正确。最安全的处理是停止通过错误位置的管通气，并在纠正气道时用 bag-mask 给氧通气。"},
    after: {"refId": "B", "en": "Assist with removal of the unconfirmed tube and restore ventilation using a bag-mask with 100% oxygen.", "zh": "协助拔除位置尚未确认的导管，并使用100%氧气进行球囊面罩通气，恢复有效通气。"},
    note: "s31 Q41, Astra Pro adjudication 2026-12-25 C6+A5 (REPAIR): key A,B,E, option IDs/order and flat visual payload unchanged.",
  }),
  setValue({
    id: "cap_gpt_2026_07_02_t01_002",
    path: ["rationale", "byChoice", {"refId": "C"}],
    before: {"refId": "C", "en": "Incorrect. Condensation is not reliable confirmation, especially when continuous capnography is flat and clinical signs are absent.", "zh": "错误。导管内出现冷凝水不能可靠地确认导管位置，尤其是在持续监测所见的二氧化碳波形平直，又缺乏支持导管位置正确的临床体征时。"},
    after: {"refId": "C", "en": "The absent exhaled CO₂ requires immediate action to resolve the unconfirmed airway before the tube is secured.", "zh": "未检测到呼出二氧化碳，应立即处理导管位置尚未确认的问题，不能直接固定导管。"},
    note: "s31 Q41, Astra Pro adjudication 2026-12-25 C6+A5 (REPAIR): key A,B,E, option IDs/order and flat visual payload unchanged.",
  }),
  setValue({
    id: "cap_gpt_2026_07_02_t01_002",
    path: ["rationale", "byChoice", {"refId": "D"}],
    before: {"refId": "D", "en": "Incorrect. Advancing a tube with absent CO2 and epigastric sounds may worsen esophageal ventilation and delay oxygenation.", "zh": "错误。在无 CO2 且有上腹部气体声时推进管子，可能加重 esophageal ventilation 并延误氧合。"},
    after: {"refId": "D", "en": "Blindly advancing a tube when exhaled CO₂ is absent can worsen ventilation into the esophagus and delay effective oxygenation.", "zh": "在未检测到呼出二氧化碳时盲目推进导管，可能使更多气体进入食管，并延误有效氧合。"},
    note: "s31 Q41, Astra Pro adjudication 2026-12-25 C6+A5 (REPAIR): key A,B,E, option IDs/order and flat visual payload unchanged.",
  }),
  setValue({
    id: "cap_gpt_2026_07_02_t01_002",
    path: ["testTakingStrategy"],
    before: {"en": "For a flat capnogram, ask what the stem adds. Here the immediate post-intubation timing plus epigastric sounds makes esophageal intubation the safest interpretation.", "zh": "看到平直的二氧化碳波形时，要结合题干中的其他线索判断。本题中，波形出现在插管后即刻，又伴有上腹部咕噜声，最稳妥的判断是食管插管。"},
    after: {"en": "After intubation, evaluate the exhaled CO₂ waveform before accepting tracheal placement. A flat trace requires immediate investigation and action to maintain oxygenation.", "zh": "插管后，应评估呼出二氧化碳波形以确认导管位置。若波形平直，必须立即查明原因并采取措施维持氧合。"},
    note: "s31 Q41, Astra Pro adjudication 2026-12-25 C6+A5 (REPAIR): key A,B,E, option IDs/order and flat visual payload unchanged.",
  }),
  setValue({
    id: "cap_gpt_2026_07_02_t01_002",
    path: ["glossary", 0],
    before: {"termEn": "Endotracheal intubation", "termZh": "气管插管", "defZh": "将管子放入 trachea 以维持气道和通气。"},
    after: {"termEn": "Endotracheal intubation", "termZh": "气管插管", "defZh": "将导管置入气管内，以维持气道通畅并提供通气。"},
    note: "s31 Q41, Astra Pro adjudication 2026-12-25 C6+A5 (REPAIR): key A,B,E, option IDs/order and flat visual payload unchanged.",
  }),
  setValue({
    id: "cap_gpt_2026_07_02_t01_002",
    path: ["glossary", 1],
    before: {"termEn": "Esophageal intubation", "termZh": "食管插管", "defZh": "管子误入 esophagus，无法有效给肺通气，是危急情况。"},
    after: {"termEn": "Esophageal intubation", "termZh": "食管插管", "defZh": "导管误入食管，无法有效为肺部通气，属于紧急情况。"},
    note: "s31 Q41, Astra Pro adjudication 2026-12-25 C6+A5 (REPAIR): key A,B,E, option IDs/order and flat visual payload unchanged.",
  }),
  setValue({
    id: "cap_gpt_2026_07_02_t01_002",
    path: ["meta", "stem_disambiguators"],
    before: ["immediately after endotracheal intubation", "no visible chest rise", "epigastric gurgling", "no bilateral breath sounds"],
    after: ["immediately after intubation", "adult with a pulse", "mask ventilation was straightforward before intubation", "capnograph is functioning", "no disconnection or leak"],
    note: "s31 Q41, Astra Pro adjudication 2026-12-25 C6+A5 (REPAIR): key A,B,E, option IDs/order and flat visual payload unchanged. (Claude text: meta)",
  }),
  setValue({
    id: "cap_gpt_2026_07_02_t01_002",
    path: ["meta", "visual_justification"],
    before: "The learner must combine an absent CO2 waveform with post-intubation signs to reject tracheal placement.",
    after: "The stem gives no bedside placement findings; only the capnogram shows whether exhaled CO2 is present. A flat trace makes tube removal and bag-mask rescue correct, whereas a sustained normal waveform would instead support continuing ventilation through the tube and securing it.",
    note: "s31 Q41, Astra Pro adjudication 2026-12-25 C6+A5 (REPAIR): key A,B,E, option IDs/order and flat visual payload unchanged. (Claude text: meta)",
  }),
]);
