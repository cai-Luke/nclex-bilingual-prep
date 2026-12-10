import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "cs_ngn_004_blood",
    path: ["caseStudy", "questions", {"id": "q4_5"}, "rationale", "correct"],
    before: {"en": "A positive direct antiglobulin (Coombs) test shows antibody or complement attached to the client's red cells, which supports an immune-mediated reaction. It does not by itself prove hemolysis or its timing; hemolysis is shown by findings such as hemoglobinuria, a falling hemoglobin, rising bilirubin and LDH, and low haptoglobin. A negative result also does not rule the reaction out, because incompatible cells may already have been destroyed.", "zh": "直接抗球蛋白（Coombs）试验阳性说明患者红细胞上附着了抗体或补体，支持免疫介导的反应。它本身不能证明溶血或溶血发生的时间；溶血要依据血红蛋白尿、血红蛋白下降、胆红素和 LDH 升高以及结合珠蛋白降低等结果来判断。结果阴性也不能排除该反应，因为不相容的红细胞可能已被破坏。"},
    after: {"en": "A positive direct antiglobulin (Coombs) test shows antibody or complement attached to red blood cells in the client's post-transfusion sample (in a transfusion reaction, usually the incompatible donor cells), which supports an immune-mediated reaction. It does not by itself prove hemolysis or its timing; hemolysis is shown by findings such as hemoglobinuria, a falling hemoglobin, rising bilirubin and LDH, and low haptoglobin. A negative result also does not rule the reaction out, because incompatible cells may already have been destroyed.", "zh": "直接抗球蛋白（Coombs）试验阳性说明输血后血样中的红细胞（输血反应中通常为不相容的供者红细胞）上附着了抗体或补体，支持免疫介导的反应。它本身不能证明溶血或溶血发生的时间；溶血要依据血红蛋白尿、血红蛋白下降、胆红素和 LDH 升高以及结合珠蛋白降低等结果来判断。结果阴性也不能排除该反应，因为不相容的红细胞可能已被破坏。"},
    note: "Neon R136-01: in an acute hemolytic transfusion reaction the recipient's antibodies coat the transfused donor cells, not the client's own cells.",
  }),
  setValue({
    id: "case_ami_01",
    path: ["caseStudy", "questions", {"id": "case_ami_01_q4"}, "rationale", "byChoice", {"refId": "A"}],
    before: {"refId": "A", "en": "Second. A dry site and intact distal pulses at the end of bedrest show it is safe to begin changing position.", "zh": "第二步。卧床期结束时穿刺部位无渗血、远端搏动良好，说明可以开始改变体位。"},
    after: {"refId": "A", "en": "Second. At the end of bedrest the site and distal pulses are checked; a dry site and intact pulses, together with the ongoing assessments, support beginning to change position.", "zh": "第二步。卧床期结束时检查穿刺部位和远端动脉搏动；穿刺部位无渗血、远端搏动良好，结合持续进行的评估，支持开始改变体位。"},
    note: "GPT R2: 'show it is safe' overstated what two findings establish.",
  }),
  setValue({
    id: "case_ami_01",
    path: ["caseStudy", "questions", {"id": "case_ami_01_q4"}, "rationale", "byChoice", {"refId": "B"}],
    before: {"refId": "B", "en": "Last. The first walk is the greatest strain on the new seal, so the site is rechecked afterward.", "zh": "最后一步。首次行走对刚闭合的穿刺处压力最大，因此行走后要复查穿刺部位。"},
    after: {"refId": "B", "en": "Last. Activity can restart bleeding at the puncture site, so the site is rechecked after the first walk.", "zh": "最后一步。活动可能使穿刺部位再次出血，因此首次行走后要复查穿刺部位。"},
    note: "GPT R2: 'greatest strain' / 压力最大 was unsupported; the supported point is recurrent bleeding after activity.",
  }),
]);
