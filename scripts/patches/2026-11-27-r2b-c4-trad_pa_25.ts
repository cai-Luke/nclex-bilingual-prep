/**
 * R2 B-2 tranche C4 (B-2R, Claude route): trad_pa_25 (banks/gemini-canonical.json questions[496]).
 * P4 positional-reference rewrite. Declared surface: rationale.correct.en.
 * Generated from DECLARED-SURFACE.json sha256 ae001fdf3a15733ea959d7abaf3e5434b5da40e305aec5b6f480d6fad06bf6e5. Key, options and every other field unchanged.
 * Base item hash (json2) 231da4d960f06cd4a04bcfcd9cd3dfbba1dd82ae7ce313954d9ce4aaeb0ae833. Candidate only; integration belongs to a later INT-R2 order.
 */
import { pathToFileURL } from "node:url";
import { runPatch, setValue, type PatchOp } from "../patch-raw";

const ID = "trad_pa_25";

export const ops: PatchOp[] = [
  setValue({ id: ID, path: ["rationale","correct","en"],
    before: "The '6 Ps' of compartment syndrome: Pain (unrelieved and passive), Paresthesia (early sign), Pallor, Paralysis, Pulselessness (late sign), and Pressure. Warm/pink skin and bounding pulses (Options D and E) would be normal/reassuring findings.",
    after: "The '6 Ps' of compartment syndrome: Pain (unrelieved and passive), Paresthesia (early sign), Pallor, Paralysis, Pulselessness (late sign), and Pressure. Warm/pink skin and bounding pulses would be normal/reassuring findings.",
    note: "R2 B-2R P4 reference rewrite: 1 edit(s) covering 2 occurrence(s); kinds DELETE_REFERENCE." }),
];

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) runPatch(ops);
