// MAINT-2026-12-25-FB01-S30-Q3: exact Astra Pro approved repair text, pending independent exact-head review.
// Preconditions from e4161aa1f53e1b941f1b6d40e34176ca25047b7d.
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "claude_a_mc_surgical_timeout_50",
    path: ["rationale", "byChoice", { refId: "A" }],
    before: {
      refId: "A",
      en: "Instrument counts are performed but are not the focus of the time-out; they occur at multiple points during and at the end of the procedure.",
      zh: "器械清点会进行，但不是暂停的关注点；它们在手术过程中和结束时的多个时间点进行。",
    },
    after: {
      refId: "A",
      en: "When surgical counts are indicated, establish a baseline before the procedure and repeat counts as required for the procedure and items used. Counting helps prevent retained items. The time-out focuses on confirming the patient, site and procedure.",
      zh: "需要清点手术物品时，应在手术开始前进行首次清点，建立基数，并根据手术和所用物品的要求再次清点。清点有助于防止物品遗留体内。手术暂停核查的重点是确认患者身份、手术部位和手术项目。",
    },
    note: "s30 Q3: Astra Pro exact EN/ZH feedback on baseline counts; no option, key, ID, order, stem or scoring change.",
  }),
]);
