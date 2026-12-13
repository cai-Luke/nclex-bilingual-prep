import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "cap_02",
    path: ["rationale", "correct"],
    before: {"en": "The capnogram shows a completely flat waveform (EtCO2 = 0) immediately after intubation, even though the sensor is connected, the client has a pulse, and breaths are being delivered through the tube. With circulation present, ventilation of the lungs returns exhaled CO2, so no CO2 at all means the tube is most likely in the esophagus. The tube must be removed, and the client oxygenated with a bag-valve-mask before intubation is reattempted. Epigastric gurgling and absent chest rise would support the same conclusion.", "zh": "插管后二氧化碳波形图立即显示完全平坦的波形（EtCO2 = 0），而此时传感器连接正确、患者有脉搏、且正经导管给予通气。在有循环的情况下，肺部通气会呼出二氧化碳，因此完全没有二氧化碳提示导管很可能在食管内。必须拔除导管，并在再次插管前使用球囊面罩为患者供氧。上腹部咕噜声和胸廓无起伏也会支持这一判断。"},
    after: {"en": "The capnogram is completely flat (EtCO2 = 0) immediately after intubation, even though the sensor is connected, the client has a pulse, and breaths are being delivered through the tube. A flat trace means tracheal placement is not confirmed, so esophageal placement is presumed until it is excluded. As presented, the best next action is to remove the tube promptly and ventilate with a bag-valve-mask before intubation is reattempted.", "zh": "插管后二氧化碳波形图立即显示完全平坦（EtCO2 = 0），而此时传感器连接正确、患者有脉搏、且正经导管给予通气。平坦的波形意味着无法确认导管位于气管内，因此在排除之前应假定导管位于食管内。就本题情境而言，最佳的下一步是尽快拔除导管，并在再次插管前使用球囊面罩通气。"},
    note: "MAINT-2026-12-13-FB01-S07-CONSTRUCT r2: Workasaurus #164 return: a flat trace means tracheal placement is not confirmed; presume esophageal placement until excluded (PUMA, PMC9804892); key A unchanged",
  }),
  setValue({
    id: "cap_02",
    path: ["rationale", "byChoice", {"refId": "A"}],
    before: {"refId": "A", "en": "A flat capnogram despite ventilation through the tube in a client with a pulse indicates esophageal placement; immediate removal is required.", "zh": "患者有脉搏且正经导管通气，二氧化碳波形却完全平坦，提示导管位于食管内；需立即拔除。"},
    after: {"refId": "A", "en": "With no exhaled CO2, tracheal placement is not confirmed and esophageal placement is presumed, so prompt removal and bag-valve-mask ventilation are the best next action.", "zh": "没有呼出二氧化碳时，无法确认导管位于气管内，应假定导管在食管内，因此尽快拔管并用球囊面罩通气是最佳的下一步。"},
    note: "MAINT-2026-12-13-FB01-S07-CONSTRUCT r2: Workasaurus #164 return: a flat trace means tracheal placement is not confirmed; presume esophageal placement until excluded (PUMA, PMC9804892); key A unchanged",
  }),
  setValue({
    id: "cap_02",
    path: ["rationale", "byChoice", {"refId": "C"}],
    before: {"refId": "C", "en": "Paralytics will not fix a misplaced tube.", "zh": "肌肉松弛剂无法解决插管位置错误的问题。"},
    after: {"refId": "C", "en": "A paralytic does not confirm or correct tube placement.", "zh": "肌肉松弛剂既不能确认也不能纠正导管位置。"},
    note: "MAINT-2026-12-13-FB01-S07-CONSTRUCT r2: Workasaurus #164 return: a flat trace means tracheal placement is not confirmed; presume esophageal placement until excluded (PUMA, PMC9804892); key A unchanged",
  }),
  setValue({
    id: "cap_02",
    path: ["rationale", "byChoice", {"refId": "D"}],
    before: {"refId": "D", "en": "Securing a tube placed in the esophagus is dangerous and delays oxygenation.", "zh": "固定插在食管内的导管是危险的，会延误氧合。"},
    after: {"refId": "D", "en": "Securing a tube whose tracheal placement is not confirmed is dangerous and delays effective ventilation.", "zh": "固定一根未确认位于气管内的导管是危险的，会延误有效通气。"},
    note: "MAINT-2026-12-13-FB01-S07-CONSTRUCT r2: Workasaurus #164 return: a flat trace means tracheal placement is not confirmed; presume esophageal placement until excluded (PUMA, PMC9804892); key A unchanged",
  }),
  setValue({
    id: "cap_02",
    path: ["rationale", "byChoice", {"refId": "B"}],
    before: {"refId": "B", "en": "Suctioning will not address an esophageal intubation.", "zh": "吸痰无法解决食管插管问题。"},
    after: {"refId": "B", "en": "Suctioning does not address a tube whose tracheal placement is not confirmed.", "zh": "吸痰无法解决导管未确认位于气管内的问题。"},
    note: "MAINT-2026-12-13-FB01-S07-CONSTRUCT r2: Workasaurus #164 return: a flat trace means tracheal placement is not confirmed; presume esophageal placement until excluded (PUMA, PMC9804892); key A unchanged",
  }),
  setValue({
    id: "cap_02",
    path: ["testTakingStrategy"],
    before: {"en": "A flat capnogram immediately post-intubation indicates the tube is not in the trachea.", "zh": "插管后立即出现平坦的二氧化碳波形表明导管不在气管内。"},
    after: {"en": "No exhaled CO2 right after intubation means tracheal placement is not confirmed. Presume esophageal placement until it is excluded.", "zh": "插管后立即没有呼出二氧化碳，意味着无法确认导管位于气管内。在排除之前，应假定导管位于食管内。"},
    note: "MAINT-2026-12-13-FB01-S07-CONSTRUCT r2: Workasaurus #164 return: a flat trace means tracheal placement is not confirmed; presume esophageal placement until excluded (PUMA, PMC9804892); key A unchanged",
  }),
  setValue({
    id: "cap_02",
    path: ["meta"],
    before: {"visual_justification": "Only the flat capnogram shows that no CO2 is returning; the stem gives no auscultation or chest-rise findings, so the waveform is what identifies esophageal intubation instead of a right-mainstem intubation or pneumothorax.", "source": "AHA CPR Guidelines", "tier": "strictest", "skill_signature": "cap:flat/esophageal-intubation", "pattern_keyed": "flat", "stem_disambiguators": ["immediately after endotracheal intubation", "sensor connected correctly", "palpable pulse", "ventilated through the tube"]},
    after: {"visual_justification": "Only the flat capnogram shows that no CO2 is returning; the stem gives no auscultation or chest-rise findings, so the waveform is what shows tracheal placement is not confirmed.", "source": "AHA CPR Guidelines", "tier": "strictest", "skill_signature": "cap:flat/esophageal-intubation", "pattern_keyed": "flat", "stem_disambiguators": ["immediately after endotracheal intubation", "sensor connected correctly", "palpable pulse", "ventilated through the tube"]},
    note: "MAINT-2026-12-13-FB01-S07-CONSTRUCT r2: Workasaurus #164 return: a flat trace means tracheal placement is not confirmed; presume esophageal placement until excluded (PUMA, PMC9804892); key A unchanged",
  }),
]);
