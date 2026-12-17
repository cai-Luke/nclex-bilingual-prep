// MAINT-2026-12-17-FB01-W8 · preconditions from 505d54c4e159d7e7a5d7fb3a25165e2c5f4d12e4
// A1–A2 follow GPT Pro's 2026-12-17 adjudication. B1–B2 are s11 triage, B3–B11 s03.
import { resolve } from "node:path";
import { removeArrayItem, replaceText, runPatch, setValue, type PatchOp } from "../patch-raw";

const gemini: PatchOp[] = [
  // A1 · Keep safety and treatment concurrent with the mandated report.
  replaceText({
    id: "gen_psi_batch2_08",
    path: ["stem", "en"],
    before: "multiple bruises in various stages of healing and a fractured arm",
    after: "multiple bruises and a fractured arm",
  }),
  replaceText({
    id: "gen_psi_batch2_08",
    path: ["stem", "en"],
    before: "Which of the following is the priority nursing action?",
    after: "The ED team is keeping the child safe and treating the fracture. The nurse has reasonable cause to suspect abuse. Which additional action is required now under child protection law?",
  }),
  replaceText({
    id: "gen_psi_batch2_08",
    path: ["stem", "zh"],
    before: "身上有处于不同愈合阶段的多处淤伤和一处手臂骨折",
    after: "身上有多处淤伤和一处手臂骨折",
  }),
  replaceText({
    id: "gen_psi_batch2_08",
    path: ["stem", "zh"],
    before: "以下哪项是优先的护理措施？",
    after: "急诊团队正在保障患儿的安全并处理骨折。护士有合理理由怀疑患儿遭受虐待。根据儿童保护法律，护士此时还必须采取哪项措施？",
  }),
  setValue({
    id: "gen_psi_batch2_08",
    path: ["options", { id: "B" }, "en"],
    before: "Report the suspected abuse to the appropriate local authorities.",
    after: "Report the suspected abuse without delay to the agency designated by law.",
  }),
  setValue({
    id: "gen_psi_batch2_08",
    path: ["options", { id: "B" }, "zh"],
    before: "向当地有关部门报告疑似虐待行为。",
    after: "立即向法律指定的机构报告疑似虐待行为。",
  }),
  setValue({
    id: "gen_psi_batch2_08",
    path: ["rationale", "correct", "en"],
    before: "Nurses are mandatory reporters of suspected child abuse. Reporting to the appropriate authorities is a legal and professional requirement when abuse is suspected based on findings like inconsistent histories and injuries in different stages of healing.",
    after: "Reporting must proceed without delay while safety and injury care continue. Proof of abuse is unnecessary. Documentation and further questioning do not replace the required report.",
  }),
  setValue({
    id: "gen_psi_batch2_08",
    path: ["rationale", "correct", "zh"],
    before: "护士是疑似儿童虐待的强制报告人。当基于不一致的病史和处于不同愈合阶段的损伤等发现怀疑存在虐待时，向有关部门报告是法律和职业要求。",
    after: "在持续保障患儿安全和处理伤情的同时，必须及时履行报告义务，无须先证实虐待行为。记录和进一步询问不能替代法定报告。",
  }),
  setValue({
    id: "gen_psi_batch2_08",
    path: ["rationale", "byChoice", { refId: "A" }, "en"],
    before: "Treatment and safety are important, but in the context of psychosocial integrity and legal requirements, the priority action is the mandated report.",
    after: "The ED team is already keeping the child safe and treating the fracture. Both measures must continue. Neither fulfills the additional legal duty to report suspected abuse.",
  }),
  setValue({
    id: "gen_psi_batch2_08",
    path: ["rationale", "byChoice", { refId: "A" }, "zh"],
    before: "治疗和安全很重要，但在心理社会完整性和法律要求的背景下，优先行动是法定报告。",
    after: "急诊团队已在保障患儿安全并处理骨折，这两项措施都必须继续。护士还须履行报告疑似虐待行为的法定义务。",
  }),
  setValue({
    id: "gen_psi_batch2_08",
    path: ["rationale", "byChoice", { refId: "B" }, "en"],
    before: "Mandatory reporting is the priority legal and ethical action in cases of suspected child abuse.",
    after: "Reasonable cause to suspect abuse triggers the duty to report immediately while care continues. The nurse does not need proof of abuse.",
  }),
  setValue({
    id: "gen_psi_batch2_08",
    path: ["rationale", "byChoice", { refId: "B" }, "zh"],
    before: "在疑似儿童虐待的情况下，强制报告是优先的法律和伦理行动。",
    after: "有合理理由怀疑患儿遭受虐待时，护士就必须在持续照护患儿的同时立即报告，无须先证实虐待行为。",
  }),
  setValue({
    id: "gen_psi_batch2_08",
    path: ["testTakingStrategy", "en"],
    before: "Recognize the legal responsibility of mandatory reporting for vulnerable populations.",
    after: "When care is already under way and the question asks what the law requires, choose the mandated report. Report while protecting and treating the child, without waiting for an investigation.",
  }),
  setValue({
    id: "gen_psi_batch2_08",
    path: ["testTakingStrategy", "zh"],
    before: "识别对弱势群体进行强制报告的法律责任。",
    after: "如果题干说明照护已在进行，并询问法律要求采取的措施，就选择履行法定报告义务。在保障患儿安全和治疗伤情的同时立即报告，无须等待调查结果。",
  }),

  // A2 · Differentiate postoperative risks using the current clinical findings.
  setValue({
    id: "gemini_c9_06",
    path: ["options", { id: "B" }, "en"],
    before: "A client who had a thyroidectomy and is reporting a 'tight' feeling in the throat.",
    after: "A client who had a thyroidectomy and reports increasing throat tightness.",
  }),
  setValue({
    id: "gemini_c9_06",
    path: ["options", { id: "B" }, "zh"],
    before: "一位进行了甲状腺切除术，自述喉部有“紧迫感”的患者。",
    after: "一位甲状腺切除术后的患者，自述喉咙越来越紧。",
  }),
  setValue({
    id: "gemini_c9_06",
    path: ["options", { id: "A" }, "en"],
    before: "A client who had a total hip replacement and has a drainage of 100 mL of serosanguinous fluid.",
    after: "A client who had a total hip replacement whose wound drainage has changed from pink to bright red and is increasing rapidly.",
  }),
  setValue({
    id: "gemini_c9_06",
    path: ["options", { id: "A" }, "zh"],
    before: "一位进行了全髋关节置换术，引流量为 100 毫升血清样血性液体的患者。",
    after: "一位全髋关节置换术后的患者，伤口引流液由淡红色变为鲜红色，且引流量迅速增加。",
  }),
  setValue({
    id: "gemini_c9_06",
    path: ["options", { id: "D" }, "en"],
    before: "A client who had a gastrectomy and has a nasogastric (NG) tube that stopped draining.",
    after: "A client who had a gastrectomy whose NG drainage has stopped despite prescribed suction; the client reports mild nausea without vomiting or abdominal distension.",
  }),
  setValue({
    id: "gemini_c9_06",
    path: ["options", { id: "D" }, "zh"],
    before: "一位进行了胃切除术，鼻胃管 (NG) 停止引流的患者。",
    after: "一位胃切除术后的患者，鼻胃管按医嘱连接负压吸引，但已停止引流。患者诉轻度恶心，无呕吐或腹胀。",
  }),
  setValue({
    id: "gemini_c9_06",
    path: ["options", { id: "C" }, "en"],
    before: "A client who had an appendectomy and has not voided for 6 hours.",
    after: "A client who had an appendectomy who has just voided without difficulty and reports no suprapubic discomfort.",
  }),
  setValue({
    id: "gemini_c9_06",
    path: ["options", { id: "C" }, "zh"],
    before: "一位进行了阑尾切除术，6 小时未排尿的患者。",
    after: "一位阑尾切除术后的患者，刚刚顺利排尿，无耻骨上区不适。",
  }),
  setValue({
    id: "gemini_c9_06",
    path: ["rationale", "correct", "en"],
    before: "Assess for airway, then circulation/bleeding, then potential surgical complications, and finally routine post-op monitoring.",
    after: "Assess possible airway compromise first, then rapidly increasing bloody drainage suggesting active bleeding, followed by possible loss of gastric decompression and finally routine postoperative monitoring. Seek assistance so urgent assessments can proceed concurrently.",
  }),
  setValue({
    id: "gemini_c9_06",
    path: ["rationale", "correct", "zh"],
    before: "评估气道，然后是循环/出血，接着是潜在的手术并发症，最后是常规的手术后监测。",
    after: "首先评估可能的气道受损，其次评估迅速增多、提示活动性出血的血性引流液，然后评估胃肠减压可能失效的情况，最后进行常规术后监测。及时请求支援，以便同时开展紧急评估。",
  }),
  setValue({
    id: "gemini_c9_06",
    path: ["rationale", "byChoice", { refId: "B" }, "en"],
    before: "1st: Thyroidectomy patients are at risk for airway obstruction due to hematoma; throat tightness is an early sign.",
    after: "Increasing throat tightness after thyroidectomy may signal that a neck hematoma is compressing the airway. Assess the airway immediately.",
  }),
  setValue({
    id: "gemini_c9_06",
    path: ["rationale", "byChoice", { refId: "B" }, "zh"],
    before: "第一：甲状腺切除术后的患者有因血肿导致气道阻塞的风险；喉部紧迫感是早期征象。",
    after: "甲状腺切除术后喉咙越来越紧，可能提示颈部血肿正在压迫气道。应立即评估气道。",
  }),
  setValue({
    id: "gemini_c9_06",
    path: ["rationale", "byChoice", { refId: "A" }, "en"],
    before: "2nd: Hip replacement surgery involves potential for significant blood loss; 100 mL is okay but needs assessment.",
    after: "After hip replacement, wound drainage that turns from pink to bright red and rapidly increases in volume suggests active bleeding. Assess circulation urgently.",
  }),
  setValue({
    id: "gemini_c9_06",
    path: ["rationale", "byChoice", { refId: "A" }, "zh"],
    before: "第二：髋关节置换术有大量失血的潜在风险；100 毫升尚可，但需要评估。",
    after: "髋关节置换术后，伤口引流液由淡红色变为鲜红色且引流量迅速增加，提示可能有活动性出血。应紧急评估循环状况。",
  }),
  setValue({
    id: "gemini_c9_06",
    path: ["rationale", "byChoice", { refId: "D" }, "en"],
    before: "3rd: After gastric surgery, a non-patent NG tube can lead to gastric distension and suture line stress.",
    after: "After gastrectomy, mild nausea and loss of NG drainage despite prescribed suction suggest that gastric decompression may have failed. Assess the client, check the external tubing connections, verify that suction is set as prescribed, and notify the surgical team.",
  }),
  setValue({
    id: "gemini_c9_06",
    path: ["rationale", "byChoice", { refId: "D" }, "zh"],
    before: "第三：胃部手术后，不通畅的 NG 管会导致胃扩张和缝合线张力增加。",
    after: "胃切除术后，患者有轻度恶心，鼻胃管虽按医嘱连接负压吸引却停止引流，提示胃肠减压可能失效。应评估患者，检查外部管路连接，确认负压吸引设置符合医嘱，并通知外科团队。",
  }),
  setValue({
    id: "gemini_c9_06",
    path: ["rationale", "byChoice", { refId: "C" }, "en"],
    before: "4th: Urinary retention is common after anesthesia; 6 hours is nearing the limit for intervention (straight cath) but is the lowest priority.",
    after: "The client has voided without difficulty and has no suprapubic discomfort. Routine postoperative monitoring is appropriate.",
  }),
  setValue({
    id: "gemini_c9_06",
    path: ["rationale", "byChoice", { refId: "C" }, "zh"],
    before: "第四：麻醉后常见尿潴留；6 小时接近干预（导尿）的极限，但是最低优先级。",
    after: "患者已顺利排尿，且无耻骨上区不适，继续常规术后监测即可。",
  }),
  setValue({
    id: "gemini_c9_06",
    path: ["testTakingStrategy", "en"],
    before: "Always apply the ABCs. Airway (throat tightness) always comes before circulation (drainage).",
    after: "Compare the signs of instability in each client. In this case, assess the possible airway threat first, then signs of active bleeding, then possible loss of gastric decompression. Normal voiding calls for routine monitoring.",
  }),
  setValue({
    id: "gemini_c9_06",
    path: ["testTakingStrategy", "zh"],
    before: "始终应用 ABC。气道（喉部紧迫感）总是排在循环（引流）之前。",
    after: "比较各项表现提示病情不稳定的程度。本题中，喉咙越来越紧提示气道可能受威胁，最为紧急。其次是活动性出血的征象，再次是胃肠减压可能失效，最后是顺利排尿后的常规监测。",
  }),
  removeArrayItem({
    id: "gemini_c9_06",
    path: ["glossary"],
    match: { index: 1 },
    before: { termEn: "serosanguinous", termZh: "血清血性的", defZh: "含有血清和血液的，通常呈粉红色" },
    reason: "The revised options and feedback no longer use this term.",
  }),

  // B1 · Match the prescribed 60-minute duration.
  replaceText({
    id: "gemini_ppt_ngn_2026_06_22_q6",
    path: ["stem", "zh"],
    before: "要求输注时间超过 60 分钟的医嘱",
    after: "要求输注时间为 60 分钟的医嘱",
  }),

  // B2 · Translate the bolus in the distractor as rapid infusion.
  replaceText({
    id: "gemini_d9_01",
    path: ["options", { id: "A" }, "zh"],
    before: "给予 500 毫升 0.45% 生理盐水冲洗。",
    after: "快速输注 500 毫升 0.45% 生理盐水。",
  }),

  // B4 · Align the duration with the rationale.
  replaceText({
    id: "fhr_gemini_smoke_2026_06_13_05",
    path: ["testTakingStrategy", "en"],
    before: "a deceleration lasting more than 2 minutes is prolonged",
    after: "a deceleration lasting 2 minutes or longer (but less than 10 minutes) is prolonged",
  }),
  replaceText({
    id: "fhr_gemini_smoke_2026_06_13_05",
    path: ["testTakingStrategy", "zh"],
    before: "持续超过2分钟的减速属于延长减速",
    after: "持续 2 分钟或以上（但少于 10 分钟）的减速属于延长减速",
  }),

  // B6 · Identify the infant as the one swallowing. Leave the latch key untouched.
  replaceText({
    id: "gemini_p9_mc_04",
    path: ["options", { id: "A" }, "zh"],
    before: "护士在吞咽时听到“咔哒”声。",
    after: "护士听到婴儿吞咽时发出“咔哒”声。",
  }),

  // B7 · Qualify reversibility.
  replaceText({
    id: "gemini_jun05_a_matrix_delirium_22",
    path: ["testTakingStrategy", "en"],
    before: "Delirium is acute, fluctuating, and reversible.",
    after: "Delirium is acute, fluctuating, and often reversible.",
  }),
  replaceText({
    id: "gemini_jun05_a_matrix_delirium_22",
    path: ["testTakingStrategy", "zh"],
    before: "谵妄是急性的、波动的、可逆的。",
    after: "谵妄是急性的、波动的、通常可逆的。",
  }),

  // B8 · Include additional anticipated exposures.
  replaceText({
    id: "gemini_jun05_a_sata_airborne_precautions_03",
    path: ["rationale", "byChoice", { refId: "D" }, "en"],
    before: "(only if contact with blood or body fluids is anticipated)",
    after: "(when contact with blood, body fluids, mucous membranes, nonintact skin or contaminated equipment is anticipated)",
  }),
  replaceText({
    id: "gemini_jun05_a_sata_airborne_precautions_03",
    path: ["rationale", "byChoice", { refId: "D" }, "zh"],
    before: "（仅在预期接触血液或体液时）",
    after: "（预期接触血液、体液、黏膜、破损皮肤或污染设备时）",
  }),

  // B9 · Hold this dose.
  replaceText({
    id: "gen_rrp_batch1_01",
    path: ["rationale", "byChoice", { refId: "B" }, "zh"],
    before: "应停药而非给药",
    after: "应暂缓本次给药，而非按时给药",
  }),

  // B11 · Specify supervision during the post-meal interval.
  replaceText({
    id: "gemini_d4_06",
    path: ["options", { id: "D" }, "en"],
    before: "Accompany the client to the bathroom for 1 hour after meals.",
    after: "Supervise the client's bathroom use for 1 hour after meals.",
  }),
];

