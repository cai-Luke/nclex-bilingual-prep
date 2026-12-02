import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gpt_r1_regen_case_celiac_01_bowtie",
    path: ["rationale", "byChoice", 2, "zh"],
    before: "IBS不会导致客观吸收不良缺乏、贫血、低白蛋白、tTG-IgA升高或绒毛萎缩。",
    after: "肠易激综合征不会引起可客观检出的吸收不良性营养缺乏，也不会导致贫血、低白蛋白血症、tTG-IgA 升高或绒毛萎缩。",
  }),
  setValue({
    id: "gpt_r1_regen_case_celiac_01_bowtie",
    path: ["stem", "zh"],
    before: "第3阶段摘要：一名28岁女性曾有脂肪泻、体重下降、铁/叶酸/维生素D/钙缺乏，tTG-IgA阳性且总IgA正常，十二指肠活检Marsh 3a，皮肤活检确认疱疹样皮炎。消除隐匿麸质后，她已严格无麸质饮食3个月。胃肠症状和皮疹已缓解，营养实验室指标改善，tTG-IgA从128降至38 U/mL。请选择最可能的疾病、两项优先护理措施和两个需要监测的参数。",
    after: "第3阶段摘要：一名28岁女性此前有脂肪泻、体重下降，以及铁、叶酸、维生素D和钙缺乏。tTG-IgA 阳性，总 IgA 正常；十二指肠活检的 Marsh 分型为 3a，皮肤活检证实疱疹样皮炎。排除隐匿的麸质来源后，她已严格坚持无麸质饮食3个月。胃肠道症状和皮疹均已消退，营养相关化验指标好转，tTG-IgA 从128降至38 U/mL。请选择最可能的疾病、两项优先护理措施和两项监测指标。",
  }),
]);
