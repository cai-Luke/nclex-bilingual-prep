// MAINT-2026-12-21-FB01-W13-S17-MECH · Wave 13 s17 EN/ZH mechanical fixes (gemini-canonical); no key, scoring or clinical-meaning change
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "trad_batchC_16",
    path: ["rationale", "correct", "en"],
    before: "The priority is to provide a safe environment where the client can speak freely. Separating the client from the potential abuser is the first step in screening for domestic violence. Reporting (this option) should follow after private assessment and according to local laws/policies.",
    after: "The priority is to provide a safe environment where the client can speak freely. Separating the client from the potential abuser is the first step in screening for domestic violence. Calling the police is not the first action in this scenario. Follow applicable reporting laws and facility policy.",
    note: "W13 s17 Q39 finder english_friction: leftover \"(this option)\" placeholder in the general rationale. r2 (Luke-accepted review fix): private assessment first in this scenario; police call not first; follow applicable reporting laws and facility policy. Key A unchanged.",
  }),
  setValue({
    id: "trad_batchC_16",
    path: ["rationale", "correct", "zh"],
    before: "首要任务是提供一个让患者可以自由交谈的安全环境。将患者与潜在的施虐者分开是筛查家庭暴力的第一步。报告（该选项）应在私密评估后并根据当地法律/政策进行。",
    after: "首要任务是提供一个让患者可以自由交谈的安全环境。将患者与潜在的施虐者分开是筛查家庭暴力的第一步。在此情境下，报警不是首要措施。应遵循适用的报告法律和机构政策。",
    note: "W13 s17 Q39 finder english_friction: leftover \"(this option)\" placeholder in the general rationale. r2 (Luke-accepted review fix): private assessment first in this scenario; police call not first; follow applicable reporting laws and facility policy. Key A unchanged.",
  }),
  setValue({
    id: "trad_batchC_16",
    path: ["rationale", "byChoice", {"refId": "B"}, "en"],
    before: "Reporting is necessary but usually requires more assessment or client disclosure in adults.",
    after: "Calling the police is not the first action in this scenario. Follow applicable reporting laws and facility policy.",
    note: "W13 s17 Q39 finder english_friction: leftover \"(this option)\" placeholder in the general rationale. r2 (Luke-accepted review fix): private assessment first in this scenario; police call not first; follow applicable reporting laws and facility policy. Key A unchanged.",
  }),
  setValue({
    id: "trad_batchC_16",
    path: ["rationale", "byChoice", {"refId": "B"}, "zh"],
    before: "报告是必要的，但通常需要对成年人进行更多评估或患者披露。",
    after: "在此情境下，报警不是首要措施。应遵循适用的报告法律和机构政策。",
    note: "W13 s17 Q39 finder english_friction: leftover \"(this option)\" placeholder in the general rationale. r2 (Luke-accepted review fix): private assessment first in this scenario; police call not first; follow applicable reporting laws and facility policy. Key A unchanged.",
  }),
  setValue({
    id: "gemini_hl_moc_discharge_05",
    path: ["rationale", "correct", "zh"],
    before: "松散的防滑小地毯构成严重的跌倒危险，特别是对于正在适应新助行器的老年人。在安全出院之前必须修改环境（移除地毯）。",
    after: "松散的活动小地毯构成严重的跌倒危险，特别是对于正在适应新助行器的老年人。在安全出院之前必须修改环境（移除地毯）。",
    note: "W13 s17 Q40 finder zh_defect: 防滑 (non-slip) reversed the throw-rug hazard; use 活动小地毯.",
  }),
  setValue({
    id: "gemini_hl_moc_discharge_05",
    path: ["testTakingStrategy", "zh"],
    before: "重点关注环境安全风险。防滑小地毯是经典的 NCLEX 跌倒隐患。",
    after: "重点关注环境安全风险。活动小地毯是经典的 NCLEX 跌倒隐患。",
    note: "W13 s17 Q40 finder zh_defect: 防滑 (non-slip) reversed the throw-rug hazard; use 活动小地毯.",
  }),
  setValue({
    id: "gemini_hl_moc_discharge_05",
    path: ["glossary", 1, "termZh"],
    before: "防滑小地毯/活动地毯",
    after: "活动小地毯",
    note: "W13 s17 Q40 finder zh_defect: 防滑 (non-slip) reversed the throw-rug hazard; use 活动小地毯.",
  }),
  setValue({
    id: "gemini_c7_06",
    path: ["options", {"id": "D"}, "zh"],
    before: "稍微调快当前 TPN 的滴速以使其维持更久（此处逻辑有误，应为调慢，但题目描述为已跑完）。",
    after: "稍微调快当前 TPN 的滴速以使其维持更久。",
    note: "W13 s17 Q51 finder zh_defect: ZH option D carried a leaked editor comment absent from EN; ZH now matches EN. Key B unchanged.",
  }),
]);
