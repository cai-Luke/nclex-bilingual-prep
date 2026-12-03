import { pathToFileURL } from "node:url";
import { runPatch, setValue, type PatchOp } from "../patch-raw";

const id = "cap_gpt_2026_07_02_t01_001";

export const ops: PatchOp[] = [
  setValue({
    id,
    path: ["options",{"id":"C"},"zh"],
    before: "给予纳洛酮（naloxone），处理阿片类药物引起的呼吸抑制。",
    after: "给予纳洛酮，处理阿片类药物引起的呼吸抑制。",
  }),
  setValue({
    id,
    path: ["options",{"id":"B"},"zh"],
    before: "通知医护人员暂停操作，并准备医嘱的吸入性 albuterol。",
    after: "通知医护人员暂停操作，并准备医嘱的吸入性沙丁胺醇。",
  }),
];

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  runPatch(ops);
}
