import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gpt_gap_2026_06_12_nonmcq_balanced_case_pressure_injury_nutrition_03",
    path: ["caseStudy", "stages", {"id": "stage_1_skin"}, "exhibits", {"id": "skin_nutrition"}, "content"],
    before: {"en": "Sacrum: 4 cm × 3 cm nonblanchable redness, skin intact. Linens damp twice this shift. Ate 25% of meals for two days. Albumin 2.8 g/dL. Turning schedule posted at bedside.", "zh": "骶尾部：4 cm × 3 cm 不可褪色红斑，皮肤完整。本班床单两次潮湿。两天每餐进食 25%。白蛋白 2.8 g/dL。床旁张贴翻身计划。"},
    after: {"en": "Sacrum: 3 cm × 2 cm nonblanchable redness, skin intact. Linens damp twice this shift. Ate 25% of meals for two days. Albumin 2.8 g/dL. Turning schedule posted at bedside.", "zh": "骶尾部：3 cm × 2 cm 不可褪色红斑，皮肤完整。本班床单两次潮湿。两天每餐进食 25%。白蛋白 2.8 g/dL。床旁张贴翻身计划。"},
    note: "MAINT-2026-12-11-PINUT (consistency): Stage 1 recorded the sacral redness as 4 cm × 3 cm, but Stage 3 (next day) gives 'yesterday 3 cm × 2 cm, today 4 cm × 3 cm', which P5 keys. Stage 1 now records 3 cm × 2 cm. No part keys the Stage 1 size.",
  }),
  setValue({
    id: "gpt_gap_2026_06_12_nonmcq_balanced_case_pressure_injury_nutrition_03",
    path: ["caseStudy", "stages", {"id": "stage_2_plan"}],
    before: {"id": "stage_2_plan", "title": {"en": "Stage 2: Care plan update", "zh": "第 2 阶段：护理计划更新"}, "exhibits": [{"id": "care_plan", "title": {"en": "Interventions under review", "zh": "待审查干预"}, "content": {"en": "Nursing assistant asks whether to massage the reddened sacrum. Family asks about a donut cushion. Dietitian consult is available today. Heel protectors and moisture barrier are stocked on the unit.", "zh": "护理助理询问是否按摩发红骶尾部。家属询问是否使用环形垫。今天可进行营养师会诊。病区备有足跟保护器和防潮屏障。"}}]},
    after: {"id": "stage_2_plan", "title": {"en": "Stage 2: Later the same shift", "zh": "第 2 阶段：同一班次稍后"}, "exhibits": [{"id": "care_plan", "title": {"en": "Afternoon notes", "zh": "下午记录"}, "content": {"en": "Sacral redness unchanged: 3 cm × 2 cm, nonblanchable, skin intact. Incontinent of urine once more since the last check. Ate 25% of lunch. The nursing assistant asks whether to massage the reddened sacrum. The family asks about a donut cushion.", "zh": "骶尾部红斑无变化：3 cm × 2 cm，不可褪色，皮肤完整。上次检查后又尿失禁一次。午餐进食 25%。护理助理询问是否按摩发红的骶尾部。家属询问是否使用环形垫。"}}]},
    note: "MAINT-2026-12-11-PINUT (#97 cap, stage split): Stage 2 ('Care plan update', 'Interventions under review') listed the dietitian consult as available and heel protectors and moisture barrier as stocked, cueing P4 D/B/E and P2's second blank, so PR #112 capped P4 at stage_1. It now holds only same-shift data: the redness persists (which P4's stem cites), another incontinence episode, intake, and the nursing assistant's and family's questions. Stage and exhibit IDs kept.",
  }),
  setValue({
    id: "gpt_gap_2026_06_12_nonmcq_balanced_case_pressure_injury_nutrition_03",
    path: ["caseStudy", "stages", {"id": "stage_3_trend"}, "exhibits", {"id": "trend"}, "content"],
    before: {"en": "Yesterday: sacral redness 3 cm × 2 cm. Today: sacral redness 4 cm × 3 cm. Client still eats less than half of meals but accepts vanilla oral supplement.", "zh": "昨天：骶尾部红斑 3 cm × 2 cm。今天：骶尾部红斑 4 cm × 3 cm。患者每餐仍少于一半，但接受香草味口服营养补充剂。"},
    after: {"en": "Yesterday: sacral redness 3 cm × 2 cm. Today: nonblanchable sacral redness 4 cm × 3 cm, skin intact. Client still eats less than half of meals.", "zh": "昨天：骶尾部红斑 3 cm × 2 cm。今天：骶尾部不可褪色红斑 4 cm × 3 cm，皮肤完整。患者每餐仍少于一半。"},
    note: "MAINT-2026-12-11-PINUT (#97 cap): Stage 3 said the client 'accepts vanilla oral supplement', which narrates the nutrition supplementation P4 D and P2's second blank key. Removed; skin status added. Measurements P5 keys unchanged.",
  }),
  setValue({
    id: "gpt_gap_2026_06_12_nonmcq_balanced_case_pressure_injury_nutrition_03",
    path: ["caseStudy", "questions", {"id": "gpt_gap_2026_06_12_nonmcq_balanced_case_pressure_injury_nutrition_03_q4"}, "answerableAfterStageId"],
    before: "stage_1_skin",
    after: "stage_2_plan",
    note: "MAINT-2026-12-11-PINUT (#97): P4's stem cites Stage 2; gate stage_1_skin -> stage_2_plan.",
  }),
  setValue({
    id: "gpt_gap_2026_06_12_nonmcq_balanced_case_pressure_injury_nutrition_03",
    path: ["caseStudy", "questions", {"id": "gpt_gap_2026_06_12_nonmcq_balanced_case_pressure_injury_nutrition_03_q5"}, "answerableAfterStageId"],
    before: "stage_1_skin",
    after: "stage_3_trend",
    note: "MAINT-2026-12-11-PINUT (#97): P5 uses the Stage 3 measurements; gate stage_1_skin -> stage_3_trend.",
  }),
  setValue({
    id: "gpt_gap_2026_06_12_nonmcq_balanced_case_pressure_injury_nutrition_03",
    path: ["caseStudy", "questions", {"id": "gpt_gap_2026_06_12_nonmcq_balanced_case_pressure_injury_nutrition_03_q1"}, "matrix"],
    before: {"rows": [{"id": "r1", "en": "Requires two staff to turn in bed", "zh": "翻身需两名工作人员协助"}, {"id": "r2", "en": "Urinary incontinence with damp linens twice this shift", "zh": "本班两次尿失禁且床单潮湿"}, {"id": "r3", "en": "Ate 25% of meals for two days", "zh": "两天每餐仅吃 25%"}, {"id": "r4", "en": "Sacrum has nonblanchable redness", "zh": "骶尾部有不可褪色红斑"}, {"id": "r5", "en": "Turning schedule posted at bedside", "zh": "床旁张贴翻身计划"}], "columns": [{"id": "c2", "en": "Supports prevention", "zh": "支持预防"}, {"id": "c1", "en": "Increases risk", "zh": "增加风险"}], "selectionMode": "single_per_row"},
    after: {"rows": [{"id": "r1", "en": "Requires two staff to turn in bed", "zh": "翻身需两名工作人员协助"}, {"id": "r2", "en": "Urinary incontinence with damp linens twice this shift", "zh": "本班两次尿失禁且床单潮湿"}, {"id": "r3", "en": "Ate 25% of meals for two days", "zh": "两天每餐仅吃 25%"}, {"id": "r4", "en": "Sacrum has nonblanchable redness", "zh": "骶尾部有不可褪色红斑"}, {"id": "r5", "en": "Turning schedule posted at bedside", "zh": "床旁张贴翻身计划"}], "columns": [{"id": "c2", "en": "Supports prevention", "zh": "支持预防"}, {"id": "c1", "en": "Risk factor or existing skin injury", "zh": "风险因素或已有皮肤损伤"}], "selectionMode": "single_per_row"},
    note: "MAINT-2026-12-11-PINUT (#98): column c1 'Increases risk' treated nonblanchable redness (a Stage 1 pressure injury, NPIAP 2016 staging) as only a risk factor. c1 now reads 'Risk factor or existing skin injury'. Rows, IDs, order and key unchanged.",
  }),
  setValue({
    id: "gpt_gap_2026_06_12_nonmcq_balanced_case_pressure_injury_nutrition_03",
    path: ["caseStudy", "questions", {"id": "gpt_gap_2026_06_12_nonmcq_balanced_case_pressure_injury_nutrition_03_q1"}, "stem"],
    before: {"en": "Using Stage 1 assessment data, classify each finding as increasing pressure-injury risk or supporting prevention.", "zh": "根据第 1 阶段评估资料，将每项发现分类为增加压疮风险或支持预防。"},
    after: {"en": "Using Stage 1 assessment data, classify each finding as a pressure-injury risk factor or existing skin injury, or as supporting prevention.", "zh": "根据第 1 阶段评估资料，将每项发现分类为压力性损伤风险因素或已有皮肤损伤，或支持预防。"},
    note: "MAINT-2026-12-11-PINUT (#98): stem matches the revised column.",
  }),
  setValue({
    id: "gpt_gap_2026_06_12_nonmcq_balanced_case_pressure_injury_nutrition_03",
    path: ["caseStudy", "questions", {"id": "gpt_gap_2026_06_12_nonmcq_balanced_case_pressure_injury_nutrition_03_q1"}, "rationale"],
    before: {"correct": {"en": "Immobility, moisture, poor intake, low albumin, and bony prominence redness increase risk. A written turning schedule supports prevention.", "zh": "不能自行移动、潮湿、摄入差、白蛋白低以及骨突处发红会增加风险。书面翻身计划支持预防。"}, "byChoice": [{"refId": "r1", "en": "Immobility increases sustained pressure over bony prominences.", "zh": "不能移动会增加骨突处持续受压。"}, {"refId": "r2", "en": "Moisture from incontinence increases skin breakdown risk.", "zh": "失禁造成潮湿会增加皮肤破损风险。"}, {"refId": "r3", "en": "Protein-calorie deficit impairs tissue tolerance and healing.", "zh": "蛋白热量不足会降低组织耐受性并影响愈合。"}, {"refId": "r4", "en": "Nonblanchable redness is early pressure injury evidence.", "zh": "不可褪色红斑是早期压力性损伤证据。"}, {"refId": "r5", "en": "A turning schedule reduces duration of pressure and supports prevention.", "zh": "翻身计划可减少受压时间并支持预防。"}]},
    after: {"correct": {"en": "Immobility, moisture, and poor intake increase pressure-injury risk. Nonblanchable redness over the sacrum with intact skin is already a Stage 1 pressure injury, so prevention now also aims to keep it from progressing. A written turning schedule supports prevention.", "zh": "不能自行移动、潮湿和摄入差会增加压力性损伤风险。骶尾部皮肤完整但出现不可褪色红斑，已属于 1 期压力性损伤，因此预防还要防止其进展。书面翻身计划支持预防。"}, "byChoice": [{"refId": "r1", "en": "Immobility increases sustained pressure over bony prominences.", "zh": "不能移动会增加骨突处持续受压。"}, {"refId": "r2", "en": "Moisture from incontinence increases skin breakdown risk.", "zh": "失禁造成潮湿会增加皮肤破损风险。"}, {"refId": "r3", "en": "Protein-calorie deficit impairs tissue tolerance and healing.", "zh": "蛋白热量不足会降低组织耐受性并影响愈合。"}, {"refId": "r4", "en": "Nonblanchable redness of intact skin is a Stage 1 pressure injury: injury has begun, and the area is at risk of deeper damage.", "zh": "皮肤完整但出现不可褪色红斑属于 1 期压力性损伤：损伤已经开始，该部位有发展为更深层损伤的风险。"}, {"refId": "r5", "en": "A turning schedule reduces duration of pressure and supports prevention.", "zh": "翻身计划可减少受压时间并支持预防。"}]},
    note: "MAINT-2026-12-11-PINUT (#98): rationale and r4 feedback name nonblanchable redness as an existing Stage 1 pressure injury (NPIAP 2016). The unsupported 'low albumin' risk wording (albumin is not a row and is not a reliable nutrition marker) is dropped from the summary sentence.",
  }),
  setValue({
    id: "gpt_gap_2026_06_12_nonmcq_balanced_case_pressure_injury_nutrition_03",
    path: ["caseStudy", "questions", {"id": "gpt_gap_2026_06_12_nonmcq_balanced_case_pressure_injury_nutrition_03_q3"}, "options"],
    before: [{"id": "A", "en": "Gather supplies and provide privacy", "zh": "备齐物品并保护隐私"}, {"id": "B", "en": "Cleanse perineal skin and pat dry", "zh": "清洁会阴皮肤并轻拍擦干"}, {"id": "C", "en": "Apply moisture barrier and replace damp linens", "zh": "涂防潮屏障并更换潮湿床单"}, {"id": "D", "en": "Position with sacrum offloaded and document findings", "zh": "摆位使骶尾部减压并记录发现"}],
    after: [{"id": "A", "en": "Gather supplies, provide privacy, perform hand hygiene, and put on gloves", "zh": "备齐物品、保护隐私、进行手卫生并戴手套"}, {"id": "B", "en": "Cleanse perineal skin and pat dry", "zh": "清洁会阴皮肤并轻拍擦干"}, {"id": "C", "en": "Change gloves, apply moisture barrier, and replace damp linens", "zh": "更换手套，涂防潮屏障并更换潮湿床单"}, {"id": "D", "en": "Position with sacrum offloaded and document findings", "zh": "摆位使骶尾部减压并记录发现"}],
    note: "MAINT-2026-12-11-PINUT (#99): the incontinence-care sequence had no hand hygiene or gloves. A now adds hand hygiene and gloves; C adds a glove change after cleansing soiled skin (CDC hand hygiene in healthcare settings; WHO 5 moments). IDs, order and key unchanged.",
  }),
  setValue({
    id: "gpt_gap_2026_06_12_nonmcq_balanced_case_pressure_injury_nutrition_03",
    path: ["caseStudy", "questions", {"id": "gpt_gap_2026_06_12_nonmcq_balanced_case_pressure_injury_nutrition_03_q3"}, "rationale"],
    before: {"correct": {"en": "Provide privacy and gather supplies, cleanse and dry skin, apply moisture barrier and replace linens, then position with pressure offloaded and document the skin findings.", "zh": "先保护隐私并备齐物品，清洁并擦干皮肤，涂防潮屏障并更换床单，然后摆位减压并记录皮肤发现。"}, "byChoice": [{"refId": "D", "en": "Positioning offloads the sacrum and documentation records the assessment and response.", "zh": "摆位可减轻骶尾部压力，记录则保留评估和处理结果。"}, {"refId": "C", "en": "A moisture barrier protects skin before clean linens and positioning are completed.", "zh": "在更换干净床单和摆位前使用防潮屏障可保护皮肤。"}, {"refId": "B", "en": "Cleansing and drying removes urine or stool that irritates skin.", "zh": "清洁并擦干可去除刺激皮肤的尿液或粪便。"}, {"refId": "A", "en": "Preparing supplies and privacy prevents repeated exposure and delays.", "zh": "先备物和保护隐私可避免反复暴露和延误。"}]},
    after: {"correct": {"en": "Gather supplies, provide privacy, perform hand hygiene, and put on gloves; cleanse and dry the skin; change gloves, apply moisture barrier, and replace linens; then position with pressure offloaded and document the skin findings.", "zh": "先备齐物品、保护隐私、进行手卫生并戴手套；清洁并擦干皮肤；更换手套，涂防潮屏障并更换床单；然后摆位减压并记录皮肤发现。"}, "byChoice": [{"refId": "D", "en": "Positioning offloads the sacrum and documentation records the assessment and response.", "zh": "摆位可减轻骶尾部压力，记录则保留评估和处理结果。"}, {"refId": "C", "en": "Changing soiled gloves keeps contamination off clean linens, and a moisture barrier protects skin before positioning is completed.", "zh": "更换污染手套可避免污染干净床单；在完成摆位前使用防潮屏障可保护皮肤。"}, {"refId": "B", "en": "Cleansing and drying removes urine or stool that irritates skin.", "zh": "清洁并擦干可去除刺激皮肤的尿液或粪便。"}, {"refId": "A", "en": "Preparing supplies, privacy, hand hygiene, and gloves first prevents repeated exposure, delays, and contact with urine.", "zh": "先备物、保护隐私、进行手卫生并戴手套，可避免反复暴露和延误，并防止接触尿液。"}]},
    note: "MAINT-2026-12-11-PINUT (#99): rationale and A/C feedback match the revised options.",
  }),
]);
