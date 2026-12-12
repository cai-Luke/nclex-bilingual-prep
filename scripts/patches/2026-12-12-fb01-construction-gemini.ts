import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gemini_p7_09",
    path: ["stem"],
    before: {"en": "A nurse is teaching a client how to use different mobility aids. For each instruction, click to specify the mobility aid it describes.", "zh": "护士正在教患者如何使用不同的助行器。对于每条指令，请点击以指明它所描述的助行器。"},
    after: {"en": "A nurse is teaching a client how to use different mobility aids. For each instruction, select every mobility aid it applies to. An instruction may apply to more than one aid.", "zh": "护士正在教患者如何使用不同的助行器。对于每条指令，请选出它所适用的所有助行器。一条指令可能适用于不止一种助行器。"},
    note: "MAINT-2026-12-12-FB01-CONSTRUCT gemini_p7_09: the instruction asked for the one aid each row describes, but r4 is keyed to all three (multiple_per_row). Wording now matches the selection mode. Key unchanged.",
  }),
  setValue({
    id: "gen_psi_batch2_06",
    path: ["matrix", "rows"],
    before: [{"id": "r1", "en": "\"I didn't get the promotion because my boss is jealous of my skills.\"", "zh": "“我没得到晋升是因为我的老板嫉妒我的能力。”"}, {"id": "r2", "en": "\"I'm not angry with my spouse; I'm just upset with my coworker's laziness.\"", "zh": "“我没有生我配偶的气；我只是对我同事的懒惰感到不满。”"}, {"id": "r3", "en": "A person who was recently diagnosed with cancer starts researching all the latest medical treatments and statistics.", "zh": "一个最近被诊断出患有癌症的人开始研究所有最新的医疗方法和统计数据。"}],
    after: [{"id": "r1", "en": "\"I didn't get the promotion because my boss is jealous of my skills.\"", "zh": "“我没得到晋升是因为我的老板嫉妒我的能力。”"}, {"id": "r2", "en": "After being criticized by a supervisor at work, a client goes home and yells at the family dog.", "zh": "一名患者在工作中受到上司批评后，回家冲着家里的狗大吼大叫。"}, {"id": "r3", "en": "A client recently diagnosed with cancer discusses survival statistics and treatment protocols in detail but changes the subject whenever asked how they feel about the diagnosis.", "zh": "一名最近被诊断出癌症的患者详细谈论生存统计数据和治疗方案，但每当被问及对诊断的感受时就转移话题。"}],
    note: "MAINT-2026-12-12-FB01-CONSTRUCT gen_psi_batch2_06: r2 (denying anger at the spouse) read as denial, and r3 (researching treatments) read as adaptive coping. r2 now shows the redirected impulse (displacement) and r3 the emotional avoidance (intellectualization). Row IDs and key unchanged.",
  }),
  setValue({
    id: "trad_batchD_08",
    path: ["stem"],
    before: {"en": "A nurse is assessing a client for early signs of shock. Which of the following clinical manifestations should the nurse expect? Select all that apply.", "zh": "护士正在评估患者的休克早期征兆。护士应预见以下哪些临床表现？（多项选择）"},
    after: {"en": "A nurse is assessing a client with acute blood loss for signs of the early (compensatory) stage of hypovolemic shock. Which of the following clinical manifestations should the nurse expect? Select all that apply.", "zh": "护士正在评估一名急性失血患者是否出现低血容量性休克早期（代偿期）的征象。护士应预见以下哪些临床表现？（多项选择）"},
    note: "MAINT-2026-12-12-FB01-CONSTRUCT trad_batchD_08: 'early signs of shock' did not name the type, and distributive shock can present with warm skin. The stem now names the compensatory stage of hypovolemic shock. Key unchanged.",
  }),
  setValue({
    id: "trad_batchC_09",
    path: ["options"],
    before: [{"id": "C", "en": "Unwashed raw vegetables.", "zh": "未洗净的生蔬菜。"}, {"id": "D", "en": "Soft cheeses made with unpasteurized milk.", "zh": "用未经过巴氏杀菌的牛奶制成的软奶酪。"}, {"id": "A", "en": "Pasteurized milk.", "zh": "经过巴氏杀菌的牛奶。"}, {"id": "B", "en": "Hard cheeses like cheddar.", "zh": "硬质奶酪，如切达干酪。"}],
    after: [{"id": "C", "en": "Deli turkey reheated until steaming hot.", "zh": "重新加热至热气腾腾的熟食火鸡肉。"}, {"id": "D", "en": "Soft cheeses made with unpasteurized milk.", "zh": "用未经过巴氏杀菌的牛奶制成的软奶酪。"}, {"id": "A", "en": "Pasteurized milk.", "zh": "经过巴氏杀菌的牛奶。"}, {"id": "B", "en": "Hard cheeses like cheddar.", "zh": "硬质奶酪，如切达干酪。"}],
    note: "MAINT-2026-12-12-FB01-CONSTRUCT trad_batchC_09: distractor C (unwashed raw vegetables) is also a listeria-relevant food-safety risk. C is now deli meat reheated until steaming hot, which CDC lists as the safer choice. Key D unchanged.",
  }),
  setValue({
    id: "trad_batchC_09",
    path: ["rationale"],
    before: {"correct": {"en": "Listeriosis is a foodborne illness caused by Listeria monocytogenes, which can be found in unpasteurized dairy products, deli meats, and soft cheeses (like feta, brie, camembert). It can lead to miscarriage or neonatal infection.", "zh": "李斯特菌病是由单核细胞增生李斯特菌引起的食源性疾病，常见于未经巴氏杀菌的乳制品、熟食肉类和软奶酪（如菲达奶酪、布里奶酪、卡门培尔奶酪）。它可能导致流产或新生儿感染。"}, "byChoice": [{"refId": "A", "en": "Pasteurization kills Listeria.", "zh": "巴氏杀菌可以杀死李斯特菌。"}, {"refId": "B", "en": "Hard cheeses are generally safe.", "zh": "硬质奶酪通常是安全的。"}, {"refId": "C", "en": "While raw vegetables should be washed to avoid Toxoplasmosis and other pathogens, listeriosis is most strongly associated with unpasteurized dairy and deli meats in this context.", "zh": "虽然生蔬菜应洗净以避免弓形虫病和其他病原体，但在这种背景下，李斯特菌病与未经巴氏杀菌的乳制品和熟食肉类的联系最为紧密。"}, {"refId": "D", "en": "Unpasteurized soft cheeses are high-risk for Listeria contamination.", "zh": "未经巴氏杀菌的软奶酪受到李斯特菌污染的风险很高。"}]},
    after: {"correct": {"en": "Listeriosis is a foodborne illness caused by Listeria monocytogenes, which can be found in unpasteurized dairy products, cheeses made with unpasteurized milk (including soft cheeses such as feta, brie and camembert), and deli meats that have not been reheated until steaming hot. It can lead to miscarriage or neonatal infection.", "zh": "李斯特菌病是由单核细胞增生李斯特菌引起的食源性疾病，常见于未经巴氏杀菌的乳制品、用未经巴氏杀菌的牛奶制成的奶酪（包括菲达奶酪、布里奶酪、卡门培尔奶酪等软奶酪），以及未重新加热至热气腾腾的熟食肉类。它可能导致流产或新生儿感染。"}, "byChoice": [{"refId": "A", "en": "Pasteurization kills Listeria.", "zh": "巴氏杀菌可以杀死李斯特菌。"}, {"refId": "B", "en": "Hard cheeses are generally safe.", "zh": "硬质奶酪通常是安全的。"}, {"refId": "C", "en": "CDC lists deli meat reheated to 165 °F (74 °C) or until steaming hot as a safer choice during pregnancy, because heating kills Listeria.", "zh": "CDC 将重新加热至 165 °F (74 °C) 或热气腾腾的熟食肉类列为孕期较安全的选择，因为加热可杀灭李斯特菌。"}, {"refId": "D", "en": "Unpasteurized soft cheeses are high-risk for Listeria contamination.", "zh": "未经巴氏杀菌的软奶酪受到李斯特菌污染的风险很高。"}]},
    note: "MAINT-2026-12-12-FB01-CONSTRUCT trad_batchC_09 rationale: CDC Prevent Listeria (unheated deli meat avoid; reheated to 165 °F or steaming hot is the safer choice).",
  }),
]);
