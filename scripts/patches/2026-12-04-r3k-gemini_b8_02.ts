/**
 * R3-R T10 U061: class K repair for gemini_b8_02 (banks/gemini-canonical.json).
 * Producer: Claude Opus 5.5 (claude-opus-5-5), OPUS_PRODUCES route per CT-5(f). Checker: Codex gpt-6.2-astra high.
 * Declared surface (CT-8): scratch/repair-r3-2026-12-02/R3-R/T10/producer/U061/DECLARED-SURFACE.json.
 * P15 declarative field-path setValue ops only; before values are the session-base (H3) values.
 */
import { pathToFileURL } from "node:url";
import { runPatch, setValue, type PatchOp } from "../patch-raw";

const ID = "gemini_b8_02";

export const ops: PatchOp[] = [
  setValue({
    id: ID,
    path: ["rationale","correct","en"],
    before: "Transference is the unconscious redirection of feelings from one person (often a significant figure like a parent) to another (in this case, the nurse). The client is projecting feelings about their mother onto the nurse.",
    after: "Transference is the unconscious redirection of feelings from one person (often a significant figure like a parent) to another (in this case, the nurse). The client is redirecting feelings about their mother onto the nurse.",
  }),
  setValue({
    id: ID,
    path: ["rationale","correct","zh"],
    before: "移情是将对一个人的感情（通常是像父母这样的重要人物）无意识地转移到另一个人身上（在这种情况下是护士）。患者正在将对母亲的情感投射到护士身上。",
    after: "移情是将对一个人的感情（通常是像父母这样的重要人物）无意识地转移到另一个人身上（在这种情况下是护士）。患者正在将对母亲的情感转移到护士身上。",
  }),
];

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) runPatch(ops);
