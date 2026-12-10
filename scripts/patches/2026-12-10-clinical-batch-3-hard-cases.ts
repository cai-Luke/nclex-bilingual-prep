import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "cs_ngn_004_blood",
    path: ["caseStudy", "questions", {"id": "q4_5"}, "stem"],
    before: {"en": "Which lab result would confirm an acute hemolytic reaction?", "zh": "哪项实验室检查结果可以证实急性溶血反应？"},
    after: {"en": "Which laboratory result supports an immune (antibody-mediated) cause of this suspected hemolytic transfusion reaction?", "zh": "哪项实验室检查结果支持此次疑似溶血性输血反应由免疫（抗体介导）引起？"},
    note: "P4 clinical finding: 'confirm an acute hemolytic reaction' overstated a single DAT. The key (B, positive DAT) is kept; the stem now asks what the DAT actually shows.",
  }),
  setValue({
    id: "cs_ngn_004_blood",
    path: ["caseStudy", "questions", {"id": "q4_5"}, "rationale", "correct"],
    before: {"en": "A positive Direct Coombs test indicates antibodies are attached to the RBCs.", "zh": "直接库姆斯试验阳性表明抗体附着在红细胞上。"},
    after: {"en": "A positive direct antiglobulin (Coombs) test shows antibody or complement attached to the client's red cells, which supports an immune-mediated reaction. It does not by itself prove hemolysis or its timing; hemolysis is shown by findings such as hemoglobinuria, a falling hemoglobin, rising bilirubin and LDH, and low haptoglobin. A negative result also does not rule the reaction out, because incompatible cells may already have been destroyed.", "zh": "直接抗球蛋白（Coombs）试验阳性说明患者红细胞上附着了抗体或补体，支持免疫介导的反应。它本身不能证明溶血或溶血发生的时间；溶血要依据血红蛋白尿、血红蛋白下降、胆红素和 LDH 升高以及结合珠蛋白降低等结果来判断。结果阴性也不能排除该反应，因为不相容的红细胞可能已被破坏。"},
    note: "Explain DAT scope (Canadian Blood Services, transfusion reactions chapter).",
  }),
  setValue({
    id: "case_ami_01",
    path: ["stem"],
    before: {"en": "Review the clinical data and manage the unfolding complications of AMI.", "zh": "查看临床数据并处理急性心肌梗死（AMI）的展开式并发症。"},
    after: {"en": "Review the clinical data and answer questions about the care of a client with acute myocardial infarction (AMI).", "zh": "查看临床数据，并回答有关急性心肌梗死（AMI）患者护理的问题。"},
    note: "P4 mechanical finding: the parent stem promised 'unfolding complications' but P4/P5 are standalone baseline items. P5 is answerable as written, so the framing is narrowed instead of P5 being rewritten.",
  }),
  setValue({
    id: "case_ami_01",
    path: ["caseStudy", "questions", {"id": "case_ami_01_q4"}, "stem"],
    before: {"en": "The client underwent percutaneous coronary intervention (PCI) via the femoral artery. Place the post-procedure nursing actions in order of priority.", "zh": "患者接受了经股动脉经皮冠状动脉干预（PCI）。按优先顺序排列术后护理操作。"},
    after: {"en": "The client had percutaneous coronary intervention (PCI) through the femoral artery, with manual compression for hemostasis, and has returned to the unit. Place the nurse's actions in the order they should occur.", "zh": "患者经股动脉接受了经皮冠状动脉介入治疗（PCI），采用人工压迫止血，现已返回病房。将护士的措施按应进行的先后顺序排列。"},
    note: "P4 grader finding, adjudicated: the old four actions (vital signs, site/pulses, ECG, leg straight) all start on arrival and continue together, so no single priority order was defensible. Bounded redesign: a time-sequenced recovery with one defensible order. IDs and key [D,A,C,B] kept.",
  }),
  setValue({
    id: "case_ami_01",
    path: ["caseStudy", "questions", {"id": "case_ami_01_q4"}, "options", {"id": "D"}],
    before: {"id": "D", "en": "Assess vital signs every 15 minutes", "zh": "每 15 分钟评估一次生命体征"},
    after: {"id": "D", "en": "Keep the client on bedrest with the affected leg straight for the prescribed period.", "zh": "在规定时间内保持患者卧床，患肢伸直。"},
    note: "Redesigned step.",
  }),
  setValue({
    id: "case_ami_01",
    path: ["caseStudy", "questions", {"id": "case_ami_01_q4"}, "options", {"id": "A"}],
    before: {"id": "A", "en": "Check pedal pulses and site for bleeding", "zh": "检查足背动脉搏动和伤口出血情况"},
    after: {"id": "A", "en": "At the end of the bedrest period, check the puncture site and distal pulses.", "zh": "卧床期结束时，检查穿刺部位和远端动脉搏动。"},
    note: "Redesigned step.",
  }),
  setValue({
    id: "case_ami_01",
    path: ["caseStudy", "questions", {"id": "case_ami_01_q4"}, "options", {"id": "C"}],
    before: {"id": "C", "en": "Monitor continuous ECG for rhythm changes", "zh": "持续监测心电图以观察心律变化"},
    after: {"id": "C", "en": "Raise the head of the bed gradually and have the client sit at the bedside.", "zh": "逐步抬高床头，并让患者在床边坐起。"},
    note: "Redesigned step.",
  }),
  setValue({
    id: "case_ami_01",
    path: ["caseStudy", "questions", {"id": "case_ami_01_q4"}, "options", {"id": "B"}],
    before: {"id": "B", "en": "Ensure bedrest with affected leg straight", "zh": "确保卧床，患肢伸直"},
    after: {"id": "B", "en": "Assist with the first walk, then recheck the puncture site for bleeding or hematoma.", "zh": "协助患者首次下床行走，然后复查穿刺部位有无出血或血肿。"},
    note: "Redesigned step.",
  }),
  setValue({
    id: "case_ami_01",
    path: ["caseStudy", "questions", {"id": "case_ami_01_q4"}, "rationale"],
    before: {"correct": {"en": "Vital signs are first, followed by site assessment (risk of hematoma), ECG monitoring, and positioning.", "zh": "生命体征排在第一位，其次是伤口评估（血肿风险）、心电图监测和体位。"}, "byChoice": [{"refId": "A", "en": "Checking the femoral puncture site for bleeding and hematoma is the second priority to detect early vascular complications.", "zh": "检查股动脉穿刺部位是否有出血和血肿是第二优先事项，以发现早期血管并发症。"}, {"refId": "B", "en": "Ensuring bedrest with the affected leg straight prevents bleeding from the arterial puncture site; it is a critical positioning requirement but comes after initial assessment and monitoring.", "zh": "确保患肢伸直卧床可以防止动脉穿刺处出血；这是一项关键的体位要求，但排在初始评估和监测之后。"}, {"refId": "C", "en": "Monitoring the continuous ECG for rhythm changes helps detect reperfusion arrhythmias or acute re-occlusion, which is a key ongoing safety action.", "zh": "持续监测心电图的心律变化有助于发现再灌注心律失常或急性再闭塞，这是一项关键的持续安全措施。"}, {"refId": "D", "en": "Assessing vital signs is the first priority post-procedure to evaluate hemodynamic stability and detect immediate shock or hemorrhage.", "zh": "术后评估生命体征是第一优先事项，以评估血流动力学稳定性并发现即刻的休克或出血。"}]},
    after: {"correct": {"en": "After femoral PCI with manual compression, hemostasis depends on a period of bedrest with the leg straight. When that period ends, the nurse confirms the site is dry and distal pulses are intact before activity starts, then raises the head of the bed gradually and sits the client up before the first walk. The site is rechecked after walking because activity can restart bleeding. Vital-sign, site and pulse checks continue throughout.", "zh": "经股动脉 PCI 并人工压迫止血后，止血依赖于一段时间的卧床并保持患肢伸直。卧床期结束时，护士先确认穿刺部位无渗血、远端搏动良好，再开始活动；随后逐步抬高床头，让患者先坐起，再首次下床行走。行走后要复查穿刺部位，因为活动可能再次引起出血。生命体征、穿刺部位和脉搏的检查在整个过程中持续进行。"}, "byChoice": [{"refId": "D", "en": "First. Bedrest with the leg straight lets the arterial puncture seal after manual compression.", "zh": "第一步。卧床并保持患肢伸直，可让人工压迫后的动脉穿刺处闭合。"}, {"refId": "A", "en": "Second. A dry site and intact distal pulses at the end of bedrest show it is safe to begin changing position.", "zh": "第二步。卧床期结束时穿刺部位无渗血、远端搏动良好，说明可以开始改变体位。"}, {"refId": "C", "en": "Third. Sitting up gradually comes before walking and lets the nurse watch for dizziness or new bleeding.", "zh": "第三步。在行走之前逐步坐起，便于护士观察头晕或新的出血。"}, {"refId": "B", "en": "Last. The first walk is the greatest strain on the new seal, so the site is rechecked afterward.", "zh": "最后一步。首次行走对刚闭合的穿刺处压力最大，因此行走后要复查穿刺部位。"}]},
    note: "Rationale for the redesigned sequence (ACC post-PCI order set; AACN Procedure Manual femoral sheath removal chapter).",
  }),
  setValue({
    id: "case_ami_01",
    path: ["caseStudy", "questions", {"id": "case_ami_01_q4"}, "testTakingStrategy"],
    before: {"en": "Prioritize assessment of hemodynamic stability immediately post-op.", "zh": "优先评估术后即刻的血流动力学稳定性。"},
    after: {"en": "For activity after femoral access, think in steps: let the puncture seal, check it, then increase activity gradually and recheck.", "zh": "股动脉穿刺后的活动要分步骤考虑：先让穿刺处闭合，再检查，然后逐步增加活动并复查。"},
    note: "Old strategy pointed to the removed 'vital signs first' construct.",
  }),
]);
