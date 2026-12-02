/**
 * R2 D-2 tranche 3, unit 01: zh-only meaning repair for gpt_2026_06_19_case_ici_pneumonitis_01 (banks/gpt-canonical.json questions[284]).
 * Producer: Codex gpt-6.2-astra high, Astra route per CT-5(f). Checker: fresh Claude Opus 5.5.
 * Declared surface (CT-8): scratch/dogfood-r2-2026-11-20/D-2/T03/producer/01/declared-surface.json.
 * Only zh leaves change. No English, key, option ID or clinical fact changes. Single-language by design,
 * so this patch runs WITHOUT --strict-parity.
 */
import { pathToFileURL } from "node:url";
import { runPatch, setValue, type PatchOp } from "../patch-raw";

const ID = "gpt_2026_06_19_case_ici_pneumonitis_01";

export const ops: PatchOp[] = [
  setValue({
    id: ID, path: ["caseStudy","exhibits",{"id":"baseline_background"},"content","zh"],
    before: "一名63岁女性患有IV期非小细胞肺癌，正在接受二线治疗：pembrolizumab 200 mg IV，每3周一次。她在9天前完成第4个周期。既往carboplatin/pemetrexed因疾病进展而停止。病史包括既往30包年吸烟史（已戒烟）、用amlodipine控制良好的高血压，以及用acetaminophen处理的轻度骨关节炎。无自身免疫病史、无胸部放疗史、无已知药物过敏。治疗前基线SpO2为室内空气96%，不需要吸氧。",
    after: "一名 63 岁女性患者患 IV 期非小细胞肺癌，正在接受二线治疗，每 3 周静脉输注帕博利珠单抗 200 mg，9 天前完成第 4 个周期。此前因疾病进展停用卡铂联合培美曲塞。既往有 30 包年吸烟史，高血压经氨氯地平治疗控制良好，轻度骨关节炎用对乙酰氨基酚治疗。无自身免疫病史、胸部放疗史或已知药物过敏。治疗前呼吸室内空气时基线 SpO2 为 96%，无需吸氧。",
  }),
  setValue({
    id: ID, path: ["caseStudy","stages",{"id":"stage_2"},"exhibits",{"id":"stage_2_diagnostics"},"content","zh"],
    before: "护士通知医师后，肿瘤科医师开立急诊增强胸部CT和ABG。CT：新发双侧磨玻璃影，以下肺叶为主；无胸腔积液、肺栓塞或淋巴管性癌病。室内空气ABG：pH 7.44，PaCO2 36 mmHg，PaO2 68 mmHg。复测生命体征：T 37.2 C，HR 98，BP 130/82，RR 22，室内空气SpO2 91%。肿瘤科医师说明结果符合免疫相关性肺炎，并开立医嘱：暂停pembrolizumab，收入院观察，开始吸氧以维持SpO2 >=94%，按院内irAE肺炎方案给予methylprednisolone，每2小时复测脉搏血氧，并请肺科会诊。",
    after: "护士通知医师后，肿瘤科医师开立急诊增强胸部CT和ABG。CT：新发双侧磨玻璃影，以下肺叶为主；无胸腔积液、肺栓塞或淋巴管性癌病。室内空气ABG：pH 7.44，PaCO2 36 mmHg，PaO2 68 mmHg。复测生命体征：T 37.2 C，HR 98，BP 130/82，RR 22，室内空气SpO2 91%。肿瘤科医师说明结果符合免疫相关性肺炎，并开立医嘱：暂停帕博利珠单抗，收入院观察，开始吸氧以维持SpO2 >=94%，按院内irAE肺炎方案给予甲泼尼龙，每2小时复测脉搏血氧，并请肺科会诊。",
  }),
  setValue({
    id: ID, path: ["caseStudy","stages",{"id":"stage_3"},"exhibits",{"id":"stage_3_response"},"content","zh"],
    before: "患者已按方案接受methylprednisolone，并通过鼻导管3 L/min吸氧。生命体征：T 37.0 C，HR 86，BP 126/76，RR 18，鼻导管3 L/min下SpO2 96%。她表示咳嗽差不多，但没有那么气促。双侧仍有爆裂音，但相似或略减轻。鼻导管3 L/min下ABG：pH 7.42，PaCO2 38 mmHg，PaO2 82 mmHg。CRP从18降至11 mg/L。",
    after: "患者已按方案接受甲泼尼龙，并通过鼻导管3 L/min吸氧。生命体征：T 37.0 C，HR 86，BP 126/76，RR 18，鼻导管3 L/min下SpO2 96%。她表示咳嗽差不多，但没有那么气促。双侧仍有爆裂音，但相似或略减轻。鼻导管3 L/min下ABG：pH 7.42，PaCO2 38 mmHg，PaO2 82 mmHg。CRP从18降至11 mg/L。",
  }),
  setValue({
    id: ID, path: ["caseStudy","stages",{"id":"stage_3"},"exhibits",{"id":"stage_3_plan_teaching"},"content","zh"],
    before: "肺科建议按院内方案在数周内缓慢减量 corticosteroid，并说明除非肿瘤科记录风险获益决定，否则pembrolizumab应继续停用。肿瘤科医师确认患者不会接受下一周期pembrolizumab，康复后将重新评估替代癌症治疗计划。护士需教育患者在减量期间如出现气促加重、新发或加重咳嗽、发热、胸痛，或入院时症状复发，应立即报告。丈夫询问她是否也应停用降压药。",
    after: "呼吸科建议按院内方案在数周内逐步减少糖皮质激素剂量。除非肿瘤科评估风险与获益后作出决定并记录，否则应继续停用帕博利珠单抗。肿瘤科医生确认，患者将不接受下一周期的帕博利珠单抗治疗，待康复后重新评估其他抗肿瘤治疗方案。护士需告知患者，在减量期间若出现气促加重、新发或加重的咳嗽、发热、胸痛，或当初导致入院的症状再次出现，应报告。患者的丈夫询问她是否也需要停用降压药。",
  }),
  setValue({
    id: ID, path: ["caseStudy","summary","zh"],
    before: "一名因NSCLC接受pembrolizumab治疗的患者出现新发干咳、活动后气促、爆裂音和进行性血氧下降。护士必须识别免疫相关不良事件，优先处理氧合并执行corticosteroid医嘱，在职责范围内沟通，并评估早期治疗反应。",
    after: "一名因非小细胞肺癌（NSCLC）接受帕博利珠单抗治疗的患者出现新发干咳、活动后气促、爆裂音和进行性血氧饱和度下降。护士需识别免疫相关不良事件，优先支持氧合并按医嘱给予糖皮质激素，在执业范围内与患者和团队沟通，并评估早期治疗反应。",
  }),
  setValue({
    id: ID, path: ["caseStudy","title","zh"],
    before: "非小细胞肺癌患者接受pembrolizumab后发生免疫检查点抑制剂相关性肺炎",
    after: "非小细胞肺癌患者接受帕博利珠单抗后发生免疫检查点抑制剂相关性肺炎",
  }),
  setValue({
    id: ID, path: ["caseStudy","questions",{"id":"gpt_2026_06_19_case_ici_pneumonitis_01_q1"},"highlight","segments",{"id":"s1"},"zh"],
    before: "第4周期pembrolizumab后9天出现新发干咳，已持续4天。",
    after: "患者于第 4 周期帕博利珠单抗治疗后 9 天出现干咳，起病至今已有 4 天。",
  }),
  setValue({
    id: ID, path: ["caseStudy","questions",{"id":"gpt_2026_06_19_case_ici_pneumonitis_01_q1"},"rationale","correct","zh"],
    before: "近期pembrolizumab后出现新发干咳、SpO2较基线下降、双侧爆裂音、活动后气促和CRP升高，构成下呼吸道炎症线索组合。无发热以及灌注正常或无关实验室结果，不能说明这些呼吸变化可以忽略。",
    after: "患者近期使用帕博利珠单抗后出现新发干咳，同时有 SpO2 较基线下降、双肺爆裂音、活动后气促和 CRP 升高，综合提示下呼吸道炎症。即使没有发热、灌注正常，或其他化验结果与此无关，也不能忽视这些呼吸系统变化。",
  }),
  setValue({
    id: ID, path: ["caseStudy","questions",{"id":"gpt_2026_06_19_case_ici_pneumonitis_01_q2"},"rationale","byChoice",{"refId":"d1"},"zh"],
    before: "第一个空格要求判断pembrolizumab暴露后下呼吸道线索组合最可能的临床解释。",
    after: "第一空需判断：使用帕博利珠单抗后出现的这组下呼吸道表现，最可能由什么原因引起？",
  }),
  setValue({
    id: ID, path: ["caseStudy","questions",{"id":"gpt_2026_06_19_case_ici_pneumonitis_01_q2"},"rationale","correct","zh"],
    before: "近期pembrolizumab暴露，加上新发咳嗽、爆裂音、血氧下降、气促和CRP升高，符合免疫介导的下呼吸道过程。季节性过敏通常表现为打喷嚏、流涕、眼痒或流泪等上气道症状，而不是爆裂音和血氧下降。",
    after: "患者近期使用过帕博利珠单抗，新发咳嗽、爆裂音、血氧下降、气促和 CRP 升高均符合免疫介导的下呼吸道炎症。季节性过敏更常表现为打喷嚏、流涕、眼痒或流泪等上气道症状，通常不能解释爆裂音和血氧下降。",
  }),
  setValue({
    id: ID, path: ["caseStudy","questions",{"id":"gpt_2026_06_19_case_ici_pneumonitis_01_q3"},"options",{"id":"q3_d"},"zh"],
    before: "准备下一次pembrolizumab输注，以免治疗延误。",
    after: "准备下一次帕博利珠单抗输注，以免治疗延误。",
  }),
  setValue({
    id: ID, path: ["caseStudy","questions",{"id":"gpt_2026_06_19_case_ici_pneumonitis_01_q3"},"options",{"id":"q3_b"},"zh"],
    before: "在开始吸氧或 corticosteroid 前先致电肺科。",
    after: "先致电呼吸科，再开始氧疗或给予糖皮质激素。",
  }),
  setValue({
    id: ID, path: ["caseStudy","questions",{"id":"gpt_2026_06_19_case_ici_pneumonitis_01_q3"},"rationale","byChoice",{"refId":"q3_d"},"zh"],
    before: "医嘱要求暂停pembrolizumab；在活动性肺炎期间继续使用可能加重免疫介导的肺损伤。",
    after: "医嘱要求暂停帕博利珠单抗；在活动性肺炎期间继续使用可能加重免疫介导的肺损伤。",
  }),
  setValue({
    id: ID, path: ["caseStudy","questions",{"id":"gpt_2026_06_19_case_ici_pneumonitis_01_q3"},"rationale","byChoice",{"refId":"q3_b"},"zh"],
    before: "会诊很重要，但为了等待回电而延误已开立的吸氧和 steroid 医嘱是不安全的。",
    after: "会诊很重要，但为等待回电而推迟已开立的氧疗和糖皮质激素治疗并不安全。",
  }),
  setValue({
    id: ID, path: ["caseStudy","questions",{"id":"gpt_2026_06_19_case_ici_pneumonitis_01_q3"},"rationale","correct","zh"],
    before: "当前氧合不足是最直接的生理威胁。给予氧气直接处理呼吸问题，随后护士再继续执行corticosteroid、监测和会诊相关工作。",
    after: "当前最紧迫的问题是氧合不足。护士应先给氧，直接处理呼吸方面的威胁，随后按医嘱给予糖皮质激素、监测病情并联系会诊。",
  }),
  setValue({
    id: ID, path: ["caseStudy","questions",{"id":"gpt_2026_06_19_case_ici_pneumonitis_01_q4"},"options",{"id":"q4_c"},"zh"],
    before: "承诺咳嗽改善后会重新开始pembrolizumab。",
    after: "向患者保证，待咳嗽改善后会恢复使用帕博利珠单抗。",
  }),
  setValue({
    id: ID, path: ["caseStudy","questions",{"id":"gpt_2026_06_19_case_ici_pneumonitis_01_q4"},"options",{"id":"q4_d"},"zh"],
    before: "按院内方案和医嘱开始给予methylprednisolone。",
    after: "按院内方案和医嘱开始给予甲泼尼龙。",
  }),
  setValue({
    id: ID, path: ["caseStudy","questions",{"id":"gpt_2026_06_19_case_ici_pneumonitis_01_q4"},"options",{"id":"q4_a"},"zh"],
    before: "解释pembrolizumab目前因严重肺部炎症而暂停。",
    after: "解释帕博利珠单抗目前因严重肺部炎症而暂停。",
  }),
  setValue({
    id: ID, path: ["caseStudy","questions",{"id":"gpt_2026_06_19_case_ici_pneumonitis_01_q4"},"rationale","byChoice",{"refId":"q4_d"},"zh"],
    before: "合适。corticosteroid已开立用于治疗免疫介导炎症过程，不应因谈话而延误。",
    after: "合适。已开立的糖皮质激素用于治疗免疫介导的炎症，不应因与患者交谈而延误给药。",
  }),
  setValue({
    id: ID, path: ["caseStudy","questions",{"id":"gpt_2026_06_19_case_ici_pneumonitis_01_q5"},"rationale","byChoice",{"refId":"q5_d"},"zh"],
    before: "肺科会诊重要，但不应延误吸氧或已开立的corticosteroid。",
    after: "呼吸科会诊很重要，但不能因此延误氧疗或医嘱中的糖皮质激素治疗。",
  }),
  setValue({
    id: ID, path: ["caseStudy","questions",{"id":"gpt_2026_06_19_case_ici_pneumonitis_01_q5"},"rationale","byChoice",{"refId":"q5_b"},"zh"],
    before: "在氧合得到支持后应迅速给予steroid，因为它治疗免疫介导的病因。",
    after: "开始支持氧合后应尽快给予糖皮质激素，以治疗引起症状的免疫介导性炎症。",
  }),
  setValue({
    id: ID, path: ["caseStudy","questions",{"id":"gpt_2026_06_19_case_ici_pneumonitis_01_q5"},"rationale","correct","zh"],
    before: "这是临床上真实的顺序：先纠正最直接的氧合不足，再开始抗炎的corticosteroid治疗，然后建立监测以发现改善或恶化，最后在紧急床边措施已启动后协调会诊。",
    after: "应先纠正当前的氧合不足，再开始糖皮质激素抗炎治疗，随后建立监测以发现病情好转或恶化。待紧急床旁措施启动后，再协调专科会诊。",
  }),
];

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) runPatch(ops);
