// MAINT-2026-12-25-FB01-S27-SAFETY · s27 safety (gpt-canonical)
// Preconditions from 1b6bef19c346fb70b35d770e7f41b85a3682b3b8
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gpt_pharm_easy_medium_2026_06_21_a_fib_enoxaparin_volume_02",
    path: ["stem", "en"],
    before: "The provider prescribes enoxaparin 30 mg subcutaneously now. The prefilled syringe is labeled enoxaparin 40 mg/0.4 mL. How many mL should the nurse administer? Round to the nearest hundredth mL.",
    after: "An adult is prescribed enoxaparin 30 mg subcutaneously now. The available Lovenox multiple-dose vial is labeled 300 mg/3 mL. How many mL should the nurse withdraw for this dose? Round to the nearest hundredth of a mL.",
    note: "Astra Pro s27 independent adjudication (ASTRA-PRO-S27-INDEPENDENT-ADJUDICATION-2026-12-25.md, sha b90caeba…) Q41 REPAIR: exact EN/ZH; key, IDs and order unchanged.",
  }),
  setValue({
    id: "gpt_pharm_easy_medium_2026_06_21_a_fib_enoxaparin_volume_02",
    path: ["stem", "zh"],
    before: "医嘱为现在皮下注射依诺肝素 30 mg。预充注射器标签为 enoxaparin 40 mg/0.4 mL。护士应给多少 mL？四舍五入到最接近的百分之一 mL。",
    after: "医嘱为一名成人现在皮下注射依诺肝素 30 mg。现有 Lovenox 多剂量药瓶，标签标示 300 mg/3 mL。护士应抽取多少 mL 药液？结果四舍五入，保留两位小数。",
    note: "Astra Pro s27 independent adjudication (ASTRA-PRO-S27-INDEPENDENT-ADJUDICATION-2026-12-25.md, sha b90caeba…) Q41 REPAIR: exact EN/ZH; key, IDs and order unchanged.",
  }),
  setValue({
    id: "gpt_pharm_easy_medium_2026_06_21_a_fib_enoxaparin_volume_02",
    path: ["rationale", "correct", "en"],
    before: "40 mg/0.4 mL equals 100 mg/mL. A 30 mg dose requires 30 ÷ 100 = 0.30 mL. Rounding to the nearest hundredth keeps the answer as 0.30 mL.",
    after: "The vial contains 300 mg ÷ 3 mL = 100 mg/mL. The volume for 30 mg is 30 mg ÷ 100 mg/mL = 0.30 mL.",
    note: "Astra Pro s27 independent adjudication (ASTRA-PRO-S27-INDEPENDENT-ADJUDICATION-2026-12-25.md, sha b90caeba…) Q41 REPAIR: exact EN/ZH; key, IDs and order unchanged.",
  }),
  setValue({
    id: "gpt_pharm_easy_medium_2026_06_21_a_fib_enoxaparin_volume_02",
    path: ["rationale", "correct", "zh"],
    before: "40 mg/0.4 mL 等于 100 mg/mL。30 mg 需要 30 ÷ 100 = 0.30 mL。按百分之一 mL 取整后仍为 0.30 mL。",
    after: "药液浓度为 300 mg ÷ 3 mL = 100 mg/mL。30 mg 所需的体积为 30 mg ÷ 100 mg/mL = 0.30 mL。",
    note: "Astra Pro s27 independent adjudication (ASTRA-PRO-S27-INDEPENDENT-ADJUDICATION-2026-12-25.md, sha b90caeba…) Q41 REPAIR: exact EN/ZH; key, IDs and order unchanged.",
  }),
  setValue({
    id: "gpt_pharm_easy_medium_2026_06_21_a_fib_enoxaparin_volume_02",
    path: ["rationale", "byChoice", {"refId": "b1"}, "en"],
    before: "Use the labeled concentration, not the total syringe volume alone.",
    after: "Use the vial concentration to calculate the dose volume. Withdraw it using a tuberculin syringe or equivalent with the appropriate graduations.",
    note: "Astra Pro s27 independent adjudication (ASTRA-PRO-S27-INDEPENDENT-ADJUDICATION-2026-12-25.md, sha b90caeba…) Q41 REPAIR: exact EN/ZH; key, IDs and order unchanged.",
  }),
  setValue({
    id: "gpt_pharm_easy_medium_2026_06_21_a_fib_enoxaparin_volume_02",
    path: ["rationale", "byChoice", {"refId": "b1"}, "zh"],
    before: "使用标签上的浓度计算，而不是只看注射器总量。",
    after: "根据药瓶标签上的浓度计算所需药液体积。使用刻度合适的结核菌素注射器或同等规格的注射器抽取药液。",
    note: "Astra Pro s27 independent adjudication (ASTRA-PRO-S27-INDEPENDENT-ADJUDICATION-2026-12-25.md, sha b90caeba…) Q41 REPAIR: exact EN/ZH; key, IDs and order unchanged.",
  }),
]);
