/**
 * R3-R T10 U062: class K repair for gemini_c10_04 (banks/gemini-canonical.json).
 * Producer: Claude Opus 5.5 (claude-opus-5-5), OPUS_PRODUCES route per CT-5(f). Checker: Codex gpt-6.2-astra high.
 * Declared surface (CT-8): scratch/repair-r3-2026-12-02/R3-R/T10/producer/U062/DECLARED-SURFACE.json.
 * P15 declarative field-path setValue ops only; before values are the session-base (H3) values.
 */
import { pathToFileURL } from "node:url";
import { runPatch, setValue, type PatchOp } from "../patch-raw";

const ID = "gemini_c10_04";

export const ops: PatchOp[] = [
  setValue({
    id: ID,
    path: ["rationale","correct","en"],
    before: "NMS is characterized by 'lead-pipe' rigidity and is caused by dopamine depletion (antipsychotics). Serotonin syndrome features hyperreflexia, myoclonus, and is caused by excessive serotonin (SSRIs, etc.). Both cause fever and altered mental status.",
    after: "NMS is characterized by 'lead-pipe' rigidity and is caused by dopamine-receptor blockade (antipsychotics). Serotonin syndrome features hyperreflexia, myoclonus, and is caused by excessive serotonin (SSRIs, etc.). Both cause fever and altered mental status.",
  }),
  setValue({
    id: ID,
    path: ["rationale","correct","zh"],
    before: "NMS 的特征是“铅管样”强直，由多巴胺耗竭（抗精神病药物）引起。5-羟色胺综合征的特征是反射亢进、肌阵挛，由 5-羟色胺过量（SSRI 类药物等）引起。两者都会引起发烧和意识状态改变。",
    after: "NMS 的特征是“铅管样”强直，由多巴胺受体阻断（抗精神病药物）引起。5-羟色胺综合征的特征是反射亢进、肌阵挛，由 5-羟色胺过量（SSRI 类药物等）引起。两者都会引起发烧和意识状态改变。",
  }),
];

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) runPatch(ops);
