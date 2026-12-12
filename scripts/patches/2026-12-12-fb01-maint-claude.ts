import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "claude_a_mc_alendronate_teaching_49",
    path: ["options"],
    before: [{"id": "B", "en": "Take the tablet with a full glass of orange juice to enhance calcium absorption.", "zh": "用一整杯橙汁送服药片以促进钙的吸收。"}, {"id": "D", "en": "Take the tablet first thing in the morning with a full glass of plain water and remain upright for at least 30 minutes.", "zh": "早晨起床后立即用一整杯白开水服药，并保持直立至少30分钟。"}, {"id": "A", "en": "Crush the tablet and sprinkle it on soft food if swallowing is difficult.", "zh": "如果吞咽困难，将药片压碎撒在软食上服用。"}, {"id": "C", "en": "Lie down for 30 minutes after taking the medication to prevent dizziness.", "zh": "服药后躺下30分钟以防头晕。"}],
    after: [{"id": "B", "en": "Take the tablet with a full glass of orange juice to enhance calcium absorption.", "zh": "用一整杯橙汁送服药片以促进钙的吸收。"}, {"id": "D", "en": "Take the tablet first thing in the morning with a full glass of plain water and remain upright for at least 30 minutes and until after the first food of the day.", "zh": "早晨起床后立即用一整杯白开水服药，并保持直立至少30分钟，直到吃完当天的第一餐。"}, {"id": "A", "en": "Crush the tablet and sprinkle it on soft food if swallowing is difficult.", "zh": "如果吞咽困难，将药片压碎撒在软食上服用。"}, {"id": "C", "en": "Lie down for 30 minutes after taking the medication to prevent dizziness.", "zh": "服药后躺下30分钟以防头晕。"}],
    note: "MAINT-2026-12-12-FB01-MAINT alendronate: label instruction is to stay upright at least 30 minutes AND until after the first food of the day (FOSAMAX prescribing information, Dosage and Administration). Key D unchanged.",
  }),
  setValue({
    id: "claude_a_mc_alendronate_teaching_49",
    path: ["rationale"],
    before: {"correct": {"en": "Bisphosphonates like alendronate can cause esophageal irritation and ulceration. Taking it with a full glass of water on an empty stomach maximizes absorption; remaining upright for at least 30 minutes prevents esophageal reflux of the medication.", "zh": "阿仑膦酸钠等双膦酸盐可引起食管刺激和溃疡。空腹用一整杯水服用可最大化吸收；保持直立至少30分钟防止药物食管反流。"}, "byChoice": [{"refId": "B", "en": "Acidic juices and food reduce bisphosphonate absorption; only plain water should be used.", "zh": "酸性果汁和食物会降低双膦酸盐的吸收；只应使用白开水。"}, {"refId": "C", "en": "Lying down after taking alendronate increases the risk of esophageal ulceration from medication reflux; the client must remain upright.", "zh": "服用阿仑膦酸钠后躺下会因药物反流增加食管溃疡风险；患者必须保持直立。"}, {"refId": "D", "en": "First thing in the morning on an empty stomach with plain water and upright posture for 30 minutes is the correct and essential administration technique.", "zh": "早晨第一件事，空腹，用白开水，服药后保持直立30分钟，是正确且必要的给药技术。"}, {"refId": "A", "en": "Bisphosphonate tablets must not be crushed; crushing changes absorption and increases esophageal irritation risk.", "zh": "双膦酸盐药片不得压碎；压碎会改变吸收并增加食管刺激风险。"}]},
    after: {"correct": {"en": "Bisphosphonates like alendronate can cause esophageal irritation and ulceration. Taking it with a full glass of water on an empty stomach maximizes absorption; remaining upright for at least 30 minutes and until after the first food of the day prevents esophageal reflux of the medication.", "zh": "阿仑膦酸钠等双膦酸盐可引起食管刺激和溃疡。空腹用一整杯水服用可最大化吸收；保持直立至少30分钟并直到吃完当天第一餐，可防止药物食管反流。"}, "byChoice": [{"refId": "B", "en": "Acidic juices and food reduce bisphosphonate absorption; only plain water should be used.", "zh": "酸性果汁和食物会降低双膦酸盐的吸收；只应使用白开水。"}, {"refId": "C", "en": "Lying down after taking alendronate increases the risk of esophageal ulceration from medication reflux; the client must remain upright.", "zh": "服用阿仑膦酸钠后躺下会因药物反流增加食管溃疡风险；患者必须保持直立。"}, {"refId": "D", "en": "First thing in the morning on an empty stomach with plain water and upright posture for at least 30 minutes and until after the first food of the day is the correct and essential administration technique.", "zh": "早晨第一件事，空腹，用白开水，服药后保持直立至少30分钟并直到吃完当天第一餐，是正确且必要的给药技术。"}, {"refId": "A", "en": "Bisphosphonate tablets must not be crushed; crushing changes absorption and increases esophageal irritation risk.", "zh": "双膦酸盐药片不得压碎；压碎会改变吸收并增加食管刺激风险。"}]},
    note: "MAINT-2026-12-12-FB01-MAINT",
  }),
  setValue({
    id: "claude_a_mc_alendronate_teaching_49",
    path: ["testTakingStrategy"],
    before: {"en": "Alendronate rules: empty stomach + plain water only + first thing AM + stay UPRIGHT ≥30 minutes. Never crush, never lie down, never take with food or juice.", "zh": "阿仑膦酸钠规则：空腹+仅用白开水+早晨第一件事+保持直立≥30分钟。不要压碎、不要躺下、不要与食物或果汁同服。"},
    after: {"en": "Alendronate rules: empty stomach + plain water only + first thing AM + stay UPRIGHT ≥30 minutes and until after the first food of the day. Never crush, never lie down, never take with food or juice.", "zh": "阿仑膦酸钠规则：空腹+仅用白开水+早晨第一件事+保持直立≥30分钟并直到吃完当天第一餐。不要压碎、不要躺下、不要与食物或果汁同服。"},
    note: "MAINT-2026-12-12-FB01-MAINT",
  }),
]);
