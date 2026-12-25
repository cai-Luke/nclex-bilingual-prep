// MAINT-2026-12-25-FB01-S26-TOPICS · s26 topic-only moves (Q11, Q58, Q60) (claude-canonical)
// Preconditions from 1b6bef19c346fb70b35d770e7f41b85a3682b3b8
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "claude_a_sata_cultural_eol_38",
    path: ["topic"],
    before: "Suicide & Crisis Intervention",
    after: "Therapeutic Communication",
    note: "Q60 (Claude-authored item; non-Claude topic ruling) Astra Pro s26 M15 independent topic ruling (sha ff25364d…); existing topic, same category; key/content unchanged.",
  }),
]);
