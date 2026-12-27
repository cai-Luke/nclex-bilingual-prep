// MAINT-2026-12-27-FB01-HELD-ORDER-S27 r2 · Astra Pro #245 RETURN (gemini-canonical)
// Preconditions from e8231f2
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gemini_d5_05",
    path: ["options"],
    before: [{"id": "B", "en": "Keep checking the colleague's records for several more weeks to build a case before reporting", "zh": "再持续检查该同事的记录数周，收集证据后再报告"}, {"id": "D", "en": "Note in each affected client's medical record that the colleague may be diverting medication", "zh": "在每位相关患者的病历中注明该同事可能挪用药物"}, {"id": "A", "en": "Make sure affected clients' pain is assessed and managed, and promptly report the specific discrepancies to the nurse manager or supervisor", "zh": "确保相关患者的疼痛得到评估和处理，并及时将具体差异报告给护士长或主管"}, {"id": "C", "en": "Talk privately with the colleague and give them a chance to correct the records before involving anyone else", "zh": "私下与该同事谈话，在告知他人之前给其改正记录的机会"}],
    after: [{"id": "B", "en": "Keep checking the colleague's records for several more weeks to build a case before reporting", "zh": "再持续检查该同事的记录数周，收集证据后再报告"}, {"id": "D", "en": "Note in each affected client's medical record that the colleague may be diverting medication", "zh": "在每位相关患者的病历中注明该同事可能挪用药物"}, {"id": "A", "en": "Assess affected clients for possible medication-related harm and promptly report the specific discrepancies to the nurse manager or supervisor", "zh": "评估相关患者是否可能因用药问题受到伤害，并及时将具体的记录差异报告给护士长或主管"}, {"id": "C", "en": "Talk privately with the colleague and give them a chance to correct the records before involving anyone else", "zh": "私下与该同事谈话，在告知他人之前给其改正记录的机会"}],
    note: "Astra Pro #245 RETURN at e8231f2, Q18 options[A] exact (no unestablished pain/analgesic); key A kept.",
  }),
  setValue({
    id: "gemini_jun05_b_or_seizure_29",
    path: ["options"],
    before: [{"id": "E", "en": "Place a padded tongue blade between the client's teeth", "zh": "在患者上下牙之间放置包裹好的压舌板"}, {"id": "B", "en": "Gently turn the client onto one side when safe to do so.", "zh": "在安全可行时，轻柔地帮助患者侧卧。"}, {"id": "D", "en": "Loosen tight clothing around the client's neck.", "zh": "解开患者颈部过紧的衣领。"}, {"id": "F", "en": "Hold the client's arms and legs to stop the jerking movements", "zh": "按住患者的手臂和腿，以制止抽动"}, {"id": "A", "en": "If the client is at risk of falling, gently help the client down to the floor.", "zh": "若患者有跌落危险，轻轻扶住患者，使其缓慢躺到地面上。"}, {"id": "C", "en": "Move hard or sharp objects away from the client.", "zh": "将坚硬或尖锐的物品从患者身边移开。"}],
    after: [{"id": "E", "en": "Place a padded tongue blade between the client's teeth.", "zh": "在患者上下牙之间放置包裹好的压舌板。"}, {"id": "B", "en": "Gently turn the client onto one side when safe to do so.", "zh": "在安全可行时，轻柔地帮助患者侧卧。"}, {"id": "D", "en": "Loosen tight clothing around the client's neck.", "zh": "解开患者颈部过紧的衣领。"}, {"id": "F", "en": "Hold the client's arms and legs to stop the jerking movements.", "zh": "按住患者的手臂和腿，以制止抽动。"}, {"id": "A", "en": "If the client is at risk of falling, gently help the client down to the floor.", "zh": "若患者有跌落危险，轻轻扶住患者，使其缓慢躺到地面上。"}, {"id": "C", "en": "Move hard or sharp objects away from the client.", "zh": "将坚硬或尖锐的物品从患者身边移开。"}],
    note: "Astra Pro #245 RETURN at e8231f2, Q27 options E/F exact (terminal punctuation like the keyed options); key and max 4 kept.",
  }),
]);
