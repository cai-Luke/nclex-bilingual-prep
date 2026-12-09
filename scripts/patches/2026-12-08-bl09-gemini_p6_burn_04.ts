// BL-09 U073. Translate partial-thickness burns without adding an unspecified depth subtype.
import { pathToFileURL } from "node:url";
import { runPatch, setValue, type PatchOp } from "../patch-raw";

const ID = "gemini_p6_burn_04";

export const ops: PatchOp[] = [
  setValue({
    id: ID,
    path: ["stem", "zh"],
    before: "一名体重 20 公斤的儿科患者身体 25% 面积遭受了深二度烧伤。医疗服务提供者要求在前 24 小时内按 3 mL/kg/%TBSA 进行补液。计算需输入的总液体量（单位：mL）。（四舍五入到最接近的整数）。",
    after: "一名体重 20 公斤的患儿发生部分皮层烧伤，烧伤面积占体表总面积的 25%。医疗服务提供者医嘱为前 24 小时按 3 mL/kg/%TBSA 进行液体复苏。计算需输入的总液体量（单位：mL），并四舍五入到最接近的整数。",
  }),
  setValue({
    id: ID,
    path: ["glossary", 0, "termZh"],
    before: "深二度烧伤",
    after: "部分皮层烧伤",
  }),
];

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) runPatch(ops);
