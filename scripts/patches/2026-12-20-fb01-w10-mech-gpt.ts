// MAINT-2026-12-20-FB01-W10-MECH · Wave 10 (s14, s05) EN/ZH parity and wording fixes; no key, scoring or clinical-meaning change
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gpt_case_pressure_injury_prevention_mobility_01_bowtie",
    path: ["rationale","correct","en"],
    before: "The resolved picture is pressure-injury risk with both improvement and failure: the sacral Stage 1 site is smaller, but a new device-related heel Stage 1 injury proves the offloading plan needs modification. Nutrition remains a healing-risk domain. Monitoring should track the actual skin sites and whether nutritional intake meets goals.",
    after: "The resolved picture is pressure-injury risk with both improvement and failure: the coccygeal Stage 1 site is smaller, but a new device-related heel Stage 1 injury proves the offloading plan needs modification. Nutrition remains a healing-risk domain. Monitoring should track the actual skin sites and whether nutritional intake meets goals.",
    note: "W10 s14 finder rationale_error (location part only): feedback said sacral/sacrum and 骶尾部 where the stem says coccygeal/尾骨. The SSI-feedback point is held.",
  }),
  setValue({
    id: "gpt_case_pressure_injury_prevention_mobility_01_bowtie",
    path: ["rationale","correct","zh"],
    before: "最终图像是压力性损伤风险中既有改善也有失败：骶尾部1期区域缩小，但新的器械相关足跟1期损伤证明减压计划需要调整。营养仍是愈合风险领域。监测应跟踪实际皮肤部位，以及营养摄入是否达到目标。",
    after: "最终图像是压力性损伤风险中既有改善也有失败：尾骨1期区域缩小，但新的器械相关足跟1期损伤证明减压计划需要调整。营养仍是愈合风险领域。监测应跟踪实际皮肤部位，以及营养摄入是否达到目标。",
    note: "W10 s14 finder rationale_error (location part only): feedback said sacral/sacrum and 骶尾部 where the stem says coccygeal/尾骨. The SSI-feedback point is held.",
  }),
  setValue({
    id: "gpt_case_pressure_injury_prevention_mobility_01_bowtie",
    path: ["rationale","byChoice",{"refId":"bt_cond_skin"},"en"],
    before: "This condition integrates the improving sacral Stage 1 injury, the new heel Stage 1 injury, immobility, moisture, nutrition risk, and device pressure.",
    after: "This condition integrates the improving coccygeal Stage 1 injury, the new heel Stage 1 injury, immobility, moisture, nutrition risk, and device pressure.",
    note: "W10 s14 finder rationale_error (location part only): feedback said sacral/sacrum and 骶尾部 where the stem says coccygeal/尾骨. The SSI-feedback point is held.",
  }),
  setValue({
    id: "gpt_case_pressure_injury_prevention_mobility_01_bowtie",
    path: ["rationale","byChoice",{"refId":"bt_cond_skin"},"zh"],
    before: "该诊断整合了正在改善的骶尾部1期损伤、新的足跟1期损伤、不活动、潮湿、营养风险和器械受压。",
    after: "该诊断整合了正在改善的尾骨1期损伤、新的足跟1期损伤、不活动、潮湿、营养风险和器械受压。",
    note: "W10 s14 finder rationale_error (location part only): feedback said sacral/sacrum and 骶尾部 where the stem says coccygeal/尾骨. The SSI-feedback point is held.",
  }),
  setValue({
    id: "gpt_case_pressure_injury_prevention_mobility_01_bowtie",
    path: ["rationale","byChoice",{"refId":"bt_action_stopturns"},"en"],
    before: "Mobility is improving but she still spends much of the day in bed and remains at risk; stopping scheduled turns would expose the sacrum to renewed pressure.",
    after: "Mobility is improving but she still spends much of the day in bed and remains at risk; stopping scheduled turns would expose the coccygeal area to renewed pressure.",
    note: "W10 s14 finder rationale_error (location part only): feedback said sacral/sacrum and 骶尾部 where the stem says coccygeal/尾骨. The SSI-feedback point is held.",
  }),
  setValue({
    id: "gpt_case_pressure_injury_prevention_mobility_01_bowtie",
    path: ["rationale","byChoice",{"refId":"bt_action_stopturns"},"zh"],
    before: "活动虽改善，但患者大部分时间仍在床上且仍有风险；停止定时翻身会让骶尾部再次承受持续压力。",
    after: "活动虽改善，但患者大部分时间仍在床上且仍有风险；停止定时翻身会让尾骨部位再次承受持续压力。",
    note: "W10 s14 finder rationale_error (location part only): feedback said sacral/sacrum and 骶尾部 where the stem says coccygeal/尾骨. The SSI-feedback point is held.",
  }),
]);
