// MAINT-2026-12-25-FB01-S26-SAFETY · s26 safety group (Q12, Q57, Q1, Q5, Q16, Q48) (gemini-canonical)
// Preconditions from 1b6bef19c346fb70b35d770e7f41b85a3682b3b8
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gap_50_sic_03",
    path: ["testTakingStrategy"],
    before: {"en": "Differentiate localized shingles (Standard precautions if covered, Contact precautions if uncovered) from disseminated shingles (Airborne and Contact precautions).", "zh": "区分局部带状疱疹（如果覆盖则只需标准预防措施，未覆盖则需接触传播预防措施）与播散性带状疱疹（需要空气和接触传播预防措施）。"},
    after: {"en": "For localized shingles in an immunocompetent client, use Standard Precautions when all lesions can be covered, until they are dry and crusted. For disseminated shingles, or localized shingles in an immunocompromised client until dissemination is ruled out, add Airborne and Contact Precautions. Seek infection-control guidance if lesions cannot be contained.", "zh": "免疫功能正常的患者发生局限性带状疱疹时，若所有皮损均可覆盖，应采取标准预防措施，直至皮损干燥并结痂。对于播散性带状疱疹，或免疫功能低下患者的局限性带状疱疹在排除播散之前，应在标准预防基础上加用空气传播和接触传播预防措施。若皮损无法有效覆盖，应咨询感染控制人员。"},
    note: "R2 Q57 s26 SAFETY: Astra Pro s26 adjudication (sha ff25364d…) exact EN/ZH; key/IDs/order unchanged.",
  }),
  setValue({
    id: "gemini_d2_digoxin_02",
    path: ["rationale", "byChoice", {"refId": "B"}],
    before: {"refId": "B", "en": "Hypomagnesemia (low magnesium) can increase the risk of digoxin toxicity, but 1.8 mg/dL is at the lower limit of normal (1.3–2.1 mg/dL) or only slightly low depending on reference ranges, whereas 3.2 mEq/L potassium is a clearer risk factor.", "zh": "低镁血症会增加地高辛中毒的风险，但 1.8 mg/dL 处于正常下限（1.3–2.1 mg/dL）或仅轻微偏低，而 3.2 mEq/L 的钾则是更明确的危险因素。"},
    after: {"refId": "B", "en": "Hypomagnesemia can increase the risk of digoxin toxicity. A magnesium level of 1.8 mg/dL is within commonly used adult reference intervals. The potassium level of 3.2 mEq/L is the clearer risk factor here.", "zh": "低镁血症可增加地高辛中毒风险。血清镁为 1.8 mg/dL，处于常用成人参考区间内。本例中，血钾为 3.2 mEq/L 是更明确的危险因素。"},
    note: "R8.1 Q5 s26 SAFETY: Astra Pro s26 adjudication (sha ff25364d…) exact EN/ZH; key/IDs/order unchanged.",
  }),
]);
