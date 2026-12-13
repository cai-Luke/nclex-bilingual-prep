import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "opus_bcc_rehab_2026_06_10_01",
    path: ["testTakingStrategy"],
    before: {"en": "Recall the six Braden Scale subscales—sensory perception, moisture, activity, mobility, nutrition, and friction/shear—and map each client finding to a subscale. Any finding that lowers a subscale score increases overall risk.", "zh": "回忆Braden量表六个子量表——感觉感知、潮湿度、活动度、移动能力、营养状况、摩擦力/剪切力——将每项患者发现与子量表对应。任何降低子量表评分的发现都会增加总体风险。"},
    after: {"en": "Recall the six Braden Scale subscales (sensory perception, moisture, activity, mobility, nutrition, and friction/shear) and map each finding to the subscale it affects. Any finding that lowers a subscale score increases overall risk. Some risk factors, such as advanced age, are not Braden subscales but still increase risk.", "zh": "回忆Braden量表的六个子量表（感觉感知、潮湿度、活动度、移动能力、营养状况、摩擦力/剪切力），将每项患者发现与其影响的子量表对应。任何降低子量表评分的发现都会增加总体风险。有些危险因素（如高龄）不属于Braden子量表，但同样会增加风险。"},
    note: "MAINT-2026-12-13-FB01-S07: s07 #1: strategy told learners to map every finding to a Braden subscale, but age maps to none",
  }),
]);
