// MAINT-2026-12-20-FB01-W11-S15-MECH · fb01-w11-gagent-s15
// Preconditions from 3a4f98730767c64e322e68de876eff45e1ee859d
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gemini_c8_09",
    path: ["options", 0, "zh"],
    before: "在穿刺部位涂抹无菌加压敷料。",
    after: "在穿刺部位覆盖无菌封闭敷料。",
    note: "s15 Q52 M1. Translate sterile occlusive dressing as 封闭敷料 in option D.",
  }),
  setValue({
    id: "gemini_c8_09",
    path: ["rationale", "correct", "zh"],
    before: "必须首先清洁皮肤以保持无菌。随后进行麻醉，以最大限度地减轻深部进针时的疼痛。随后抽取液体，最后用加压敷料覆盖部位，以防止空气进入或感染。",
    after: "必须首先清洁皮肤以保持无菌。随后进行麻醉，以最大限度地减轻深部进针时的疼痛。随后抽取液体，最后用封闭敷料覆盖部位，以防止空气进入或感染。",
    note: "s15 Q52 M1. Use the same occlusive dressing in the final step.",
  }),
  setValue({
    id: "gemini_c8_09",
    path: ["rationale", "byChoice", 3, "zh"],
    before: "最后涂抹加压敷料以密封穿刺部位。",
    after: "最后覆盖封闭敷料以密封穿刺部位。",
    note: "s15 Q52 M1. Explain the seal made by dressing D.",
  }),
  setValue({
    id: "gemini_c8_09",
    path: ["glossary", 0, "termZh"],
    before: "加压敷料/封闭敷料",
    after: "封闭敷料",
    note: "s15 Q52 M1. Align the glossary with the occlusive dressing in option D.",
  }),
  setValue({
    id: "gemini_p2_08",
    path: ["clozeStem", "en"],
    before: "When delegating a task, the nurse must ensure the right {{1}} and providing the right {{2}}.",
    after: "When delegating a task, the nurse must ensure the right {{1}} and provide the right {{2}}.",
    note: "s15 Q6 M2. Use parallel verbs after must and preserve both placeholders.",
  }),
  setValue({
    id: "gemini_backfill_mx_medsafe_06",
    path: ["rationale", "byChoice", 3, "en"],
    before: "Drawing Regular (clear) insulin before NPH (cloudy) is safe because it prevents contaminating the rapid-acting vial with intermediate-acting insulin.",
    after: "Drawing Regular (clear) insulin before NPH (cloudy) is safe because it prevents contaminating the short-acting (Regular) vial with intermediate-acting insulin.",
    note: "s15 Q15 M5. Identify Regular as short-acting and NPH as intermediate-acting.",
  }),
  setValue({
    id: "gemini_backfill_mx_medsafe_06",
    path: ["rationale", "byChoice", 3, "zh"],
    before: "在 NPH（浊）之前吸入普通（清）胰岛素是安全的，因为这能防止快速胰岛素瓶受到中效胰岛素的污染。",
    after: "在 NPH（浊）之前抽取普通（清）胰岛素是安全的，因为这能防止短效（普通）胰岛素瓶受到中效胰岛素的污染。",
    note: "s15 Q15 M5. Use 抽取 for syringe preparation and 短效 for Regular.",
  }),
]);
