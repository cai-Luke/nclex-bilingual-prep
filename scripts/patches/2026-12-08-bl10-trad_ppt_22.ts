/** BL-10 U091: Name lisinopril effects by content so mnemonic letters cannot be mistaken for on-screen answer markers. */
import { pathToFileURL } from "node:url";
import { runPatch, setValue, type PatchOp } from "../patch-raw";

const ID = "trad_ppt_22";

export const ops: PatchOp[] = [
  setValue({
    id: ID,
    path: ["testTakingStrategy", "en"],
    before: "ACE Inhibitors: A (Angioedema), C (Cough), E (Elevated K+).",
    after: "Distinguish symptoms the client can report, such as persistent dry cough, swelling of the lips and tongue, or dizziness upon standing, from a lab finding such as elevated potassium.",
  }),
  setValue({
    id: ID,
    path: ["testTakingStrategy", "zh"],
    before: "ACE 抑制剂：A（血管性水肿 Angioedema），C（咳嗽 Cough），E（钾升高 Elevated K+）。",
    after: "区分患者可以报告的症状（如持续性干咳、嘴唇和舌头肿胀或站立时头晕）与实验室检查结果（如血钾升高）。",
  }),
];

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) runPatch(ops);
