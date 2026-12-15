// MAINT-2026-12-15-FB01-REWRITE-D r3 · preconditions from b16a680ce25bd8ea298f6bb6cbf1a20ea4260d61
import { replaceText, runPatch } from "../patch-raw";

const id = "gen_psi_batch2_05";

runPatch([
  replaceText({
    id,
    path: ["stem", "en"],
    before:
      "What interval, in hours, does the prescribing information recommend between the evening dose and the trough blood draw?",
    after:
      "According to section 2.3 of the U.S. prescribing information for lithium carbonate capsules, how many hours after the evening dose is the target trough draw?",
    note: "Workasaurus r2 RETURN: name the governing label (capsule PI §2.3 = 12 h); extended-release labeling gives 8–12 h.",
  }),
  replaceText({
    id,
    path: ["stem", "zh"],
    before: "根据药品说明书，测定血锂谷浓度应在晚间服药后多少小时采血？",
    after: "根据美国碳酸锂胶囊说明书第 2.3 节，血锂谷浓度的目标采血时间为晚间服药后多少小时？",
    note: "Workasaurus r2 RETURN: ZH wording supplied by the reviewer, matching EN.",
  }),
]);
