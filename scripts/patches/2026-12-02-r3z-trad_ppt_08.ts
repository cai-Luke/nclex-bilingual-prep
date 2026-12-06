/**
 * R3-R tranche T05 (class Z governing, joined C; OPUS_PRODUCES): trad_ppt_08 (banks/gemini-canonical.json questions[480]).
 * R3F-0156: 'monitored for HIT' rendered as detection (为了发现), not prevention (预防/防范), in two zh rationales. X2C-04: row NO_CHANGE (token aPTT; R3-TRIAGE §5).
 * Declared surface: rationale.correct.zh; rationale.byChoice[refId=D].zh; options[*].zh declared and unchanged. English, key and every other field unchanged.
 * Generated from DECLARED-SURFACE.json sha256 36b774f09343ad767882a86e8c4d41b88f6e7c21fc1388595aecfad2b22dfb07.
 * Base item hash (json2) 7708dcfb5c427bd062a64b51a4fa203bc76206871051eb2684579f7cbaa5e5aa. Candidate only; integration belongs to a later INT-R3 order.
 */
import { pathToFileURL } from "node:url";
import { runPatch, setValue, type PatchOp } from "../patch-raw";

const ID = "trad_ppt_08";

export const ops: PatchOp[] = [
  setValue({ id: ID, path: ["rationale","correct","zh"],
    before: "aPTT 用于监测肝素治疗。PT 和 INR用于监测华法林。虽然监测血小板计数是为了预防肝素诱导的血小板减少症 (HIT)，但它并不衡量抗凝 治疗的效果。",
    after: "aPTT 用于监测肝素治疗。PT 和 INR用于监测华法林。虽然监测血小板计数是为了发现肝素诱导的血小板减少症 (HIT)，但它并不衡量抗凝 治疗的效果。",
    note: "R3F-0156: monitored for = detect, not prevent." }),
  setValue({ id: ID, path: ["rationale","byChoice",{"refId":"D"},"zh"],
    before: "监测血小板是防范肝素诱导的血小板减少症，而非评估疗效。",
    after: "监测血小板是为了发现肝素诱导的血小板减少症，而非评估疗效。",
    note: "R3F-0156: same rendering in the per-choice rationale." }),
];

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) runPatch(ops);
