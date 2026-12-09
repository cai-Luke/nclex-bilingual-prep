/** BL-10 U053: Require the learner to measure the PR interval and compare P waves with QRS complexes on the strip. */
import { pathToFileURL } from "node:url";
import { runPatch, setValue, type PatchOp } from "../patch-raw";

const ID = "ekg_b3_mc_01";

export const ops: PatchOp[] = [
  setValue({
    id: ID,
    path: ["stem", "en"],
    before: "The nurse is analyzing a client's telemetry strip. The heart rate is 68 beats per minute and regular. Every P wave is followed by a narrow QRS complex. The PR interval is measured at 0.26 seconds and is constant. Which conduction disturbance is present?",
    after: "The nurse reviews the telemetry strip shown. Which conduction disturbance is present?",
  }),
  setValue({
    id: ID,
    path: ["stem", "zh"],
    before: "护士正在分析一名患者的遥测心电图。心率为每分钟68次且规整。每个P波后均有窄QRS波群。测得PR间期为0.26秒且恒定。存在哪种传导障碍？",
    after: "护士查看图中的遥测心律条图。存在哪种传导障碍？",
  }),
];

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) runPatch(ops);
