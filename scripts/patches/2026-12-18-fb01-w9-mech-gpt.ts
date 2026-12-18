// MAINT-2026-12-18-FB01-W9-MECH · preconditions from 8d2f0ba7ee3de7c17ca7274add3f7325f4e0962a
// Claude-triaged mechanical fixes from Clanker runs fb01-w9-gagent-s13 and fb01-w9-gptdot-s04. No key changes.
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gpt_deepen_2026_06_22_b_moc2_07",
    path: ["blanks", 0, "acceptable"],
    before: ["skilled nursing visits", "skilled nursing visit", "skilled nursing", "home health nursing", "visiting nurse service"],
    after: ["skilled nursing visits", "skilled nursing visit", "skilled nursing", "home health nursing", "visiting nurse service", "home health", "home health visits"],
    note: "s13 grader gap: \"home health\" is equivalent to accepted \"home health nursing\" for this labelled nursing-service blank.",
  }),
  setValue({
    id: "gpt_gap_jun11_fib_norovirus_outbreak_02",
    path: ["blanks", 1, "acceptable"],
    before: ["chlorine bleach solution", "bleach solution", "EPA-registered disinfectant effective against norovirus", "EPA registered disinfectant effective against norovirus", "chlorine bleach", "norovirus-effective disinfectant"],
    after: ["chlorine bleach solution", "bleach solution", "EPA-registered disinfectant effective against norovirus", "EPA registered disinfectant effective against norovirus", "chlorine bleach", "norovirus-effective disinfectant", "bleach"],
    note: "s13 grader gap: \"bleach\" = accepted \"chlorine bleach\"/\"bleach solution\".",
  }),
  setValue({
    id: "gpt_gap_2026_06_12_nonmcq_balanced_cloze_food_med_access_08",
    path: ["dropdowns", 0, "options", 0, "zh"],
    before: "食物不安全和药物可及性障碍",
    after: "食物获取无保障和药物可及性障碍",
    note: "s04 ZH: food insecurity = unreliable access, not unsafe food.",
  }),
  setValue({
    id: "gpt_gap_2026_06_12_nonmcq_balanced_cloze_food_med_access_08",
    path: ["glossary", 0, "termZh"],
    before: "食物不安全",
    after: "食物获取无保障",
    note: "s04 ZH glossary term to match.",
  }),
  setValue({
    id: "gpt_2026_07_03_2114_t3_insulin_correction_fib_04",
    path: ["blanks", 0, "prompt", "zh"],
    before: "insulin lispro units",
    after: "单位（赖脯胰岛素）",
    note: "s04 ZH: prompt label was English.",
  }),
  setValue({
    id: "gpt_2026_07_03_2114_t3_insulin_correction_fib_04",
    path: ["rationale", "byChoice", 0, "zh"],
    before: "选择包含 312 mg/dL 的范围。该数值高于 301 且未超过 350，因此医嘱剂量为 8 units。",
    after: "选择包含 312 mg/dL 的范围。该数值高于 301 且未超过 350，因此医嘱剂量为 8 单位。",
    note: "s04 ZH: unit left in English.",
  }),
  setValue({
    id: "vit_gpt_2026_07_02_t01_002",
    path: ["stem", "zh"],
    before: "成人患者 open colectomy 后 4 小时说：“我觉得很虚弱。”敷料上只有少量渗液阴影。护士查看生命体征趋势。护士应采取哪些措施？选择所有适用项。",
    after: "成人患者 开腹结肠切除术 后 4 小时说：“我觉得很虚弱。”敷料上只有少量渗液阴影。护士查看生命体征趋势。护士应采取哪些措施？选择所有适用项。",
    note: "s04 ZH: surgery name untranslated.",
  }),
  setValue({
    id: "vit_gpt_2026_07_02_t01_002",
    path: ["rationale", "byChoice", 3, "zh"],
    before: "疼痛可能让 pulse 上升，但不能解释趋势中 MAP 下降和 pulse pressure 变窄。",
    after: "疼痛可能让 脉搏 上升，但不能解释趋势中 MAP 下降和 脉压 变窄。",
    note: "s04 ZH: pulse/pulse pressure untranslated.",
  }),
  setValue({
    id: "vit_gpt_2026_07_02_t01_002",
    path: ["rationale", "byChoice", 5, "zh"],
    before: "活动可能加重不稳定，并延误对可能 hemorrhage 模式的评估。",
    after: "活动可能加重不稳定，并延误对可能 出血 模式的评估。",
    note: "s04 ZH: hemorrhage untranslated.",
  }),
  setValue({
    id: "gpt_canonical_cloze_panic_attack_051",
    path: ["rationale", "correct", "zh"],
    before: "恐慌发作时，护士应陪伴患者，使用平静简短语言，并指导呼吸或接地技巧。详细解释可能加重焦虑。",
    after: "恐慌发作时，护士应陪伴患者，使用平静简短语言，并指导呼吸或着陆（回到当下）技巧。详细解释可能加重焦虑。",
    note: "s04 ZH: psychological grounding, not electrical.",
  }),
  setValue({
    id: "gpt_canonical_cloze_panic_attack_051",
    path: ["glossary", 1, "termZh"],
    before: "接地技巧",
    after: "着陆（回到当下）技巧",
    note: "s04 ZH glossary term to match.",
  }),
  setValue({
    id: "gpt_gap_2026_06_10_b_or_wheelchair_transfer_03",
    path: ["options", 4, "en"],
    before: "Position the wheelchair at a slight angle next to the bed on the client's stronger side.",
    after: "Position the wheelchair at a slight angle next to the bed so the bed is on the client's stronger side.",
    note: "s04 EN friction: client is in the chair; state the bed is on the stronger side.",
  }),
  setValue({
    id: "gpt_gap_2026_06_10_b_or_wheelchair_transfer_03",
    path: ["options", 4, "zh"],
    before: "将轮椅以轻微角度放在床旁、靠近患者较有力的一侧。",
    after: "将轮椅以轻微角度放在床旁，使床位于患者较有力的一侧。",
    note: "s04 ZH to match.",
  }),
]);
