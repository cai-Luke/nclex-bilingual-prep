/**
 * R3-R tranche T05 (class K governing, joined Z; OPUS_PRODUCES): gemini_d9_09 (banks/gemini-canonical.json questions[471]).
 * R3F-0109: SVR unit notation dynes/sec/cm⁻⁵ -> dyn·s·cm⁻⁵ in both locales. R3F-0108: option B zh renders 'bolus' as 推注 (was 冲洗, a flush).
 * Declared surface: stem.{en,zh}; options[id=B].zh. Key, option IDs, en options and every other field unchanged.
 * R3-R T05 return-1 (AM-R3-6 §2.3): stem.{en,zh} add blood pressure and perfusion status (normotensive cardiogenic shock; ACC 2025) so the keyed inodilator is the unique first choice. Round-1 edits kept; return declarations RETURN-DECLARATIONS.sha256.
 * Generated from DECLARED-SURFACE.json sha256 6e000cbb5459df4efa7e0103d8eba762e5cdeb80a2cc2d6abc224bf1e0e00798.
 * Base item hash (json2) 59a53deb3b101b66f33d4a45fd5cc4bf3b27102f676fbac71be4399faeefb0dc. Candidate only; integration belongs to a later INT-R3 order.
 */
import { pathToFileURL } from "node:url";
import { runPatch, setValue, type PatchOp } from "../patch-raw";

const ID = "gemini_d9_09";

export const ops: PatchOp[] = [
  setValue({ id: ID, path: ["stem","en"],
    before: "A client's hemodynamic profile shows: Cardiac Index (CI) 1.8 L/min/m², Pulmonary Artery Wedge Pressure (PAWP) 22 mmHg, and Systemic Vascular Resistance (SVR) 1800 dynes/sec/cm⁻⁵. Which medication should the nurse anticipate administering first?",
    after: "A client's hemodynamic profile shows: Cardiac Index (CI) 1.8 L/min/m², Pulmonary Artery Wedge Pressure (PAWP) 22 mmHg, and Systemic Vascular Resistance (SVR) 1800 dyn·s·cm⁻⁵. Blood pressure is 102/70 mmHg, the skin is cool and clammy, and urine output is 20 mL/hr. Which medication should the nurse anticipate administering first?",
    note: "R3F-0109: correct unit of vascular resistance." }),
  setValue({ id: ID, path: ["stem","zh"],
    before: "一名患者的血流动力学特征显示：心指数 (CI) 1.8 L/min/m²，肺动脉楔压 (PAWP) 22 mmHg，全身血管阻力 (SVR) 1800 dynes/sec/cm⁻⁵。护士应预见首先使用哪种药物？",
    after: "一名患者的血流动力学特征显示：心指数 (CI) 1.8 L/min/m²，肺动脉楔压 (PAWP) 22 mmHg，全身血管阻力 (SVR) 1800 dyn·s·cm⁻⁵。血压为 102/70 mmHg，皮肤湿冷，尿量为 20 mL/hr。护士应预见首先使用哪种药物？",
    note: "R3F-0109: identical unit string in the zh sibling." }),
  setValue({ id: ID, path: ["options",{"id":"B"},"zh"],
    before: "0.9% 生理盐水冲洗",
    after: "0.9% 生理盐水推注",
    note: "R3F-0108: bolus, not flush; matches the option's zh per-choice rationale." }),
];

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) runPatch(ops);
