/**
 * R2 B-2 tranche C2 (B-2R, Claude route): gemini_d9_04 (banks/gemini-canonical.json questions[466]), return 1 (R-C) after checker HOLD.
 * P4 positional-reference / internal-token rewrite. Declared surface: rationale.correct.en, rationale.correct.zh.
 * Generated from return-1 DECLARED-SURFACE.json sha256 4567e2def9c14803ce0e54cc639111b077cb79a5065d28598292d25f4742b9f3. Key, options and every other field unchanged.
 * Base item hash (json2) d18039b63de6496089a8112538b0be81fda282ea1139742613bd566f0539f4ae. Candidate only; integration belongs to a later INT-R2 order.
 */
import { pathToFileURL } from "node:url";
import { runPatch, setValue, type PatchOp } from "../patch-raw";

const ID = "gemini_d9_04";

export const ops: PatchOp[] = [
  setValue({ id: ID, path: ["rationale","correct","en"],
    before: "Major burns cause systemic inflammatory response leading to increased capillary permeability and massive intravascular-to-interstitial fluid shifts. Cell destruction releases potassium. Inadequate perfusion leads to anaerobic metabolism and lactic acid buildup (E). Hematocrit typically increases due to hemoconcentration (loss of plasma).",
    after: "Major burns cause systemic inflammatory response leading to increased capillary permeability and massive intravascular-to-interstitial fluid shifts. Cell destruction releases potassium. Inadequate perfusion leads to anaerobic metabolism and lactic acid buildup, resulting in metabolic acidosis. Hematocrit typically increases due to hemoconcentration (loss of plasma).",
    note: "R2 B-2R P4 reference rewrite, C2 return 1: 1 edit(s) covering 1 occurrence(s); kinds RESTATE_CONTENT." }),
  setValue({ id: ID, path: ["rationale","correct","zh"],
    before: "严重烧伤引起全身炎症反应，导致毛细血管通透性增加 和大量血管内液向间质转移。细胞破坏释放钾。灌注不足导致无氧代谢和乳酸堆积 (E)。血细胞比容通常由于血液浓缩（血浆丢失）而增加。",
    after: "严重烧伤引起全身炎症反应，导致毛细血管通透性增加 和大量血管内液向间质转移。细胞破坏释放钾。灌注不足导致无氧代谢和乳酸堆积，进而引起代谢性酸中毒。血细胞比容通常由于血液浓缩（血浆丢失）而增加。",
    note: "R2 B-2R P4 reference rewrite, C2 return 1: 1 edit(s) covering 1 occurrence(s); kinds RESTATE_CONTENT." }),
];

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) runPatch(ops);