const gpt: PatchOp[] = [
  // B3 · Include the node size boundary.
  replaceText({
    id: "gpt_format13_kawasaki_highlight",
    path: ["rationale", "correct", "en"],
    before: "below the greater-than-1.5-cm feature boundary",
    after: "below the 1.5-cm-or-larger feature boundary",
  }),
  replaceText({
    id: "gpt_format13_kawasaki_highlight",
    path: ["rationale", "correct", "zh"],
    before: "低于“大于 1.5 cm”的特征界限",
    after: "低于“≥1.5 cm”的特征界限",
  }),
  replaceText({
    id: "gpt_format13_kawasaki_highlight",
    path: ["rationale", "byChoice", { refId: "s5" }, "en"],
    before: "does not meet the cited greater-than-1.5-cm feature",
    after: "does not meet the cited 1.5-cm-or-larger feature",
  }),
  replaceText({
    id: "gpt_format13_kawasaki_highlight",
    path: ["rationale", "byChoice", { refId: "s5" }, "zh"],
    before: "未达到题目采用的大于 1.5 cm 的特征界限",
    after: "未达到题目采用的≥1.5 cm 的特征界限",
  }),

  // B10 · Clarify the prescriber role in the action and its feedback.
  replaceText({
    id: "gpt_format7c_exercise_hypoglycemia_bowtie",
    path: ["rationale", "correct", "zh"],
    before: "糖尿病开立者",
    after: "负责糖尿病用药的医务人员",
  }),
  replaceText({
    id: "gpt_format7c_exercise_hypoglycemia_bowtie",
    path: ["bowtie", "actions", "tokens", { id: "act_team_plan" }, "zh"],
    before: "糖尿病开立者",
    after: "负责糖尿病用药的医务人员",
  }),
  replaceText({
    id: "gpt_format7c_exercise_hypoglycemia_bowtie",
    path: ["rationale", "byChoice", { refId: "act_team_plan" }, "zh"],
    before: "开立者/教育团队",
    after: "负责用药的医务人员/教育团队",
  }),
];

