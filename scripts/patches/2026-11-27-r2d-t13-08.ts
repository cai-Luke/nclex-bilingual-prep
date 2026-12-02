import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gpt_r1_regen_case_celiac_01",
    path: ["caseStudy", "stages", 1, "exhibits", 0, "content", "zh"],
    before: "tTG-IgA回报128 U/mL（参考<4），总IgA正常。EGD十二指肠活检示绒毛萎缩、隐窝增生和上皮内淋巴细胞增多（Marsh 3a）。胃肠科医师确认乳糜泻并开立终身严格无麸质饮食。铁28 µg/dL、铁蛋白8 ng/mL、叶酸3.2 ng/mL、B12 280 pg/mL、25-羟维生素D 14 ng/mL、PTH 78 pg/mL。因疑似疱疹样皮炎，转诊皮肤科进行皮损周围皮肤活检。",
    after: "tTG-IgA 为128 U/mL（参考值 <4），总 IgA 正常。食管胃十二指肠镜下取十二指肠组织活检，显示绒毛萎缩、隐窝增生及上皮内淋巴细胞增多，Marsh 分型为 3a。胃肠科医师确诊乳糜泻，要求患者终身严格坚持无麸质饮食。铁28 µg/dL、铁蛋白8 ng/mL、叶酸3.2 ng/mL、维生素B12 280 pg/mL、25-羟维生素D 14 ng/mL、甲状旁腺激素78 pg/mL。因疑似疱疹样皮炎，已转诊皮肤科，在皮损周围取样进行皮肤活检。",
  }),
  setValue({
    id: "gpt_r1_regen_case_celiac_01",
    path: ["caseStudy", "questions", 2, "rationale", "correct", "zh"],
    before: "显著升高的tTG-IgA且总IgA正常、Marsh 3a十二指肠活检、脂肪泻、近端吸收不良缺乏和典型伸侧丘疹水疱样皮疹，共同指向乳糜泻合并疱疹样皮炎。皮损周围皮肤活检用于确认皮肤表现；十二指肠活检确认肠道乳糜泻。",
    after: "tTG-IgA 显著升高而总 IgA 正常，十二指肠活检的 Marsh 分型为 3a，加上脂肪泻、近端小肠吸收不良所致的营养缺乏，以及伸侧典型的丘疹水疱样皮疹，均提示乳糜泻合并疱疹样皮炎。皮损周围的皮肤活检可用于确认皮肤病变，十二指肠活检则可确认肠道乳糜泻。",
  }),
]);
