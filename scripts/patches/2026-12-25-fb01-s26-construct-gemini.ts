// MAINT-2026-12-25-FB01-S26-CONSTRUCT · s26 construct group (Q44, Q45, Q61, Q46) (gemini-canonical)
// Preconditions from 1b6bef19c346fb70b35d770e7f41b85a3682b3b8
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gemini_d2_insulin_04",
    path: ["stem"],
    before: {"en": "The nurse is providing education to a client who was recently diagnosed with type 1 diabetes. Which statements by the client indicate a correct understanding of insulin storage and administration? Select all that apply.", "zh": "护士正在对一名最近诊断为 1 型糖尿病的患者进行教育。患者的哪些陈述表明其对胰岛素的储存和给药有正确的理解？选择所有适用项。"},
    after: {"en": "The nurse is teaching a client newly diagnosed with type 1 diabetes. Which statements indicate a correct understanding of safe insulin therapy and related self-care? Select all that apply.", "zh": "护士正在指导一名新诊断为 1 型糖尿病的患者。患者的哪些陈述表明其正确理解了胰岛素的安全使用及相关自我护理？请选择所有适用项。"},
    note: "C8 Q46 stem only: Astra Pro s26 adjudication (sha ff25364d…) exact EN/ZH; key/IDs/order unchanged.",
  }),
]);
