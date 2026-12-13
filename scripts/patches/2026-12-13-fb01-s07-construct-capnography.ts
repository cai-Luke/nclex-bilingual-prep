import { runPatch, replaceText, setValue } from "../patch-raw";

runPatch([
  replaceText({
    id: "cap_02",
    path: ["stem", "en"],
    before: "The nurse auscultates gurgling over the epigastrium and observes no chest rise.",
    after: "The sensor is connected correctly, the client has a palpable pulse, and the client is being ventilated through the tube with a bag-valve device.",
    note: "MAINT-2026-12-13-FB01-S07-CONSTRUCT: s07 #16/#17: epigastric gurgling and absent chest rise settled esophageal intubation without the capnogram; ZH untranslated 'and'",
  }),
  replaceText({
    id: "cap_02",
    path: ["stem", "zh"],
    before: "护士听诊上腹部有咕噜声，且未观察到胸廓起伏。",
    after: "传感器连接正确，患者可触及脉搏，正在经导管用球囊装置通气。",
    note: "MAINT-2026-12-13-FB01-S07-CONSTRUCT: s07 #16/#17: epigastric gurgling and absent chest rise settled esophageal intubation without the capnogram; ZH untranslated 'and'",
  }),
  setValue({
    id: "cap_02",
    path: ["rationale", "correct"],
    before: {"en": "The capnogram shows a completely flat waveform (EtCO2 = 0) immediately after intubation. Combined with the clinical signs of epigastric gurgling and absent chest rise, this indicates esophageal intubation. The tube must be removed immediately, and the client must be oxygenated with a bag-valve-mask before reattempting intubation.", "zh": "插管后二氧化碳波形图立即显示完全平坦的波形（EtCO2 = 0）。结合上腹部咕噜声和无胸廓起伏的临床体征，这表明插管进入了食管。必须立即拔除插管，并在再次尝试插管前使用球囊面罩为患者供氧。"},
    after: {"en": "The capnogram shows a completely flat waveform (EtCO2 = 0) immediately after intubation, even though the sensor is connected, the client has a pulse, and breaths are being delivered through the tube. With circulation present, ventilation of the lungs returns exhaled CO2, so no CO2 at all means the tube is most likely in the esophagus. The tube must be removed, and the client oxygenated with a bag-valve-mask before intubation is reattempted. Epigastric gurgling and absent chest rise would support the same conclusion.", "zh": "插管后二氧化碳波形图立即显示完全平坦的波形（EtCO2 = 0），而此时传感器连接正确、患者有脉搏、且正经导管给予通气。在有循环的情况下，肺部通气会呼出二氧化碳，因此完全没有二氧化碳提示导管很可能在食管内。必须拔除导管，并在再次插管前使用球囊面罩为患者供氧。上腹部咕噜声和胸廓无起伏也会支持这一判断。"},
    note: "MAINT-2026-12-13-FB01-S07-CONSTRUCT: s07 #16/#17: epigastric gurgling and absent chest rise settled esophageal intubation without the capnogram; ZH untranslated 'and'",
  }),
  setValue({
    id: "cap_02",
    path: ["rationale", "byChoice", {"refId": "A"}],
    before: {"refId": "A", "en": "A flat capnogram with epigastric sounds confirms esophageal placement; immediate removal is required.", "zh": "平坦的波形 and 上腹部杂音证实了食管内插管；需立即拔除。"},
    after: {"refId": "A", "en": "A flat capnogram despite ventilation through the tube in a client with a pulse indicates esophageal placement; immediate removal is required.", "zh": "患者有脉搏且正经导管通气，二氧化碳波形却完全平坦，提示导管位于食管内；需立即拔除。"},
    note: "MAINT-2026-12-13-FB01-S07-CONSTRUCT: s07 #16/#17: epigastric gurgling and absent chest rise settled esophageal intubation without the capnogram; ZH untranslated 'and'",
  }),
  setValue({
    id: "cap_02",
    path: ["meta"],
    before: {"visual_justification": "The flat capnogram provides the objective confirmation of no CO2 return, making it esophageal intubation instead of a right-mainstem intubation or pneumothorax.", "source": "AHA CPR Guidelines", "tier": "strictest", "skill_signature": "cap:flat/esophageal-intubation", "pattern_keyed": "flat", "stem_disambiguators": ["immediately after endotracheal intubation", "gurgling over the epigastrium", "no chest rise"]},
    after: {"visual_justification": "Only the flat capnogram shows that no CO2 is returning; the stem gives no auscultation or chest-rise findings, so the waveform is what identifies esophageal intubation instead of a right-mainstem intubation or pneumothorax.", "source": "AHA CPR Guidelines", "tier": "strictest", "skill_signature": "cap:flat/esophageal-intubation", "pattern_keyed": "flat", "stem_disambiguators": ["immediately after endotracheal intubation", "sensor connected correctly", "palpable pulse", "ventilated through the tube"]},
    note: "MAINT-2026-12-13-FB01-S07-CONSTRUCT: s07 #16/#17: epigastric gurgling and absent chest rise settled esophageal intubation without the capnogram; ZH untranslated 'and'; meta updated to the new stem",
  }),
  setValue({
    id: "cap_02",
    path: ["glossary"],
    before: [{"termEn": "epigastrium", "termZh": "上腹部", "defZh": "位于腹部正中偏上区域"}, {"termEn": "esophageal intubation", "termZh": "食管插管", "defZh": "错误地将气管导管插入食管而非气管"}],
    after: [{"termEn": "esophageal intubation", "termZh": "食管插管", "defZh": "错误地将气管导管插入食管而非气管"}, {"termEn": "capnography", "termZh": "二氧化碳波形监测", "defZh": "持续测量并显示呼出二氧化碳水平的监测方法，可用于确认气管导管位置和通气情况。"}],
    note: "MAINT-2026-12-13-FB01-S07-CONSTRUCT: s07 #16/#17: epigastric gurgling and absent chest rise settled esophageal intubation without the capnogram; ZH untranslated 'and'; glossary term no longer in the stem replaced",
  }),
]);
