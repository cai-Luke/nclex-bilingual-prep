import { pathToFileURL } from "node:url";
import { runPatch, setValue, type PatchOp } from "../patch-raw";

const id = "gpt_deepen_2026_06_22_b_moc2_07";

export const ops: PatchOp[] = [
  setValue({
    id,
    path: ["glossary",1,"termEn"],
    before: "home health agency",
    after: "dressing change",
  }),
  setValue({
    id,
    path: ["glossary",1,"termZh"],
    before: "居家护理机构",
    after: "更换敷料",
  }),
  setValue({
    id,
    path: ["glossary",1,"defZh"],
    before: "为出院后患者提供上门护理、换药和随访的服务机构",
    after: "取下原有伤口敷料并换上新敷料的护理操作",
  }),
];

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  runPatch(ops);
}
