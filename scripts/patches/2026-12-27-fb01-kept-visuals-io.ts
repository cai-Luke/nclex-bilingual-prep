// MAINT-2026-12-27-FB01-KEPT-VISUALS · kept-visual redesigns (s26 Q10/Q14/Q39, s24 Q11/Q37, s32 Q45/Q46, W10 D) (io-canonical)
// Preconditions from 604054b50c32ad17529adc5f7d6183faaca1160a
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "io_matrix_bowel_prep_deficit_08",
    path: ["stem"],
    before: {"en": "A client is completing bowel preparation for a colonoscopy. The nurse reviews the intake and output record below. Classify each nursing action.", "zh": "一名患者正在为结肠镜检查进行肠道准备。护士查看下面的出入量记录。请对每项护理措施进行分类。"},
    after: {"en": "A client is completing bowel preparation for a colonoscopy. Using the displayed intake and output record, classify each proposed nursing action as appropriate or inappropriate for this shift.", "zh": "一名患者正在为结肠镜检查进行肠道准备。根据所示出入量记录，判断以下各项护理措施是否适合本班次的情况。"},
    note: "Held item #17 (visual necessity), Luke 2026-12-27: keep the picture and make the text depend on it. Astra Pro S26 adjudication (ASTRA-PRO-S26-INDEPENDENT-ADJUDICATION-2026-12-25.md) C9.1 stem exact; first sentence kept.",
  }),
  setValue({
    id: "io_matrix_bowel_prep_deficit_08",
    path: ["matrix"],
    before: {"rows": [{"id": "r1", "en": "Assess orthostatic vital signs and mucous membranes.", "zh": "评估体位性生命体征和黏膜情况。"}, {"id": "r2", "en": "Encourage allowed clear liquids if not contraindicated.", "zh": "如无禁忌，鼓励允许范围内的清流质。"}, {"id": "r3", "en": "Ignore the balance because stool output is expected during bowel preparation.", "zh": "因肠道准备时排便增多属预期情况，所以忽略液体平衡。"}, {"id": "r4", "en": "Notify the provider of dizziness, hypotension, or inability to maintain intake.", "zh": "如出现头晕、低血压或无法维持入量，应通知医生。"}], "columns": [{"id": "c1", "en": "Appropriate action", "zh": "适当措施"}, {"id": "c2", "en": "Inappropriate action", "zh": "不适当措施"}], "selectionMode": "single_per_row"},
    after: {"rows": [{"id": "r1", "en": "Report that measured output exceeded intake by 1,210 mL and assess for volume depletion.", "zh": "报告记录的出量比入量多 1,210 mL，并评估有无体液不足。"}, {"id": "r2", "en": "Identify liquid stool as the largest recorded source of fluid loss.", "zh": "指出稀便是记录中最大的液体丢失来源。"}, {"id": "r3", "en": "Document a positive fluid balance of 1,210 mL.", "zh": "记录本班次液体净平衡为正 1,210 mL。"}, {"id": "r4", "en": "Include the 750 mL of maintenance IV fluid when reviewing the recorded intake.", "zh": "核对记录的入量时计入 750 mL 静脉维持液。"}], "columns": [{"id": "c1", "en": "Appropriate action", "zh": "适当措施"}, {"id": "c2", "en": "Inappropriate action", "zh": "不适当措施"}], "selectionMode": "single_per_row"},
    note: "Held item #17 (visual necessity), Luke 2026-12-27: keep the picture and make the text depend on it. Astra Pro S26 adjudication (ASTRA-PRO-S26-INDEPENDENT-ADJUDICATION-2026-12-25.md) C9.1 replacement rows exact; columns and key c1,c1,c2,c1 unchanged.",
  }),
  setValue({
    id: "io_matrix_bowel_prep_deficit_08",
    path: ["rationale"],
    before: {"correct": {"en": "Intake totals 1,290 mL and output totals 2,500 mL, giving a net balance of −1,210 mL. Stool output is expected with bowel preparation, but the net deficit still requires assessment for dehydration, encouragement of permitted clear liquids if safe, and provider notification for concerning symptoms or inability to maintain intake.", "zh": "入量合计为1,290 mL，出量合计为2,500 mL，净平衡为−1,210 mL。肠道准备时排便增多是预期情况，但净负平衡仍需要评估脱水、在安全情况下鼓励允许的清流质，并在出现相关症状或无法维持入量时通知医生。"}, "byChoice": [{"refId": "r1", "en": "The negative balance makes dehydration assessment appropriate.", "zh": "负平衡使脱水评估成为适当措施。"}, {"refId": "r2", "en": "Allowed clear liquids can help reduce deficit when not contraindicated by the procedure plan.", "zh": "在不违反检查计划或禁忌的情况下，允许的清流质可帮助减少体液不足。"}, {"refId": "r3", "en": "Expected stool output does not mean the fluid deficit should be ignored.", "zh": "排便增多虽可预期，但不代表可以忽略体液不足。"}, {"refId": "r4", "en": "Symptoms such as dizziness or hypotension would make the negative balance more urgent and should be reported.", "zh": "头晕或低血压等症状会使负平衡更紧急，应报告。"}]},
    after: {"correct": {"en": "The record shows intake of 1,290 mL (540 mL clear liquids plus 750 mL IV fluid) and output of 2,500 mL (2,200 mL liquid stool plus 300 mL urine), a net balance of −1,210 mL. Liquid stool is the largest loss. Stool output is expected with bowel preparation, but a 1,210 mL deficit still needs to be reported and the client assessed for volume depletion. Documenting a positive balance would misstate the record.", "zh": "记录显示入量为 1,290 mL（清流质 540 mL 加静脉补液 750 mL），出量为 2,500 mL（稀便 2,200 mL 加尿量 300 mL），净平衡为 −1,210 mL。稀便是最大的丢失来源。肠道准备时排便增多属预期情况，但 1,210 mL 的负平衡仍需报告，并评估患者有无体液不足。记录为正平衡会歪曲记录。"}, "byChoice": [{"refId": "r1", "en": "Appropriate. Output exceeded intake by 1,210 mL, which warrants reporting and assessment for volume depletion.", "zh": "适当。出量比入量多 1,210 mL，需要报告并评估有无体液不足。"}, {"refId": "r2", "en": "Appropriate. Liquid stool (2,200 mL) is by far the largest recorded loss.", "zh": "适当。稀便（2,200 mL）是记录中最大的丢失来源。"}, {"refId": "r3", "en": "Inappropriate. Output exceeded intake, so the balance is negative 1,210 mL, not positive.", "zh": "不适当。出量多于入量，因此净平衡为负 1,210 mL，而不是正值。"}, {"refId": "r4", "en": "Appropriate. IV maintenance fluid is part of intake; leaving it out would overstate the deficit.", "zh": "适当。静脉维持液属于入量；漏算会夸大体液不足。"}]},
    note: "Held item #17 (visual necessity), Luke 2026-12-27: keep the picture and make the text depend on it. Astra C9.1: \"Revise explanations … together\"; rationale and feedback. New wording by Claude; needs non-Claude review.",
  }),
  setValue({
    id: "io_matrix_bowel_prep_deficit_08",
    path: ["testTakingStrategy"],
    before: {"en": "Separate expected output from safe response: even expected losses can become clinically important when intake does not keep up.", "zh": "把“预期出量”与“安全应对”分开：即使是预期的丢失，当入量跟不上时也可能有临床意义。"},
    after: {"en": "Read the record before judging each statement: add every intake and output source, compare the totals, and check the sign of the balance.", "zh": "先阅读记录再判断各项陈述：把所有入量和出量来源相加，比较合计值，并核对净平衡的正负。"},
    note: "Held item #17 (visual necessity), Luke 2026-12-27: keep the picture and make the text depend on it. strategy now requires reading the record. New wording by Claude; needs non-Claude review.",
  }),
  setValue({
    id: "io_matrix_bowel_prep_deficit_08",
    path: ["meta"],
    before: {"visual_justification": "The need for dehydration-focused actions depends on calculating the negative balance from the visual; the stem does not state the intake total, output total, or deficit.", "derived_values_keyed": {"intake_total_ml": 1290, "output_total_ml": 2500, "net_balance_ml": -1210}, "source": "Merck Manual dehydration symptoms; Nursing Fundamentals intake/output and dehydration assessment", "tier": "strict", "skill_signature": "io:negative-balance/bowel-prep-deficit", "stem_disambiguators": ["bowel preparation", "colonoscopy", "classify actions"]},
    after: {"visual_justification": "Each row is judged against the displayed record: the size and sign of the net balance (r1, r3), the largest loss source (r2) and the IV intake entry (r4).", "derived_values_keyed": {"intake_total_ml": 1290, "output_total_ml": 2500, "net_balance_ml": -1210}, "source": "Merck Manual dehydration symptoms; Nursing Fundamentals intake/output and dehydration assessment", "tier": "strict", "skill_signature": "io:negative-balance/bowel-prep-deficit", "stem_disambiguators": ["bowel preparation", "colonoscopy", "classify actions"]},
    note: "Held item #17 (visual necessity), Luke 2026-12-27: keep the picture and make the text depend on it. Astra C9.1: visual justification revised (the old one claimed totals were not shown; the renderer prints them). New wording by Claude; needs non-Claude review.",
  }),
]);
