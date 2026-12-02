import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gpt_case_variceal_hemorrhage_cirrhosis_2026_06_16_01",
    path: ["caseStudy", "exhibits", 0, "content", "zh"],
    before: "已知Child-Pugh B级酒精相关肝硬化。18个月前筛查胃镜显示II级食管静脉曲张。腹水使用呋塞米和螺内酯管理，轻度间歇性肝性脑病使用乳果糖治疗；未使用抗凝药或NSAID，也未因基础收缩压在90 mmHg出头而使用β受体阻滞剂。",
    after: "患者已确诊酒精相关肝硬化，Child-Pugh 分级为 B 级。18个月前的筛查胃镜显示Ⅱ级食管静脉曲张。腹水用呋塞米和螺内酯控制，轻度间歇性肝性脑病用乳果糖治疗。患者未使用抗凝药或非甾体抗炎药。由于平时的收缩压仅为90 mmHg出头，也未使用β受体阻滞剂。",
  }),
  setValue({
    id: "gpt_case_variceal_hemorrhage_cirrhosis_2026_06_16_01",
    path: ["caseStudy", "questions", 5, "rationale", "byChoice", 5, "zh"],
    before: "腹水PMN 484 cells/µL超过本病例250 cells/µL阈值，必须报告SBP并重新评估治疗。",
    after: "腹水中性粒细胞计数为484 cells/µL，超过本病例设定的250 cells/µL阈值。必须报告这一提示自发性细菌性腹膜炎（SBP）的结果，并重新评估治疗方案。",
  }),
  setValue({
    id: "gpt_case_variceal_hemorrhage_cirrhosis_2026_06_16_01",
    path: ["caseStudy", "questions", 5, "rationale", "correct", "zh"],
    before: "出血似乎已控制，但患者出现新的肝性脑病、腹水PMN计数符合SBP，以及肾功能恶化。护理重点转向治疗脑病、报告SBP结果，并追踪神经和肾功能趋势。",
    after: "出血似乎已得到控制，但患者新发肝性脑病，腹水中性粒细胞计数符合自发性细菌性腹膜炎（SBP）的诊断标准，肾功能也在恶化。护理重点转为治疗肝性脑病、报告提示SBP的检查结果，并持续观察神经系统表现和肾功能的变化。",
  }),
]);
