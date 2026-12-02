/**
 * R2 D-2 tranche 3, unit 04: zh-only meaning repair for gpt_case_caregiver_role_strain_dementia_01 (banks/gpt-canonical.json questions[344]).
 * Producer: Codex gpt-6.2-astra high, Astra route per CT-5(f). Checker: fresh Claude Opus 5.5.
 * Declared surface (CT-8): scratch/dogfood-r2-2026-11-20/D-2/T03/producer/04/declared-surface.json.
 * Only zh leaves change. No English, key, option ID or clinical fact changes. Single-language by design,
 * so this patch runs WITHOUT --strict-parity.
 */
import { pathToFileURL } from "node:url";
import { runPatch, setValue, type PatchOp } from "../patch-raw";

const ID = "gpt_case_caregiver_role_strain_dementia_01";

export const ops: PatchOp[] = [
  setValue({
    id: ID, path: ["caseStudy","exhibits",{"id":"baseline_home_visit_record"},"content","zh"],
    before: "背景：Margaret 有3年阿尔茨海默病史，由记忆门诊随访。病史包括高血压（每日氨氯地平5 mg、赖诺普利10 mg）、双膝骨关节炎，以及5年前左髋骨折修复。因 Diane 无法请假，Margaret 已9个月未到记忆门诊复诊。\n\n周二上午10:00初次表现：Diane 看起来疲惫、有黑眼圈，请了半天假，必须在中午前离开。中午后邻居会陪 Margaret 到 Diane 下班回来，但这只是非正式帮忙。Diane 报告 Margaret 昨晚醒来4次，凌晨2点试图外出。因为自己无法保持清醒，Diane 夜间把椅子抵在 Margaret 卧室门口。Diane 数周来连续睡眠不足4小时，2个月内减重12磅，上个月请病假3次，并说曾答应父亲绝不把 Margaret 送进机构。\n\nMargaret 坐在躺椅上，穿着有尿渍且有淡淡尿味的家居服。边桌上有半碗燕麦。Diane 报告 Margaret 更常拒食，3个月内约减重8磅。厨房台面上有药瓶，其中两个瓶盖打开。星期三药格处于打开状态，但今天是星期二。",
    after: "背景：Margaret 有3年阿尔茨海默病史，由记忆门诊随访。病史包括高血压（每日氨氯地平5 mg、赖诺普利10 mg）、双膝骨关节炎，以及5年前左髋骨折修复。因 Diane 无法请假，Margaret 已9个月未到记忆门诊复诊。\n\n周二上午10:00初次表现：Diane 看起来疲惫、有黑眼圈，请了半天假，必须在中午前离开。中午后邻居会陪 Margaret 到 Diane 下班回来，但这只是邻居临时帮忙。Diane 报告 Margaret 昨晚醒来4次，凌晨2点试图外出。因为自己无法保持清醒，Diane 夜间把椅子抵在 Margaret 卧室门口。Diane 数周来连续睡眠不足4小时，2个月内减重12磅，上个月请病假3次，并说曾答应父亲绝不把 Margaret 送进机构。\n\nMargaret 坐在躺椅上，穿着有尿渍且有淡淡尿味的家居服。边桌上有半碗燕麦。Diane 报告 Margaret 更常拒食，3个月内约减重8磅。厨房台面上有药瓶，其中两个瓶盖打开。星期三药格处于打开状态，但今天是星期二。",
  }),
  setValue({
    id: ID, path: ["caseStudy","exhibits",{"id":"baseline_assessment_and_labs"},"content","zh"],
    before: "Margaret：T 98.2 °F (36.8 °C)，HR 76次/分且规则，BP 148/88，RR 16次/分，室内空气下SpO₂ 97%。体重58 kg；9个月前体重61.6 kg。清醒，仅能说出自己的名字；不知道日期、季节或地址。能执行一步指令，不能执行两步指令。言语流利但有找词困难和偶发虚构。两次把护士称为已故丈夫的名字。皮肤完整，无瘀斑、裂伤或压迫部位损伤。双膝骨擦感伴轻度肿胀。步态缓慢、基底较宽、轻度前倾；可在家中短距离独立行走。握力对称且足够。口腔黏膜轻度干燥。腹部柔软、无压痛。会阴皮肤完整但因尿液接触轻度发红。Diane 报告每天尿失禁2–3次，白天穿拉拉裤，无大便失禁。\n\nDiane：打开药瓶时双手轻微颤抖。报告几乎每天头痛，工作时难以集中注意力，当 Margaret 重复提问时会先愤怒后内疚。否认有伤害自己或 Margaret 的想法。已超过1年未看自己的初级保健医生。未参加过照护者支持小组，也不知道喘息服务是什么。\n\n家庭环境：单层牧场式住宅。浴室有扶手，走廊有夜灯。前门是普通插销锁，Margaret 能打开。炉灶旋钮未加盖也未停用。厨房和走廊有小地毯。清洁用品未上锁，放在厨房水槽下方。卧室门把手下抵着一把木椅。\n\n1周前初级保健诊所化验：钠141 mEq/L，钾4.2 mEq/L，BUN 24 mg/dL，肌酐0.9 mg/dL，空腹血糖102 mg/dL，白蛋白3.1 g/dL，前白蛋白14 mg/dL，TSH 2.8 mIU/L，血红蛋白11.8 g/dL，红细胞压积35%，WBC 6.2 ×10³/µL，血小板210 ×10³/µL。尿检：白细胞微量，亚硝酸盐阴性，比重1.028。",
    after: "Margaret：T 98.2 °F (36.8 °C)，HR 76次/分且规则，BP 148/88，RR 16次/分，室内空气下SpO₂ 97%。体重58 kg；9个月前体重61.6 kg。清醒，仅能说出自己的名字；不知道日期、季节或地址。能执行一步指令，不能执行两步指令。言语流利但有找词困难和偶发虚构。两次把护士称为已故丈夫的名字。皮肤完整，无瘀斑、裂伤或压迫部位损伤。双膝骨擦感伴轻度肿胀。步态缓慢、基底较宽、轻度前倾；可在家中短距离独立行走。握力对称且足够。口腔黏膜轻度干燥。腹部柔软、无压痛。会阴皮肤完整但因尿液接触轻度发红。Diane 报告每天尿失禁2–3次，白天穿拉拉裤，无大便失禁。\n\nDiane：打开药瓶时双手轻微颤抖。报告几乎每天头痛，工作时难以集中注意力，当 Margaret 重复提问时会先愤怒后内疚。否认有伤害自己或 Margaret 的想法。已超过1年未看自己的初级保健医生。未参加过照护者支持小组，也不知道喘息服务是什么。\n\n家庭环境：单层住宅（美式平房）。浴室有扶手，走廊有夜灯。前门是普通插销锁，Margaret 能打开。炉灶旋钮未加盖也未停用。厨房和走廊有小地毯。清洁用品未上锁，放在厨房水槽下方。卧室门把手下抵着一把木椅。\n\n1周前初级保健诊所化验：钠141 mEq/L，钾4.2 mEq/L，BUN 24 mg/dL，肌酐0.9 mg/dL，空腹血糖102 mg/dL，白蛋白3.1 g/dL，前白蛋白14 mg/dL，TSH 2.8 mIU/L，血红蛋白11.8 g/dL，红细胞压积35%，WBC 6.2 ×10³/µL，血小板210 ×10³/µL。尿检：白细胞微量，亚硝酸盐阴性，比重1.028。",
  }),
  setValue({
    id: ID, path: ["caseStudy","stages",{"id":"stage_1"},"exhibits",{"id":"stage_1_agitation_and_stove"},"content","zh"],
    before: "护士评估家庭环境时，Margaret 突然站起，走向厨房并打开炉灶。Diane 赶紧关掉炉灶，并说 Margaret 以为自己在煮咖啡；上周 Margaret 曾把炉灶开着20分钟，Diane 才发现。被转移注意时，Margaret 轻度激动，把手从 Diane 手中抽出，大声说：‘别碰我！我要咖啡！’Diane 提高音量：‘妈，停下！你不能用炉灶！’Margaret 来回踱步、绞手，并重复：‘Frank 在哪？我要 Frank。’Diane 坐在厨房桌旁，双手抱头，低声说：‘我撑不下去了。我辜负了她。’Diane 没有打、推或身体限制 Margaret；她的挫败表现为言语和自责。Margaret 激动时生命体征为HR 92、BP 156/94、RR 20。护士提供无咖啡因茶，并用缓慢平静语气陪伴后，约10分钟后 Margaret 平静。平静后：HR 78、BP 144/86、RR 16。",
    after: "护士评估家庭环境时，Margaret 突然站起，走向厨房并打开炉灶。Diane 赶紧关掉炉灶，并说 Margaret 以为自己在煮咖啡；上周 Margaret 曾把炉灶开着20分钟，Diane 才发现。当家人试图引导她离开炉灶时，Margaret 轻度激动，把手臂从 Diane 手中抽出，大声说：‘别碰我！我要咖啡！’Diane 提高音量：‘妈，停下！你不能用炉灶！’Margaret 来回踱步、反复搓着双手，并重复：‘Frank 在哪？我要 Frank。’Diane 坐在厨房桌旁，双手抱头，低声说：‘我撑不下去了。我辜负了她。’Diane 没有打、推或身体限制 Margaret；她的挫败表现为言语和自责。Margaret 激动时生命体征为HR 92、BP 156/94、RR 20。护士提供无咖啡因茶，并用缓慢平静语气陪伴后，约10分钟后 Margaret 平静。平静后：HR 78、BP 144/86、RR 16。",
  }),
  setValue({
    id: ID, path: ["caseStudy","stages",{"id":"stage_1"},"exhibits",{"id":"stage_1_agitation_and_stove"},"title","zh"],
    before: "激动 episode 与照护者反应",
    after: "躁动发作及照护者的反应",
  }),
  setValue({
    id: ID, path: ["caseStudy","stages",{"id":"stage_2"},"exhibits",{"id":"stage_2_private_disclosures"},"content","zh"],
    before: "Margaret 平静坐下后，护士与 Diane 私下交谈。Diane 报告因 Margaret 会吐出药片，她把 Margaret 的氨氯地平和赖诺普利压碎混入苹果泥；但她不确定 Margaret 是否吃完所有苹果泥。她估计 Margaret 大多数天能吃到大多数药，但上周有2天因为 Diane 睡过头而完全漏服。3天前 Margaret 在浴室跌倒，没有可见外伤；Diane 扶她起来但没有报告，因为害怕被评判。Diane 的哥哥最近说她‘只需要再努力一点’。护士确认今天星期二的药格仍满，星期三药格为空。Diane 说自己一定把日期弄混了，已经无法跟上。Diane 还连续3周在睡前给 Margaret 苯海拉明25 mg帮助睡眠；最初有效，但现在 Margaret 早晨似乎更混乱。",
    after: "Margaret 平静坐下后，护士与 Diane 私下交谈。Diane 报告因 Margaret 会吐出药片，她把 Margaret 的氨氯地平和赖诺普利压碎混入苹果泥；但她不确定 Margaret 是否吃完所有苹果泥。她估计 Margaret 大多数天能吃到大多数药，但上周有2天因为 Diane 睡过头而完全漏服。3天前 Margaret 在浴室跌倒，没有可见外伤；Diane 扶她起来但没有报告，因为害怕被评判。Diane 的兄弟最近对她说‘只需要再努力一点’。护士确认今天星期二的药格仍满，星期三药格为空。Diane 说自己一定把日期弄混了，已经记不清用药安排了。Diane 还连续3周在睡前给 Margaret 苯海拉明25 mg帮助睡眠；最初有效，但现在 Margaret 早晨似乎更混乱。",
  }),
  setValue({
    id: ID, path: ["caseStudy","stages",{"id":"stage_3"},"exhibits",{"id":"stage_3_follow_up"},"content","zh"],
    before: "自第一次访视后，护士协调社工转介，提供老龄事务机构和照护者支持小组联系方式，并就苯海拉明使用、未报告跌倒、用药困难、体重下降和血压读数联系初级保健医生。医生停用了苯海拉明，开出药师会诊以寻找替代剂型，转介物理治疗评估跌倒风险，并转介营养师。\n\nDiane 联系了老龄事务机构，得知距家3英里的成人日间照护项目，周一至周五8:00–16:00开放。她正在考虑报名。她参加了一次线上照护者支持小组，感觉不那么孤单。她移除了卧室门口的椅子，并安装了前门警报器，门打开时会响。她尚未处理炉灶、小地毯或未上锁清洁用品。Margaret 通过手机提醒已每日服药。药房送来了氨氯地平口服液，Margaret 可用果汁服用。经药师确认赖诺普利片可压碎后，仍压碎混入苹果泥。\n\nMargaret 看起来稍微更清醒。Diane 报告自停用苯海拉明后的5天中，Margaret 有2晚睡整夜，且这些天早晨混乱减少。尿失禁仍每天2–3次。过去2天进食约50%，比之前估计的25%–30%有所改善。体重57.6 kg，比5天前下降0.4 kg；该趋势太短，不能定论。生命体征：T 98.4 °F (36.9 °C)，HR 74，BP 138/82，RR 16，SpO₂ 98%。会阴发红未变。无新跌倒。Margaret 夜间曾试图打开前门一次；警报叫醒 Diane，Diane 将她重新引导回床，无意外。Diane 报告睡眠有所改善、头痛减少，并已预约下周初级保健，但尚未落实正式喘息服务。",
    after: "自第一次访视后，护士协调社工转介，提供老龄事务机构和照护者支持小组联系方式，并就苯海拉明使用、未报告跌倒、用药困难、体重下降和血压读数联系初级保健医生。医生停用了苯海拉明，开出药师会诊以寻找替代剂型，转介物理治疗评估跌倒风险，并转介营养师。\n\nDiane 联系了老龄事务机构，得知距家3英里的成人日间照护项目，周一至周五8:00–16:00开放。她正在考虑报名。她参加了一次线上照护者支持小组，感觉不那么孤单。她移除了卧室门口的椅子，并安装了前门警报器，门打开时会响。她尚未处理炉灶、小地毯或未上锁清洁用品。Margaret 通过手机提醒已每天按时服药。药房送来了氨氯地平口服液，Margaret 可用果汁服用。经药师确认赖诺普利片可压碎后，仍压碎混入苹果泥。\n\nMargaret 看起来稍微更清醒。Diane 报告自停用苯海拉明后的5天中，Margaret 有2晚睡整夜，且这些天早晨混乱减少。尿失禁仍每天2–3次。过去2天进食约50%，比之前估计的25%–30%有所改善。体重57.6 kg，比5天前下降0.4 kg；该趋势太短，不能定论。生命体征：T 98.4 °F (36.9 °C)，HR 74，BP 138/82，RR 16，SpO₂ 98%。会阴发红未变。无新跌倒。Margaret 夜间曾试图打开前门一次；警报叫醒 Diane，Diane 成功引导她离开前门，未发生意外。Diane 报告睡眠有所改善、头痛减少，并已预约下周初级保健，但尚未落实正式喘息服务。",
  }),
  setValue({
    id: ID, path: ["caseStudy","summary","zh"],
    before: "Margaret Tierney，78岁，中度阿尔茨海默病，与女儿 Diane 同住；Diane 是唯一照护者。因过去两个月夜间走失和意识混乱加重，Diane 请求居家护理支持，并表示自己无法再独自承担。病例按初次居家访视、同次访视后续透露信息和5天后复诊逐步展开。",
    after: "Margaret Tierney，78岁，中度阿尔茨海默病性痴呆，与女儿 Diane 同住；Diane 是唯一照护者。因过去两个月夜间游走和意识混乱加重，Diane 请求居家护理支持，并表示自己无法再独自承担。病例按初次居家访视、同次访视后续透露信息和5天后复诊逐步展开。",
  }),
  setValue({
    id: ID, path: ["caseStudy","questions",{"id":"gpt_case_caregiver_role_strain_dementia_01_q1"},"highlight","segments",{"id":"q1_s1"},"zh"],
    before: "Margaret 仅能说出自己的名字，无法定向到日期、季节或地址。",
    after: "Margaret 只知道自己的名字。",
  }),
  setValue({
    id: ID, path: ["caseStudy","questions",{"id":"gpt_case_caregiver_role_strain_dementia_01_q1"},"highlight","segments",{"id":"q1_s14"},"zh"],
    before: "Diane 打开药瓶时双手轻微颤抖。",
    after: "Diane 打开药瓶时双手颤抖。",
  }),
  setValue({
    id: ID, path: ["caseStudy","questions",{"id":"gpt_case_caregiver_role_strain_dementia_01_q1"},"highlight","segments",{"id":"q1_s16"},"zh"],
    before: "Diane 哭泣，并说她承诺过不把 Margaret 送进机构。",
    after: "Diane 说着不禁落泪。她说自己曾许诺，不把 Margaret 送到照护机构。",
  }),
  setValue({
    id: ID, path: ["caseStudy","questions",{"id":"gpt_case_caregiver_role_strain_dementia_01_q1"},"rationale","correct","zh"],
    before: "重要线索包括 Margaret 的认知受损、营养下降、可能脱水、失禁相关皮肤风险、在用药不可靠情况下的血压升高、步态/跌倒风险以及多项环境危险。Diane 的睡眠剥夺、体重下降、手颤、误工、内疚、不安全挡门和药物混乱显示照护者角色压力，并直接影响 Margaret 的安全。体温、氧合、握力、皮肤完整、扶手和夜灯等正常或保护性发现不能消除跟进需要。",
    after: "重要线索包括 Margaret 的认知受损、营养下降、可能脱水、失禁相关皮肤风险、在无法确保按时用药时出现的血压升高、步态/跌倒风险以及多项环境危险。Diane 的睡眠剥夺、体重下降、手颤、误工、内疚、不安全挡门和用药安排混乱显示照护者角色压力，并直接影响 Margaret 的安全。体温、氧合、握力、皮肤完整、扶手和夜灯等正常或保护性发现不能消除跟进需要。",
  }),
  setValue({
    id: ID, path: ["caseStudy","questions",{"id":"gpt_case_caregiver_role_strain_dementia_01_q3"},"rationale","byChoice",{"refId":"q3_e"},"zh"],
    before: "目前平静并不消除风险；Margaret 已经打开过炉灶，也曾夜间试图离家。",
    after: "目前平静并不消除风险；Margaret 已经自行打开过炉灶，也曾夜间试图离家。",
  }),
  setValue({
    id: ID, path: ["caseStudy","questions",{"id":"gpt_case_caregiver_role_strain_dementia_01_q3"},"rationale","correct","zh"],
    before: "即时威胁是 Diane 回去上班后，Margaret 可能面临未控制的走失和炉灶危险。护士必须用非限制性警报策略替代不安全挡门，控制炉灶接触，指导临时照护者，并就苯海拉明联系医师，因为它会加重意识混乱并增加跌倒和走失风险。营养、血压和照护者支持都重要，但不是 Diane 离开前最紧迫的生命安全威胁。",
    after: "即时威胁是 Diane 回去上班后，Margaret 可能面临未控制的走失和炉灶危险。护士必须用非限制性警报策略替代不安全挡门，控制炉灶的使用，指导临时照护者，并就苯海拉明联系医师，因为它会加重意识混乱并增加跌倒和走失风险。营养、血压和照护者支持都重要，但不是 Diane 离开前最紧迫的生命安全威胁。",
  }),
  setValue({
    id: ID, path: ["caseStudy","questions",{"id":"gpt_case_caregiver_role_strain_dementia_01_q4"},"options",{"id":"q4_f"},"zh"],
    before: "继续较低剂量苯海拉明，并保留椅子挡门，直到 Margaret 停止走失。",
    after: "继续以较低剂量给予苯海拉明，并保留椅子挡门，直到 Margaret 不再四处游走。",
  }),
  setValue({
    id: ID, path: ["caseStudy","questions",{"id":"gpt_case_caregiver_role_strain_dementia_01_q4"},"rationale","byChoice",{"refId":"q4_b"},"zh"],
    before: "必须控制炉灶，因为 Margaret 已经在缺乏安全看护时打开过炉灶。",
    after: "必须管理炉灶的使用，因为 Margaret 已经在缺乏安全看护时自行打开过炉灶。",
  }),
  setValue({
    id: ID, path: ["caseStudy","questions",{"id":"gpt_case_caregiver_role_strain_dementia_01_q5"},"options",{"id":"q5_d"},"zh"],
    before: "不先回应 Diane 说自己失败了，而是立即列出所有社区资源和安全改造。",
    after: "不先回应 Diane 觉得自己辜负了母亲的这番话，就立即列举所有社区资源和居家安全改造措施。",
  }),
  setValue({
    id: ID, path: ["caseStudy","questions",{"id":"gpt_case_caregiver_role_strain_dementia_01_q6"},"matrix","rows",{"id":"q6_r1"},"zh"],
    before: "Diane 移除了卧室门上的椅子，并安装了前门警报器。",
    after: "Diane 移除了抵住卧室门的椅子，并安装了前门警报器。",
  }),
  setValue({
    id: ID, path: ["caseStudy","questions",{"id":"gpt_case_caregiver_role_strain_dementia_01_q6"},"matrix","rows",{"id":"q6_r2"},"zh"],
    before: "通过手机提醒、氨氯地平液体剂型和药师确认可压碎的赖诺普利，Margaret 已每日服药。",
    after: "通过手机提醒、氨氯地平液体剂型和药师确认可压碎的赖诺普利，Margaret 已每天按时服药。",
  }),
  setValue({
    id: ID, path: ["caseStudy","questions",{"id":"gpt_case_caregiver_role_strain_dementia_01_q6"},"matrix","rows",{"id":"q6_r4"},"zh"],
    before: "Diane 联系了老龄事务机构，参加了一次线上照护者支持小组，并预约了自己的初级保健。",
    after: "Diane 联系了当地老龄事务机构，参加了线上照护者支持小组，并为自己预约了初级保健门诊。",
  }),
];

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) runPatch(ops);
