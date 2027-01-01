// MAINT-2027-01-01-FB01-CASE-GIVEAWAYS · Astra Pro case-review draft set (15 cases) (claude-canonical)
// Preconditions from e5fc81050cdf690a89e79a9e4fb4ce6b7b75d856
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "opus22_case_postpartum_intrusive_thoughts_01",
    path: ["caseStudy", "questions", 0, "stem"],
    before: {"en": "At Stage 1, classify each cue after the structured safety assessment.", "zh": "在阶段1完成结构化安全评估后，对每项线索进行分类。"},
    after: {"en": "Using the Stage 1 assessment as context, classify each possible finding by its clinical significance. Consider each row separately. Some findings are hypothetical.", "zh": "结合阶段 1 的评估资料，按临床意义对每项可能的表现进行分类。各行分别判断，其中有些是假设情况。"},
    note: "Astra Pro case review at e5fc810 (sha a5f97225…), item C1: reviewer's exact EN/ZH; siblings, IDs, keys, scores and gates unchanged.",
  }),
  setValue({
    id: "opus22_case_postpartum_intrusive_thoughts_01",
    path: ["caseStudy", "questions", 0, "matrix", "columns", 1],
    before: {"id": "c3", "en": "Would suggest psychosis or an emergency safety risk if present", "zh": "如果存在，则提示精神病性症状或紧急安全风险"},
    after: {"id": "c3", "en": "Suggests psychosis or an immediate safety risk", "zh": "提示精神病性症状或紧急安全风险"},
    note: "Astra Pro case review at e5fc810 (sha a5f97225…), item C1: reviewer's exact EN/ZH; siblings, IDs, keys, scores and gates unchanged.",
  }),
  setValue({
    id: "opus22_case_postpartum_intrusive_thoughts_01",
    path: ["caseStudy", "questions", 0, "matrix", "rows", 5],
    before: {"id": "r6", "en": "If present, command hallucinations or delusional belief that the infant is evil would change the priority.", "zh": "如果出现命令性幻听或认为婴儿邪恶的妄想性信念，护理优先级会改变。"},
    after: {"id": "r6", "en": "She hears a voice ordering her to harm the infant or is convinced, despite evidence to the contrary, that the infant is evil.", "zh": "她听到有声音命令她伤害婴儿，或尽管有相反证据，仍坚信婴儿是邪恶的。"},
    note: "Astra Pro case review at e5fc810 (sha a5f97225…), item C1: reviewer's exact EN/ZH; siblings, IDs, keys, scores and gates unchanged.",
  }),
  setValue({
    id: "opus22_case_postpartum_intrusive_thoughts_01",
    path: ["caseStudy", "stages", 2, "exhibits", 0, "content"],
    before: {"en": "The client arrives with the infant in a stroller, makes eye contact, and greets the nurse by name. She reports sleeping 5-6 hours per night, eating regular meals, and taking the infant for two walks this week. Intrusive thoughts still occur but are \"quieter\" and less frequent, about once or twice a day rather than constantly. She no longer avoids the staircase, though she holds the railing. She has attended three CBT sessions and states that labeling thoughts as \"just thoughts, not plans\" is helpful. She bathed the infant alone yesterday without significant distress. EPDS: 11. PHQ-9: 10. She smiles briefly when describing the infant grasping her finger. She and her partner have a nighttime schedule so each gets a longer sleep block. She asks how long she will need to stay on medication, whether it is still safe while breastfeeding, and whether she is at risk for recurrence with a future pregnancy. Vital signs: T 98.1 °F (36.7 °C), HR 74, BP 116/70, RR 14, SpO2 99%.", "zh": "患者推着婴儿车来诊，有眼神接触，并能叫出护士姓名打招呼。她报告每晚睡5到6小时，规律进餐，本周带婴儿外出散步两次。侵入性想法仍会出现，但“声音小了”，频率较低，从持续不断降至每天一两次。她不再回避楼梯，但仍会扶着扶手。她已参加三次认知行为治疗，并说把想法标记为“只是想法，不是计划”很有帮助。她昨天独自给婴儿洗澡，未出现明显痛苦。EPDS：11分。PHQ-9：10分。她描述婴儿抓住她手指的新习惯时短暂微笑。她和伴侣制定了夜间安排，使双方都能获得较长睡眠时段。她询问需要服药多久、母乳喂养期间继续服药是否仍安全，以及将来再次怀孕是否有复发风险。生命体征：体温98.1 °F (36.7 °C)，心率74次/分，血压116/70 mmHg，呼吸14次/分，SpO2 99%。"},
    after: {"en": "The client arrives with the infant in a stroller, makes eye contact, and greets the nurse by name. She reports sleeping 5-6 hours per night, eating regular meals, and taking the infant for two walks this week. Intrusive thoughts still occur but are less intense and less frequent, about once or twice a day rather than constantly. She no longer avoids the staircase, though she holds the railing. She has attended three CBT sessions and states that labeling thoughts as \"just thoughts, not plans\" is helpful. She bathed the infant alone yesterday without significant distress. EPDS: 11. PHQ-9: 10. She smiles briefly when describing the infant grasping her finger. She and her partner have a nighttime schedule so each gets a longer sleep block. She asks how long she will need to stay on medication, whether it is still safe while breastfeeding, and whether she is at risk for recurrence with a future pregnancy. Vital signs: T 98.1 °F (36.7 °C), HR 74, BP 116/70, RR 14, SpO2 99%.", "zh": "患者推着婴儿车来诊，有眼神接触，并能叫出护士姓名打招呼。她报告每晚睡5到6小时，规律进餐，本周带婴儿外出散步两次。侵入性想法仍会出现，但没那么强烈了，频率也从持续不断降至每天一两次。她不再回避楼梯，但仍会扶着扶手。她已参加三次认知行为治疗，并说把想法标记为“只是想法，不是计划”很有帮助。她昨天独自给婴儿洗澡，未出现明显痛苦。EPDS：11分。PHQ-9：10分。她描述婴儿抓住她手指的新习惯时短暂微笑。她和伴侣制定了夜间安排，使双方都能获得较长睡眠时段。她询问需要服药多久、母乳喂养期间继续服药是否仍安全，以及将来再次怀孕是否有复发风险。生命体征：体温98.1 °F (36.7 °C)，心率74次/分，血压116/70 mmHg，呼吸14次/分，SpO2 99%。"},
    note: "Astra Pro case review at e5fc810 (sha a5f97225…), item C1: reviewer's exact EN/ZH; siblings, IDs, keys, scores and gates unchanged.",
  }),
]);
