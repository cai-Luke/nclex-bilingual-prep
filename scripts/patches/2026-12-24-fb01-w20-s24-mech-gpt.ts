// MAINT-2026-12-24-FB01-W20-S24-MECH · s24 mechanical (gpt-canonical)
// Preconditions from 49e3d10beb5b77719345be1f41ca416fc0590583
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gpt_u6_matrix_cloze_2026_06_09_matrix_shift_report_priority_14",
    path: ["stem", "en"],
    before: "The nurse receives shift report for four clients. For each finding, select whether the nurse should assess the client immediately or whether the finding can be addressed after immediate priorities.",
    after: "The nurse receives shift report for five clients. For each finding, select whether the nurse should assess the client immediately or whether the finding can be addressed after immediate priorities.",
    note: "s24 Q30: stem said four clients; the matrix lists five. Keys unchanged.",
  }),
  setValue({
    id: "gpt_u6_matrix_cloze_2026_06_09_matrix_shift_report_priority_14",
    path: ["stem", "zh"],
    before: "护士接班时收到四名患者的交班信息。请判断每项发现是需要立即评估，还是可在处理紧急优先事项后再处理。",
    after: "护士接班时收到五名患者的交班信息。请判断每项发现是需要立即评估，还是可在处理紧急优先事项后再处理。",
    note: "s24 Q30: stem said four clients; the matrix lists five. Keys unchanged.",
  }),
  setValue({
    id: "gpt_case_overdue_preventive_screening_01_bowtie",
    path: ["stem", "en"],
    before: "Maria is at the Stage 3 follow-up visit after fear, cost, scheduling, and caregiver barriers have been addressed. Influenza vaccine and the first recombinant zoster vaccine dose have been given. Colonoscopy is scheduled with plan-specific coverage reviewed by the financial counselor, Pap/HPV co-testing is scheduled with the colonoscopy-prep teaching visit, and teach-back has revealed that Maria would wait to report new symptoms before the colonoscopy. Complete the bow-tie diagram.",
    after: "Maria is at a follow-up visit after fear, cost, scheduling, and caregiver barriers have been addressed. Influenza vaccine and the first recombinant zoster vaccine dose have been given. Colonoscopy is scheduled with plan-specific coverage reviewed by the financial counselor, Pap/HPV co-testing is scheduled with the colonoscopy-prep teaching visit, and teach-back has revealed that Maria would wait to report new symptoms before the colonoscopy. Complete the bow-tie diagram.",
    note: "s24 Q52: remove case-derived residue from a standalone bowtie (Stage 3 references; vital signs and labs never given). Keys and token IDs unchanged.",
  }),
  setValue({
    id: "gpt_case_overdue_preventive_screening_01_bowtie",
    path: ["stem", "zh"],
    before: "在第 3 阶段的随访中，玛丽亚（Maria）先前在恐惧、费用、时间安排和照护责任方面的障碍已得到处理。她已接种流感疫苗和第一剂重组带状疱疹疫苗。结肠镜检查已预约，财务顾问已核对其保险计划的具体保障范围。宫颈细胞学与 HPV 联合检测已安排在结肠镜检查准备宣教的同次就诊。请玛丽亚用自己的话复述时，她表示如果在结肠镜检查前出现新症状，她会等一等再报告。请完成弓形题。",
    after: "在本次随访中，玛丽亚（Maria）先前在恐惧、费用、时间安排和照护责任方面的障碍已得到处理。她已接种流感疫苗和第一剂重组带状疱疹疫苗。结肠镜检查已预约，财务顾问已核对其保险计划的具体保障范围。宫颈细胞学与 HPV 联合检测已安排在结肠镜检查准备宣教的同次就诊。请玛丽亚用自己的话复述时，她表示如果在结肠镜检查前出现新症状，她会等一等再报告。请完成弓形题。",
    note: "s24 Q52: remove case-derived residue from a standalone bowtie (Stage 3 references; vital signs and labs never given). Keys and token IDs unchanged.",
  }),
  setValue({
    id: "gpt_case_overdue_preventive_screening_01_bowtie",
    path: ["bowtie", "actions", "tokens", 3, "en"],
    before: "Accept the Stage 3 teach-back as complete because the colonoscopy purpose was explained correctly",
    after: "Accept today's teach-back as complete because the colonoscopy purpose was explained correctly",
    note: "s24 Q52: remove case-derived residue from a standalone bowtie (Stage 3 references; vital signs and labs never given). Keys and token IDs unchanged.",
  }),
  setValue({
    id: "gpt_case_overdue_preventive_screening_01_bowtie",
    path: ["bowtie", "actions", "tokens", 3, "zh"],
    before: "因其能正确说明结肠镜目的，就认为阶段 3 回授已完整",
    after: "因其能正确说明结肠镜目的，就认为本次回授已完整",
    note: "s24 Q52: remove case-derived residue from a standalone bowtie (Stage 3 references; vital signs and labs never given). Keys and token IDs unchanged.",
  }),
  setValue({
    id: "gpt_case_overdue_preventive_screening_01_bowtie",
    path: ["rationale", "byChoice", {"refId": "bt_c3"}, "en"],
    before: "Her vital signs and labs do not show an acute condition requiring immediate medication; lifestyle counseling is planned, but it is not the central problem.",
    after: "Nothing in this visit describes an acute condition requiring immediate medication; lifestyle counseling may be appropriate, but it is not the central problem.",
    note: "s24 Q52: remove case-derived residue from a standalone bowtie (Stage 3 references; vital signs and labs never given). Keys and token IDs unchanged.",
  }),
  setValue({
    id: "gpt_case_overdue_preventive_screening_01_bowtie",
    path: ["rationale", "byChoice", {"refId": "bt_c3"}, "zh"],
    before: "她的生命体征和化验不显示需要立即用药的急性状况；可进行生活方式指导，但这不是核心问题。",
    after: "本次就诊未描述任何需要立即用药的急性状况；可进行生活方式指导，但这不是核心问题。",
    note: "s24 Q52: remove case-derived residue from a standalone bowtie (Stage 3 references; vital signs and labs never given). Keys and token IDs unchanged.",
  }),
  setValue({
    id: "gpt_case_overdue_preventive_screening_01_bowtie",
    path: ["rationale", "correct", "zh"],
    before: "已明确的问题是健康素养受限和预防保健延迟，并伴随持续障碍；不是故意不依从，也不是需要立即药物处理的急性慢病问题。优先措施是弥补关于新症状报告的关键回授缺口，并确认具体随访计划已记录且有支持。最相关的结果是 玛丽亚是否按预约参加筛查，以及后续回授是否准确完整。",
    after: "已明确的问题是健康素养受限和预防保健延迟，并伴随持续障碍；不是故意不依从，也不是需要立即药物处理的急性慢病问题。优先措施是弥补关于新症状报告的关键回授缺口，并确认具体随访计划已记录且有支持。最相关的结果是玛丽亚是否按预约参加筛查，以及后续回授是否准确完整。",
    note: "s24 Q52: remove case-derived residue from a standalone bowtie (Stage 3 references; vital signs and labs never given). Keys and token IDs unchanged.",
  }),
]);
