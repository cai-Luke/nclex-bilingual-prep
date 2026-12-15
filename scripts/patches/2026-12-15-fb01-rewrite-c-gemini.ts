// MAINT-2026-12-15-FB01-REWRITE-C · gemini · preconditions from f5b9ee580728b200a01d7fcd975b9677ee5295f4
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gemini_b2_09",
    path: ["stem"],
    before: {"en":"A client is prescribed clozapine for treatment-resistant schizophrenia. Which laboratory finding would require the nurse to withhold the medication and notify the healthcare provider?","zh":"一名患者因难治性精神分裂症被开具氯氮平。哪项实验室发现需要护士停药并通知医疗保健人员？"},
    after: {"en":"An adult has been taking clozapine for treatment-resistant schizophrenia for several months. The client is afebrile and has no documented Duffy-null associated neutrophil count. Under the general-population prescribing guidance, which confirmed absolute neutrophil count (ANC) requires the nurse to hold clozapine and promptly notify the prescriber?","zh":"一名成人因难治性精神分裂症已服用氯氮平数月。患者无发热，且无记录表明其中性粒细胞计数与 Duffy 抗原缺失表型相关。根据一般人群的用药指导，以下哪项经复查确认的中性粒细胞绝对计数（ANC）要求护士暂缓给予氯氮平并立即通知处方医生？"},
    note: "Use confirmed on-treatment ANC in the general adult population. Keep response D and all option IDs.",
  }),
  setValue({
    id: "gemini_b2_09",
    path: ["options"],
    before: [
      {"id":"D","en":"White blood cell (WBC) count of 2.8 ×10³/µL","zh":"白细胞 (WBC) 计数 2.8 ×10³/µL"},
      {"id":"A","en":"Blood glucose of 110 mg/dL","zh":"血糖 110 mg/dL"},
      {"id":"B","en":"Serum potassium of 3.6 mEq/L","zh":"血清钾 3.6 mEq/L"},
      {"id":"C","en":"Total cholesterol of 210 mg/dL","zh":"总胆固醇 210 mg/dL"},
    ],
    after: [
      {"id":"D","en":"ANC 800 cells/µL","zh":"ANC 为 800 个/µL"},
      {"id":"A","en":"ANC 1,250 cells/µL","zh":"ANC 为 1,250 个/µL"},
      {"id":"B","en":"ANC 1,800 cells/µL","zh":"ANC 为 1,800 个/µL"},
      {"id":"C","en":"ANC 3,200 cells/µL","zh":"ANC 为 3,200 个/µL"},
    ],
    note: "Use confirmed on-treatment ANC in the general adult population. Keep response D and all option IDs.",
  }),
  setValue({
    id: "gemini_b2_09",
    path: ["rationale","correct"],
    before: {"en":"Clozapine carries a black box warning for agranulocytosis. A WBC count below 3 ×10³/µL or an absolute neutrophil count (ANC) below 1,500/mm³ requires immediate intervention and possible cessation.","zh":"氯氮平具有粒细胞缺乏症的黑框警告。白细胞计数低于 3 ×10³/µL 或绝对中性粒细胞计数 (ANC) 低于 1,500/mm³ 需要立即干预并可能停药。"},
    after: {"en":"During clozapine treatment in this population, a confirmed ANC of 800 cells/µL indicates moderate neutropenia (500–999 cells/µL). Interrupt treatment, notify the prescriber promptly and anticipate hematology consultation and daily ANC monitoring. Mild neutropenia (1,000–1,499 cells/µL) generally calls for continued treatment with intensified monitoring.","zh":"在这类人群中，氯氮平治疗期间复查确认 ANC 为 800 个/µL，属于中度中性粒细胞减少（500 至 999 个/µL）。应中断治疗，立即通知处方医生，预计需血液科会诊并每日监测 ANC。轻度中性粒细胞减少（1,000 至 1,499 个/µL）通常可继续治疗并加强监测。"},
    note: "Use confirmed on-treatment ANC in the general adult population. Keep response D and all option IDs.",
  }),
  setValue({
    id: "gemini_b2_09",
    path: ["rationale","byChoice",{"refId":"A"}],
    before: {"refId":"A","en":"While clozapine can cause weight gain and metabolic changes, this glucose level is near normal.","zh":"虽然氯氮平会引起体重增加和代谢变化，但此血糖水平接近正常。"},
    after: {"refId":"A","en":"This is mild neutropenia. The label generally calls for continuing clozapine and checking ANC three times weekly.","zh":"属于轻度中性粒细胞减少。药品说明书通常建议继续使用氯氮平，每周检查 ANC 三次。"},
    note: "Use confirmed on-treatment ANC in the general adult population. Keep response D and all option IDs.",
  }),
  setValue({
    id: "gemini_b2_09",
    path: ["rationale","byChoice",{"refId":"C"}],
    before: {"refId":"C","en":"This is slightly elevated but not an acute reason to withhold medication.","zh":"这略微升高，但不是停药的急性原因。"},
    after: {"refId":"C","en":"This count does not warrant interruption on hematologic grounds. Continue routine ANC monitoring.","zh":"该计数未达到因中性粒细胞减少而中断治疗的标准，继续常规监测 ANC。"},
    note: "Use confirmed on-treatment ANC in the general adult population. Keep response D and all option IDs.",
  }),
  setValue({
    id: "gemini_b2_09",
    path: ["rationale","byChoice",{"refId":"D"}],
    before: {"refId":"D","en":"Correct. This indicates significant leukopenia/neutropenia risk.","zh":"正确。这表明有显著的白细胞减少/中性粒细胞减少风险。"},
    after: {"refId":"D","en":"This value falls in the interruption range. Withhold the dose and report the confirmed count promptly.","zh":"该数值处于需要中断治疗的范围。暂缓给药并立即报告复查确认的计数。"},
    note: "Use confirmed on-treatment ANC in the general adult population. Keep response D and all option IDs.",
  }),
  setValue({
    id: "gemini_b2_09",
    path: ["rationale","byChoice",{"refId":"B"}],
    before: {"refId":"B","en":"This is a normal potassium level.","zh":"这是正常的血钾水平。"},
    after: {"refId":"B","en":"This count is above the neutropenia threshold for this population. Maintain the scheduled monitoring plan.","zh":"该计数高于该人群的中性粒细胞减少界值，按原计划监测。"},
    note: "Use confirmed on-treatment ANC in the general adult population. Keep response D and all option IDs.",
  }),
  setValue({
    id: "gemini_b2_09",
    path: ["testTakingStrategy"],
    before: {"en":"Focus on the 'Black Box' warnings associated with high-alert medications like clozapine.","zh":"关注与氯氮平等高风险药物相关的“黑框”警告。"},
    after: {"en":"Use the ANC recommendations for the client’s population and treatment phase. Distinguish increased monitoring from treatment interruption.","zh":"根据患者所属人群和治疗阶段选择相应的 ANC 处理标准，区分加强监测与中断治疗。"},
    note: "Use confirmed on-treatment ANC in the general adult population. Keep response D and all option IDs.",
  }),
  setValue({
    id: "gemini_b2_09",
    path: ["glossary"],
    before: [
      {"termEn":"Agranulocytosis","termZh":"粒细胞缺乏症","defZh":"白细胞（尤其是中性粒细胞）极度减少，导致易受感染。"},
      {"termEn":"Treatment-resistant","termZh":"难治性","defZh":"对标准治疗没有充分反应的状况。"},
    ],
    after: [
      {"termEn":"absolute neutrophil count","termZh":"中性粒细胞绝对计数","defZh":"单位体积血液中中性粒细胞的数量，简称 ANC。"},
      {"termEn":"neutropenia","termZh":"中性粒细胞减少","defZh":"血液中中性粒细胞绝对计数降低的状态。"},
      {"termEn":"clozapine","termZh":"氯氮平","defZh":"一种抗精神病药，治疗期间需监测中性粒细胞绝对计数。"},
    ],
    note: "Use confirmed on-treatment ANC in the general adult population. Keep response D and all option IDs.",
  }),
  setValue({
    id: "gemini_backfill_hl_physadapt_12",
    path: ["rationale","byChoice",{"refId":"s3"}],
    before: {"refId":"s3","en":"Severe hypothermia is a hallmark of myxedema coma due to metabolic collapse, requiring active rewarming.","zh":"严重的低温是由于代谢崩溃导致的粘液性水肿昏迷的标志，需要积极进行复温。"},
    after: {"refId":"s3","en":"Hypothermia is a critical sign of myxedema coma. Use passive insulation with ordinary blankets and support breathing and circulation. Aggressive external warming can cause vasodilation and worsen this client’s hypotension.","zh":"低体温是黏液性水肿昏迷的危重征象。应使用普通毛毯被动保温，并支持呼吸和循环。强力外部加温可引起血管扩张，加重该患者的低血压。"},
    note: "Limit the edit to hypothermia segment s3 feedback in both languages.",
  }),
]);