const visual: PatchOp[] = [
  // B5 · Distinguish indication from contraindication and describe transcutaneous pacing.
  replaceText({
    id: "ekg_b1_mc_02",
    path: ["rationale", "byChoice", { refId: "C" }, "en"],
    before: "It is contraindicated and unnecessary for an asymptomatic client.",
    after: "It is not indicated for an asymptomatic client.",
  }),
  replaceText({
    id: "ekg_b1_mc_02",
    path: ["rationale", "byChoice", { refId: "C" }, "zh"],
    before: "对于无症状患者，该药物是禁忌且不必要的。",
    after: "对于无症状患者，无使用该药物的指征。",
  }),
  replaceText({
    id: "ekg_b1_mc_02",
    path: ["rationale", "byChoice", { refId: "A" }, "en"],
    before: "Transcutaneous pacing is an invasive intervention reserved for severe, symptomatic, drug-resistant bradycardia.",
    after: "Transcutaneous pacing is a noninvasive but uncomfortable intervention used for unstable symptomatic bradycardia, such as when atropine is ineffective.",
  }),
  replaceText({
    id: "ekg_b1_mc_02",
    path: ["rationale", "byChoice", { refId: "A" }, "zh"],
    before: "经皮起搏是一种侵入性干预措施，保留给严重的、有症状的、药物治疗无效的心动过缓。",
    after: "经皮起搏是一种无创但会引起不适的干预措施，用于不稳定的有症状心动过缓，例如阿托品无效时。",
  }),
];

