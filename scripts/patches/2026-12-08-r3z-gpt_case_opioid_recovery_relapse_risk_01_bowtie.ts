/** BL-08 U079. Use the stem’s recovery sponsor terminology in the keyed action and its feedback. */
import { pathToFileURL } from "node:url";
import { runPatch, setValue, type PatchOp } from "../patch-raw";

const id = "gpt_case_opioid_recovery_relapse_risk_01_bowtie";

export const ops: PatchOp[] = [
  setValue({
    id,
    path: ["bowtie", "actions", "tokens", 0, "zh"],
    before: "出院前启动恢复支持计划：赞助人、NA 后勤和 MAT 随访",
    after: "出院前启动康复支持计划：联系康复互助导师，安排参加匿名戒毒互助会，并确认药物辅助治疗的随访安排。",
  }),
  setValue({
    id,
    path: ["rationale", "byChoice", 3, "zh"],
    before: "正确。他正处于高风险过渡期，尚未启动赞助人、NA 或 MAT 随访支持。",
    after: "正确。患者正处于出院这一高风险过渡期，尚未联系康复互助导师，也未落实匿名戒毒互助会的参会安排或药物辅助治疗的随访安排。",
  }),
];

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  runPatch(ops);
}
