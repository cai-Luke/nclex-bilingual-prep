// MAINT-2026-12-15-FB01-REWRITE-D · gemini · preconditions from f5b9ee580728b200a01d7fcd975b9677ee5295f4
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gen_psi_batch2_05",
    path: ["stem"],
    before: {"en":"A client with bipolar disorder is being treated with lithium carbonate. The nurse should monitor the client's serum lithium levels closely. What is the therapeutic reference range for lithium during the maintenance phase of treatment? (Enter the lower limit of the range in the first blank and the upper limit in the second blank, in mEq/L. Round to one decimal place.)","zh":"一名患有双相情感障碍的患者正在接受碳酸锂治疗。护士应密切监测患者的血清锂水平。维持期治疗中锂的治疗参考范围是多少？（在第一个空格中输入范围的下限，在第二个空格中输入上限，单位为 mEq/L。保留一位小数。）"},
    after: {"en":"An adult taking lithium carbonate twice daily for maintenance treatment of bipolar disorder has blood drawn just before the morning dose, 12 hours after the evening dose. The laboratory report lists a serum lithium result of 0.8 mEq/L and a reference interval of 0.6–1.2 mEq/L. Which lower and upper limits should the nurse enter for this laboratory’s reference interval? Enter the numbers in mEq/L.","zh":"一名双相情感障碍成人患者每日服用两次碳酸锂进行维持治疗。护士在早晨给药前采血，此时距前一晚给药已过 12 小时。检验报告显示血清锂测定值为 0.8 mEq/L，参考区间为 0.6 至 1.2 mEq/L。护士应为该实验室的参考区间填写哪些下限值和上限值？请以 mEq/L 为单位输入数值。"},
    note: "Read the supplied laboratory interval with exact endpoints and no universal maintenance or toxicity cutoff.",
  }),
  setValue({
    id: "gen_psi_batch2_05",
    path: ["rationale","correct"],
    before: {"en":"The therapeutic range for lithium during maintenance is generally 0.6 to 1.2 mEq/L. Levels above 1.5 mEq/L are considered toxic.","zh":"维持期间锂的治疗范围通常为 0.6 至 1.2 mEq/L。高于 1.5 mEq/L 的水平被视为中毒。"},
    after: {"en":"The report gives 0.6 mEq/L as the lower limit and 1.2 mEq/L as the upper limit. The measured trough is 0.8 mEq/L. Maintenance targets vary with clinical response and tolerability. Toxicity can occur even within a reported reference interval, so assess symptoms along with the level and sampling time.","zh":"报告列出的下限为 0.6 mEq/L，上限为 1.2 mEq/L。实测谷浓度为 0.8 mEq/L。维持治疗的目标浓度因临床疗效和耐受性而异。即使测定值在报告所示参考区间内，也可能发生中毒，因此应结合症状、血锂浓度及采血时间进行评估。"},
    note: "Read the supplied laboratory interval with exact endpoints and no universal maintenance or toxicity cutoff.",
  }),
  setValue({
    id: "gen_psi_batch2_05",
    path: ["testTakingStrategy"],
    before: {"en":"Recall standard therapeutic ranges for psychotropic medications.","zh":"回想精神类药物的标准治疗范围。"},
    after: {"en":"Separate the patient’s result from the laboratory’s two reference limits. Copy each limit exactly without rounding.","zh":"区分患者的测定值和实验室参考区间的两个界限值。准确抄录下限和上限，不要四舍五入。"},
    note: "Read the supplied laboratory interval with exact endpoints and no universal maintenance or toxicity cutoff.",
  }),
  setValue({
    id: "gen_psi_batch2_05",
    path: ["glossary"],
    before: [
      {"termEn":"lithium carbonate","termZh":"碳酸锂","defZh":"主要用作治疗双相情感障碍的心境稳定剂。"},
      {"termEn":"therapeutic range","termZh":"治疗范围","defZh":"药物产生预期效果而无产生毒性的剂量范围。"},
    ],
    after: [
      {"termEn":"lithium carbonate","termZh":"碳酸锂","defZh":"一种用于治疗双相情感障碍的心境稳定剂。"},
      {"termEn":"trough","termZh":"谷浓度","defZh":"在下次给药前测得的药物浓度。"},
      {"termEn":"reference interval","termZh":"参考区间","defZh":"实验室为解读检验结果提供的数值范围，个体治疗目标可能与其不同。"},
    ],
    note: "Read the supplied laboratory interval with exact endpoints and no universal maintenance or toxicity cutoff.",
  }),
  setValue({
    id: "gen_psi_batch2_05",
    path: ["blanks",{"id":"b1"},"numeric","tolerance"],
    before: 0.1,
    after: 0,
    note: "Read the supplied laboratory interval with exact endpoints and no universal maintenance or toxicity cutoff.",
  }),
  setValue({
    id: "gen_psi_batch2_05",
    path: ["blanks",{"id":"b2"},"numeric","tolerance"],
    before: 0.1,
    after: 0,
    note: "Read the supplied laboratory interval with exact endpoints and no universal maintenance or toxicity cutoff.",
  }),
  setValue({
    id: "gen_psi_batch2_05",
    path: ["blanks",{"id":"b1"},"prompt"],
    before: {"en":"Lower limit (mEq/L)","zh":"下限 (mEq/L)"},
    after: {"en":"Lower limit","zh":"下限"},
    note: "Read the supplied laboratory interval with exact endpoints and no universal maintenance or toxicity cutoff.",
  }),
  setValue({
    id: "gen_psi_batch2_05",
    path: ["blanks",{"id":"b2"},"prompt"],
    before: {"en":"Upper limit (mEq/L)","zh":"上限 (mEq/L)"},
    after: {"en":"Upper limit","zh":"上限"},
    note: "Read the supplied laboratory interval with exact endpoints and no universal maintenance or toxicity cutoff.",
  }),
]);
