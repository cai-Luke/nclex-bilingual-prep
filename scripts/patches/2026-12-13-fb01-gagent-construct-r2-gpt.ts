import { runPatch, replaceText } from "../patch-raw";

runPatch([
  replaceText({
    id: "cap_gpt_2026_07_02_t03_001",
    path: ["rationale", "correct", "en"],
    before: "The sloped, shark-fin capnogram indicates obstructive airway physiology. Opioid hypoventilation and pulmonary embolism do not produce this shape, so in a client who just received an IV antibiotic, bronchospasm from an allergic reaction is the best explanation. The nurse should then assess for other signs of anaphylaxis, such as hives, flushing, wheezing, and hypotension.",
    after: "The shark-fin pattern supports expiratory airflow obstruction, making bronchospasm the best fit of the listed options. The recent IV antibiotic raises concern for possible anaphylaxis; the waveform alone does not establish its cause. Assess promptly for anaphylaxis; skin signs may be absent.",
    note: "MAINT-2026-12-13-FB01-GAGENT-CONSTRUCT r2: Workasaurus r1 return: waveform supports obstruction, not its cause; anaphylaxis suspicion, not certainty",
  }),
  replaceText({
    id: "cap_gpt_2026_07_02_t03_001",
    path: ["rationale", "correct", "zh"],
    before: "倾斜的鲨鱼鳍样二氧化碳波形提示气道阻塞。阿片类药物引起的通气不足和肺栓塞都不会形成这种波形，因此对于刚静脉使用抗生素的患者，过敏反应引起的支气管痉挛最能解释该波形。护士随后应评估其他过敏反应征象，如荨麻疹、潮红、哮鸣音和低血压。",
    after: "鲨鱼鳍样波形提示呼气气流受阻，因此在所列选项中支气管痉挛最符合。近期静脉使用抗生素提示需警惕严重过敏反应，但单凭波形不能确定病因。应立即评估是否发生严重过敏反应；即使没有皮肤症状也不能排除。",
    note: "MAINT-2026-12-13-FB01-GAGENT-CONSTRUCT r2: Workasaurus r1 return: waveform supports obstruction, not its cause; anaphylaxis suspicion, not certainty",
  }),
  replaceText({
    id: "cap_gpt_2026_07_02_t03_001",
    path: ["rationale", "byChoice", {"refId": "A"}, "en"],
    before: "This option matches both the obstructive waveform and the recent IV antibiotic exposure.",
    after: "Bronchospasm is the best fit for the obstructive waveform, and the recent IV antibiotic makes a hypersensitivity reaction the cause to suspect and act on, although the waveform alone does not prove it.",
    note: "MAINT-2026-12-13-FB01-GAGENT-CONSTRUCT r2: Workasaurus r1 return: waveform supports obstruction, not its cause; anaphylaxis suspicion, not certainty",
  }),
  replaceText({
    id: "cap_gpt_2026_07_02_t03_001",
    path: ["rationale", "byChoice", {"refId": "A"}, "zh"],
    before: "这一选项既符合波形所示的气道阻塞，也符合近期静脉使用抗生素的情况。",
    after: "支气管痉挛最符合波形所示的气流受阻；近期静脉使用抗生素，应首先怀疑并按过敏反应处理，但单凭波形不能证实病因。",
    note: "MAINT-2026-12-13-FB01-GAGENT-CONSTRUCT r2: Workasaurus r1 return: waveform supports obstruction, not its cause; anaphylaxis suspicion, not certainty",
  }),
]);
