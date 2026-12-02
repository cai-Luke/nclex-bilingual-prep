/**
 * R2 B-2 tranche C3 (B-2R, Claude route): trad_batchC_13 (banks/gemini-canonical.json questions[531]).
 * P4 positional-reference rewrite, return-1 (R2-ARCHITECT-RETURNS-1-B2-C3-C4-2026-12-01.md §2). Declared surface: rationale.correct.en, rationale.correct.zh.
 * Held field rationale.correct.en (CARRIED); the other locale of rationale.correct is the owner-authorized counterpart clause.
 * Generated from return DECLARED-SURFACE.json sha256 fcc28c24140ad12a6fbde0207ad0ddd0e0aec5375bd652b6d03948d7e17e5085. Supersedes round-1 blob 996b5f323b98f80734a8ed549fec95611cb30efea9c160b19a9659fc158397e4.
 * Base item hash (json2) 8b43efb2016045f4d4f29f67610ae87d7fe66740dcab156f4ad6c6e9859b835e. Key, options and every other field unchanged. Candidate only; integration belongs to a later INT-R2 order.
 */
import { pathToFileURL } from "node:url";
import { runPatch, setValue, type PatchOp } from "../patch-raw";

const ID = "trad_batchC_13";

export const ops: PatchOp[] = [
  setValue({ id: ID, path: ["rationale","correct","en"],
    before: "For infants and toddlers, the assessment should proceed from least invasive to most invasive. Auscultating while the infant is quiet (this option) is prioritized because crying will make heart and lung sounds difficult to hear. Invasive or distressing procedures (Options A, C) should be done last.",
    after: "For infants and toddlers, the assessment should proceed from least invasive to most invasive. Auscultating while the infant is quiet (this option) is prioritized because crying will make heart and lung sounds difficult to hear. Invasive or distressing procedures, such as checking the Moro reflex and inspecting the throat with a tongue blade, should be done last.",
    note: "R2 B-2R P4 reference rewrite: 1 edit(s) covering 2 occurrence(s); kinds RESTATE_CONTENT." }),
  setValue({ id: ID, path: ["rationale","correct","zh"],
    before: "对于婴儿和幼儿，评估应从侵入性最小到侵入性最大的顺序进行。在婴儿安静时听诊（该选项）是优先考虑的，因为哭闹会使心肺音难以听清。侵入性或令人痛苦的操作（该选项、C）应最后进行。",
    after: "对于婴儿和幼儿，评估应从侵入性最小到侵入性最大的顺序进行。在婴儿安静时听诊（该选项）是优先考虑的，因为哭闹会使心肺音难以听清。侵入性或令人痛苦的操作，如检查莫罗反射和用压舌板检查喉咙，应最后进行。",
    note: "R2 B-2R return-1 (R-D): 1 OWNER_AUTHORIZED_COUNTERPART." }),
];

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) runPatch(ops);
