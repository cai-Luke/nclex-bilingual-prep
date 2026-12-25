// MAINT-2026-12-24-FB01-S24-INJ01-BLEB · s24 injection_site _01 bleb rationale (gpt-canonical)
// Preconditions from c9c00cbcc9428eaa22dced9b0358d6c2456da388
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gpt_injection_smoke_2026_06_15_mc_intradermal_01",
    path: ["rationale", "correct", "en"],
    before: "A shallow needle angle with the tip in the dermis and a small bleb is consistent with intradermal administration.",
    after: "A shallow needle angle with the tip in the dermis, just below the epidermis, is consistent with intradermal administration.",
    note: "s24 Q33 sibling _01 (Neon/Workasaurus): rationale claimed a bleb the rendered diagram does not show; glossary entry for the removed term dropped. Key A unchanged.",
  }),
  setValue({
    id: "gpt_injection_smoke_2026_06_15_mc_intradermal_01",
    path: ["rationale", "correct", "zh"],
    before: "针头角度很浅，针尖位于真皮层，并出现小皮丘，符合皮内给药。",
    after: "针头角度很浅，针尖位于表皮下方的真皮层，符合皮内给药。",
    note: "s24 Q33 sibling _01 (Neon/Workasaurus): rationale claimed a bleb the rendered diagram does not show; glossary entry for the removed term dropped. Key A unchanged.",
  }),
  setValue({
    id: "gpt_injection_smoke_2026_06_15_mc_intradermal_01",
    path: ["glossary"],
    before: [{"termEn": "Intradermal", "termZh": "皮内", "defZh": "进入真皮层的给药途径，通常用于小剂量试验或特定疫苗。"}, {"termEn": "Dermis", "termZh": "真皮", "defZh": "位于表皮下方、皮下组织上方的皮肤层。"}, {"termEn": "Bleb", "termZh": "皮丘", "defZh": "皮内注射后皮肤表面出现的小隆起。"}],
    after: [{"termEn": "Intradermal", "termZh": "皮内", "defZh": "进入真皮层的给药途径，通常用于小剂量试验或特定疫苗。"}, {"termEn": "Dermis", "termZh": "真皮", "defZh": "位于表皮下方、皮下组织上方的皮肤层。"}],
    note: "s24 Q33 sibling _01 (Neon/Workasaurus): rationale claimed a bleb the rendered diagram does not show; glossary entry for the removed term dropped. Key A unchanged.",
  }),
]);
