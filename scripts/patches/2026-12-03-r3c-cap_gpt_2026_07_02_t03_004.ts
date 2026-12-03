import { pathToFileURL } from "node:url";
import { runPatch, setValue, type PatchOp } from "../patch-raw";

const id = "cap_gpt_2026_07_02_t03_004";

export const ops: PatchOp[] = [
  setValue({
    id,
    path: ["stem","en"],
    before: "A client is receiving monitored anesthesia care with a circle breathing system. The client is sedated but breathing spontaneously. The anesthesia professional asks the nurse to look at the capnogram because the inspired baseline no longer returns to zero. Which equipment problem is most consistent with the tracing?",
    after: "A client is receiving monitored anesthesia care with a circle breathing system. The client is sedated but breathing spontaneously. The anesthesia professional asks the nurse to look at the capnogram. Which equipment problem is most consistent with the tracing?",
  }),
  setValue({
    id,
    path: ["stem","zh"],
    before: "一名患者正在接受监测下麻醉管理，使用环路呼吸系统。患者虽已镇静，仍有自主呼吸。麻醉专业人员发现吸气基线不再回到零，请护士查看呼气末二氧化碳波形图。哪种设备问题最符合该波形？",
    after: "一名患者正在接受监测下麻醉管理，使用环路呼吸系统。患者虽已镇静，仍有自主呼吸。麻醉专业人员请护士查看呼气末二氧化碳波形图。哪种设备问题最符合该波形？",
  }),
  setValue({
    id,
    path: ["options",{"id":"A"},"zh"],
    before: "CO2 absorbent 耗尽导致 rebreathing",
    after: "二氧化碳吸收剂耗尽，导致患者重复吸入呼出的气体（rebreathing）",
  }),
];

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  runPatch(ops);
}
