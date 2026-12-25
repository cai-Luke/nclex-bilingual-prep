// MAINT-2026-12-25-FB01-S30-P0 · s30 P0 clinical (lane A) (vitals-canonical)
// Preconditions from e4161aa1f53e1b941f1b6d40e34176ca25047b7d
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "vit_08",
    path: ["options", {"id": "A"}, "en"],
    before: "The therapy is effective; both temperature and heart rate are normalizing.",
    after: "The fall in temperature is consistent with an antipyretic effect. Heart rate also decreases.",
    note: "s30 Q18, Astra Pro S30 independent adjudication (ASTRA-PRO-S30-INDEPENDENT-ADJUDICATION-2026-12-25.md, sha 1c52cc7a…) REPAIR: exact EN/ZH; key, IDs and order unchanged.",
  }),
  setValue({
    id: "vit_08",
    path: ["options", {"id": "A"}, "zh"],
    before: "治疗有效；体温和心率都在恢复正常。",
    after: "体温下降符合退热药起效的表现，心率也有所下降。",
    note: "s30 Q18, Astra Pro S30 independent adjudication (ASTRA-PRO-S30-INDEPENDENT-ADJUDICATION-2026-12-25.md, sha 1c52cc7a…) REPAIR: exact EN/ZH; key, IDs and order unchanged.",
  }),
  setValue({
    id: "vit_08",
    path: ["options", {"id": "B"}, "zh"],
    before: "患者已发展为败血症。",
    after: "患儿已发生脓毒症。",
    note: "s30 Q18, Astra Pro S30 independent adjudication (ASTRA-PRO-S30-INDEPENDENT-ADJUDICATION-2026-12-25.md, sha 1c52cc7a…) REPAIR: exact EN/ZH; key, IDs and order unchanged.",
  }),
  setValue({
    id: "vit_08",
    path: ["rationale", "correct", "en"],
    before: "The trend shows the client's temperature decreasing toward the normal range following the administration of the antipyretic. Additionally, the heart rate (which was elevated due to the fever) is concurrently decreasing toward normal. This demonstrates a successful response to therapy.",
    after: "Over 3 hours, temperature falls from 39.5 °C to 37.2 °C and heart rate falls from 145 to 100 beats/min. The temperature trend supports an antipyretic effect. These trends alone do not establish the cause of the fever or exclude serious illness.",
    note: "s30 Q18, Astra Pro S30 independent adjudication (ASTRA-PRO-S30-INDEPENDENT-ADJUDICATION-2026-12-25.md, sha 1c52cc7a…) REPAIR: exact EN/ZH; key, IDs and order unchanged.",
  }),
  setValue({
    id: "vit_08",
    path: ["rationale", "correct", "zh"],
    before: "趋势显示在服用退热药后，患者体温向正常范围下降。此外，由于发烧而升高的心率也同时向正常范围下降。这证明了对治疗的成功反应。",
    after: "3 小时内，体温从 39.5 °C 降至 37.2 °C，心率从 145 次/分降至 100 次/分。体温变化提示退热药起效。仅凭这些趋势无法确定发热原因，也不能排除严重疾病。",
    note: "s30 Q18, Astra Pro S30 independent adjudication (ASTRA-PRO-S30-INDEPENDENT-ADJUDICATION-2026-12-25.md, sha 1c52cc7a…) REPAIR: exact EN/ZH; key, IDs and order unchanged.",
  }),
  setValue({
    id: "vit_08",
    path: ["rationale", "byChoice", {"refId": "A"}, "en"],
    before: "Fever causes compensatory tachycardia. As the fever breaks, the heart rate naturally falls.",
    after: "Heart rate can fall as fever subsides. Interpret it in light of the child's age and clinical condition.",
    note: "s30 Q18, Astra Pro S30 independent adjudication (ASTRA-PRO-S30-INDEPENDENT-ADJUDICATION-2026-12-25.md, sha 1c52cc7a…) REPAIR: exact EN/ZH; key, IDs and order unchanged.",
  }),
  setValue({
    id: "vit_08",
    path: ["rationale", "byChoice", {"refId": "A"}, "zh"],
    before: "发烧引起代偿性心动过速。随着退烧，心率自然下降。",
    after: "随着体温下降，心率可能下降。应结合患儿年龄和临床状况判断。",
    note: "s30 Q18, Astra Pro S30 independent adjudication (ASTRA-PRO-S30-INDEPENDENT-ADJUDICATION-2026-12-25.md, sha 1c52cc7a…) REPAIR: exact EN/ZH; key, IDs and order unchanged.",
  }),
  setValue({
    id: "vit_08",
    path: ["rationale", "byChoice", {"refId": "B"}, "en"],
    before: "Sepsis would present with worsening tachycardia, fever, and dropping blood pressure.",
    after: "These readings alone neither diagnose nor exclude sepsis. Children with sepsis can have normal blood pressure.",
    note: "s30 Q18, Astra Pro S30 independent adjudication (ASTRA-PRO-S30-INDEPENDENT-ADJUDICATION-2026-12-25.md, sha 1c52cc7a…) REPAIR: exact EN/ZH; key, IDs and order unchanged.",
  }),
  setValue({
    id: "vit_08",
    path: ["rationale", "byChoice", {"refId": "B"}, "zh"],
    before: "败血症会表现为心动过速恶化、发烧和血压下降。",
    after: "仅凭这些读数既不能诊断也不能排除脓毒症。脓毒症患儿的血压可能正常。",
    note: "s30 Q18, Astra Pro S30 independent adjudication (ASTRA-PRO-S30-INDEPENDENT-ADJUDICATION-2026-12-25.md, sha 1c52cc7a…) REPAIR: exact EN/ZH; key, IDs and order unchanged.",
  }),
  setValue({
    id: "vit_08",
    path: ["rationale", "byChoice", {"refId": "D"}, "en"],
    before: "Normalizing vitals are not an adverse reaction.",
    after: "The decreases shown here do not by themselves suggest a severe adverse drug reaction.",
    note: "s30 Q18, Astra Pro S30 independent adjudication (ASTRA-PRO-S30-INDEPENDENT-ADJUDICATION-2026-12-25.md, sha 1c52cc7a…) REPAIR: exact EN/ZH; key, IDs and order unchanged.",
  }),
  setValue({
    id: "vit_08",
    path: ["rationale", "byChoice", {"refId": "D"}, "zh"],
    before: "生命体征恢复正常不是不良反应。",
    after: "图中体温和心率下降本身并不提示严重药物不良反应。",
    note: "s30 Q18, Astra Pro S30 independent adjudication (ASTRA-PRO-S30-INDEPENDENT-ADJUDICATION-2026-12-25.md, sha 1c52cc7a…) REPAIR: exact EN/ZH; key, IDs and order unchanged.",
  }),
  setValue({
    id: "vit_08",
    path: ["testTakingStrategy", "en"],
    before: "Remember the physiological link: fever increases metabolic demand, which increases heart rate. Curing the fever cures the tachycardia.",
    after: "Compare the trend with the intended drug effect. Reassess promptly if tachycardia persists as the fever falls or the child appears unwell.",
    note: "s30 Q18, Astra Pro S30 independent adjudication (ASTRA-PRO-S30-INDEPENDENT-ADJUDICATION-2026-12-25.md, sha 1c52cc7a…) REPAIR: exact EN/ZH; key, IDs and order unchanged.",
  }),
  setValue({
    id: "vit_08",
    path: ["testTakingStrategy", "zh"],
    before: "记住生理联系：发烧增加代谢需求，从而增加心率。治愈发烧即可治愈心动过速。",
    after: "对照药物预期作用判断变化趋势。若体温下降后心动过速仍持续，或患儿一般状况不佳，应及时重新评估。",
    note: "s30 Q18, Astra Pro S30 independent adjudication (ASTRA-PRO-S30-INDEPENDENT-ADJUDICATION-2026-12-25.md, sha 1c52cc7a…) REPAIR: exact EN/ZH; key, IDs and order unchanged.",
  }),
  setValue({
    id: "vit_08",
    path: ["glossary", 0, "defZh"],
    before: "用于降低发烧体温 of 药物",
    after: "用于降低发热患者体温的药物。",
    note: "s30 Q18, Astra Pro S30 independent adjudication (ASTRA-PRO-S30-INDEPENDENT-ADJUDICATION-2026-12-25.md, sha 1c52cc7a…) REPAIR: exact EN/ZH; key, IDs and order unchanged.",
  }),
]);
