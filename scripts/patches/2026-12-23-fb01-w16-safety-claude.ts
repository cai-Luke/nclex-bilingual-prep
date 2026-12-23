// MAINT-2026-12-23-FB01-W16-SAFETY · s19/s29 safety repairs (claude-canonical)
// Preconditions from 718b0671f27fa355ede68a683c0e21afa65a2bad
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "claude_a_matrix_neonatal_assessment_46",
    path: ["stem"],
    before: {"en": "For each finding noted during a newborn assessment at 12 hours of life, indicate whether the finding is expected or requires nurse follow-up.", "zh": "对于出生后12小时新生儿评估中发现的每项情况，指出该发现是预期的还是需要护士跟进。"},
    after: {"en": "The nurse assesses a term newborn 12 hours after an uncomplicated vaginal birth. For each finding, indicate whether it is expected or requires nursing follow-up.", "zh": "护士正在评估一名经阴道顺利分娩、出生后12小时的足月新生儿。请判断每项发现属于预期表现还是需要护士进一步评估。"},
    note: "MAINT-2026-12-23-FB01-W16-SAFETY s29 Q29: 36.0 °C reclassified as mild hypothermia (was \"low-normal\"); stem term/uncomplicated vaginal birth; strategy and acrocyanosis glossary no longer time-only; matrix key unchanged. GPT-6.3 Astra Pro independent adjudication PRO-ADJUDICATION-S19-S29-RETURN-2026-12-23.md (sha256 ee355fb0…4748) at 718b0671.",
  }),
  setValue({
    id: "claude_a_matrix_neonatal_assessment_46",
    path: ["rationale"],
    before: {"correct": {"en": "Normal newborn RR is 30–60; mild irregularity is normal. Acrocyanosis (blue extremities) is expected in the first 48 hours. Mottling with a low-normal temperature warrants assessment for cold stress. Molding is expected after vaginal delivery. A soft, flat, pulsating fontanelle is normal.", "zh": "正常新生儿呼吸频率为30-60次/分；轻度不规则是正常的。肢端发绀（四肢发蓝）在出生后48小时内是预期的。花斑皮肤伴低正常体温需要评估冷应激。颅缝重叠在阴道分娩后是预期的。软、平、有搏动的前囟是正常的。"}, "byChoice": [{"refId": "r1", "en": "RR 52 falls within the normal newborn range (30–60); mild rhythm irregularity is normal.", "zh": "呼吸频率52在正常新生儿范围（30-60）内；轻度节律不规则是正常的。"}, {"refId": "r2", "en": "Acrocyanosis (peripheral cyanosis limited to hands and feet) is a normal finding in the first 24–48 hours.", "zh": "肢端发绀（仅限于手足的周围性发绀）在出生后24-48小时内是正常发现。"}, {"refId": "r3", "en": "Mottling with a temperature of 96.8 °F (36 °C) suggests cold stress; the combination warrants assessment and warming interventions.", "zh": "96.8 °F (36 °C)的花斑皮肤提示冷应激；这种组合需要评估和保温干预。"}, {"refId": "r4", "en": "Molding and overlapping sutures from passage through the birth canal are expected and resolve within days.", "zh": "通过产道时发生的颅缝重叠是预期的，数天内可消退。"}, {"refId": "r5", "en": "A soft, flat fontanelle that pulsates with the heartbeat is a normal finding; bulging or sunken would be abnormal.", "zh": "随心跳搏动的软、平前囟是正常发现；突出或凹陷将是异常的。"}]},
    after: {"correct": {"en": "A respiratory rate of 52/min with occasional irregularity, isolated acrocyanosis with normal central color, molding after vaginal birth and a soft, flat, pulsating anterior fontanelle can be expected. An axillary temperature of 36.0 °C (96.8 °F) is below the normal newborn range of 36.5–37.5 °C and indicates mild hypothermia. Mottling with this temperature requires prompt assessment, warming and reassessment.", "zh": "呼吸频率52次/分且偶有节律不规则、中央肤色正常而仅手足发绀、阴道分娩后的颅骨塑形，以及柔软、平坦且有搏动的前囟均可属于预期表现。腋温36.0 °C（96.8 °F）低于新生儿正常体温范围36.5–37.5 °C，属于轻度低体温。皮肤花斑合并该体温时，应立即评估、采取复温措施并复测体温。"}, "byChoice": [{"refId": "r1", "en": "RR 52 falls within the normal newborn range (30–60); mild rhythm irregularity is normal.", "zh": "呼吸频率52在正常新生儿范围（30-60）内；轻度节律不规则是正常的。"}, {"refId": "r2", "en": "Acrocyanosis (peripheral cyanosis limited to hands and feet) is a normal finding in the first 24–48 hours.", "zh": "肢端发绀（仅限于手足的周围性发绀）在出生后24-48小时内是正常发现。"}, {"refId": "r3", "en": "The newborn has mild hypothermia. Assess breathing, perfusion and the thermal environment, initiate appropriate warming and recheck temperature. Escalate persistent hypothermia or signs of illness according to neonatal protocol.", "zh": "该新生儿存在轻度低体温。应评估呼吸、灌注及保暖环境，采取适当复温措施并复测体温。如低体温持续存在或出现患病征象，应按新生儿护理规程及时上报处理。"}, {"refId": "r4", "en": "Molding and overlapping sutures from passage through the birth canal are expected and resolve within days.", "zh": "通过产道时发生的颅缝重叠是预期的，数天内可消退。"}, {"refId": "r5", "en": "A soft, flat fontanelle that pulsates with the heartbeat is a normal finding; bulging or sunken would be abnormal.", "zh": "随心跳搏动的软、平前囟是正常发现；突出或凹陷将是异常的。"}]},
    note: "MAINT-2026-12-23-FB01-W16-SAFETY s29 Q29: 36.0 °C reclassified as mild hypothermia (was \"low-normal\"); stem term/uncomplicated vaginal birth; strategy and acrocyanosis glossary no longer time-only; matrix key unchanged. GPT-6.3 Astra Pro independent adjudication PRO-ADJUDICATION-S19-S29-RETURN-2026-12-23.md (sha256 ee355fb0…4748) at 718b0671.",
  }),
  setValue({
    id: "claude_a_matrix_neonatal_assessment_46",
    path: ["testTakingStrategy"],
    before: {"en": "Newborn normals: RR 30–60, acrocyanosis OK for 48 h, molding expected, flat soft fontanelle normal. Flag: mottling + low temp, central cyanosis, bulging fontanelle.", "zh": "新生儿正常值：呼吸频率30-60，肢端发绀48小时内正常，颅缝重叠预期，软平前囟正常。警惕：花斑+低温、中央性发绀、前囟突出。"},
    after: {"en": "Distinguish isolated acrocyanosis from central cyanosis. A newborn temperature below 36.5 °C requires assessment and thermal care.", "zh": "区分单纯肢端发绀与中央性发绀。新生儿体温低于36.5 °C时需要评估并采取保暖措施。"},
    note: "MAINT-2026-12-23-FB01-W16-SAFETY s29 Q29: 36.0 °C reclassified as mild hypothermia (was \"low-normal\"); stem term/uncomplicated vaginal birth; strategy and acrocyanosis glossary no longer time-only; matrix key unchanged. GPT-6.3 Astra Pro independent adjudication PRO-ADJUDICATION-S19-S29-RETURN-2026-12-23.md (sha256 ee355fb0…4748) at 718b0671.",
  }),
  setValue({
    id: "claude_a_matrix_neonatal_assessment_46",
    path: ["glossary"],
    before: [{"termEn": "acrocyanosis", "termZh": "肢端发绀", "defZh": "仅限于四肢末端的发绀，出生后48小时内是正常的生理现象。"}, {"termEn": "molding", "termZh": "颅骨塑形（颅缝重叠）", "defZh": "分娩过程中胎头通过产道时颅骨重叠变形，数天内自行恢复。"}, {"termEn": "anterior fontanelle", "termZh": "前囟", "defZh": "婴儿头顶前部颅骨间的菱形软性区域，通常在12-18个月时闭合。"}],
    after: [{"termEn": "acrocyanosis", "termZh": "肢端发绀", "defZh": "手足末端发绀。出生早期中央肤色正常且一般状况良好时，可为暂时性生理现象。"}, {"termEn": "molding", "termZh": "颅骨塑形（颅缝重叠）", "defZh": "分娩过程中胎头通过产道时颅骨重叠变形，数天内自行恢复。"}, {"termEn": "anterior fontanelle", "termZh": "前囟", "defZh": "婴儿头顶前部颅骨间的菱形软性区域，通常在12-18个月时闭合。"}],
    note: "MAINT-2026-12-23-FB01-W16-SAFETY s29 Q29: 36.0 °C reclassified as mild hypothermia (was \"low-normal\"); stem term/uncomplicated vaginal birth; strategy and acrocyanosis glossary no longer time-only; matrix key unchanged. GPT-6.3 Astra Pro independent adjudication PRO-ADJUDICATION-S19-S29-RETURN-2026-12-23.md (sha256 ee355fb0…4748) at 718b0671.",
  }),
]);
