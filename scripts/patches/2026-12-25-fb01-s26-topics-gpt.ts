// MAINT-2026-12-25-FB01-S26-TOPICS · s26 topic-only moves (Q11, Q58, Q60) (gpt-canonical)
// Preconditions from 1b6bef19c346fb70b35d770e7f41b85a3682b3b8
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gpt_canonical_sata_preeclampsia_031",
    path: ["topic"],
    before: "Adult Health & Wellness",
    after: "Maternal-Newborn Care & Teaching",
    note: "Q58 Astra Pro s26 M15 independent topic ruling (sha ff25364d…); existing topic, same category; key/content unchanged.",
  }),
]);
