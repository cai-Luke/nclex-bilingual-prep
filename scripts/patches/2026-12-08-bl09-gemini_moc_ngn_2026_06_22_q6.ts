// BL-09 U072. Identify the shift-leading nurse in the action and both rationale locations, with a Han-script unit name.
import { pathToFileURL } from "node:url";
import { runPatch, setValue, type PatchOp } from "../patch-raw";

const ID = "gemini_moc_ngn_2026_06_22_q6";

export const ops: PatchOp[] = [
  setValue({
    id: ID,
    path: ["bowtie", "actions", "tokens", 0, "zh"],
    before: "向 ICU 值班护士汇报医生的答复和患者的状况。",
    after: "将医生的答复和患者状况报告给重症监护病房的当班主管护士。",
  }),
  setValue({
    id: ID,
    path: ["rationale", "correct", "zh"],
    before: "CABG 术后胸腔引流量 > 100 mL/小时是一个临床危险信号，提示可能存在活动性出血。如果住院医生未能开具适当的干预措施，护士有专业义务将该疑虑上报至组织链条（通知主治医生和值班护士）。首要关注点是处置不足，需要上报。安全的行动包括联系主治医生和通知值班护士。夹闭胸管是禁忌的，因为这会导致心脏压塞。护士在无医嘱的情况下不能调整补液速度。应监测的参数包括凝血功能和低血容量性休克的生命体征。",
    after: "CABG 术后胸腔引流量 > 100 mL/小时是一个临床危险信号，提示可能存在活动性出血。如果住院医生未能开具适当的干预措施，护士有专业义务将该疑虑上报至组织链条（通知主治医生和当班主管护士）。首要关注点是处置不足，需要上报。安全的行动包括联系主治医生和通知当班主管护士。夹闭胸管是禁忌的，因为这会导致心脏压塞。护士在无医嘱的情况下不能调整补液速度。应监测的参数包括凝血功能和低血容量性休克的生命体征。",
  }),
  setValue({
    id: ID,
    path: ["rationale", "byChoice", 4, "zh"],
    before: "让值班护士参与可提供行政管理支持，并使上报决定更加合规。",
    after: "让当班主管护士参与可提供行政管理支持，并使上报决定更加合规。",
  }),
];

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) runPatch(ops);