// Neon returned B8 at 3ae2102850066ebd67d889dd7776383a54638116. The default replay
// applies these two corrections after the original s03 substitutions, before writing.
const b8Return: PatchOp[] = [
  setValue({
    id: "gemini_jun05_a_sata_airborne_precautions_03",
    path: ["rationale", "byChoice", { refId: "D" }, "en"],
    before: "Gown and gloves are part of contact precautions. Standard precautions dictate when to use them for airborne isolated patients (when contact with blood, body fluids, mucous membranes, nonintact skin or contaminated equipment is anticipated). They are not routine requirements for airborne precautions alone.",
    after: "Airborne Precautions alone do not routinely require a gown and gloves. Under Standard Precautions, wear gloves when contact with blood, other potentially infectious material, mucous membranes, nonintact or potentially contaminated skin, or contaminated equipment is reasonably anticipated. Wear a gown when the task could expose skin or soil clothing through contact with blood, body fluids, secretions, or excretions.",
    note: "Separate glove and gown indications per CDC Core Practices §5d.",
  }),
  setValue({
    id: "gemini_jun05_a_sata_airborne_precautions_03",
    path: ["rationale", "byChoice", { refId: "D" }, "zh"],
    before: "隔离衣和手套是接触预防措施的一部分。标准预防措施规定了何时对空气隔离患者使用它们（预期接触血液、体液、黏膜、破损皮肤或污染设备时）。它们不是仅针对空气传播预防措施的常规要求。",
    after: "仅实施空气传播预防措施时，并非必须常规穿隔离衣和戴手套。按照标准预防措施，合理预期会接触血液、其他可能具有传染性的物质、黏膜、破损或可能受污染的皮肤，或受污染的设备时，应戴手套。操作可能使皮肤接触血液、体液、分泌物或排泄物，或使衣物受到这些物质污染时，应穿隔离衣。",
    note: "Separate glove and gown indications per CDC Core Practices §5d.",
  }),
];

const patches = new Map([
  [resolve("banks/gemini-canonical.json"), [...gemini, ...b8Return]],
  [resolve("banks/gpt-canonical.json"), gpt],
  [resolve("banks/visual-canonical.json"), visual],
]);

const args = process.argv.slice(2);
const flag = (name: string) => args.includes(name) ? args[args.indexOf(name) + 1] : undefined;
const input = resolve(flag("--in") ?? "");
const ops = patches.get(input);
if (!ops || resolve(flag("--out") ?? "") !== input || flag("--reason") !== "MAINT-2026-12-17-FB01-W8") {
  throw new Error("Expected an in-place FB01 W8 bank patch with reason MAINT-2026-12-17-FB01-W8.");
}
if (args.includes("--b8-return-only")) {
  if (input !== resolve("banks/gemini-canonical.json")) {
    throw new Error("The B8 return applies only to the reviewed Gemini bank.");
  }
  runPatch(b8Return);
} else {
  runPatch(ops);
}
