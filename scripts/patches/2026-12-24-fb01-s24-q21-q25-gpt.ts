// MAINT-2026-12-24-FB01-S24-Q21Q25 · s24 Q21 fire-response cue + Q25 refeeding order disclosure (gpt-canonical)
// Preconditions from c9c00cbcc9428eaa22dced9b0358d6c2456da388
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gpt_2026_09_12_0609_t2_04",
    path: ["stem", "en"],
    before: "An adult with prolonged minimal intake begins parenteral nutrition through a central line. Thirty-six hours later, the client reports new generalized weakness and breathlessness, with pulse 110/min and BP 116/72 mmHg. Weight and fluid balance are unchanged; lungs are clear and the catheter site has no inflammation. Blood cultures collected for this change are pending. Phosphate has fallen from 3.1 to 1.1 mg/dL, potassium from 4.0 to 2.9 mEq/L and magnesium from 1.9 to 1.1 mg/dL. Reference intervals are phosphate 2.5–4.5 mg/dL, potassium 3.5–5.0 mEq/L and magnesium 1.7–2.3 mg/dL. For this rapid electrolyte fall, the nutrition team has prescribed electrolyte replacement and a temporary 50% reduction in PN dextrose, with cardiac and laboratory monitoring. Select the most likely complication, two actions that address it and two laboratory measures that follow correction of the depleted electrolytes.",
    after: "An adult with prolonged minimal intake begins parenteral nutrition through a central line. Thirty-six hours later, the client reports new generalized weakness and breathlessness, with pulse 110/min and BP 116/72 mmHg. Weight and fluid balance are unchanged; lungs are clear and the catheter site has no inflammation. Blood cultures collected for this change are pending. Phosphate has fallen from 3.1 to 1.1 mg/dL, potassium from 4.0 to 2.9 mEq/L and magnesium from 1.9 to 1.1 mg/dL. Reference intervals are phosphate 2.5–4.5 mg/dL, potassium 3.5–5.0 mEq/L and magnesium 1.7–2.3 mg/dL. The provider and nutrition support team have been notified of these findings. Select the most likely complication, two actions that address it and two laboratory measures that follow correction of the depleted electrolytes.",
    note: "s24 Q25 (Neon ruling + Workasaurus ASPEN caveat): stem no longer discloses both keyed orders; prescriber/team authority kept; no universal 50% rule. Bowtie IDs and key unchanged.",
  }),
  setValue({
    id: "gpt_2026_09_12_0609_t2_04",
    path: ["stem", "zh"],
    before: "一名长期摄入极少的成人通过中心静脉导管开始肠外营养。36 小时后，患者出现全身无力和气促，脉搏 110 次/分，血压 116/72 mmHg。体重和液体平衡未变，双肺呼吸音清晰，导管部位无炎症表现。因本次变化采集的血培养结果尚未报告。血磷由 3.1 降至 1.1 mg/dL，血钾由 4.0 降至 2.9 mEq/L，血镁由 1.9 降至 1.1 mg/dL。参考范围：血磷 2.5–4.5 mg/dL，血钾 3.5–5.0 mEq/L，血镁 1.7–2.3 mg/dL。针对电解质迅速下降，营养团队已开具电解质补充、肠外营养葡萄糖暂时减少 50% 的医嘱，并要求心脏和实验室监测。选择最可能的并发症、两项针对性措施，以及两项用于追踪已降低电解质纠正情况的化验指标。",
    after: "一名长期摄入极少的成人通过中心静脉导管开始肠外营养。36 小时后，患者出现全身无力和气促，脉搏 110 次/分，血压 116/72 mmHg。体重和液体平衡未变，双肺呼吸音清晰，导管部位无炎症表现。因本次变化采集的血培养结果尚未报告。血磷由 3.1 降至 1.1 mg/dL，血钾由 4.0 降至 2.9 mEq/L，血镁由 1.9 降至 1.1 mg/dL。参考范围：血磷 2.5–4.5 mg/dL，血钾 3.5–5.0 mEq/L，血镁 1.7–2.3 mg/dL。医生和营养支持团队已获知上述结果。选择最可能的并发症、两项针对性措施，以及两项用于追踪已降低电解质纠正情况的化验指标。",
    note: "s24 Q25 (Neon ruling + Workasaurus ASPEN caveat): stem no longer discloses both keyed orders; prescriber/team authority kept; no universal 50% rule. Bowtie IDs and key unchanged.",
  }),
  setValue({
    id: "gpt_2026_09_12_0609_t2_04",
    path: ["bowtie", "actions", "tokens", {"id": "a_replace"}, "en"],
    before: "Administer the prescribed electrolyte replacement",
    after: "Anticipate and administer prescribed electrolyte replacement",
    note: "s24 Q25 (Neon ruling + Workasaurus ASPEN caveat): stem no longer discloses both keyed orders; prescriber/team authority kept; no universal 50% rule. Bowtie IDs and key unchanged.",
  }),
  setValue({
    id: "gpt_2026_09_12_0609_t2_04",
    path: ["bowtie", "actions", "tokens", {"id": "a_replace"}, "zh"],
    before: "给予医嘱的电解质补充",
    after: "预期并按医嘱给予电解质补充",
    note: "s24 Q25 (Neon ruling + Workasaurus ASPEN caveat): stem no longer discloses both keyed orders; prescriber/team authority kept; no universal 50% rule. Bowtie IDs and key unchanged.",
  }),
  setValue({
    id: "gpt_2026_09_12_0609_t2_04",
    path: ["bowtie", "actions", "tokens", {"id": "a_reduce"}, "en"],
    before: "Implement the prescribed temporary reduction in PN dextrose",
    after: "Anticipate and implement a prescribed temporary reduction in PN dextrose",
    note: "s24 Q25 (Neon ruling + Workasaurus ASPEN caveat): stem no longer discloses both keyed orders; prescriber/team authority kept; no universal 50% rule. Bowtie IDs and key unchanged.",
  }),
  setValue({
    id: "gpt_2026_09_12_0609_t2_04",
    path: ["bowtie", "actions", "tokens", {"id": "a_reduce"}, "zh"],
    before: "执行医嘱，暂时减少肠外营养葡萄糖",
    after: "预期并按医嘱暂时减少肠外营养葡萄糖输注",
    note: "s24 Q25 (Neon ruling + Workasaurus ASPEN caveat): stem no longer discloses both keyed orders; prescriber/team authority kept; no universal 50% rule. Bowtie IDs and key unchanged.",
  }),
  setValue({
    id: "gpt_2026_09_12_0609_t2_04",
    path: ["rationale", "correct", "en"],
    before: "The rapid fall in phosphate, potassium and magnesium after calories are reintroduced strongly supports refeeding syndrome. Implement the prescribed electrolyte replacement and reduced dextrose delivery. Phosphate and potassium trends follow the documented depletion; magnesium also requires monitoring.",
    after: "Phosphate (about 65%), potassium (about 28%) and magnesium (about 42%) all fell within 36 hours of restarting calories, which strongly supports refeeding syndrome. With falls this steep, the nurse anticipates and administers the electrolyte replacement the prescriber orders, and implements a temporary reduction in PN dextrose when the prescriber or nutrition support team orders one. ASPEN consensus supports reducing calories by about 50% when electrolytes fall precipitously or are difficult to correct, and stopping feeding when the derangement is severe; the amount is the team's decision, not a universal rule. Phosphate and potassium trends follow correction of the documented deficits; magnesium also requires monitoring, and thiamine is given as ordered.",
    note: "s24 Q25 (Neon ruling + Workasaurus ASPEN caveat): stem no longer discloses both keyed orders; prescriber/team authority kept; no universal 50% rule. Bowtie IDs and key unchanged.",
  }),
  setValue({
    id: "gpt_2026_09_12_0609_t2_04",
    path: ["rationale", "correct", "zh"],
    before: "重新给予热量后，血磷、血钾和血镁迅速下降，强烈支持再喂养综合征。应执行医嘱的电解质补充与减少葡萄糖输注方案。血磷和血钾趋势可追踪已记录的降低情况；血镁也需要监测。",
    after: "重新给予热量后 36 小时内，血磷（下降约 65%）、血钾（下降约 28%）和血镁（下降约 42%）均明显下降，强烈支持再喂养综合征。电解质下降如此迅速时，护士应预期并按医嘱给予电解质补充，并在医生或营养支持团队开具医嘱时执行肠外营养葡萄糖的暂时减量。ASPEN 共识支持在电解质急剧下降或难以纠正时将热量减少约 50%，在紊乱严重时停止喂养；具体减量由团队决定，并非统一规定。血磷和血钾趋势可追踪已记录不足的纠正情况；血镁同样需要监测，维生素 B1 按医嘱给予。",
    note: "s24 Q25 (Neon ruling + Workasaurus ASPEN caveat): stem no longer discloses both keyed orders; prescriber/team authority kept; no universal 50% rule. Bowtie IDs and key unchanged.",
  }),
  setValue({
    id: "gpt_2026_09_12_0609_t2_04",
    path: ["rationale", "byChoice", {"refId": "a_replace"}, "en"],
    before: "Prescribed replacement addresses the measured deficits.",
    after: "Anticipating and giving the prescribed replacement corrects acute, potentially dangerous deficits; the prescriber orders the electrolytes and doses.",
    note: "s24 Q25 (Neon ruling + Workasaurus ASPEN caveat): stem no longer discloses both keyed orders; prescriber/team authority kept; no universal 50% rule. Bowtie IDs and key unchanged.",
  }),
  setValue({
    id: "gpt_2026_09_12_0609_t2_04",
    path: ["rationale", "byChoice", {"refId": "a_replace"}, "zh"],
    before: "执行医嘱补充可纠正已测得的电解质不足。",
    after: "预期并按医嘱给予补充可纠正急性且可能危险的电解质不足；电解质种类和剂量由医生开具。",
    note: "s24 Q25 (Neon ruling + Workasaurus ASPEN caveat): stem no longer discloses both keyed orders; prescriber/team authority kept; no universal 50% rule. Bowtie IDs and key unchanged.",
  }),
  setValue({
    id: "gpt_2026_09_12_0609_t2_04",
    path: ["rationale", "byChoice", {"refId": "a_reduce"}, "en"],
    before: "Reducing the prescribed carbohydrate delivery limits ongoing metabolic demand while deficits are corrected.",
    after: "With electrolytes falling this steeply, a prescribed temporary reduction in PN dextrose limits insulin-driven shifts of phosphate, potassium and magnesium into cells while deficits are corrected. The prescriber or nutrition support team sets the amount.",
    note: "s24 Q25 (Neon ruling + Workasaurus ASPEN caveat): stem no longer discloses both keyed orders; prescriber/team authority kept; no universal 50% rule. Bowtie IDs and key unchanged.",
  }),
  setValue({
    id: "gpt_2026_09_12_0609_t2_04",
    path: ["rationale", "byChoice", {"refId": "a_reduce"}, "zh"],
    before: "按医嘱减少碳水化合物输注，可在纠正不足时限制持续增加的代谢需求。",
    after: "电解质下降如此迅速时，按医嘱暂时减少肠外营养葡萄糖可在纠正不足期间限制胰岛素介导的磷、钾和镁向细胞内转移。减量幅度由医生或营养支持团队决定。",
    note: "s24 Q25 (Neon ruling + Workasaurus ASPEN caveat): stem no longer discloses both keyed orders; prescriber/team authority kept; no universal 50% rule. Bowtie IDs and key unchanged.",
  }),
]);
