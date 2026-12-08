/** BL-08 U084. Identify each dropdown answer by its content in both locales. */
import { pathToFileURL } from "node:url";
import { runPatch, setValue, type PatchOp } from "../patch-raw";

const id = "gpt_format9c_pn_peripheral_central_access";

export const ops: PatchOp[] = [
  setValue({
    id,
    path: ["rationale", "byChoice", 0, "en"],
    before: "For dropdown 1, peripheral PN fits the stated short-duration and 820 mOsm/L criteria; central PN is not required by these facts, and enteral feeding is not the ordered route.",
    after: "Peripheral parenteral nutrition fits the stated short-duration and 820 mOsm/L criteria; central PN is not required by these facts, and enteral feeding is not the ordered route.",
  }),
  setValue({
    id,
    path: ["rationale", "byChoice", 0, "zh"],
    before: "第 1 空中，外周 PN 符合题干给出的短期疗程和 820 mOsm/L 标准；这些事实并不要求中心 PN，且肠内营养不是医嘱途径。",
    after: "外周肠外营养符合题干给出的短期疗程和 820 mOsm/L 标准。这些条件并不要求中心静脉肠外营养，且肠内营养不是医嘱途径。",
  }),
  setValue({
    id,
    path: ["rationale", "byChoice", 1, "en"],
    before: "For dropdown 2, frequent peripheral-site assessment is essential because phlebitis and infiltration are access-related risks; omitting site checks is unsafe, and glucose monitoring alone does not address the access risk.",
    after: "Frequent peripheral-site assessment is essential because phlebitis and infiltration are access-related risks; omitting site checks is unsafe, and glucose monitoring alone does not address the access risk.",
  }),
  setValue({
    id,
    path: ["rationale", "byChoice", 1, "zh"],
    before: "第 2 空中，频繁评估外周部位很重要，因为静脉炎和渗漏属于通路风险；不检查部位不安全，仅监测血糖也不能覆盖通路风险。",
    after: "频繁评估外周输注部位很重要，因为静脉炎和渗漏都与通路有关。不检查输注部位不安全，仅监测血糖也无法监测这些通路风险。",
  }),
  setValue({
    id,
    path: ["rationale", "byChoice", 2, "en"],
    before: "For dropdown 3, the stated criteria place the more hyperosmolar 1150 mOsm/L formulation in central circulation; the same peripheral IV or a feeding tube would not match the ordered PN route and osmolarity context.",
    after: "Central venous access with the catheter tip in the central circulation is appropriate for the more hyperosmolar 1150 mOsm/L formulation under the stated criteria. The same peripheral IV or a feeding tube would not match the ordered PN route and osmolarity context.",
  }),
  setValue({
    id,
    path: ["rationale", "byChoice", 2, "zh"],
    before: "第 3 空中，根据题干所述标准，1150 mOsm/L 的高渗配方应进入中心循环；继续使用同一外周静脉或改用喂养管均不符合该 PN 医嘱及渗透浓度背景。",
    after: "根据题干所述标准，1150 mOsm/L 的较高渗透浓度配方适合经导管尖端位于中心循环的中心静脉通路输注。继续使用同一外周静脉或改用喂养管，均不符合该肠外营养医嘱的给药途径和渗透浓度要求。",
  }),
];

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  runPatch(ops);
}
