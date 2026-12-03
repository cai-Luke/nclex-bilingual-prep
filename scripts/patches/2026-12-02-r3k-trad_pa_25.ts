/**
 * R3-R tranche T05 (class K; OPUS_PRODUCES): trad_pa_25 (banks/gemini-canonical.json questions[496]).
 * R3F-0190: warm/pink skin and bounding pulses no longer taught as reassuring; they do not suggest compartment syndrome and do not rule it out.
 * Declared surface: rationale.correct.{en,zh}; rationale.byChoice[refId=E].{en,zh}. Key, options, stem and every other field unchanged.
 * Generated from DECLARED-SURFACE.json sha256 58876b835f4343ed78ab3316a5c6586957fce5cfdad25328b0c6fe803f43ce94.
 * Base item hash (json2) e0a2da1572ec71f4c77ff3f99b447cbaf158ceab923f769358a67e78481d9a53. Candidate only; integration belongs to a later INT-R3 order.
 */
import { pathToFileURL } from "node:url";
import { runPatch, setValue, type PatchOp } from "../patch-raw";

const ID = "trad_pa_25";

export const ops: PatchOp[] = [
  setValue({ id: ID, path: ["rationale","correct","en"],
    before: "The '6 Ps' of compartment syndrome: Pain (unrelieved and passive), Paresthesia (early sign), Pallor, Paralysis, Pulselessness (late sign), and Pressure. Warm/pink skin and bounding pulses would be normal/reassuring findings.",
    after: "The '6 Ps' of compartment syndrome: Pain (unrelieved and passive), Paresthesia (early sign), Pallor, Paralysis, Pulselessness (late sign), and Pressure. Warm/pink skin and bounding pulses do not suggest compartment syndrome, but they do not rule it out: tissue perfusion can stop long before distal pulses are lost.",
    note: "R3F-0190: palpable pulses are not reassurance against compartment syndrome." }),
  setValue({ id: ID, path: ["rationale","correct","zh"],
    before: "骨筋膜室综合征的“6 P”：疼痛 (Pain，无法缓解且被动时加重)、感觉异常 (Paresthesia，早期体征)、苍白 (Pallor)、瘫痪 (Paralysis)、脉搏消失 (Pulselessness，晚期体征) 和压力 (Pressure)。皮肤温暖/粉红和搏动有力是正常/令人放心的发现。",
    after: "骨筋膜室综合征的“6 P”：疼痛 (Pain，无法缓解且被动时加重)、感觉异常 (Paresthesia，早期体征)、苍白 (Pallor)、瘫痪 (Paralysis)、脉搏消失 (Pulselessness，晚期体征) 和压力 (Pressure)。皮肤温暖/粉红和搏动有力并不提示骨筋膜室综合征，但也不能排除该病：组织灌注可能在远端脉搏消失之前很久就已停止。",
    note: "R3F-0190: zh sibling of the same correction." }),
  setValue({ id: ID, path: ["rationale","byChoice",{"refId":"E"},"en"],
    before: "Pulselessness is a late sign; bounding pulses are a reassuring finding.",
    after: "Pulselessness is a late sign; bounding pulses do not suggest compartment syndrome, but palpable pulses do not rule it out.",
    note: "R3F-0190: same claim in the per-choice rationale." }),
  setValue({ id: ID, path: ["rationale","byChoice",{"refId":"E"},"zh"],
    before: "脉搏消失是晚期体征；搏动有力是令人放心的发现。",
    after: "脉搏消失是晚期体征；搏动有力并不提示骨筋膜室综合征，但可触及脉搏也不能排除该病。",
    note: "R3F-0190: zh sibling." }),
];

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) runPatch(ops);
