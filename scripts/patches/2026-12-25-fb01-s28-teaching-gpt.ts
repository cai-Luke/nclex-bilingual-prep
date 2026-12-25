// MAINT-2026-12-25-FB01-S28-TEACHING · s28 teaching group (Q35, Q37, Q53, Q58) (gpt-canonical)
// Preconditions from 198e93660f3923b4b0f3a4cf2cbce8edfb36a1cc
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gpt_gap_2026_06_10_b_fib_mammography_screening_06",
    path: ["stem"],
    before: {"en": "A 41-year-old client at average risk for breast cancer asks when routine screening mammograms should begin and how often they are generally recommended. Complete the teaching statement.", "zh": "一名41岁、乳腺癌平均风险的患者询问常规筛查乳房X线摄影应从何时开始，以及通常建议多久一次。请完成宣教语句。"},
    after: {"en": "A 41-year-old woman at average risk for breast cancer asks about routine screening mammography. Using the U.S. Preventive Services Task Force (USPSTF) recommendation, complete the teaching statement.", "zh": "一名41岁、乳腺癌风险处于平均水平的女性询问常规乳房X线筛查。请根据美国预防服务工作组（USPSTF）的建议，完成以下健康宣教内容。"},
    note: "s28 Q53, Astra Pro independent adjudication 2026-12-25 (RETURN): bounded repair; key, IDs and order unchanged.",
  }),
  setValue({
    id: "gpt_gap_2026_06_10_b_fib_mammography_screening_06",
    path: ["blanks", {"id": "b2"}, "prompt"],
    before: {"en": "For average-risk adults in the recommended age range, screening is generally every ___ years.", "zh": "对于推荐年龄范围内的平均风险成人，通常每 ___ 年筛查一次。"},
    after: {"en": "During the USPSTF-recommended screening age range, screening mammography is recommended every ___ years.", "zh": "在 USPSTF 建议的筛查年龄范围内，建议每 ___ 年进行一次乳房X线筛查。"},
    note: "s28 Q53, Astra Pro independent adjudication 2026-12-25 (RETURN): bounded repair; key, IDs and order unchanged.",
  }),
  setValue({
    id: "gpt_gap_2026_06_10_b_fib_mammography_screening_06",
    path: ["rationale", "byChoice", {"refId": "b1"}],
    before: {"refId": "b1", "en": "Age 40 is the recommended starting age for average-risk routine mammography screening.", "zh": "40岁是平均风险人群常规乳房X线筛查的建议起始年龄。"},
    after: {"refId": "b1", "en": "Under the USPSTF recommendation, age 40 is the recommended starting age for average-risk routine mammography screening.", "zh": "根据USPSTF建议，40岁是平均风险人群常规乳房X线筛查的建议起始年龄。"},
    note: "s28 Q53, Astra Pro independent adjudication 2026-12-25 (RETURN): bounded repair; key, IDs and order unchanged.",
  }),
  setValue({
    id: "gpt_gap_2026_06_10_b_fib_mammography_screening_06",
    path: ["rationale", "byChoice", {"refId": "b2"}],
    before: {"refId": "b2", "en": "Every 2 years is the general recommended interval for average-risk adults in the screening age range.", "zh": "每2年一次是筛查年龄范围内平均风险成人的一般建议间隔。"},
    after: {"refId": "b2", "en": "Under the USPSTF recommendation, every 2 years is the recommended interval for average-risk women in the screening age range.", "zh": "根据USPSTF建议，在筛查年龄范围内的平均风险女性每2年筛查一次。"},
    note: "s28 Q53, Astra Pro independent adjudication 2026-12-25 (RETURN): bounded repair; key, IDs and order unchanged.",
  }),
  setValue({
    id: "gpt_format8c_ici_colitis_escalation",
    path: ["stem"],
    before: {"en": "An oncology nurse reviews a telephone follow-up note for a client receiving an immune checkpoint inhibitor. The oncology service recommends further evaluation for at least 4 stools per day above baseline, blood or mucus in the stool, abdominal pain, fever, signs of dehydration, or peritoneal irritation. One isolated loose stool without other gastrointestinal symptoms does not meet these criteria. Highlight the findings that require further evaluation for possible immune-mediated colitis.", "zh": "肿瘤科护士正在查看一名接受免疫检查点抑制剂治疗患者的电话随访记录。肿瘤科建议对以下情况进一步评估：每日排便次数较基线增加至少 4 次、便中带血或黏液、腹痛、发热、脱水征象或腹膜刺激征。仅有一次稀便且无其他胃肠道症状，不符合这些标准。请标出需要进一步评估是否存在免疫介导性结肠炎的发现。"},
    after: {"en": "An oncology nurse reviews an in-person follow-up assessment for a client receiving an immune checkpoint inhibitor. The oncology service recommends further evaluation for at least 4 stools per day above baseline, blood or mucus in the stool, abdominal pain, fever, signs of dehydration, or peritoneal irritation. One isolated loose stool without other gastrointestinal symptoms does not meet these criteria. Highlight the findings that require further evaluation for possible immune-mediated colitis.", "zh": "肿瘤科护士正在查看一名接受免疫检查点抑制剂治疗患者的现场随访评估记录。肿瘤科建议对以下情况进一步评估：每日排便次数较基线增加至少 4 次、便中带血或黏液、腹痛、发热、脱水征象或腹膜刺激征。仅有一次稀便且无其他胃肠道症状，不符合这些标准。请标出需要进一步评估是否存在免疫介导性结肠炎的发现。"},
    note: "s28 Q58, Astra Pro independent adjudication 2026-12-25 (RETURN): bounded repair; key, IDs and order unchanged.",
  }),
  setValue({
    id: "gpt_format8c_ici_colitis_escalation",
    path: ["highlight", "segments", {"id": "s0"}, "en"],
    before: "Telephone follow-up note: The client's usual baseline is one formed stool daily.",
    after: "Clinic follow-up assessment. The client's usual baseline is one formed stool daily.",
    note: "s28 Q58, Astra Pro independent adjudication 2026-12-25 (RETURN): bounded repair; key, IDs and order unchanged.",
  }),
  setValue({
    id: "gpt_format8c_ici_colitis_escalation",
    path: ["highlight", "segments", {"id": "s0"}, "zh"],
    before: "电话随访记录：患者平时的基线为每日 1 次成形便。",
    after: "门诊随访评估。患者平时每日排便1次，为成形便。",
    note: "s28 Q58, Astra Pro independent adjudication 2026-12-25 (RETURN): bounded repair; key, IDs and order unchanged.",
  }),
  setValue({
    id: "gpt_format8c_ici_colitis_escalation",
    path: ["rationale", "byChoice", {"refId": "s8"}],
    before: {"refId": "s8", "en": "A soft abdomen without guarding or rebound is a reassuring finding, not a peritoneal sign.", "zh": "腹软且无肌紧张或反跳痛是相对令人放心的表现，不是腹膜刺激征。"},
    after: {"refId": "s8", "en": "No guarding or rebound tenderness was found on examination. This finding does not independently meet the stated escalation criteria or exclude colitis.", "zh": "查体未发现腹肌紧张或反跳痛。该项发现本身不符合题干规定的升级评估标准，也不能排除结肠炎。"},
    note: "s28 Q58, Astra Pro independent adjudication 2026-12-25 (RETURN): bounded repair; key, IDs and order unchanged.",
  }),
  setValue({
    id: "gpt_format8c_ici_colitis_escalation",
    path: ["rationale", "byChoice", {"refId": "s1"}],
    before: {"refId": "s1", "en": "One loose stool without other symptoms does not meet the stated criteria.", "zh": "单次稀便且无其他症状，不达到题干标准。"},
    after: {"refId": "s1", "en": "Yesterday's isolated loose stool did not meet the stated escalation threshold by itself. New bowel changes should still be reported and monitored.", "zh": "昨日单次稀便本身未达到题干规定的升级评估标准。新出现的排便变化仍应报告并监测。"},
    note: "s28 Q58, Astra Pro independent adjudication 2026-12-25 (RETURN): bounded repair; key, IDs and order unchanged.",
  }),
]);
