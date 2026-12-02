import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gpt_2026_07_03_2114_t3_post_thyroidectomy_hypocalcemia_highlight_03",
    path: ["highlight","segments",4,"zh"],
    before: "患者报告口周和指尖 tingling。",
    after: "患者诉口周和指尖有针刺感。",
  }),
  setValue({
    id: "gpt_2026_07_03_2114_t3_post_thyroidectomy_hypocalcemia_highlight_03",
    path: ["highlight","segments",6,"zh"],
    before: "血清 calcium 为 7.1 mg/dL。",
    after: "血清钙为 7.1 mg/dL。",
  }),
  setValue({
    id: "gpt_2026_07_03_2114_t3_post_thyroidectomy_hypocalcemia_highlight_03",
    path: ["rationale","byChoice",1,"zh"],
    before: "插管和颈部手术后可有轻度咽喉疼痛；与 airway 受威胁或 hypocalcemia 征象相比不紧急。",
    after: "插管和颈部手术后可能出现轻度咽喉疼痛，其紧急程度低于气道受威胁或出现低钙血症征象。",
  }),
  setValue({
    id: "gpt_2026_07_03_2114_t3_post_thyroidectomy_hypocalcemia_highlight_03",
    path: ["rationale","byChoice",2,"zh"],
    before: "stridor 提示上 airway 狭窄，需要立即评估并升级处理。",
    after: "喘鸣提示上气道狭窄，需立即评估并升级处置。",
  }),
  setValue({
    id: "gpt_2026_07_03_2114_t3_post_thyroidectomy_hypocalcemia_highlight_03",
    path: ["rationale","byChoice",3,"zh"],
    before: "口周和指尖 tingling 是与 hypocalcemia 相关的神经肌肉兴奋性线索。",
    after: "口周和指尖有针刺感，提示与低钙血症相关的神经肌肉兴奋性增高。",
  }),
  setValue({
    id: "gpt_2026_07_03_2114_t3_post_thyroidectomy_hypocalcemia_highlight_03",
    path: ["rationale","byChoice",5,"zh"],
    before: "calcium 7.1 mg/dL 偏低，支持有症状 hypocalcemia。",
    after: "血钙 7.1 mg/dL 偏低，支持有症状的低钙血症。",
  }),
  setValue({
    id: "gpt_2026_07_03_2114_t3_post_thyroidectomy_hypocalcemia_highlight_03",
    path: ["rationale","correct","zh"],
    before: "颈部手术后新出现 stridor 是 airway 危险信号。口周和指尖 tingling、袖带充气诱发手部痉挛以及低 calcium 符合甲状旁腺受影响后的术后 hypocalcemia，需要及时跟进。",
    after: "颈部手术后新出现的喘鸣是气道受威胁的警示信号。口周和指尖有针刺感、袖带充气时发生腕部痉挛，以及血钙偏低，均符合甲状旁腺功能受影响所致的术后低钙血症，应及时跟进。",
  }),
  setValue({
    id: "gpt_2026_07_03_2114_t3_post_thyroidectomy_hypocalcemia_highlight_03",
    path: ["testTakingStrategy","zh"],
    before: "thyroidectomy 术后先优先处理 airway 线索，再寻找甲状旁腺受影响导致的 hypocalcemia 征象。",
    after: "甲状腺切除术后应优先关注气道异常的征象，再寻找甲状旁腺功能受影响所致的低钙血症征象。",
  }),
]);
