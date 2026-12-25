// MAINT-2026-12-25-FB01-S28-ROUTINE · s28 routine key-safe wording, ZH and topic fixes (visual-canonical)
// Preconditions from 8c0fbdda083ca6538841fa3cf7ba3d4ed613bc52
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "ekg_b5_mc_09",
    path: ["rationale", "correct", "zh"],
    before: "低钾血症（血清钾 < 3.5 mEq/L）导致心室复极延迟，这在心电图上表现为T波低平或倒置、ST段压低以及明显的U波出现。导泻呕吐导致通过胃内容物和肾脏流失钾，常用诱发低钾血症。",
    after: "低钾血症（血清钾 < 3.5 mEq/L）导致心室复极延迟，这在心电图上表现为T波低平或倒置、ST段压低以及明显的U波出现。导泻呕吐导致通过胃内容物和肾脏流失钾，常诱发低钾血症。",
    note: "s28 Q18#1 (zh_defect): key-safe wording fix; key, options order and scoring unchanged.",
  }),
  setValue({
    id: "ekg_b5_mc_09",
    path: ["testTakingStrategy", "en"],
    before: "Associate the purge behavior (loss of potassium) with the clinical laboratory correlation (hypokalemia). Memorize the classic ECG signs of hypokalemia: flat T waves, ST depression, and prominent U waves. Select hypokalemia.",
    after: "Purging causes potassium loss, so expect hypokalemia. Memorize the classic ECG signs of hypokalemia: flat T waves, ST depression, and prominent U waves. Select hypokalemia.",
    note: "s28 Q18#2 (english_friction): key-safe wording fix; key, options order and scoring unchanged.",
  }),
  setValue({
    id: "ekg_b5_mc_09",
    path: ["testTakingStrategy", "zh"],
    before: "将导泻/呕吐行为（流失钾）与临床实验室指标联系起来（低钾血症）。记忆低钾血症的经典心电图表现：T波低平、ST段压低和明显的U波。选择低钾血症。",
    after: "导泻/呕吐会造成钾流失，因此应考虑低钾血症。记忆低钾血症的经典心电图表现：T波低平、ST段压低和明显的U波。选择低钾血症。",
    note: "s28 Q18#2 (english_friction): key-safe wording fix; key, options order and scoring unchanged.",
  }),
  setValue({
    id: "ekg_b3_mc_07",
    path: ["rationale", "correct", "en"],
    before: "Third-degree atrioventricular (complete) AV block represents complete electrical dissociation between the atria and ventricles. The SA node stimulates the atria regularly (producing P waves), while an independent ectopic pacemaker below the block stimulates the ventricles (producing QRS complexes). There is no relationship between P waves and QRS complexes, resulting in variable PR intervals.",
    after: "Third-degree (complete) atrioventricular (AV) block represents complete electrical dissociation between the atria and ventricles. The SA node stimulates the atria regularly (producing P waves), while an independent ectopic pacemaker below the block stimulates the ventricles (producing QRS complexes). There is no relationship between P waves and QRS complexes, resulting in variable PR intervals.",
    note: "s28 Q9 (duplicate_phrase): key-safe wording fix; key, options order and scoring unchanged.",
  }),
  setValue({
    id: "ekg_b4_sata_07",
    path: ["stem", "en"],
    before: "An adult on telemetry suddenly becomes unresponsive, has no normal breathing and has no palpable pulse. The monitor shows the tracing below. Which interventions belong in the immediate response at collapse? Select all that apply.",
    after: "An adult on telemetry suddenly becomes unresponsive, has no normal breathing and has no palpable pulse. The monitor shows this tracing. Which interventions belong in the immediate response at collapse? Select all that apply.",
    note: "s28 Q39 (english_friction; render-checked: the strip is above the stem): key-safe wording fix; key, options order and scoring unchanged.",
  }),
  setValue({
    id: "ekg_b4_sata_07",
    path: ["stem", "zh"],
    before: "一名接受遥测心电监护的成人突然失去反应，无正常呼吸，触不到脉搏。监护仪显示下方波形。此刻应立即采取哪些措施？请选择所有适用项。",
    after: "一名接受遥测心电监护的成人突然失去反应，无正常呼吸，触不到脉搏。监护仪显示如图波形。此刻应立即采取哪些措施？请选择所有适用项。",
    note: "s28 Q39 (english_friction; render-checked): key-safe wording fix; key, options order and scoring unchanged.",
  }),
]);
