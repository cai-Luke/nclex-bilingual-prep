// MAINT-2026-12-25-FB01-S31-FEEDBACK · s31 feedback R2 (Q25 strategy, Q20 s4) (gemini-canonical)
// Preconditions from fa4fcde8fd5d55cde6f2d8612a1c68bb64d92d56
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gemini_jun05_a_sata_bowel_elimination_20",
    path: ["testTakingStrategy"],
    before: {"en": "Look for natural, non-pharmacological lifestyle changes for health promotion. Avoid any options that suggest long-term or daily dependence on stimulant laxatives.", "zh": "寻找用于健康促进的自然、非药物的生活方式改变。避免选择任何暗示长期或每日依赖刺激性泻药的选项。"},
    after: {"en": "Prioritize adequate individualized fluids, fiber, regular activity and bowel routines. Daily stimulant laxatives should be used only as part of an individualized treatment plan, not automatically recommended.", "zh": "优先考虑符合个人需要的液体摄入、膳食纤维、规律活动及排便习惯。不应一概建议每天使用刺激性泻药；如需每日使用，应纳入个体化治疗计划。"},
    note: "s31 #223 R2: Workasaurus exact-head review RETURN (receipt f66e5692…): reviewer exact EN/ZH; key/IDs/order unchanged.",
  }),
  setValue({
    id: "gemini_gap_hl_hipaa_03",
    path: ["highlight", "segments", {"id": "s4"}],
    before: {"id": "s4", "en": "Disposes of a paper client medication list in the regular trash can next to the nurses' station.", "zh": "将一张纸质患者药物清单扔进护士站旁边的普通垃圾桶里。", "selectable": true},
    after: {"id": "s4", "en": "Disposes of a paper medication list containing a client's name in the regular trash can next to the nurses' station.", "zh": "将一张含有患者姓名的纸质用药清单扔进护士站旁边的普通垃圾桶里。", "selectable": true},
    note: "s31 #223 R2: Workasaurus exact-head review RETURN (receipt f66e5692…): reviewer exact EN/ZH; key/IDs/order unchanged.",
  }),
]);
