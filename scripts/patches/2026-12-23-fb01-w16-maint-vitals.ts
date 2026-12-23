// MAINT-2026-12-23-FB01-W16-MAINT · W16 batch C maintenance (vitals-canonical)
// Preconditions from 718b0671f27fa355ede68a683c0e21afa65a2bad
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "vit_10",
    path: ["glossary"],
    before: [{"termEn": "malignant hyperthermia", "termZh": "恶性高热", "defZh": "由某些麻醉药引发的严重遗传性疾病，导致肌肉强直和极度高热"}],
    after: [{"termEn": "malignant hyperthermia", "termZh": "恶性高热", "defZh": "易感者接触特定麻醉药后可能发生的危及生命的骨骼肌高代谢危象。"}],
    note: "MAINT-2026-12-23-FB01-W16-MAINT: s29 Q15, Pro REPAIR text (stem 18 minutes, rationale, all four byChoice, strategy, MH defZh, option ZH B 严重过敏反应 / D 脓毒症, visual_justification). Rationale temperatures given Fahrenheit first with Celsius in parentheses (house style; Pro gave Celsius only). Key C unchanged; visual data and expected_trend unchanged. Pro adjudication PRO-ADJUDICATION-S19-S29-RETURN-2026-12-23.md (sha256 ee355fb0…4748)",
  }),
  setValue({
    id: "vit_10",
    path: ["meta"],
    before: {"visual_justification": "The extremely rapid timeline (18 minutes) of the temperature and HR spikes is critical to distinguish this from post-op infection.", "source": "Malignant Hyperthermia Association of the United States", "tier": "strictest", "skill_signature": "vit:rapid-hyperthermia/malignant-hyperthermia", "expected_trend": [{"direction": "up", "window": [0, 18], "series": "temp"}], "derived_values_keyed": [], "reference_bands": "adult", "stem_disambiguators": ["general anesthesia using volatile inhaled anesthetics"]},
    after: {"visual_justification": "The learner must interpret both measured trajectories, heart rate and temperature, together with their 18-minute elapsed time in the chart and value table to recognize the rapid hypermetabolic pattern of malignant hyperthermia and distinguish it from slower-onset causes of fever and tachycardia.", "source": "Malignant Hyperthermia Association of the United States", "tier": "strictest", "skill_signature": "vit:rapid-hyperthermia/malignant-hyperthermia", "expected_trend": [{"direction": "up", "window": [0, 18], "series": "temp"}], "derived_values_keyed": [], "reference_bands": "adult", "stem_disambiguators": ["general anesthesia with a volatile inhaled anesthetic"]},
    note: "MAINT-2026-12-23-FB01-W16-MAINT: s29 Q15, Pro REPAIR text (stem 18 minutes, rationale, all four byChoice, strategy, MH defZh, option ZH B 严重过敏反应 / D 脓毒症, visual_justification). Rationale temperatures given Fahrenheit first with Celsius in parentheses (house style; Pro gave Celsius only). Key C unchanged; visual data and expected_trend unchanged. Pro adjudication PRO-ADJUDICATION-S19-S29-RETURN-2026-12-23.md (sha256 ee355fb0…4748)",
  }),
  setValue({
    id: "vit_10",
    path: ["options"],
    before: [{"id": "B", "en": "Anaphylactic reaction", "zh": "过敏反应"}, {"id": "C", "en": "Malignant hyperthermia", "zh": "恶性高热"}, {"id": "A", "en": "Hemorrhagic shock", "zh": "失血性休克"}, {"id": "D", "en": "Sepsis", "zh": "败血症"}],
    after: [{"id": "B", "en": "Anaphylactic reaction", "zh": "严重过敏反应"}, {"id": "C", "en": "Malignant hyperthermia", "zh": "恶性高热"}, {"id": "A", "en": "Hemorrhagic shock", "zh": "失血性休克"}, {"id": "D", "en": "Sepsis", "zh": "脓毒症"}],
    note: "MAINT-2026-12-23-FB01-W16-MAINT: s29 Q15, Pro REPAIR text (stem 18 minutes, rationale, all four byChoice, strategy, MH defZh, option ZH B 严重过敏反应 / D 脓毒症, visual_justification). Rationale temperatures given Fahrenheit first with Celsius in parentheses (house style; Pro gave Celsius only). Key C unchanged; visual data and expected_trend unchanged. Pro adjudication PRO-ADJUDICATION-S19-S29-RETURN-2026-12-23.md (sha256 ee355fb0…4748)",
  }),
  setValue({
    id: "vit_10",
    path: ["rationale"],
    before: {"correct": {"en": "The chart shows a dangerously rapid increase in both body temperature and heart rate shortly after the induction of general anesthesia. Combined with the exposure to inhaled anesthetics, this rapid hypermetabolic state is highly indicative of malignant hyperthermia, a rare but life-threatening complication requiring immediate administration of dantrolene.", "zh": "图表显示在全身麻醉诱导后不久，体温和心率呈危险的快速上升。结合暴露于吸入麻醉剂的情况，这种快速的高代谢状态高度提示恶性高热，这是一种罕见但危及生命的并发症，需要立即给予丹曲林。"}, "byChoice": [{"refId": "C", "en": "Volatile anesthetics trigger malignant hyperthermia, characterized by rapid tachycardia and a soaring body temperature.", "zh": "挥发性麻醉剂引发恶性高热，其特征为快速的心动过速和体温飙升。"}, {"refId": "B", "en": "Anaphylaxis causes hypotension and tachycardia, not extreme hyperthermia.", "zh": "过敏反应引起低血压和心动过速，而不是极度高热。"}, {"refId": "D", "en": "Sepsis develops over hours to days, not 10 minutes into surgery.", "zh": "败血症的发展需要数小时至数天，而不是在手术的10分钟内。"}, {"refId": "A", "en": "Hemorrhage does not cause a sudden fever.", "zh": "出血不会导致突然发烧。"}]},
    after: {"correct": {"en": "Over 18 minutes, the heart rate increases from 80 to 160/min and temperature increases from 98.6 °F (37.0 °C) to 105.4 °F (40.8 °C) during exposure to a volatile anesthetic. This pattern strongly suggests malignant hyperthermia. Unexplained rising end-tidal CO₂ and muscle rigidity may appear before marked hyperthermia. Activate the MH emergency response immediately, discontinue triggering agents, provide high-flow 100% oxygen with hyperventilation, administer IV dantrolene promptly and initiate cooling as indicated.", "zh": "在使用挥发性麻醉剂期间，患者的心率在18分钟内从80次/分升至160次/分，体温从98.6 °F（37.0 °C）升至105.4 °F（40.8 °C）。这一变化高度提示恶性高热。原因不明的呼气末二氧化碳升高和肌肉强直可早于明显高热出现。应立即启动恶性高热应急处置，停用诱发药物，以高流量100%氧气进行过度通气，及时静脉给予丹曲林，并根据情况采取降温措施。"}, "byChoice": [{"refId": "C", "en": "The anesthetic exposure and rapid increases in HR and temperature warrant immediate treatment for suspected malignant hyperthermia.", "zh": "麻醉药暴露及心率和体温迅速升高提示应立即按疑似恶性高热处理。"}, {"refId": "B", "en": "Perioperative anaphylaxis can cause hypotension and bronchospasm. This temperature trajectory favors malignant hyperthermia.", "zh": "围手术期严重过敏反应可导致低血压及支气管痉挛。本题的体温变化趋势更支持恶性高热。"}, {"refId": "D", "en": "Sepsis can cause fever and tachycardia. The exceptionally rapid rise during volatile anesthesia favors malignant hyperthermia.", "zh": "脓毒症可引起发热和心动过速。使用挥发性麻醉剂期间体温异常迅速升高，更支持恶性高热。"}, {"refId": "A", "en": "Hemorrhage can cause tachycardia and circulatory compromise but does not typically explain this rapid temperature rise.", "zh": "失血可引起心动过速及循环功能障碍，但通常不能解释如此迅速的体温升高。"}]},
    note: "MAINT-2026-12-23-FB01-W16-MAINT: s29 Q15, Pro REPAIR text (stem 18 minutes, rationale, all four byChoice, strategy, MH defZh, option ZH B 严重过敏反应 / D 脓毒症, visual_justification). Rationale temperatures given Fahrenheit first with Celsius in parentheses (house style; Pro gave Celsius only). Key C unchanged; visual data and expected_trend unchanged. Pro adjudication PRO-ADJUDICATION-S19-S29-RETURN-2026-12-23.md (sha256 ee355fb0…4748)",
  }),
  setValue({
    id: "vit_10",
    path: ["stem"],
    before: {"en": "A client is undergoing general anesthesia using volatile inhaled anesthetics. Ten minutes into the procedure, the nurse notes the following rapid vital sign changes. Which complication is most likely occurring?", "zh": "一名患者正在使用挥发性吸入麻醉剂进行全身麻醉。在手术开始10分钟后，护士注意到以下快速的生命体征变化。最有可能发生哪种并发症？"},
    after: {"en": "An adult is undergoing surgery under general anesthesia with a volatile inhaled anesthetic. Review the heart rate and temperature values in the chart and table over the first 18 minutes. Which complication should the nurse suspect first?", "zh": "一名成年患者正在挥发性吸入麻醉剂全身麻醉下接受手术。请查看图表及数值表中最初18分钟的心率和体温变化。护士应首先怀疑哪种并发症？"},
    note: "MAINT-2026-12-23-FB01-W16-MAINT: s29 Q15, Pro REPAIR text (stem 18 minutes, rationale, all four byChoice, strategy, MH defZh, option ZH B 严重过敏反应 / D 脓毒症, visual_justification). Rationale temperatures given Fahrenheit first with Celsius in parentheses (house style; Pro gave Celsius only). Key C unchanged; visual data and expected_trend unchanged. Pro adjudication PRO-ADJUDICATION-S19-S29-RETURN-2026-12-23.md (sha256 ee355fb0…4748)",
  }),
  setValue({
    id: "vit_10",
    path: ["testTakingStrategy"],
    before: {"en": "General anesthesia + extreme fever/tachycardia = Malignant Hyperthermia.", "zh": "全身麻醉 + 极度发烧/心动过速 = 恶性高热。"},
    after: {"en": "Recognize the hypermetabolic pattern and respond to suspected MH without waiting for severe hyperthermia.", "zh": "识别高代谢表现，怀疑恶性高热时应立即处理，无需等待出现严重高热。"},
    note: "MAINT-2026-12-23-FB01-W16-MAINT: s29 Q15, Pro REPAIR text (stem 18 minutes, rationale, all four byChoice, strategy, MH defZh, option ZH B 严重过敏反应 / D 脓毒症, visual_justification). Rationale temperatures given Fahrenheit first with Celsius in parentheses (house style; Pro gave Celsius only). Key C unchanged; visual data and expected_trend unchanged. Pro adjudication PRO-ADJUDICATION-S19-S29-RETURN-2026-12-23.md (sha256 ee355fb0…4748)",
  }),
]);
