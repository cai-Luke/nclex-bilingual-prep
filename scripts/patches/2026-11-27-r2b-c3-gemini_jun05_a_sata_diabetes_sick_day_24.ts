/**
 * R2 B-2 tranche C3 (B-2R, Claude route): gemini_jun05_a_sata_diabetes_sick_day_24 (banks/gemini-canonical.json questions[23]).
 * P4 positional-reference rewrite, return-1 (R2-ARCHITECT-RETURNS-1-B2-C3-C4-2026-12-01.md §2). Declared surface: rationale.correct.en, rationale.correct.zh.
 * Held field rationale.correct.zh (REPLACED); the other locale of rationale.correct is the owner-authorized counterpart clause.
 * Generated from return DECLARED-SURFACE.json sha256 fcc28c24140ad12a6fbde0207ad0ddd0e0aec5375bd652b6d03948d7e17e5085. Supersedes round-1 blob d1ae05c52e96f4739e62c119ae934b72591325dd98da965b515a03f09b5cc6dc.
 * Base item hash (json2) 8d8fc7ed112e924ce1cee7767944815263e43b684e8772fedc3f2502f7c92fdf. Key, options and every other field unchanged. Candidate only; integration belongs to a later INT-R2 order.
 */
import { pathToFileURL } from "node:url";
import { runPatch, setValue, type PatchOp } from "../patch-raw";

const ID = "gemini_jun05_a_sata_diabetes_sick_day_24";

export const ops: PatchOp[] = [
  setValue({ id: ID, path: ["rationale","correct","en"],
    before: "During illness, the body is under stress, which raises blood glucose. The client must monitor glucose frequently and test for ketones if glucose exceeds 240 mg/dL. Hydration is critical to prevent DKA. Persistent fever or inability to tolerate fluids requires medical notification (E). Stopping insulin is dangerous because stress hormone release increases the need for insulin, even without food intake.",
    after: "During illness, the body is under stress, which raises blood glucose. The client must monitor glucose frequently and test for ketones if glucose exceeds 240 mg/dL. Hydration by drinking plenty of non-caloric fluids is critical to prevent DKA. Persistent fever or inability to tolerate fluids requires medical notification. Stopping insulin is dangerous because stress hormone release increases the need for insulin, even without food intake.",
    note: "R2 B-2R return-1 (R-D): 1 OWNER_AUTHORIZED_COUNTERPART, 1 ROUND_1_KEPT." }),
  setValue({ id: ID, path: ["rationale","correct","zh"],
    before: "生病期间，机体处于应激状态，这会升高血糖。患者必须经常监测血糖（A），并在血糖超过 240 mg/dL 时测试酮体（B）。补水对于预防 DKA 至关重要（D）。持续发热或无法耐受液体需要通知医生（E）。停止使用胰岛素（C）是危险的，因为应激激素的释放会增加对胰岛素的需求，即使在没有进食的情况下也是如此。",
    after: "生病期间，机体处于应激状态，这会升高血糖。患者必须经常监测血糖，并在血糖超过 240 mg/dL 时测试酮体。通过饮用充足的无热量液体来补水，对于预防 DKA 至关重要。持续发热或无法耐受液体需要通知医生。停止使用胰岛素是危险的，因为应激激素的释放会增加对胰岛素的需求，即使在没有进食的情况下也是如此。",
    note: "R2 B-2R return-1 (R-D): 4 ROUND_1_KEPT, 1 RETURN_1_HELD_RESOLUTION." }),
];

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) runPatch(ops);
