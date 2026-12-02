import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gpt_pharm_easy_medium_2026_06_21_b_highlight_apixaban_bleeding_rec_07",
    path: ["highlight", "segments", 1, "zh"],
    before: "患者因房颤服用 apixaban 5 mg，每日两次。",
    after: "患者因房颤服用阿哌沙班，每次 5 mg，每日两次。",
  }),
  setValue({
    id: "gpt_pharm_easy_medium_2026_06_21_b_highlight_apixaban_bleeding_rec_07",
    path: ["highlight", "segments", 2, "zh"],
    before: "患者因背痛开始自行服用非处方 ibuprofen 600 mg，每日三次。",
    after: "患者因背痛开始服用非处方布洛芬，每次 600 mg，每日三次。",
  }),
  setValue({
    id: "gpt_pharm_easy_medium_2026_06_21_b_highlight_apixaban_bleeding_rec_07",
    path: ["highlight", "segments", 3, "zh"],
    before: "患者还每日服用 aspirin 81 mg，但不确定是谁开的。",
    after: "患者还每日服用阿司匹林 81 mg，但不确定是谁开的。",
  }),
  setValue({
    id: "gpt_pharm_easy_medium_2026_06_21_b_highlight_apixaban_bleeding_rec_07",
    path: ["rationale", "byChoice", 0, "zh"],
    before: "Apixaban 提供抗凝背景，但在本记录中本身不是需要跟进的线索。",
    after: "服用阿哌沙班说明患者正在接受抗凝治疗。单凭这条记录，无需进一步核实用药。",
  }),
  setValue({
    id: "gpt_pharm_easy_medium_2026_06_21_b_highlight_apixaban_bleeding_rec_07",
    path: ["rationale", "byChoice", 1, "zh"],
    before: "NSAID 与 apixaban 合用会增加出血风险。",
    after: "服用阿哌沙班期间长期使用非甾体抗炎药会增加出血风险。",
  }),
  setValue({
    id: "gpt_pharm_easy_medium_2026_06_21_b_highlight_apixaban_bleeding_rec_07",
    path: ["rationale", "byChoice", 2, "zh"],
    before: "Aspirin 影响止血，与 apixaban 合用时应澄清。",
    after: "阿司匹林会影响止血。与阿哌沙班合用时，应核实用药情况。",
  }),
  setValue({
    id: "gpt_pharm_easy_medium_2026_06_21_b_highlight_apixaban_bleeding_rec_07",
    path: ["rationale", "correct", "zh"],
    before: "Ibuprofen 和 aspirin 与 apixaban 合用可增加出血风险，尤其是 aspirin 适应证不清时。黑色柏油样大便可能提示胃肠道出血，需要及时跟进。Apixaban 本身提供抗凝背景，分药盒不是出血风险警讯。",
    after: "布洛芬或阿司匹林与阿哌沙班合用均可增加出血风险，尤其应关注阿司匹林用药原因不明确的情况。黑色柏油样便可能是胃肠道出血的征象，需要及时跟进。服用阿哌沙班说明患者正在接受抗凝治疗，而使用分药盒本身并非出血风险的警讯。",
  }),
  setValue({
    id: "gpt_pharm_easy_medium_2026_06_21_b_highlight_apixaban_bleeding_rec_07",
    path: ["stem", "zh"],
    before: "标出在 apixaban 治疗背景下需要医师或药师进一步跟进的用药核对发现。",
    after: "患者正在接受阿哌沙班治疗。请标出用药核对记录中需要医师或药师进一步跟进的发现。",
  }),
]);
