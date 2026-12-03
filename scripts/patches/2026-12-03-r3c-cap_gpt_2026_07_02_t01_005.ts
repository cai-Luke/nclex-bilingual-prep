import { pathToFileURL } from "node:url";
import { runPatch, setValue, type PatchOp } from "../patch-raw";

const id = "cap_gpt_2026_07_02_t01_005";

export const ops: PatchOp[] = [
  setValue({
    id,
    path: ["options",{"id":"C"},"zh"],
    before: "拔除导管，因为即使导管误入食管（esophageal intubation），血氧饱和度也可能暂时正常。",
    after: "拔除导管，因为即使导管误入食管，血氧饱和度也可能暂时正常。",
  }),
  setValue({
    id,
    path: ["options",{"id":"D"},"zh"],
    before: "根据图中的二氧化碳波形，给予沙丁胺醇（albuterol）治疗支气管痉挛。",
    after: "根据图中的二氧化碳波形，给予沙丁胺醇治疗支气管痉挛。",
  }),
  setValue({
    id,
    path: ["options",{"id":"F"},"zh"],
    before: "按医嘱获取 chest radiograph 以确认管深，同时维持 continuous capnography。",
    after: "按医嘱拍摄胸部X线片以确认导管深度，同时持续进行呼气末二氧化碳监测。",
  }),
  setValue({
    id,
    path: ["options",{"id":"B"},"zh"],
    before: "将其视为在当前临床情境下支持 tracheal placement 的证据。",
    after: "将其视为在当前临床情境下支持导管位于气管内的证据。",
  }),
];

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  runPatch(ops);
}
