// MAINT-2026-12-23-FB01-W16-MAINT · W16 batch C maintenance (visual-canonical)
// Preconditions from 718b0671f27fa355ede68a683c0e21afa65a2bad
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "ekg_b2_mc_01",
    path: ["stem"],
    before: {"en": "The nurse is reviewing a client's telemetry monitor and notes a rapid, irregular rhythm with no discernible P waves. The baseline appears wavy and chaotic. Which rhythm should the nurse document?", "zh": "护士正在查看患者的遥测监护仪，并注意到一种快速、不规则的心律，没有明显的P波。基线显得波浪起伏且混乱。护士应记录哪种心律？"},
    after: {"en": "The nurse is reviewing a client's telemetry strip. Which rhythm should the nurse document?", "zh": "护士正在查看患者的遥测心电图。护士应记录哪种心律？"},
    note: "MAINT-2026-12-23-FB01-W16-MAINT: s19 Q33: stem no longer narrates the strip (rapid, irregular, no P waves, chaotic baseline), so the rhythm strip carries the answer. Key C unchanged.",
  }),
]);
