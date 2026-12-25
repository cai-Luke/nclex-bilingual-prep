// MAINT-2026-12-25-FB01-S26-LANGUAGE · s26 language group (Q3, Q41, Q9, Q22, Q36, Q47, Q50, Q58) (gemini-canonical)
// Preconditions from 1b6bef19c346fb70b35d770e7f41b85a3682b3b8
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gen_bcc_batch1_2",
    path: ["testTakingStrategy"],
    before: {"en": "Identify foods that are 'whole' or 'unrefined' as they typically contain more fiber.", "zh": "识别‘完整’或‘未经精制’的食物，因为它们通常含有更多纤维。"},
    after: {"en": "Look for fiber-rich foods such as whole grains, legumes, fruits and vegetables.", "zh": "优先识别全谷物、豆类、水果和蔬菜等富含膳食纤维的食物。"},
    note: "M8 Q22 strategy EN+ZH: Astra Pro s26 adjudication (sha ff25364d…) exact wording; key/IDs/order unchanged.",
  }),
  setValue({
    id: "gemini_d8_07",
    path: ["rationale", "correct", "zh"],
    before: "所有珠宝，包括婚戒，都应取下，以防止热损伤或投射风险。使用胶带固定是不充分的安全协议。",
    after: "所有珠宝，包括婚戒，都应取下，以防止热损伤或投射风险。仅用胶带固定婚戒并不能充分保障安全。",
    note: "M11 Q36 ZH only: Astra Pro s26 adjudication (sha ff25364d…) exact wording; key/IDs/order unchanged.",
  }),
  setValue({
    id: "easy_med_safety_01",
    path: ["stem", "zh"],
    before: "护士正准备给患者服药。在服药前，为确保是“正确的患者”，哪项行动最重要？",
    after: "护士正准备为患者给药。给药前，为确保患者身份正确，哪项措施最重要？",
    note: "M12 Q47 ZH only: Astra Pro s26 adjudication (sha ff25364d…) exact wording; key/IDs/order unchanged.",
  }),
  setValue({
    id: "gemini_p8_03",
    path: ["stem", "zh"],
    before: "注册护士 (RN) 正与一名执业护士 (LPN) 合作。RN 应将哪位患者分配给 LPN？",
    after: "注册护士（RN）与一名执业实用护士（LPN）共同工作。RN 应将哪位患者的护理工作分配给 LPN？",
    note: "M13 Q50 ZH stem: Astra Pro s26 adjudication (sha ff25364d…) exact wording; key/IDs/order unchanged.",
  }),
  setValue({
    id: "gemini_p8_03",
    path: ["options", {"id": "B"}, "zh"],
    before: "一名新发癫痫并计划进行紧急 CT 扫描的患者。",
    after: "一名首次出现癫痫发作、拟紧急接受 CT 检查的患者。",
    note: "M13 Q50 stored B ZH: Astra Pro s26 adjudication (sha ff25364d…) exact wording; key/IDs/order unchanged.",
  }),
]);
