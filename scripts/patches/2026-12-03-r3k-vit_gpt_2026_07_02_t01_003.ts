import { pathToFileURL } from "node:url";
import { runPatch, setValue, type PatchOp } from "../patch-raw";

const id = "vit_gpt_2026_07_02_t01_003";

export const ops: PatchOp[] = [
  setValue({
    id,
    path: ["matrix","rows",{"id":"r3"},"en"],
    before: "Delay notifying the provider because the systolic pressure was above 100 mm Hg during the first 4 hours.",
    after: "Delay notifying the provider because systolic pressure was at least 100 mm Hg through hour 4.",
  }),
  setValue({
    id,
    path: ["matrix","rows",{"id":"r3"},"zh"],
    before: "由于前 4 小时的收缩压高于 100 mm Hg，暂缓通知诊疗人员。",
    after: "由于截至第 4 小时测得的收缩压均不低于 100 mm Hg，暂缓通知诊疗人员。",
  }),
];

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  runPatch(ops);
}
