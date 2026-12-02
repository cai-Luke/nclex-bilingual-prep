import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gpt_2026_07_03_2114_t2_01_cdiff_spores_bowtie",
    path: ["rationale","byChoice",0,"zh"],
    before: "抗生素暴露、水样便、发热、绞痛以及 toxin 阳性都支持这一诊断。",
    after: "使用过抗生素、水样腹泻、发热、腹部绞痛和毒素检测阳性，均支持这一诊断。",
  }),
  setValue({
    id: "gpt_2026_07_03_2114_t2_01_cdiff_spores_bowtie",
    path: ["rationale","byChoice",10,"zh"],
    before: "尿培养结果不能监测 toxin 阳性腹泻疾病或其直接并发症风险。",
    after: "尿培养结果不能用于监测毒素检测阳性的腹泻病情，也不能评估其近期并发症风险。",
  }),
  setValue({
    id: "gpt_2026_07_03_2114_t2_01_cdiff_spores_bowtie",
    path: ["rationale","byChoice",1,"zh"],
    before: "病毒性胃肠炎也可导致腹泻，但 toxin 阳性和抗生素暴露使 C. difficile 更符合。",
    after: "病毒性胃肠炎也可引起腹泻，但毒素检测阳性且近期使用过抗生素，更支持艰难梭菌感染。",
  }),
  setValue({
    id: "gpt_2026_07_03_2114_t2_01_cdiff_spores_bowtie",
    path: ["rationale","byChoice",2,"zh"],
    before: "尿路感染不能解释 toxin 阳性的水样便和腹部绞痛。",
    after: "尿路感染无法解释水样腹泻伴毒素检测阳性和腹部绞痛。",
  }),
  setValue({
    id: "gpt_2026_07_03_2114_t2_01_cdiff_spores_bowtie",
    path: ["rationale","correct","zh"],
    before: "近期使用 clindamycin、大量水样便、发热、腹部绞痛以及 toxin 检测阳性，均支持 C. difficile。护理优先事项是防止芽孢传播，并监测脱水和电解质并发症。",
    after: "近期使用克林霉素、大量水样腹泻、发热、腹部绞痛和毒素检测阳性，均提示艰难梭菌感染。护理上应优先防止芽孢传播，并监测有无体液和电解质紊乱。",
  }),
  setValue({
    id: "gpt_2026_07_03_2114_t2_01_cdiff_spores_bowtie",
    path: ["stem","zh"],
    before: "一名患者完成 10 天 clindamycin 疗程后，过去 12 小时有 8 次水样便，伴腹部绞痛，体温 100.6 °F (38.1 °C)。患者清醒但虚弱。粪便检测 C. difficile toxin 阳性。完成图示，确定护士的优先关注点。",
    after: "一名患者完成了为期 10 天的克林霉素疗程，过去 12 小时内排水样便 8 次，伴腹部绞痛，体温为 100.6 °F (38.1 °C)。患者意识清醒，但感到虚弱。粪便艰难梭菌毒素检测呈阳性。请完成蝴蝶结图，确定护士应优先关注的问题。",
  }),
  setValue({
    id: "gpt_2026_07_03_2114_t2_01_cdiff_spores_bowtie",
    path: ["testTakingStrategy","zh"],
    before: "题干明确 C. difficile toxin 时，要想到粪便传播的芽孢：接触隔离、肥皂和清水洗手、杀芽孢清洁，以及监测脱水。",
    after: "题干提到艰难梭菌毒素时，应想到芽孢可经粪便传播：采取接触隔离措施，用肥皂和清水洗手，使用能杀灭芽孢的消毒剂清洁，并监测有无脱水。",
  }),
]);
