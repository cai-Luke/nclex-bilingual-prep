import { pathToFileURL } from "node:url";
import { runPatch, setValue, type PatchOp } from "../patch-raw";

const id = "gpt_case_caregiver_role_strain_dementia_01";

export const ops: PatchOp[] = [
  setValue({
    id,
    path: ["caseStudy","questions",{"id":"gpt_case_caregiver_role_strain_dementia_01_q1"},"highlight","segments",{"id":"q1_s13"},"en"],
    before: "Diane has lost twelve pounds in two months because she forgets to eat.",
    after: "Diane has lost twelve pounds in two months.",
  }),
  setValue({
    id,
    path: ["caseStudy","questions",{"id":"gpt_case_caregiver_role_strain_dementia_01_q1"},"highlight","segments",{"id":"q1_s13"},"zh"],
    before: "Diane 因忘记吃饭，两个月内减重12磅。",
    after: "Diane 两个月内体重下降了12磅。",
  }),
  setValue({
    id,
    path: ["caseStudy","questions",{"id":"gpt_case_caregiver_role_strain_dementia_01_q6"},"matrix","rows",{"id":"q6_r1"},"zh"],
    before: "Diane 移除了抵住卧室门的椅子，并安装了前门警报器。",
    after: "黛安移除了抵住卧室门的椅子，并安装了前门警报器。",
  }),
  setValue({
    id,
    path: ["caseStudy","questions",{"id":"gpt_case_caregiver_role_strain_dementia_01_q6"},"matrix","rows",{"id":"q6_r2"},"zh"],
    before: "通过手机提醒、氨氯地平液体剂型和药师确认可压碎的赖诺普利，Margaret 已每天按时服药。",
    after: "通过手机提醒、氨氯地平液体剂型和药师确认可压碎的赖诺普利，玛格丽特已每天按时服药。",
  }),
  setValue({
    id,
    path: ["caseStudy","questions",{"id":"gpt_case_caregiver_role_strain_dementia_01_q6"},"matrix","rows",{"id":"q6_r3"},"zh"],
    before: "苯海拉明已停用；Diane 报告 Margaret 睡整夜后的早晨混乱减少。",
    after: "苯海拉明已停用；黛安报告玛格丽特睡整夜后的早晨混乱减少。",
  }),
  setValue({
    id,
    path: ["caseStudy","questions",{"id":"gpt_case_caregiver_role_strain_dementia_01_q6"},"matrix","rows",{"id":"q6_r4"},"zh"],
    before: "Diane 联系了当地老龄事务机构，参加了线上照护者支持小组，并为自己预约了初级保健门诊。",
    after: "黛安联系了当地老龄事务机构，参加了线上照护者支持小组，并为自己预约了初级保健门诊。",
  }),
  setValue({
    id,
    path: ["caseStudy","questions",{"id":"gpt_case_caregiver_role_strain_dementia_01_q6"},"matrix","rows",{"id":"q6_r7"},"zh"],
    before: "Margaret 尚未报名成人日间照护，Diane 仍是唯一可靠的日常照护者。",
    after: "玛格丽特尚未报名成人日间照护，黛安仍是唯一可靠的日常照护者。",
  }),
  setValue({
    id,
    path: ["caseStudy","questions",{"id":"gpt_case_caregiver_role_strain_dementia_01_q6"},"matrix","rows",{"id":"q6_r8"},"zh"],
    before: "Margaret 体重57.6 kg，比5天前下降0.4 kg。",
    after: "玛格丽特体重57.6 kg，比5天前下降0.4 kg。",
  }),
  setValue({
    id,
    path: ["caseStudy","questions",{"id":"gpt_case_caregiver_role_strain_dementia_01_q6"},"matrix","rows",{"id":"q6_r9"},"zh"],
    before: "室内空气下SpO₂为98%。",
    after: "室内空气下脉搏血氧饱和度为98%。",
  }),
];

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  runPatch(ops);
}
