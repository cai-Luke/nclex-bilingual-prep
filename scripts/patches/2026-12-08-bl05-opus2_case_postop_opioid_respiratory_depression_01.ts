/**
 * BL-05 U086 (R3 X2C-27 + case stage gating, stage authoring), banks/hard-cases-canonical.json.
 * Form cue: P1 row r4 zh kept "Jackson-Pratt" while the three c1-keyed rows were Han-only; now the standard
 * abbreviation "JP引流管" (all rows now carry only short abbreviations such as POSS, SpO2, mm, JP).
 * Stage gating: gates become [stage_0830, stage_0830, stage_0838, stage_0838, stage_0855, stage_0855] (all were
 * baseline). stage_0838 keeps its findings but no longer narrates the P2 bedside actions, "no additional opioids"
 * (P2), or RRT activation / provider notification (P3 key). stage_0855 keeps the 0855 findings but no longer
 * narrates the RRT arrival (P3), naloxone route/dose/repeat and arousal response (P4 keys), morphine discontinued
 * and multimodal analgesia (P6 key) or naloxone wearing off before morphine (P5 key). Stage/exhibit titles that
 * summarised those actions are neutralised. P5 stem (names 0855) drops "two small IV" (P4 keys). Sibling: the
 * case summary sentence listing the case's keyed judgments (always visible before Submit) is neutralised.
 *
 * Run: npx tsx scripts/patches/2026-12-08-bl05-opus2_case_postop_opioid_respiratory_depression_01.ts \
 *   --in banks/hard-cases-canonical.json --out banks/hard-cases-canonical.json --allow-canonical --reason "BL-05 zh form cue + case stage gating"
 */
import { runPatch, setValue } from "../patch-raw";

const id = "opus2_case_postop_opioid_respiratory_depression_01";

