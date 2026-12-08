// BL-09 U090. Name the distractor tasks in both rationales and attach the first-time qualifier to feeding in Chinese.
import { pathToFileURL } from "node:url";
import { runPatch, setValue, type PatchOp } from "../patch-raw";

const ID = "trad_batchB_01";

export const ops: PatchOp[] = [
  setValue({
    id: ID,
    path: ["options", 3, "zh"],
    before: "为中风后第一次出现吞咽困难的患者喂食。",
    after: "首次为脑卒中后有吞咽困难的患者喂食。",
  }),
  setValue({
    id: ID,
    path: ["rationale", "correct", "en"],
    before: "UAPs can perform routine tasks for stable clients, such as hygiene, feeding (if no aspiration risk), and simple vital signs. Tasks involving assessment (this option), teaching (this option), or high-risk feeding (this option) require the judgment and skill of a licensed nurse.",
    after: "UAPs can perform routine tasks for stable clients, such as hygiene, feeding (if no aspiration risk), and simple vital signs. Assessing a surgical incision for signs of infection, providing discharge instructions to a client with a new prescription, or feeding a client with dysphagia for the first time after a stroke requires the judgment and skill of a licensed nurse.",
  }),
  setValue({
    id: ID,
    path: ["rationale", "correct", "zh"],
    before: "UAP 可以为稳定的患者执行常规任务，如卫生、喂食（如果没有误吸风险）和简单的生命体征测量。涉及评估（该选项）、教学（该选项）或高风险喂食（该选项）的任务需要执业护士的判断和技能。",
    after: "UAP 可以为病情稳定的患者执行常规任务，如卫生护理、喂食（如果没有误吸风险）和简单的生命体征测量。评估手术切口有无感染迹象、向有新处方的患者提供出院指导，或首次为脑卒中后有吞咽困难的患者喂食，都需要执业护士的判断和技能。",
  }),
];

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) runPatch(ops);
