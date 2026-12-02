/**
 * R2 B-2 tranche C3 (B-2R, Claude route): gemini_jun05_a_or_transfusion_reaction_05 (banks/gemini-canonical.json questions[4]).
 * P4 positional-reference rewrite. Declared surface: rationale.correct.zh.
 * Generated from DECLARED-SURFACE.json sha256 a93bfa75ed9978c3bbae5ee6f55d657e1741f5b6c2ce0dc7f0ac763010ea086f. Key, options and every other field unchanged.
 * Base item hash (json2) dede3cf341ae1336370bf32343b1a71329a8182a9d4af3222d0d41865ca78028. Candidate only; integration belongs to a later INT-R2 order.
 */
import { pathToFileURL } from "node:url";
import { runPatch, setValue, type PatchOp } from "../patch-raw";

const ID = "gemini_jun05_a_or_transfusion_reaction_05";

export const ops: PatchOp[] = [
  setValue({ id: ID, path: ["rationale","correct","zh"],
    before: "当怀疑发生输血反应时，首要任务是立即停止输血（C），以防止进一步接触不相容的血液。接下来，护士应断开输血管路并用新的输液管路挂生理盐水（A），以维持静脉通道，同时不输入管路中残留的血液。然后应通知医疗服务提供者和血库（B），以获取治疗和实验室评估医嘱。最后，将血袋、输液管路和文件送回（D）进行实验室分析，以确定输血反应的原因。",
    after: "当怀疑发生输血反应时，首要任务是立即停止输血，以防止进一步接触不相容的血液。接下来，护士应断开输血管路并用新的输液管路挂生理盐水，以维持静脉通道，同时不输入管路中残留的血液。然后应通知医疗服务提供者和血库，以获取治疗和实验室评估医嘱。最后，将血袋、输液管路和文件送回进行实验室分析，以确定输血反应的原因。",
    note: "R2 B-2R P4 reference rewrite: 4 edit(s) covering 4 occurrence(s); kinds DELETE_REFERENCE." }),
];

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) runPatch(ops);