runPatch([
  setValue({
    id,
    path: ["caseStudy","questions",{"id":"opus2_case_postop_opioid_respiratory_depression_01_q1"},"matrix","rows",{"id":"r4"},"zh"],
    before: "腹部敷料干燥，Jackson-Pratt引流量无明显增加",
    after: "腹部敷料干燥，JP引流管引流量无明显增加",
    note: "form cue: standard abbreviation JP",
  }),
  setValue({
    id,
    path: ["caseStudy","summary","en"],
    before: "A postoperative client with obstructive sleep apnea becomes difficult to arouse after repeated IV morphine doses. The nurse must recognize opioid-related respiratory compromise, intervene at the bedside, escalate appropriately, anticipate titrated naloxone, and monitor for recurrent sedation.",
    after: "A postoperative client with obstructive sleep apnea becomes difficult to arouse after repeated IV morphine doses. The nurse assesses and manages the client's changing condition through the morning.",
    note: "sibling: summary listed P1-P5 keys before Submit",
  }),
  setValue({
    id,
    path: ["caseStudy","summary","zh"],
    before: "一名有阻塞性睡眠呼吸暂停病史的术后患者在多次接受静脉吗啡后变得难以唤醒。护士需要识别阿片类药物相关的呼吸受损，立即采取床旁干预，适当升级处理，预期按规程小剂量滴定纳洛酮，并监测再次镇静。",
    after: "一名有阻塞性睡眠呼吸暂停病史的术后患者在多次接受静脉吗啡后变得难以唤醒。护士需要在上午持续评估并处理患者不断变化的病情。",
    note: "zh parity",
  }),
  setValue({
    id,
    path: ["caseStudy","stages",{"id":"stage_0838"},"exhibits",{"id":"stage_0838_findings"},"title","en"],
    before: "Respiratory status after stimulation, positioning, and oxygen",
    after: "Respiratory status at 0838",
    note: "title summarised P2 keyed actions",
  }),
  setValue({
    id,
    path: ["caseStudy","stages",{"id":"stage_0838"},"exhibits",{"id":"stage_0838_findings"},"title","zh"],
    before: "刺激、体位调整和给氧后的呼吸状态",
    after: "0838时呼吸状态",
    note: "zh parity",
  }),
  setValue({
    id,
    path: ["caseStudy","stages",{"id":"stage_0838"},"exhibits",{"id":"stage_0838_findings"},"content","en"],
    before: "The nurse has elevated the head of bed to 30 degrees, applied oxygen by nasal cannula at 2 L/min, and continued verbal and tactile stimulation while staying with the client. The client remains minimally responsive, opens eyes only to repeated loud commands, and does not follow instructions to take a deep breath.\n\nVital signs: HR 62/min, BP 108/66 mm Hg, RR 7/min, SpO2 91% on 2 L/min nasal cannula. POSS remains 3. Respiratory effort is labored with audible snoring respirations and intermittent 6- to 8-second apneic pauses. No additional opioids have been given. The rapid response team has been activated, and the on-call provider has been notified. Naloxone 0.4 mg/mL is available on the unit.",
    after: "The client remains minimally responsive, opens eyes only to repeated loud commands, and does not follow instructions to take a deep breath.\n\nVital signs: HR 62/min, BP 108/66 mm Hg, RR 7/min, SpO2 91% on 2 L/min nasal cannula. POSS remains 3. Respiratory effort is labored with audible snoring respirations and intermittent 6- to 8-second apneic pauses. Naloxone 0.4 mg/mL is available on the unit.",
    note: "remove narrated P2 actions and P3 key (RRT activated, provider notified)",
  }),
  setValue({
    id,
    path: ["caseStudy","stages",{"id":"stage_0838"},"exhibits",{"id":"stage_0838_findings"},"content","zh"],
    before: "护士已将床头抬高至30度，经鼻导管给予氧气2 L/分，并在床旁持续进行语言和触觉刺激。患者仍反应极少，仅在反复大声指令下睁眼，不能按指令深呼吸。\n\n生命体征：心率62次/分，血压108/66 mm Hg，呼吸7次/分，经鼻导管2 L/分吸氧时SpO2 91%。POSS仍为3分。呼吸费力，可听到鼾样呼吸，并间歇出现6至8秒呼吸暂停。未再给予其他阿片类药物。快速反应团队已启动，值班医务人员已通知。病区可取得纳洛酮0.4 mg/mL。",
    after: "患者仍反应极少，仅在反复大声指令下睁眼，不能按指令深呼吸。\n\n生命体征：心率62次/分，血压108/66 mm Hg，呼吸7次/分，经鼻导管2 L/分吸氧时SpO2 91%。POSS仍为3分。呼吸费力，可听到鼾样呼吸，并间歇出现6至8秒呼吸暂停。病区可取得纳洛酮0.4 mg/mL。",
    note: "zh parity",
  }),
  setValue({
    id,
    path: ["caseStudy","stages",{"id":"stage_0855"},"title","en"],
    before: "0855 update: after titrated naloxone and rapid response intervention",
    after: "0855 update: after naloxone administration",
    note: "title said 'titrated' (P4 key) and RRT intervention (P3 key)",
  }),
  setValue({
    id,
    path: ["caseStudy","stages",{"id":"stage_0855"},"title","zh"],
    before: "0855更新：小剂量滴定纳洛酮和快速反应干预后",
    after: "0855更新：给予纳洛酮后",
    note: "zh parity",
  }),
  setValue({
    id,
    path: ["caseStudy","stages",{"id":"stage_0855"},"exhibits",{"id":"stage_0855_findings"},"title","en"],
    before: "Response and ongoing plan",
    after: "Reassessment at 0855",
    note: "'ongoing plan' title no longer fits",
  }),
  setValue({
    id,
    path: ["caseStudy","stages",{"id":"stage_0855"},"exhibits",{"id":"stage_0855_findings"},"title","zh"],
    before: "反应与后续计划",
    after: "0855再评估",
    note: "zh parity",
  }),
  setValue({
    id,
    path: ["caseStudy","stages",{"id":"stage_0855"},"exhibits",{"id":"stage_0855_findings"},"content","en"],
    before: "Rapid response team arrived at 0842. Naloxone 0.04 mg IV was administered at 0843 per protocol/order, with a second 0.04 mg IV dose at 0846 for partial response. By 0850, the client opens eyes spontaneously, follows commands, and takes deeper breaths when prompted.\n\n0855 vital signs: HR 78/min, BP 126/78 mm Hg, RR 14/min, SpO2 94% on 2 L/min nasal cannula. Pupils 3 mm bilaterally. POSS: 2, slightly drowsy and easy to arouse. The client reports incisional pain 7/10 and asks, \"Can I get something for this pain?\" The morphine order has been discontinued. The surgical team is considering multimodal analgesia alternatives. The team notes that naloxone may wear off before the previously administered morphine effect is fully resolved.",
    after: "Naloxone was administered per protocol/order beginning at 0843.\n\n0855 vital signs: HR 78/min, BP 126/78 mm Hg, RR 14/min, SpO2 94% on 2 L/min nasal cannula. Pupils 3 mm bilaterally. POSS: 2, slightly drowsy and easy to arouse. The client reports incisional pain 7/10 and asks, \"Can I get something for this pain?\"",
    note: "remove P3 (RRT), P4 (IV, small repeated, titrated to arousal/ventilation), P6 (morphine stopped, multimodal) and P5 (naloxone wears off) narration; keep 0855 findings",
  }),
  setValue({
    id,
    path: ["caseStudy","stages",{"id":"stage_0855"},"exhibits",{"id":"stage_0855_findings"},"content","zh"],
    before: "快速反应团队于0842到达。按规程/医嘱于0843给予纳洛酮0.04 mg静脉注射；因反应部分，于0846再次给予0.04 mg静脉注射。到0850，患者可自主睁眼，能听从指令，并在提示下加深呼吸。\n\n0855生命体征：心率78次/分，血压126/78 mm Hg，呼吸14次/分，经鼻导管2 L/分吸氧时SpO2 94%。双侧瞳孔3 mm。POSS：2分，轻度嗜睡但容易唤醒。患者报告切口疼痛7/10，并问：“能不能给我止痛药？”吗啡医嘱已停用。外科团队正在考虑多模式镇痛方案。团队指出，纳洛酮作用可能在此前给予的吗啡效应完全消退前减弱。",
    after: "已按规程/医嘱自0843开始给予纳洛酮。\n\n0855生命体征：心率78次/分，血压126/78 mm Hg，呼吸14次/分，经鼻导管2 L/分吸氧时SpO2 94%。双侧瞳孔3 mm。POSS：2分，轻度嗜睡但容易唤醒。患者报告切口疼痛7/10，并问：“能不能给我止痛药？”",
    note: "zh parity",
  }),
  setValue({
    id,
    path: ["caseStudy","questions",{"id":"opus2_case_postop_opioid_respiratory_depression_01_q5"},"stem","en"],
    before: "At 0855, the client is awake enough to follow commands after two small IV naloxone doses but reports incisional pain 7/10. What is the nurse's priority concern for the next period of care?",
    after: "At 0855, after naloxone administration, the client is awake enough to follow commands but reports incisional pain 7/10. What is the nurse's priority concern for the next period of care?",
    note: "stem names stage 0855; drop P4 keys (IV, small repeated)",
  }),
  setValue({
    id,
    path: ["caseStudy","questions",{"id":"opus2_case_postop_opioid_respiratory_depression_01_q5"},"stem","zh"],
    before: "0855时，患者在两次小剂量静脉纳洛酮后已能清醒到听从指令，但报告切口疼痛7/10。护士接下来护理阶段的优先关注点是什么？",
    after: "0855时，给予纳洛酮后，患者已能清醒到听从指令，但报告切口疼痛7/10。护士接下来护理阶段的优先关注点是什么？",
    note: "zh parity",
  }),
  setValue({
    id,
    path: ["caseStudy","questions",{"id":"opus2_case_postop_opioid_respiratory_depression_01_q1"},"answerableAfterStageId"],
    before: {"kind":"baseline"},
    after: "stage_0830",
    note: "P1: 'At 0830'",
  }),
  setValue({
    id,
    path: ["caseStudy","questions",{"id":"opus2_case_postop_opioid_respiratory_depression_01_q2"},"answerableAfterStageId"],
    before: {"kind":"baseline"},
    after: "stage_0830",
    note: "P2: 'At 0830'",
  }),
  setValue({
    id,
    path: ["caseStudy","questions",{"id":"opus2_case_postop_opioid_respiratory_depression_01_q3"},"answerableAfterStageId"],
    before: {"kind":"baseline"},
    after: "stage_0838",
    note: "P3: 'At 0838'",
  }),
  setValue({
    id,
    path: ["caseStudy","questions",{"id":"opus2_case_postop_opioid_respiratory_depression_01_q4"},"answerableAfterStageId"],
    before: {"kind":"baseline"},
    after: "stage_0838",
    note: "P4: naloxone anticipation follows the 0838 escalation (naloxone availability)",
  }),
  setValue({
    id,
    path: ["caseStudy","questions",{"id":"opus2_case_postop_opioid_respiratory_depression_01_q5"},"answerableAfterStageId"],
    before: {"kind":"baseline"},
    after: "stage_0855",
    note: "P5: 'At 0855'",
  }),
  setValue({
    id,
    path: ["caseStudy","questions",{"id":"opus2_case_postop_opioid_respiratory_depression_01_q6"},"answerableAfterStageId"],
    before: {"kind":"baseline"},
    after: "stage_0855",
    note: "P6: handoff after the 0855 reassessment",
  }),
]);
