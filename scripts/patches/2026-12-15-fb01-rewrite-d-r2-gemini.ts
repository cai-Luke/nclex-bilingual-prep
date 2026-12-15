// MAINT-2026-12-15-FB01-REWRITE-D r2 · preconditions from 6c1340d7344876ad1ab1677fb5fabdfab857b794
import { removeArrayItem, runPatch, setValue } from "../patch-raw";

const id = "gen_psi_batch2_05";

runPatch([
  setValue({
    id,
    path: ["stem"],
    before: {
      en: "An adult taking lithium carbonate twice daily for maintenance treatment of bipolar disorder has blood drawn just before the morning dose, 12 hours after the evening dose. The laboratory report lists a serum lithium result of 0.8 mEq/L and a reference interval of 0.6–1.2 mEq/L. Which lower and upper limits should the nurse enter for this laboratory’s reference interval? Enter the numbers in mEq/L.",
      zh: "一名双相情感障碍成人患者每日服用两次碳酸锂进行维持治疗。护士在早晨给药前采血，此时距前一晚给药已过 12 小时。检验报告显示血清锂测定值为 0.8 mEq/L，参考区间为 0.6 至 1.2 mEq/L。护士应为该实验室的参考区间填写哪些下限值和上限值？请以 mEq/L 为单位输入数值。",
    },
    after: {
      en: "An adult with bipolar disorder takes lithium carbonate each morning and evening for maintenance therapy. The lab reports a serum lithium level of 0.8 mEq/L and a trough reference interval of 0.6–1.2 mEq/L for this regimen. Before interpreting the result, the nurse checks when the sample was drawn. What interval, in hours, does the prescribing information recommend between the evening dose and the trough blood draw?",
      zh: "一名患有双相情感障碍的成人每天早晚各服一次碳酸锂进行维持治疗。检验报告显示，血清锂浓度为 0.8 mEq/L，实验室为该给药方案列出的谷浓度参考区间为 0.6 至 1.2 mEq/L。解读结果前，护士先核对采血时间。根据药品说明书，测定血锂谷浓度应在晚间服药后多少小时采血？",
    },
    note: "Keep the local report but ask for the sampling interval without disclosing it.",
  }),
  setValue({
    id,
    path: ["rationale", "correct"],
    before: {
      en: "The report gives 0.6 mEq/L as the lower limit and 1.2 mEq/L as the upper limit. The measured trough is 0.8 mEq/L. Maintenance targets vary with clinical response and tolerability. Toxicity can occur even within a reported reference interval, so assess symptoms along with the level and sampling time.",
      zh: "报告列出的下限为 0.6 mEq/L，上限为 1.2 mEq/L。实测谷浓度为 0.8 mEq/L。维持治疗的目标浓度因临床疗效和耐受性而异。即使测定值在报告所示参考区间内，也可能发生中毒，因此应结合症状、血锂浓度及采血时间进行评估。",
    },
    after: {
      en: "For this twice-daily regimen, the target is 12 hours after the evening dose, just before the morning dose. The lithium level is relatively stable at that point. The result of 0.8 mEq/L falls within this lab’s reference interval. The client’s maintenance target depends on clinical response and tolerability. Lithium toxicity can occur even within the interval, so assess the client for symptoms.",
      zh: "按每日两次的给药方案，目标采血时间为晚间服药后 12 小时，即次晨服药前。此时血锂浓度相对稳定。测定值 0.8 mEq/L 在该实验室的参考区间内。患者维持治疗的目标浓度取决于临床疗效和耐受性。即使血锂浓度在参考区间内，也可能发生锂中毒，因此还要评估患者有无中毒症状。",
    },
    note: "Explain the labeled target and distinguish the lab interval from individual treatment goals and toxicity assessment.",
  }),
  setValue({
    id,
    path: ["testTakingStrategy"],
    before: {
      en: "Separate the patient’s result from the laboratory’s two reference limits. Copy each limit exactly without rounding.",
      zh: "区分患者的测定值和实验室参考区间的两个界限值。准确抄录下限和上限，不要四舍五入。",
    },
    after: {
      en: "Picture the dosing schedule. A trough sample is drawn just before the next dose. Count from the evening dose to the blood draw just before the morning dose.",
      zh: "先理清给药时间。测定谷浓度要在下次服药前采血。从晚间服药时算起，到次晨服药前采血为止，计算间隔的小时数。",
    },
    note: "Use the dose and draw times instead of copying a concentration.",
  }),
  setValue({
    id,
    path: ["blanks", { id: "b1" }, "prompt"],
    before: {
      en: "Lower limit",
      zh: "下限",
    },
    after: {
      en: "Time from evening dose to blood draw",
      zh: "晚间服药至采血的间隔",
    },
    note: "Ask for elapsed time in both languages.",
  }),
  setValue({
    id,
    path: ["blanks", { id: "b1" }, "acceptable"],
    before: ["0.6"],
    after: ["12"],
    note: "Remove the old lower-limit text key.",
  }),
  setValue({
    id,
    path: ["blanks", { id: "b1" }, "numeric"],
    before: { value: 0.6, tolerance: 0, unit: "mEq/L" },
    after: { value: 12, tolerance: 0, unit: "h" },
    note: "Keep zero tolerance for the single target in the prescribing information.",
  }),
  removeArrayItem({
    id,
    path: ["blanks"],
    match: { id: "b2" },
    before: {
      id: "b2",
      prompt: { en: "Upper limit", zh: "上限" },
      acceptable: ["1.2"],
      numeric: { value: 1.2, tolerance: 0, unit: "mEq/L" },
    },
    reason: "The report already supplies the upper limit. Score only the sampling interval.",
  }),
]);
