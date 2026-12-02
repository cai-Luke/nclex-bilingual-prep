/**
 * R2 B-2 tranche C3 (B-2R, Claude route): trad_batchC_24 (banks/gemini-canonical.json questions[542]).
 * P4 positional-reference rewrite. Declared surface: rationale.correct.en.
 * Generated from DECLARED-SURFACE.json sha256 a93bfa75ed9978c3bbae5ee6f55d657e1741f5b6c2ce0dc7f0ac763010ea086f. Key, options and every other field unchanged.
 * Base item hash (json2) 4be9e91ce3fb36585d2c8f83cd85eb2c0ce6b273441e511159ed75e375ea0842. Candidate only; integration belongs to a later INT-R2 order.
 */
import { pathToFileURL } from "node:url";
import { runPatch, setValue, type PatchOp } from "../patch-raw";

const ID = "trad_batchC_24";

export const ops: PatchOp[] = [
  setValue({ id: ID, path: ["rationale","correct","en"],
    before: "Anorexia nervosa leads to physiological compensation for starvation, including amenorrhea, growth of lanugo (fine hair) to provide warmth, and cold intolerance due to lack of body fat. Heart rate and blood pressure typically decrease (bradycardia and hypotension), making Options C and E incorrect.",
    after: "Anorexia nervosa leads to physiological compensation for starvation, including amenorrhea, growth of lanugo (fine hair) to provide warmth, and cold intolerance due to lack of body fat. Heart rate and blood pressure typically decrease (bradycardia and hypotension), so tachycardia and hypertension are not expected findings.",
    note: "R2 B-2R P4 reference rewrite: 1 edit(s) covering 2 occurrence(s); kinds RESTATE_CONTENT." }),
];

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) runPatch(ops);
