// MAINT-2026-12-17-FB01-S10 · preconditions from 3e7b1e8e911fdc6d4e2c9112cf49bc6703ecf394
// Workasaurus independent adjudication 2026-12-17 03:20 UTC: stored option F feedback (finder's display letter was A). Key unchanged.
import { runPatch, setValue } from "../patch-raw";

const id = "claude_a_sata_mmr_vaccine_48";

runPatch([
  setValue({
    id,
    path: ["rationale", "byChoice", { refId: "F" }, "en"],
    before:
      "Mild illness with low-grade fever is a precaution, not a contraindication; a mild cold without fever is not a reason to defer vaccination.",
    after:
      "A mild acute illness, such as a cold, with or without a low-grade fever, is neither a contraindication nor a precaution. Moderate or severe acute illness, with or without fever, is a precaution.",
    note: "Reviewer wording; CDC Pink Book ch. 2 and ACIP Table 4-1.",
  }),
  setValue({
    id,
    path: ["rationale", "byChoice", { refId: "F" }, "zh"],
    before: "低热的轻度疾病是注意事项，而非禁忌证；不伴发热的轻度感冒不是推迟接种的理由。",
    after: "轻度急性疾病（如感冒），无论是否伴低热，既不是接种禁忌证，也不是接种注意事项。中度或重度急性疾病，无论是否发热，属于接种注意事项。",
    note: "Reviewer-supplied ZH.",
  }),
]);
