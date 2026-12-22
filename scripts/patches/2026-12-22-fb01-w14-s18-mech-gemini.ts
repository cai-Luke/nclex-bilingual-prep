// MAINT-2026-12-22-FB01-W14-S18-MECH · fb01-w14-gagent-s18 (gemini-canonical)
// Preconditions from a8211731116f7e828a52f90aafa991f63e308130
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gemini_b8_09",
    path: ["stem", "zh"],
    before: "在给阿片类药物过量的患者服用纳洛酮后，护士最重要的行动是什么？",
    after: "在为阿片类药物过量的患者给予纳洛酮后，护士最重要的行动是什么？",
    note: "s18 Q19 M2 zh_defect: 服用 means the client takes it by mouth; EN \"administering\" = 给予. Safety-relevant route wording; needs source-backed independent review.",
  }),
]);
