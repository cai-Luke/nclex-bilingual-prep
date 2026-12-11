import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
  "id": "gpt_r1_regen_case_celiac_01",
  "path": [
    "caseStudy",
    "title"
  ],
  "before": {
    "en": "Celiac disease with dermatitis herpetiformis presenting as chronic malabsorption",
    "zh": "以慢性吸收不良表现的乳糜泻合并疱疹样皮炎"
  },
  "after": {
    "en": "Age 28: clinic visit and follow-up",
    "zh": "28 岁患者：门诊就诊与随访"
  },
  "note": "MAINT-2026-12-11-CELIAC #100 neutral identity/setting title removes P3 answer; ACG 2023, Rubio-Tapia et al., doi:10.14309/ajg.0000000000002075 (https://pubmed.ncbi.nlm.nih.gov/36602836/)."
}),
  setValue({
  "id": "gpt_r1_regen_case_celiac_01",
  "path": [
    "caseStudy",
    "summary"
  ],
  "before": {
    "en": "A 28-year-old woman is evaluated for six months of steatorrhea, bloating, weight loss, fatigue, aphthous ulcers, microcytic anemia, low calcium, low albumin, and an intensely pruritic papulovesicular rash on the extensor elbows and knees. The unfolding course confirms celiac disease with dermatitis herpetiformis, identifies hidden gluten exposure, and evaluates response to strict gluten-free diet, supplementation, and dapsone symptom control.",
    "zh": "一名28岁女性因6个月脂肪泻、腹胀、体重下降、疲乏、阿弗他溃疡、小细胞性贫血、低钙、低白蛋白，以及肘膝伸侧剧痒丘疹水疱样皮疹就诊。病例展开后确认乳糜泻合并疱疹样皮炎，识别隐匿麸质暴露，并评估严格无麸质饮食、营养补充和氨苯砜对症控制后的反应。"
  },
  "after": {
    "en": "A 28-year-old woman attends an outpatient clinic for evaluation of symptoms present for six months. The record includes her initial visit and subsequent follow-up visits.",
    "zh": "一名 28 岁女性因持续六个月的症状到门诊接受评估。病历包括初诊及后续随访记录。"
  },
  "note": "MAINT-2026-12-11-CELIAC #102 removes keyed cue list, diagnosis and course preview; ACG 2023, Rubio-Tapia et al., doi:10.14309/ajg.0000000000002075 (https://pubmed.ncbi.nlm.nih.gov/36602836/)."
}),
  setValue({
  "id": "gpt_r1_regen_case_celiac_01",
  "path": [
    "caseStudy",
    "questions",
    {
      "id": "gpt_r1_regen_case_celiac_01_q1"
    },
    "stem"
  ],
  "before": {
    "en": "Highlight the findings that form the celiac malabsorption and dermatitis herpetiformis cue cluster.",
    "zh": "请标出构成乳糜泻吸收不良和疱疹样皮炎线索群的发现。"
  },
  "after": {
    "en": "Highlight the findings from the initial visit that together suggest a related pattern requiring further evaluation.",
    "zh": "请标出初诊时共同提示某种相关模式、需要进一步评估的发现。"
  },
  "note": "MAINT-2026-12-11-CELIAC P1 named P3 diagnosis; now requests cue recognition without naming the pattern; ACG 2023, Rubio-Tapia et al., doi:10.14309/ajg.0000000000002075 (https://pubmed.ncbi.nlm.nih.gov/36602836/)."
}),
  setValue({
  "id": "gpt_r1_regen_case_celiac_01",
  "path": [
    "caseStudy",
    "stages",
    {
      "id": "stage1"
    },
    "title"
  ],
  "before": {
    "en": "Diagnosis confirmed",
    "zh": "诊断确认"
  },
  "after": {
    "en": "Test results",
    "zh": "检查结果"
  },
  "note": "MAINT-2026-12-11-CELIAC Interpretive heading removed under all-stages-reachable rule; ACG 2023, Rubio-Tapia et al., doi:10.14309/ajg.0000000000002075 (https://pubmed.ncbi.nlm.nih.gov/36602836/)."
}),
  setValue({
  "id": "gpt_r1_regen_case_celiac_01",
  "path": [
    "caseStudy",
    "stages",
    {
      "id": "stage1"
    },
    "exhibits",
    {
      "id": "stage1_update"
    },
    "title"
  ],
  "before": {
    "en": "Diagnosis confirmed",
    "zh": "诊断确认"
  },
  "after": {
    "en": "Test results",
    "zh": "检查结果"
  },
  "note": "MAINT-2026-12-11-CELIAC Interpretive heading removed under all-stages-reachable rule; ACG 2023, Rubio-Tapia et al., doi:10.14309/ajg.0000000000002075 (https://pubmed.ncbi.nlm.nih.gov/36602836/)."
}),
  setValue({
  "id": "gpt_r1_regen_case_celiac_01",
  "path": [
    "caseStudy",
    "stages",
    {
      "id": "stage2"
    },
    "title"
  ],
  "before": {
    "en": "Incomplete early response and dermatitis treatment",
    "zh": "早期反应不完全及皮炎治疗"
  },
  "after": {
    "en": "Four-week follow-up",
    "zh": "四周随访"
  },
  "note": "MAINT-2026-12-11-CELIAC Interpretive heading removed under all-stages-reachable rule; ACG 2023, Rubio-Tapia et al., doi:10.14309/ajg.0000000000002075 (https://pubmed.ncbi.nlm.nih.gov/36602836/)."
}),
  setValue({
  "id": "gpt_r1_regen_case_celiac_01",
  "path": [
    "caseStudy",
    "stages",
    {
      "id": "stage2"
    },
    "exhibits",
    {
      "id": "stage2_update"
    },
    "title"
  ],
  "before": {
    "en": "Incomplete early response and dermatitis treatment",
    "zh": "早期反应不完全及皮炎治疗"
  },
  "after": {
    "en": "Four-week follow-up",
    "zh": "四周随访"
  },
  "note": "MAINT-2026-12-11-CELIAC Interpretive heading removed under all-stages-reachable rule; ACG 2023, Rubio-Tapia et al., doi:10.14309/ajg.0000000000002075 (https://pubmed.ncbi.nlm.nih.gov/36602836/)."
}),
  setValue({
  "id": "gpt_r1_regen_case_celiac_01",
  "path": [
    "caseStudy",
    "stages",
    {
      "id": "stage3"
    },
    "title"
  ],
  "before": {
    "en": "Treatment response evaluation",
    "zh": "治疗反应评价"
  },
  "after": {
    "en": "Three-month follow-up",
    "zh": "三个月随访"
  },
  "note": "MAINT-2026-12-11-CELIAC Interpretive heading removed under all-stages-reachable rule; ACG 2023, Rubio-Tapia et al., doi:10.14309/ajg.0000000000002075 (https://pubmed.ncbi.nlm.nih.gov/36602836/)."
}),
  setValue({
  "id": "gpt_r1_regen_case_celiac_01",
  "path": [
    "caseStudy",
    "stages",
    {
      "id": "stage3"
    },
    "exhibits",
    {
      "id": "stage3_update"
    },
    "title"
  ],
  "before": {
    "en": "Treatment response evaluation",
    "zh": "治疗反应评价"
  },
  "after": {
    "en": "Three-month follow-up",
    "zh": "三个月随访"
  },
  "note": "MAINT-2026-12-11-CELIAC Interpretive heading removed under all-stages-reachable rule; ACG 2023, Rubio-Tapia et al., doi:10.14309/ajg.0000000000002075 (https://pubmed.ncbi.nlm.nih.gov/36602836/)."
}),
  setValue({
  "id": "gpt_r1_regen_case_celiac_01",
  "path": [
    "caseStudy",
    "stages",
    {
      "id": "stage1"
    },
    "exhibits",
    {
      "id": "stage1_update"
    },
    "content"
  ],
  "before": {
    "en": "tTG-IgA returns at 128 U/mL (reference <4) with normal total IgA. EGD with duodenal biopsy shows villous atrophy, crypt hyperplasia, and increased intraepithelial lymphocytes (Marsh 3a). The gastroenterologist confirms celiac disease and prescribes strict lifelong gluten-free diet. Iron 28 µg/dL, ferritin 8 ng/mL, folate 3.2 ng/mL, B12 280 pg/mL, 25-hydroxyvitamin D 14 ng/mL, and PTH 78 pg/mL. Dermatology referral is placed for perilesional skin biopsy of suspected dermatitis herpetiformis.",
    "zh": "tTG-IgA 为128 U/mL（参考值 <4），总 IgA 正常。食管胃十二指肠镜下取十二指肠组织活检，显示绒毛萎缩、隐窝增生及上皮内淋巴细胞增多，Marsh 分型为 3a。胃肠科医师确诊乳糜泻，要求患者终身严格坚持无麸质饮食。铁28 µg/dL、铁蛋白8 ng/mL、叶酸3.2 ng/mL、维生素B12 280 pg/mL、25-羟维生素D 14 ng/mL、甲状旁腺激素78 pg/mL。因疑似疱疹样皮炎，已转诊皮肤科，在皮损周围取样进行皮肤活检。"
  },
  "after": {
    "en": "tTG-IgA returns at 128 U/mL (reference <4) with normal total IgA. EGD with duodenal biopsy shows villous atrophy, crypt hyperplasia, and increased intraepithelial lymphocytes (Marsh 3a). Iron 28 µg/dL, ferritin 8 ng/mL, folate 3.2 ng/mL, B12 480 pg/mL (laboratory reference 180-914 pg/mL), 25-hydroxyvitamin D 14 ng/mL, and PTH 78 pg/mL. Dermatology referral is placed for a perilesional skin biopsy of the rash.",
    "zh": "tTG-IgA 为 128 U/mL（参考值 <4），总 IgA 正常。食管胃十二指肠镜下取十二指肠组织活检，显示绒毛萎缩、隐窝增生及上皮内淋巴细胞增多，Marsh 分型为 3a。铁 28 µg/dL、铁蛋白 8 ng/mL、叶酸 3.2 ng/mL、维生素 B12 480 pg/mL（本实验室参考范围 180–914 pg/mL）、25-羟维生素 D 14 ng/mL、甲状旁腺激素 78 pg/mL。已转诊皮肤科，在皮损周围取样进行皮肤活检。"
  },
  "note": "MAINT-2026-12-11-CELIAC #100 removes P3 confirmation and named suspected rash diagnosis; diet prescription moves to Stage 2 time anchor. #103 option (b): B12 280 -> 480, range shown; key unchanged. ACG 2023, Rubio-Tapia et al., doi:10.14309/ajg.0000000000002075 (https://pubmed.ncbi.nlm.nih.gov/36602836/). Mayo Clinic Laboratories B12, reference 180-914 ng/L, borderline 150-400 ng/L (https://www.mayocliniclabs.com/test-catalog/overview/9154); NIH ODS B12 (https://ods.od.nih.gov/factsheets/VitaminB12-HealthProfessional/)."
}),
  setValue({
  "id": "gpt_r1_regen_case_celiac_01",
  "path": [
    "caseStudy",
    "stages",
    {
      "id": "stage2"
    },
    "exhibits",
    {
      "id": "stage2_update"
    },
    "content"
  ],
  "before": {
    "en": "After four weeks attempting a gluten-free diet, stools improve to 1-2 times daily and are less pale/malodorous, but the rash remains intensely pruritic and disrupts sleep. The patient reports ongoing hidden gluten exposure from soy sauce containing wheat and standard communion wafers. She is taking iron and vitamin D but has not started folate. Perilesional skin biopsy confirms dermatitis herpetiformis with granular IgA deposits at the dermal papillae. Dermatology prescribes low-dose oral dapsone per protocol with planned titration. Before treatment, normal G6PD level, CBC with differential, reticulocyte count, liver function, renal function, and urinalysis are reviewed. The nurse teaches frequent early blood work and warning symptoms: cyanosis, shortness of breath, severe fatigue, jaundice, fever, sore throat, or widespread rash.",
    "zh": "尝试无麸质饮食4周后，大便改善为每日1–2次，颜色和气味改善，但皮疹仍剧痒并影响睡眠。患者报告仍通过含小麦酱油和普通圣餐饼发生隐匿麸质暴露。她正在服铁剂和维生素D，但尚未开始叶酸。皮损周围活检证实疱疹样皮炎，真皮乳头见颗粒状IgA沉积。皮肤科按方案开立低剂量口服氨苯砜并计划滴定。治疗前已复核G6PD正常、CBC分类、网织红细胞计数、肝功能、肾功能和尿液分析。护士教育早期需频繁验血，并报告发绀、气短、严重疲乏、黄疸、发热、咽痛或广泛皮疹等警示症状。"
  },
  "after": {
    "en": "After four weeks on the prescribed gluten-free diet, stools improve to 1-2 times daily and are less pale/malodorous, but the rash remains intensely pruritic and disrupts sleep. The patient says she uses regular soy sauce and takes standard communion wafers at church. She is taking iron and vitamin D but has not started folate. Perilesional skin biopsy shows granular IgA deposits at the dermal papillae. Dermatology prescribes low-dose oral dapsone per protocol with planned titration. Before treatment, normal G6PD level, CBC with differential, reticulocyte count, liver function, renal function, and urinalysis are reviewed.",
    "zh": "遵医嘱采用无麸质饮食四周后，大便改善为每日 1–2 次，颜色和气味改善，但皮疹仍剧痒并影响睡眠。患者说她使用普通酱油，并在教堂领受普通圣餐饼。她正在服用铁剂和维生素 D，但尚未开始服用叶酸。皮损周围活检显示真皮乳头有颗粒状 IgA 沉积。皮肤科按方案开立低剂量口服氨苯砜，并计划调整剂量。治疗前已复核 G6PD 水平正常、CBC 及白细胞分类、网织红细胞计数、肝功能、肾功能和尿液分析。"
  },
  "note": "MAINT-2026-12-11-CELIAC P4 exposure labels and P5 teaching removed; P3 named confirmation also removed because stage3 is reachable pre-Submit. Retains biopsy result and baseline safety data. ACG 2023, Rubio-Tapia et al., doi:10.14309/ajg.0000000000002075 (https://pubmed.ncbi.nlm.nih.gov/36602836/). NIDDK Dermatitis Herpetiformis, diagnosis and treatment (https://www.niddk.nih.gov/health-information/professionals/clinical-tools-patient-management/digestive-diseases/dermatitis-herpetiformis). Dapsone prescribing information, WARNINGS and PRECAUTIONS (https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=58e7b363-99fb-4225-8df1-db2114d74928)."
}),
  setValue({
  "id": "gpt_r1_regen_case_celiac_01",
  "path": [
    "caseStudy",
    "stages",
    {
      "id": "stage3"
    },
    "exhibits",
    {
      "id": "stage3_update"
    },
    "content"
  ],
  "before": {
    "en": "The patient eliminated hidden gluten sources and has been strictly gluten-free for three months. She uses wheat-free tamari and gluten-free communion wafers. She takes iron, folic acid, and vitamin D. She is on dapsone 50 mg daily with dermatology planning taper after rash control. Rash is nearly resolved; stools are formed, brown, once daily; bloating resolved; energy improved; mouth sores have not recurred; weight is 123 lb. Labs: Hgb 12.1 g/dL, MCV 82 fL, ferritin 22 ng/mL, folate 8.6 ng/mL, vitamin D 32 ng/mL, calcium 8.6 mg/dL, PTH 42 pg/mL, albumin 3.8 g/dL, tTG-IgA 38 U/mL. The provider explains the falling tTG-IgA supports response and orders DEXA because prior vitamin D deficiency, hypocalcemia, and secondary hyperparathyroidism increase bone-health risk.",
    "zh": "患者已消除隐匿麸质来源，并严格无麸质3个月。她使用无小麦日式酱油和无麸质圣餐饼。她服用铁剂、叶酸和维生素D。氨苯砜50 mg每日一次，皮肤科计划皮疹控制后逐渐减量。皮疹几乎消退；大便成形、棕色、每日一次；腹胀消失；精力改善；口腔溃疡未复发；体重123磅。实验室：血红蛋白12.1 g/dL，MCV 82 fL，铁蛋白22 ng/mL，叶酸8.6 ng/mL，维生素D 32 ng/mL，钙8.6 mg/dL，PTH 42 pg/mL，白蛋白3.8 g/dL，tTG-IgA 38 U/mL。医师说明tTG-IgA下降支持治疗反应，并因既往维生素D缺乏、低钙和继发性甲旁亢增加骨健康风险而安排DEXA。"
  },
  "after": {
    "en": "The patient reports following the prescribed diet for three months. She takes iron, folic acid, and vitamin D. She is on dapsone 50 mg daily. Rash is nearly resolved; stools are formed, brown, once daily; bloating resolved; energy improved; mouth sores have not recurred; weight is 123 lb. Labs: Hgb 12.1 g/dL, MCV 82 fL, ferritin 22 ng/mL, folate 8.6 ng/mL, vitamin D 32 ng/mL, calcium 8.6 mg/dL, PTH 42 pg/mL, albumin 3.8 g/dL, tTG-IgA 38 U/mL.",
    "zh": "患者报告已遵循医嘱饮食三个月。她服用铁剂、叶酸和维生素D。氨苯砜50 mg每日一次。皮疹几乎消退；大便成形、棕色、每日一次；腹胀消失；精力改善；口腔溃疡未复发；体重123磅。实验室：血红蛋白12.1 g/dL，MCV 82 fL，铁蛋白22 ng/mL，叶酸8.6 ng/mL，维生素D 32 ng/mL，钙8.6 mg/dL，PTH 42 pg/mL，白蛋白3.8 g/dL，tTG-IgA 38 U/mL。"
  },
  "note": "MAINT-2026-12-11-CELIAC #101 removes response interpretation, DEXA order/rationale; removes P4 replacement-food teaching and future taper plan while retaining observed course. ACG 2023, Rubio-Tapia et al., doi:10.14309/ajg.0000000000002075 (https://pubmed.ncbi.nlm.nih.gov/36602836/). NIDDK Dermatitis Herpetiformis, diagnosis and treatment (https://www.niddk.nih.gov/health-information/professionals/clinical-tools-patient-management/digestive-diseases/dermatitis-herpetiformis)."
}),
  setValue({
  "id": "gpt_r1_regen_case_celiac_01",
  "path": [
    "caseStudy",
    "questions",
    {
      "id": "gpt_r1_regen_case_celiac_01_q2"
    },
    "stem"
  ],
  "before": {
    "en": "For each Stage 1 result, select the interpretation that best fits the clinical picture.",
    "zh": "针对第1阶段的每项结果，选择最符合临床图像的解释。"
  },
  "after": {
    "en": "For each Stage 1 result, select the interpretation that best fits the clinical picture.",
    "zh": "针对第 1 阶段的每项结果，选择最符合临床表现的解释。"
  },
  "note": "MAINT-2026-12-11-CELIAC #104 临床图像 -> 临床表现; EN clinical picture refers to presentation, not an image; ACG 2023, Rubio-Tapia et al., doi:10.14309/ajg.0000000000002075 (https://pubmed.ncbi.nlm.nih.gov/36602836/)."
}),
  setValue({
  "id": "gpt_r1_regen_case_celiac_01",
  "path": [
    "caseStudy",
    "questions",
    {
      "id": "gpt_r1_regen_case_celiac_01_q2"
    },
    "matrix",
    "rows",
    {
      "id": "r5"
    }
  ],
  "before": {
    "id": "r5",
    "en": "Vitamin B12 280 pg/mL",
    "zh": "维生素B12 280 pg/mL"
  },
  "after": {
    "id": "r5",
    "en": "Vitamin B12 480 pg/mL (laboratory reference 180-914 pg/mL)",
    "zh": "维生素 B12 480 pg/mL（本实验室参考范围 180–914 pg/mL）"
  },
  "note": "MAINT-2026-12-11-CELIAC #103 option (b), now clearly within the stated range and above borderline interval; c3 unchanged; Mayo Clinic Laboratories B12, reference 180-914 ng/L, borderline 150-400 ng/L (https://www.mayocliniclabs.com/test-catalog/overview/9154); NIH ODS B12 (https://ods.od.nih.gov/factsheets/VitaminB12-HealthProfessional/)."
}),
  setValue({
  "id": "gpt_r1_regen_case_celiac_01",
  "path": [
    "caseStudy",
    "questions",
    {
      "id": "gpt_r1_regen_case_celiac_01_q2"
    },
    "rationale",
    "correct"
  ],
  "before": {
    "en": "Stage 1 confirms celiac disease by pairing markedly positive tTG-IgA with normal total IgA and characteristic duodenal histology. The iron/folate/vitamin D/calcium pattern reflects proximal small-bowel malabsorption. B12 is normal in this case and is not the main proximal-malabsorption signal, while normal ESR/CRP and negative occult blood are counter-cues against active IBD or bleeding.",
    "zh": "第1阶段通过显著升高的tTG-IgA、正常总IgA和典型十二指肠组织学结果确认乳糜泻。铁/叶酸/维生素D/钙的异常反映近端小肠吸收不良。本病例B12正常，并非主要的近端吸收不良信号；ESR/CRP正常和隐血阴性则是反向线索，不支持活动性炎症性肠病或出血。"
  },
  "after": {
    "en": "Stage 1 confirms celiac disease by pairing markedly positive tTG-IgA with normal total IgA and characteristic duodenal histology. The iron/folate/vitamin D/calcium pattern reflects proximal small-bowel malabsorption. B12 480 pg/mL is within the stated laboratory range. B12 is often relatively spared because celiac injury mainly affects the proximal small bowel, while B12 is absorbed in the distal ileum; deficiency can still occur and a low-normal value warrants follow-up, especially with suggestive symptoms. Normal ESR/CRP and negative occult blood are counter-cues against active IBD or bleeding.",
    "zh": "第1阶段通过显著升高的tTG-IgA、正常总IgA和典型十二指肠组织学结果确认乳糜泻。铁/叶酸/维生素D/钙的异常反映近端小肠吸收不良。B12 为 480 pg/mL，在所示实验室参考范围内。乳糜泻主要损伤近端小肠，而 B12 在远端回肠吸收，因此 B12 常相对保留；但仍可发生缺乏，低正常值也需要随访，尤其是出现提示缺乏的症状时。ESR/CRP正常和隐血阴性则是反向线索，不支持活动性炎症性肠病或出血。"
  },
  "note": "MAINT-2026-12-11-CELIAC #103 replaces unconditional normal claim with sourced range and relative sparing caveat; Mayo Clinic Laboratories B12, reference 180-914 ng/L, borderline 150-400 ng/L (https://www.mayocliniclabs.com/test-catalog/overview/9154); NIH ODS B12 (https://ods.od.nih.gov/factsheets/VitaminB12-HealthProfessional/). ACG 2023, Rubio-Tapia et al., doi:10.14309/ajg.0000000000002075 (https://pubmed.ncbi.nlm.nih.gov/36602836/)."
}),
  setValue({
  "id": "gpt_r1_regen_case_celiac_01",
  "path": [
    "caseStudy",
    "questions",
    {
      "id": "gpt_r1_regen_case_celiac_01_q2"
    },
    "rationale",
    "byChoice",
    4
  ],
  "before": {
    "refId": "r5",
    "en": "This B12 is within the stated reference range; do not assume every vitamin must be low in celiac disease.",
    "zh": "该B12在给定参考范围内；不要假设乳糜泻一定导致所有维生素都降低。"
  },
  "after": {
    "refId": "r5",
    "en": "B12 480 pg/mL is within the stated 180-914 pg/mL range and above the borderline interval. B12 is often relatively spared because its distal ileal absorption site differs from the predominantly proximal injury in celiac disease. This does not exclude B12 deficiency in other patients: low-normal or borderline values warrant further assessment, especially with suggestive symptoms; methylmalonic acid can help clarify status.",
    "zh": "B12 为 480 pg/mL，在所示 180–914 pg/mL 参考范围内，且高于临界区间。B12 在远端回肠吸收，与乳糜泻主要累及的近端小肠不同，因此常相对保留。这并不排除其他患者发生 B12 缺乏：低正常值或临界值仍需进一步评估，尤其是有提示缺乏的症状时；甲基丙二酸检测有助于明确状况。"
  },
  "note": "MAINT-2026-12-11-CELIAC #103 feedback matches revised result; ng/L equals pg/mL; Mayo Clinic Laboratories B12, reference 180-914 ng/L, borderline 150-400 ng/L (https://www.mayocliniclabs.com/test-catalog/overview/9154); NIH ODS B12 (https://ods.od.nih.gov/factsheets/VitaminB12-HealthProfessional/)."
}),
  setValue({
  "id": "gpt_r1_regen_case_celiac_01",
  "path": [
    "caseStudy",
    "questions",
    {
      "id": "gpt_r1_regen_case_celiac_01_q3"
    },
    "rationale",
    "correct"
  ],
  "before": {
    "en": "The markedly elevated tTG-IgA with normal total IgA, Marsh 3a duodenal biopsy, steatorrhea, proximal malabsorption deficiencies, and classic extensor papulovesicular rash point to celiac disease with dermatitis herpetiformis. Perilesional skin biopsy is used to confirm the skin manifestation; the duodenal biopsy confirms intestinal celiac disease.",
    "zh": "tTG-IgA 显著升高而总 IgA 正常，十二指肠活检的 Marsh 分型为 3a，加上脂肪泻、近端小肠吸收不良所致的营养缺乏，以及伸侧典型的丘疹水疱样皮疹，均提示乳糜泻合并疱疹样皮炎。皮损周围的皮肤活检可用于确认皮肤病变，十二指肠活检则可确认肠道乳糜泻。"
  },
  "after": {
    "en": "The markedly elevated tTG-IgA with normal total IgA, Marsh 3a duodenal biopsy, steatorrhea, proximal malabsorption deficiencies, and classic extensor papulovesicular rash point to celiac disease with dermatitis herpetiformis. Perilesional skin biopsy is used to confirm the skin manifestation; the duodenal biopsy confirms intestinal celiac disease. At Stage 1, the skin diagnosis is a clinical working hypothesis rather than biopsy-confirmed; the combined intestinal and skin diagnosis best fits the findings among the alternatives.",
    "zh": "tTG-IgA 显著升高而总 IgA 正常，十二指肠活检的 Marsh 分型为 3a，加上脂肪泻、近端小肠吸收不良所致的营养缺乏，以及伸侧典型的丘疹水疱样皮疹，均提示乳糜泻合并疱疹样皮炎。皮损周围的皮肤活检可用于确认皮肤病变，十二指肠活检则可确认肠道乳糜泻。 在第 1 阶段，皮肤诊断仍是临床初步判断，尚未经皮肤活检确认；在所列选项中，这一肠道与皮肤的联合诊断最能综合解释这些发现。"
  },
  "note": "MAINT-2026-12-11-CELIAC P3 A retained as best-fit hypothesis, not assertion of biopsy confirmation; parallel option wording preserved; NIDDK Dermatitis Herpetiformis, diagnosis and treatment (https://www.niddk.nih.gov/health-information/professionals/clinical-tools-patient-management/digestive-diseases/dermatitis-herpetiformis). ACG 2023, Rubio-Tapia et al., doi:10.14309/ajg.0000000000002075 (https://pubmed.ncbi.nlm.nih.gov/36602836/)."
}),
  setValue({
  "id": "gpt_r1_regen_case_celiac_01",
  "path": [
    "caseStudy",
    "questions",
    {
      "id": "gpt_r1_regen_case_celiac_01_q4"
    },
    "rationale",
    "correct"
  ],
  "before": {
    "en": "The incomplete response is explained by ongoing hidden gluten exposure and incomplete supplement adherence. The nurse should target the identified gluten sources, reinforce strict lifelong avoidance and cross-contamination prevention, explain dapsone's symptomatic role, and support correction of documented deficiencies.",
    "zh": "反应不完全可由隐匿麸质暴露和补充剂依从性不足解释。护士应针对已发现的麸质来源进行教育，强化终身严格避免和防止交叉污染，说明氨苯砜的对症作用，并支持纠正文档记录的营养缺乏。"
  },
  "after": {
    "en": "Regular soy sauce and standard communion wafers can provide gluten, and folate has not been started despite a low level. The nurse should address these exposures, reinforce strict lifelong avoidance and cross-contamination prevention, explain dapsone's symptomatic role, and support correction of documented deficiencies. Persistent rash at four weeks alone does not establish diet failure; skin improvement can lag behind GI improvement.",
    "zh": "普通酱油和普通圣餐饼可能含有麸质，而患者叶酸水平低却尚未开始补充。护士应针对这些暴露进行教育，强化终身严格避免麸质和防止交叉污染，说明氨苯砜的对症作用，并支持纠正已记录的营养缺乏。仅凭四周时皮疹持续存在，不能判定饮食治疗失败；皮肤改善可晚于胃肠症状改善。"
  },
  "note": "MAINT-2026-12-11-CELIAC Whole-case sweep: removes unsupported causal certainty that early rash persistence is explained by exposure alone; ACG 2023, Rubio-Tapia et al., doi:10.14309/ajg.0000000000002075 (https://pubmed.ncbi.nlm.nih.gov/36602836/). NIDDK Dermatitis Herpetiformis, diagnosis and treatment (https://www.niddk.nih.gov/health-information/professionals/clinical-tools-patient-management/digestive-diseases/dermatitis-herpetiformis)."
}),
  setValue({
  "id": "gpt_r1_regen_case_celiac_01",
  "path": [
    "caseStudy",
    "questions",
    {
      "id": "gpt_r1_regen_case_celiac_01_q5"
    },
    "rationale",
    "byChoice",
    5
  ],
  "before": {
    "refId": "r6",
    "en": "Dapsone can cause hematologic and hepatic adverse effects, so early scheduled laboratory monitoring is essential.",
    "zh": "氨苯砜可引起血液学和肝脏不良反应，因此早期按计划实验室监测很重要。"
  },
  "after": {
    "refId": "r6",
    "en": "Dapsone can cause hematologic and hepatic adverse effects, so early scheduled laboratory monitoring is essential. The prescribing information recommends frequent CBCs, when feasible weekly during the first month, monthly for six months, then every six months; follow the prescribed monitoring plan and include liver testing as indicated.",
    "zh": "氨苯砜可引起血液学和肝脏不良反应，因此早期按计划实验室监测很重要。 处方说明书建议频繁复查 CBC：条件允许时，首月每周一次，随后六个月每月一次，此后每六个月一次；应遵循医嘱监测计划，并按需要检查肝功能。"
  },
  "note": "MAINT-2026-12-11-CELIAC P5 serial-monitoring teaching remains in feedback rather than chart; r5 already contains warning symptoms and toxicities; Dapsone prescribing information, WARNINGS and PRECAUTIONS (https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=58e7b363-99fb-4225-8df1-db2114d74928)."
}),
  setValue({
  "id": "gpt_r1_regen_case_celiac_01",
  "path": [
    "caseStudy",
    "questions",
    {
      "id": "gpt_r1_regen_case_celiac_01_q6"
    },
    "clozeStem"
  ],
  "before": {
    "en": "The patient's overall trajectory indicates {{1}} because symptoms and nutritional markers have improved. The tTG-IgA trend should be interpreted as {{2}}. The DEXA scan is ordered because prior vitamin D deficiency, hypocalcemia, and secondary hyperparathyroidism created risk for {{3}}.",
    "zh": "患者的总体趋势提示 {{1}}，因为症状和营养指标均已改善。tTG-IgA趋势应解释为 {{2}}。安排DEXA检查是因为既往维生素D缺乏、低钙和继发性甲状旁腺功能亢进增加了 {{3}} 的风险。"
  },
  "after": {
    "en": "At Stage 3, the patient's clinical course indicates {{1}}. The tTG-IgA trend should be interpreted as {{2}}. Her earlier vitamin D, calcium, and PTH results indicate a need to assess for {{3}}.",
    "zh": "第 3 阶段患者的临床病程提示 {{1}}。tTG-IgA 的变化趋势应解释为 {{2}}。此前的维生素 D、钙和 PTH 结果提示，需要评估是否存在 {{3}}。"
  },
  "note": "MAINT-2026-12-11-CELIAC #101 stem no longer presupposes removed DEXA order or supplies improvement interpretation; DEXA retained in feedback only; ACG 2023, Rubio-Tapia et al., doi:10.14309/ajg.0000000000002075 (https://pubmed.ncbi.nlm.nih.gov/36602836/)."
}),
  setValue({
  "id": "gpt_r1_regen_case_celiac_01",
  "path": [
    "caseStudy",
    "questions",
    {
      "id": "gpt_r1_regen_case_celiac_01_q6"
    },
    "rationale",
    "correct"
  ],
  "before": {
    "en": "At four months, formed stools, resolved bloating, weight gain, a nearly resolved rash, improved energy, normalized hemoglobin/MCV, improved ferritin, folate, vitamin D, calcium, PTH, albumin, and a falling tTG-IgA together indicate response. A tTG-IgA that is still above reference but much lower should prompt continued monitoring and adherence review, not automatic treatment-failure labeling. DEXA addresses bone risk from the earlier calcium/vitamin D/PTH abnormalities.",
    "zh": "4个月时，大便成形、腹胀消失、体重增加、皮疹几乎消退、精力改善、血红蛋白/MCV正常化，以及铁蛋白、叶酸、维生素D、钙、PTH、白蛋白改善，并且tTG-IgA下降，共同提示治疗有效。tTG-IgA仍高于参考范围但明显下降，应继续监测并评估依从性，而不是自动判定治疗失败。DEXA用于评估早期钙/维生素D/PTH异常带来的骨风险。"
  },
  "after": {
    "en": "At Stage 3, after three months on the prescribed diet, formed stools, resolved bloating, a nearly resolved rash, improved energy, normalized hemoglobin/MCV, improved ferritin, folate, vitamin D, calcium, PTH, albumin, and a falling tTG-IgA together indicate response. A tTG-IgA that is still above reference but much lower should prompt continued monitoring and adherence review, not automatic treatment-failure labeling. DEXA addresses bone risk from the earlier calcium/vitamin D/PTH abnormalities.",
    "zh": "第 3 阶段，遵医嘱饮食三个月后，大便成形、腹胀消失、皮疹几乎消退、精力改善、血红蛋白/MCV正常化，以及铁蛋白、叶酸、维生素D、钙、PTH、白蛋白改善，并且tTG-IgA下降，共同提示治疗有效。tTG-IgA仍高于参考范围但明显下降，应继续监测并评估依从性，而不是自动判定治疗失败。DEXA用于评估早期钙/维生素D/PTH异常带来的骨风险。"
  },
  "note": "MAINT-2026-12-11-CELIAC Whole-case sweep: timeline matches stage3; removes weight-gain claim because initial numerical weight is not charted; ACG 2023, Rubio-Tapia et al., doi:10.14309/ajg.0000000000002075 (https://pubmed.ncbi.nlm.nih.gov/36602836/)."
}),
  setValue({
  "id": "gpt_r1_regen_case_celiac_01",
  "path": [
    "rationale",
    "correct"
  ],
  "before": {
    "en": "This case follows the clinical judgment arc for celiac disease with dermatitis herpetiformis: recognize the malabsorption-DH cue cluster, confirm celiac disease with interpretable tTG-IgA and duodenal histology, distinguish it from IBD/IBS/contact dermatitis, correct hidden gluten exposures and deficiencies, teach dapsone safety as symptom control rather than definitive treatment, and evaluate improvement through symptoms, nutritional labs, and falling serology while addressing bone-health risk.",
    "zh": "本病例呈现乳糜泻合并疱疹样皮炎的临床判断路径：识别吸收不良-疱疹样皮炎线索群；用可解释的tTG-IgA和十二指肠组织学确认乳糜泻；与IBD、IBS、接触性皮炎鉴别；纠正隐匿麸质暴露和营养缺乏；教育氨苯砜是对症控制而非根本治疗，并强调安全监测；最后通过症状、营养实验室指标和下降的血清学评估改善，同时处理骨健康风险。"
  },
  "after": {
    "en": "This case follows the clinical judgment arc for celiac disease with dermatitis herpetiformis: recognize the malabsorption-DH cue cluster, confirm celiac disease with interpretable tTG-IgA and duodenal histology, distinguish it from IBD/IBS/contact dermatitis, correct hidden gluten exposures and deficiencies, teach dapsone safety as symptom control rather than definitive treatment, and evaluate improvement through symptoms, nutritional labs, and falling serology while addressing bone-health risk. At Stage 1 the rash is a working diagnosis pending skin biopsy. B12 480 pg/mL is within the displayed range; relative B12 sparing does not mean deficiency cannot occur, and low-normal results warrant follow-up when clinically indicated.",
    "zh": "本病例呈现乳糜泻合并疱疹样皮炎的临床判断路径：识别吸收不良-疱疹样皮炎线索群；用可解释的tTG-IgA和十二指肠组织学确认乳糜泻；与IBD、IBS、接触性皮炎鉴别；纠正隐匿麸质暴露和营养缺乏；教育氨苯砜是对症控制而非根本治疗，并强调安全监测；最后通过症状、营养实验室指标和下降的血清学评估改善，同时处理骨健康风险。 在第 1 阶段，皮疹仅为初步诊断，尚待皮肤活检确认。B12 为 480 pg/mL，在所示参考范围内；B12 相对保留并不意味着不会缺乏，低正常值仍应根据临床情况随访。"
  },
  "note": "MAINT-2026-12-11-CELIAC Parent sweep carries the P3 confirmation limit and #103 caveat; ACG 2023, Rubio-Tapia et al., doi:10.14309/ajg.0000000000002075 (https://pubmed.ncbi.nlm.nih.gov/36602836/). NIDDK Dermatitis Herpetiformis, diagnosis and treatment (https://www.niddk.nih.gov/health-information/professionals/clinical-tools-patient-management/digestive-diseases/dermatitis-herpetiformis). Mayo Clinic Laboratories B12, reference 180-914 ng/L, borderline 150-400 ng/L (https://www.mayocliniclabs.com/test-catalog/overview/9154); NIH ODS B12 (https://ods.od.nih.gov/factsheets/VitaminB12-HealthProfessional/)."
}),
  setValue({
  "id": "gpt_r1_regen_case_celiac_01",
  "path": [
    "testTakingStrategy"
  ],
  "before": {
    "en": "For unfolding chronic-disease cases, keep the timeline straight: diagnosis, adherence barriers, medication safety, and outcome evaluation each become answerable at different stages.",
    "zh": "做展开式慢性病病例时，要理清时间线：诊断、依从性障碍、用药安全和疗效评价分别在不同阶段才可回答。"
  },
  "after": {
    "en": "Use the findings documented at the time named in each item. Separate observed results from your interpretation, then connect the clinical course to the relevant teaching, medication safety, or follow-up need.",
    "zh": "依据各题所指时间点已记录的发现作答。区分客观结果与自己的解释，再将临床病程与相应的健康教育、用药安全或随访需求联系起来。"
  },
  "note": "MAINT-2026-12-11-CELIAC Parent strategy no longer implies later reachable stages are inaccessible; ACG 2023, Rubio-Tapia et al., doi:10.14309/ajg.0000000000002075 (https://pubmed.ncbi.nlm.nih.gov/36602836/)."
})
]);
