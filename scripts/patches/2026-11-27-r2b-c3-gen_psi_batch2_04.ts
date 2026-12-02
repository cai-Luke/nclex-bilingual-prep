/**
 * R2 B-2 tranche C3 (B-2R, Claude route): gen_psi_batch2_04 (banks/gemini-canonical.json questions[639]).
 * P4 positional-reference rewrite, return-1 (R2-ARCHITECT-RETURNS-1-B2-C3-C4-2026-12-01.md §2). Declared surface: rationale.correct.en, rationale.correct.zh.
 * Held field rationale.correct.zh (REPLACED); the other locale of rationale.correct is the owner-authorized counterpart clause.
 * Generated from return DECLARED-SURFACE.json sha256 fcc28c24140ad12a6fbde0207ad0ddd0e0aec5375bd652b6d03948d7e17e5085. Supersedes round-1 blob 4983fc2564451f7d1e2c731f5664f5300aef0346af7a23f041f999e14b36b7e9.
 * Base item hash (json2) 44087c5529b74350009bb79009f8693128a60fe13685a9780a66753dd263d5f6. Key, options and every other field unchanged. Candidate only; integration belongs to a later INT-R2 order.
 */
import { pathToFileURL } from "node:url";
import { runPatch, setValue, type PatchOp } from "../patch-raw";

const ID = "gen_psi_batch2_04";

export const ops: PatchOp[] = [
  setValue({ id: ID, path: ["rationale","correct","en"],
    before: "Safety is the first priority. First, protect others. Then, use the least restrictive means necessary to stabilize the client, which in an emergency may include immediate restraint. Following the emergency application, a provider's order must be obtained. Documentation follows the intervention.",
    after: "Safety is the first priority. First, protect others by directing other clients to a safe area away from the agitated client. Then, use the least restrictive means necessary to stabilize the client, which in an emergency may include immediate restraint. Following the emergency application, a provider's order must be obtained. Documentation follows the intervention.",
    note: "R2 B-2R return-1 (R-D): 1 OWNER_AUTHORIZED_COUNTERPART." }),
  setValue({ id: ID, path: ["rationale","correct","zh"],
    before: "安全是第一位的。首先，保护他人（A）。然后，使用必要的最小限制手段来稳定患者，在紧急情况下可能包括立即约束（B）。在紧急应用之后，必须获得提供者的医嘱（C）。记录（D）在干预之后进行。",
    after: "安全是第一位的。首先，引导其他患者到远离烦躁患者的安全区域，以保护他人。然后，使用必要的最小限制手段来稳定患者，在紧急情况下可能包括立即约束。在紧急应用之后，必须获得提供者的医嘱。记录在干预之后进行。",
    note: "R2 B-2R return-1 (R-D): 1 RETURN_1_HELD_RESOLUTION, 3 ROUND_1_KEPT." }),
];

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) runPatch(ops);
