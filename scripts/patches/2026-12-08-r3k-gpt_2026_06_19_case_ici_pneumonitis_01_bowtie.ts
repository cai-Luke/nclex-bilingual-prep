/** BL-08 U074. Remove the unspecified platelet result from the monitoring rationale. */
import { pathToFileURL } from "node:url";
import { runPatch, setValue, type PatchOp } from "../patch-raw";

const id = "gpt_2026_06_19_case_ici_pneumonitis_01_bowtie";

export const ops: PatchOp[] = [
  setValue({
    id,
    path: ["rationale", "byChoice", 10, "en"],
    before: "Incorrect. The platelet count is normal and does not track pneumonitis response to oxygen and corticosteroids.",
    after: "Incorrect. Platelet count does not show whether the client’s breathing and oxygenation improve after treatment.",
  }),
  setValue({
    id,
    path: ["rationale", "byChoice", 10, "zh"],
    before: "不正确。血小板计数正常，也不能反映肺炎经氧疗和糖皮质激素治疗后的反应。",
    after: "不正确。血小板计数无法反映治疗后患者的呼吸和氧合是否改善。",
  }),
];

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  runPatch(ops);
}
