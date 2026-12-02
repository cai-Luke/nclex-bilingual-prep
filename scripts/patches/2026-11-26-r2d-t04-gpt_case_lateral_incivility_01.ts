/**
 * R2 D-2 tranche 4, unit 03: zh-only meaning repair for gpt_case_lateral_incivility_01 (banks/gpt-canonical.json questions[302]).
 * Producer: Codex gpt-6.2-astra high, Astra route per CT-5(f). Checker: fresh Claude Opus 5.5.
 * Declared surface (CT-8): scratch/dogfood-r2-2026-11-20/D-2/T04/producer/03/declared-surface.json.
 * Only zh leaves change. No English, key, option ID or clinical fact changes. Single-language by design,
 * so this patch runs WITHOUT --strict-parity.
 */
import { pathToFileURL } from "node:url";
import { runPatch, setValue, type PatchOp } from "../patch-raw";

const ID = "gpt_case_lateral_incivility_01";

export const ops: PatchOp[] = [
  setValue({
    id: ID, path: ["caseStudy","stages",{"id":"stage_1"},"exhibits",{"id":"stage_1_handoff"},"content","zh"],
    before: "Marcus 听到 Renee 快速说：“Vega，312 房，高血压、CKD，老样子。生命体征都还好。药物在 MAR 上——你自己会看。” Priya 询问药物是否有变更时，Renee 在 Vega 太太面前明显翻白眼，并说：“我刚说了，在 MAR 上。我不会手把手喂给你。” Renee 未留下提问时间就离开，也没有说明氨氯地平加量或每 4 小时 BP 监测医嘱。走廊里，Renee 用附近员工能听见的音量说：“祝你今晚好运——她每五分钟都会叫你去哄她。” Priya 看起来受到影响，没有继续澄清。",
    after: "Marcus 听到 Renee 快速说：“Vega，312 房，高血压、CKD，老样子。生命体征都还好。药物在 MAR 上——你自己会看。” Priya 询问药物是否有变更时，Renee 在 Vega 太太面前明显翻白眼，并说：“我刚说了，在 MAR 上。别指望我什么都掰开了讲给你听。” Renee 未留下提问时间就离开，也没有说明氨氯地平加量或每 4 小时 BP 监测医嘱。走廊里，Renee 用附近员工能听见的音量说：“祝你今晚好运——她每五分钟都会叫你手把手地帮她。” Priya 看起来受到影响，没有继续澄清。",
  }),
  setValue({
    id: ID, path: ["caseStudy","stages",{"id":"stage_2"},"exhibits",{"id":"stage_2_bp_spike"},"content","zh"],
    before: "Priya 一直按常规每 8 小时测生命体征。2200：T 36.9 C，HR 92，BP 186/102，RR 18，SpO2 96%。Vega 太太报告轻度头痛 3/10。她清醒定向 x4，无视物改变、胸痛或气短。遥测显示正常窦性心律 92 次/分，无 ST 改变。Priya 找到 1400 住院医记录：“为评估剂量增加后的反应，24 小时内每 4 小时监测 BP；若 SBP > 180 或 < 110，或出现症状性低血压则通知。” 1800 的每 4 小时检查已漏做。未开立 PRN 降压药。",
    after: "Priya 一直按常规每 8 小时测生命体征。2200：T 36.9 C，HR 92，BP 186/102，RR 18，SpO2 96%。Vega 太太报告轻度头痛 3/10。她意识清楚，4 个方面的定向力均正常，无视物改变、胸痛或气短。心电遥测显示正常窦性心律 92 次/分，无 ST 改变。Priya 找到 1400 住院诊疗医师记录：“为评估剂量增加后的反应，24 小时内每 4 小时监测 BP；若 SBP > 180 或 < 110，或出现症状性低血压则通知。” 1800 的每 4 小时检查已漏做。未开立 PRN 降压药。",
  }),
  setValue({
    id: ID, path: ["caseStudy","stages",{"id":"stage_3"},"exhibits",{"id":"stage_3_intervention"},"content","zh"],
    before: "Marcus 指导 Priya 立即通知住院医。Priya 报告当前 BP、头痛和漏监测情况。住院医开立：立即给予肼屈嗪 10 mg IV x 1，30 分钟后复测 BP，并继续每 4 小时监测 BP；若 SBP 仍高于 170 则回电。2230 给肼屈嗪。2300：HR 80，BP 162/90，RR 16，SpO2 97%，头痛消失。0200：BP 154/86，HR 76，无症状。Priya 记录每 4 小时检查并更新护理计划。",
    after: "Marcus 指导 Priya 立即通知住院诊疗医师。Priya 报告当前 BP、头痛和遗漏血压监测情况。住院诊疗医师开立：立即给予肼屈嗪 10 mg IV x 1，30 分钟后复测 BP，并继续每 4 小时监测 BP；若 SBP 仍高于 170 则回电。2230 给肼屈嗪。2300：HR 80，BP 162/90，RR 16，SpO2 97%，头痛消失。0200：BP 154/86，HR 76，无症状。Priya 记录每 4 小时检查并更新护理计划。",
  }),
  setValue({
    id: ID, path: ["caseStudy","stages",{"id":"stage_3"},"exhibits",{"id":"stage_3_conduct_followup"},"content","zh"],
    before: "患者稳定后，Marcus 私下打电话给 Renee，说明观察到的行为及其影响，并说明将通过文明/专业行为流程记录此事件。Marcus 也私下与 Priya 交谈，承认交接不足，并指导她提出直接问题、要求结构化 SBAR，或将不完整交接升级给护士长。Priya 在患者病历中记录客观临床事实。Marcus 为沟通失败和漏监测完成安全报告，另行通过专业行为流程记录不文明细节，并通知护士经理。",
    after: "患者稳定后，Marcus 私下打电话给 Renee，说明观察到的行为及其影响，并说明将通过机构有关文明执业和职业行为的流程记录此事件。Marcus 也私下与 Priya 交谈，承认交接不足，并指导她提出直接问题、要求采用 SBAR 进行结构化交接，若交接内容仍不完整，则报告当班带班护士。Priya 在患者病历中记录客观临床事实。Marcus 为沟通失败和遗漏血压监测完成安全报告，另行通过专业行为流程记录不文明细节，并通知病区护理管理者。",
  }),
  setValue({
    id: ID, path: ["caseStudy","summary","zh"],
    before: "71 岁的 Dolores Vega 太太因高血压急症后住院，既往有 CKD 3b 期、射血分数保留型心力衰竭和 2 型糖尿病。护士长 Marcus Chen 观察到资深护士 Renee Talbot 向新近取得执照的护士 Priya Anand 进行床旁交接时态度轻慢。当天氨氯地平加量以及每 4 小时监测血压的医嘱未被口头交代。",
    after: "71 岁的 Dolores Vega 女士因高血压亚急症住院，合并慢性肾病 3b 期、射血分数保留型心力衰竭和 2 型糖尿病。当班带班护士 Marcus Chen 看到，资深护士 Renee Talbot 与新取得执照的护士 Priya Anand 床旁交接时态度轻慢。当天增加氨氯地平剂量以及每 4 小时监测血压的要求，均未在交接时口头说明。",
  }),
  setValue({
    id: ID, path: ["caseStudy","questions",{"id":"gpt_case_lateral_incivility_01_q1"},"highlight","segments",{"id":"s5"},"zh"],
    before: "Renee 说：“我不会手把手喂给你。”",
    after: "Renee 说：“别指望我什么都掰开了讲给你听。”",
  }),
  setValue({
    id: ID, path: ["caseStudy","questions",{"id":"gpt_case_lateral_incivility_01_q1"},"highlight","segments",{"id":"s8"},"zh"],
    before: "Renee 没有口头交代住院医嘱要求 24 小时内每 4 小时监测 BP。",
    after: "Renee 没有口头交代住院诊疗医师要求 24 小时内每 4 小时监测 BP。",
  }),
  setValue({
    id: ID, path: ["caseStudy","questions",{"id":"gpt_case_lateral_incivility_01_q1"},"highlight","segments",{"id":"s9"},"zh"],
    before: "Renee 在走廊说：“她每五分钟都会叫你去哄她。”",
    after: "Renee 在走廊说：“她每五分钟就得叫你去手把手地帮她。”",
  }),
  setValue({
    id: ID, path: ["caseStudy","questions",{"id":"gpt_case_lateral_incivility_01_q1"},"stem","zh"],
    before: "第 1 阶段：请标出 Marcus 应识别为需要护士长介入的具体线索，因为它们显示横向不文明行为、与安全相关的交接遗漏，或接班护士需要指导的反应。",
    after: "第 1 阶段：请标出 Marcus 应识别为需要当班带班护士介入的具体线索，因为它们显示横向不文明行为、与安全相关的交接遗漏，或接班护士需要指导的反应。",
  }),
  setValue({
    id: ID, path: ["caseStudy","questions",{"id":"gpt_case_lateral_incivility_01_q2"},"matrix","rows",{"id":"r3"},"zh"],
    before: "在走廊说 Priya 会每五分钟叫人去“哄她”",
    after: "在走廊说 Priya 每五分钟就要叫人“手把手地帮她”",
  }),
  setValue({
    id: ID, path: ["caseStudy","questions",{"id":"gpt_case_lateral_incivility_01_q3"},"rationale","correct","zh"],
    before: "患者安全是立即优先事项。Vega 太太有症状，SBP 186 已超过住院医规定的 SBP > 180 通知阈值。不文明行为和 Priya 的学习需要都重要，但必须先关闭当前护理缺口。",
    after: "当前应优先保障患者安全。Vega 女士出现症状，收缩压为 186，已达到住院诊疗医师规定的通知标准（收缩压 > 180）。同事间的不文明行为和 Priya 的学习需求都应处理，但眼下必须先补上遗漏的护理措施。",
  }),
  setValue({
    id: ID, path: ["caseStudy","questions",{"id":"gpt_case_lateral_incivility_01_q4"},"options",{"id":"A"},"zh"],
    before: "指导 Priya 立即通知住院医，并报告 BP、头痛和漏监测情况。",
    after: "指导 Priya 立即通知住院诊疗医师，并报告 BP、头痛和遗漏血压监测情况。",
  }),
  setValue({
    id: ID, path: ["caseStudy","questions",{"id":"gpt_case_lateral_incivility_01_q4"},"rationale","correct","zh"],
    before: "Marcus 必须先处理当前护理缺口，然后通过私下、聚焦行为的谈话、指导、记录和通知护士经理来处理不文明行为和系统失效。公开训斥会升级不文明行为；不记录会移除问责。",
    after: "Marcus 必须先处理当前护理缺口，然后通过私下、聚焦行为的谈话、指导、记录和通知病区护理管理者来处理不文明行为和系统失效。公开训斥会使同事间的不文明行为加剧；缺少记录则无法追究责任。",
  }),
  setValue({
    id: ID, path: ["caseStudy","questions",{"id":"gpt_case_lateral_incivility_01_q4"},"stem","zh"],
    before: "第 2 阶段：Marcus 作为护士长应采取哪些措施？请选择所有适用项。",
    after: "第 2 阶段：Marcus 作为当班带班护士应采取哪些措施？请选择所有适用项。",
  }),
  setValue({
    id: ID, path: ["caseStudy","questions",{"id":"gpt_case_lateral_incivility_01_q5"},"options",{"id":"E"},"zh"],
    before: "Marcus 自己接管责任护士角色，直接联系住院医，不让 Priya 参与。",
    after: "接手责任护士的工作，亲自致电住院诊疗医师，不让 Priya 参与。",
  }),
  setValue({
    id: ID, path: ["caseStudy","questions",{"id":"gpt_case_lateral_incivility_01_q5"},"options",{"id":"A"},"zh"],
    before: "告诉 Priya 依据明确通知参数立即联系住院医，并报告当前 BP、头痛和漏监测。",
    after: "请 Priya 立即按医嘱规定的通知标准联系负责住院诊疗的医师，报告当前血压、头痛和遗漏血压监测的情况。",
  }),
  setValue({
    id: ID, path: ["caseStudy","questions",{"id":"gpt_case_lateral_incivility_01_q5"},"options",{"id":"D"},"zh"],
    before: "因为头痛较轻，让 Priya 到下一次每 4 小时间隔时再复测 BP。",
    after: "由于患者头痛较轻，让 Priya 等到下一个 4 小时监测点再复测血压。",
  }),
  setValue({
    id: ID, path: ["caseStudy","questions",{"id":"gpt_case_lateral_incivility_01_q5"},"rationale","byChoice",{"refId":"E"},"zh"],
    before: "护士长应确保通话完成并支持 Priya；除非在支持下仍超出 Priya 能力，否则完全接管会错过教学机会。",
    after: "当班带班护士应确保已联系医师，并在沟通中支持 Priya；除非在支持下仍超出 Priya 能力，否则完全接管会错过教学机会。",
  }),
  setValue({
    id: ID, path: ["caseStudy","questions",{"id":"gpt_case_lateral_incivility_01_q5"},"rationale","byChoice",{"refId":"B"},"zh"],
    before: "Renee 的看法可以稍后处理；此时这样做会在患者超过通知阈值时延误护理。",
    after: "可以稍后再听 Renee 说明情况。患者目前的血压已超过通知阈值，此时先听取她的看法会延误护理。",
  }),
  setValue({
    id: ID, path: ["caseStudy","questions",{"id":"gpt_case_lateral_incivility_01_q5"},"rationale","correct","zh"],
    before: "首要措施是确保立即通知住院医，因为明确的 SBP > 180 参数已被触发，且患者有头痛。护士长支持 Priya 完成通话，既保护患者安全，也培养她的能力。",
    after: "首要措施是确保立即通知住院诊疗医师，因为明确的 SBP > 180 参数已被触发，且患者有头痛。当班带班护士支持 Priya 完成通话，既保护患者安全，也培养她的能力。",
  }),
  setValue({
    id: ID, path: ["caseStudy","questions",{"id":"gpt_case_lateral_incivility_01_q6"},"rationale","correct","zh"],
    before: "解决情况需要临床和流程两方面证据：BP 改善且症状消失，监测已执行并记录，护理计划反映医嘱，交接变得完整且专业，并有护士经理跟进。个人友谊和肌酐趋势不能评价沟通中断是否解决。",
    after: "解决情况需要临床和流程两方面证据：BP 改善且症状消失，监测已执行并记录，护理计划反映医嘱，交接变得完整且专业，并有病区护理管理者跟进。个人友谊和肌酐趋势不能评价沟通中断是否解决。",
  }),
  setValue({
    id: ID, path: ["caseStudy","questions",{"id":"gpt_case_lateral_incivility_01_q6"},"stem","zh"],
    before: "第 3 阶段：哪些发现最能说明 Marcus 的干预同时处理了护理缺口和沟通中断？请选择所有适用项。",
    after: "第 3 阶段：哪些发现最能说明 Marcus 的干预同时处理了遗漏的护理措施和交接沟通问题？请选择所有适用项。",
  }),
];

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) runPatch(ops);
