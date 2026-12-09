import { pathToFileURL } from "node:url";
import { runPatch, setValue, type PatchOp } from "../patch-raw";

export const ops: PatchOp[] = [
  // U093
  setValue({
    id: "gemini_backfill_dc_wellness_07",
    path: ["rationale", "correct", "en"],
    before: "According to the updated U.S. Preventive Services Task Force (USPSTF) guidelines, routine screening for colorectal cancer in average-risk individuals should begin at age 45 (1). This guideline was revised from age 50 in 2021 to address the rising incidence of early-onset colorectal cancer. For screening colonoscopy, if the initial results are normal and there are no high-risk factors (such as personal/family history of colorectal cancer or polyps), the recommended screening interval is every 10 years (2). Starting at age 40 is not recommended for average-risk individuals. Waiting until age 50 is outdated and misses the window for early detection. A 5-year interval is used for other modalities (e.g., flexible sigmoidoscopy or CT colonography) or for high-risk surveillance, but not for normal screening colonoscopy. A 15-year interval is too long to safely detect adenomas.",
    after: "According to the updated U.S. Preventive Services Task Force (USPSTF) guidelines, routine screening for colorectal cancer in average-risk individuals should begin at age 45. This guideline was revised from age 50 in 2021 to address the rising incidence of early-onset colorectal cancer. For screening colonoscopy, if the initial results are normal and there are no high-risk factors (such as personal/family history of colorectal cancer or polyps), the recommended screening interval is every 10 years. Starting at age 40 is not recommended for average-risk individuals. Waiting until age 50 is outdated and misses the window for early detection. A 5-year interval is used for other modalities (e.g., flexible sigmoidoscopy or CT colonography) or for high-risk surveillance, but not for normal screening colonoscopy. A 15-year interval is too long to safely detect adenomas.",
  }),
  setValue({
    id: "gemini_backfill_dc_wellness_07",
    path: ["rationale", "correct", "zh"],
    before: "根据美国预防服务工作组 (USPSTF) 最新指南，对平均风险个体的常规结直肠癌筛查应从 45 岁开始 (1)。该指南于 2021 年从 50 岁进行了修订，以应对早发性结直肠癌发病率上升的问题。对于筛查性结肠镜检查，如果初始结果正常且无高危因素（例如结直肠癌或息肉的个人/家族史），推荐的筛查间隔为每 10 年一次 (2)。对于平均风险个体，不推荐从 40 岁开始。等到 50 岁已过时，会遗漏早期发现的窗口。5年间隔用于其他方式（例如乙状结肠镜检查或 CT 结肠造影）或高风险监测，但不适用于正常的筛查性结肠镜检查。15年间隔时间过长，无法安全地发现腺瘤。",
    after: "根据美国预防服务工作组 (USPSTF) 最新指南，对平均风险个体的常规结直肠癌筛查应从 45 岁开始。该指南于 2021 年从 50 岁进行了修订，以应对早发性结直肠癌发病率上升的问题。对于筛查性结肠镜检查，如果初始结果正常且无高危因素（例如结直肠癌或息肉的个人/家族史），推荐的筛查间隔为每 10 年一次。对于平均风险个体，不推荐从 40 岁开始。等到 50 岁已过时，会遗漏早期发现的窗口。5年间隔用于其他方式（例如乙状结肠镜检查或 CT 结肠造影）或高风险监测，但不适用于正常的筛查性结肠镜检查。15年间隔时间过长，无法安全地发现腺瘤。",
  }),
  // U094
  setValue({
    id: "gemini_c10_02",
    path: ["rationale", "correct", "en"],
    before: "Preeclampsia with severe features is defined by BP ≥160/110 mmHg, thrombocytopenia <100,000/mm³, renal insufficiency (creatinine >1.1 mg/dL or doubling of baseline, r4), or cerebral/visual disturbances. Proteinuria ≥300 mg/24h meets the diagnostic threshold for preeclampsia, but is not itself a severe-features criterion — placing it in the 'Without Severe Features' category. Note: gestational hypertension is elevated BP without proteinuria or end-organ damage and is a distinct diagnosis not shown here.",
    after: "Preeclampsia with severe features is defined by BP ≥160/110 mmHg, thrombocytopenia <100,000/mm³, renal insufficiency (creatinine >1.1 mg/dL or doubling of baseline), or cerebral/visual disturbances. Proteinuria ≥300 mg/24h meets the diagnostic threshold for preeclampsia, but is not itself a severe-features criterion — placing it in the 'Without Severe Features' category. Note: gestational hypertension is elevated BP without proteinuria or end-organ damage and is a distinct diagnosis not shown here.",
  }),
  setValue({
    id: "gemini_c10_02",
    path: ["rationale", "correct", "zh"],
    before: "重度子痫前期的诊断标准包括血压 ≥160/110 mmHg、血小板减少症 <100 ×10³/µL、肾功能不全（肌酐 >1.1 mg/dL 或较基线翻倍，r4）或脑/视觉症状。24 小时尿蛋白 ≥300 mg 符合子痫前期的诊断阈值，但本身并非重度特征的判断标准，因此归入”非重度子痫前期”类别。注：妊娠期高血压是无尿蛋白或器官损害的高血压，属不同诊断，未在本题中呈现。",
    after: "重度子痫前期的诊断标准包括血压 ≥160/110 mmHg、血小板减少症 <100 ×10³/µL、肾功能不全（肌酐 >1.1 mg/dL 或较基线翻倍）或脑/视觉症状。24 小时尿蛋白 ≥300 mg 符合子痫前期的诊断阈值，但本身并非重度特征的判断标准，因此归入”非重度子痫前期”类别。注：妊娠期高血压是无尿蛋白或器官损害的高血压，属不同诊断，未在本题中呈现。",
  }),
  // U097
  setValue({
    id: "gemini_jun05_a_matrix_asthma_exacerbation_07",
    path: ["rationale", "correct", "en"],
    before: "An increase in oxygen saturation and normalization of respiratory rate/effort indicate improvement. Diminished breath sounds with minimal air movement ('silent chest', r2) is a sign of impending respiratory failure and severe bronchoconstriction, indicating deterioration. Inability to speak in full sentences and tripoding are signs of severe respiratory distress and lack of improvement.",
    after: "An increase in oxygen saturation and normalization of respiratory rate/effort indicate improvement. Diminished breath sounds with minimal air movement ('silent chest') is a sign of impending respiratory failure and severe bronchoconstriction, indicating deterioration. Inability to speak in full sentences and tripoding are signs of severe respiratory distress and lack of improvement.",
  }),
  setValue({
    id: "gemini_jun05_a_matrix_asthma_exacerbation_07",
    path: ["rationale", "correct", "zh"],
    before: "血氧饱和度上升和呼吸频率/努力程度恢复正常表明病情有所改善。呼吸音减低且气体流动极少（“静音胸”，r2）是即将发生呼吸衰竭和严重支气管痉挛的迹象，表明病情恶化。无法说出完整句子和呈三脚架体位是严重呼吸困难且未见好转的迹象。",
    after: "血氧饱和度上升和呼吸频率/努力程度恢复正常表明病情有所改善。呼吸音减低且气体流动极少（“静音胸”）是即将发生呼吸衰竭和严重支气管痉挛的迹象，表明病情恶化。无法说出完整句子和呈三脚架体位是严重呼吸困难且未见好转的迹象。",
  }),
  // U098
  setValue({
    id: "gemini_jun05_a_matrix_cardiac_cath_18",
    path: ["rationale", "correct", "en"],
    before: "Normal peripheral perfusion (palpable bilateral pedal pulses, r1) and mild groin discomfort are expected findings after femoral cardiac catheterization. An expanding mass at the groin indicates a hematoma or arterial pseudoaneurysm. A cold, pale foot with delayed capillary refill indicates acute arterial occlusion. Both the expanding groin mass and the cold, pale foot require immediate intervention to prevent severe hemorrhage or limb ischemia.",
    after: "Normal peripheral perfusion (palpable bilateral pedal pulses) and mild groin discomfort are expected findings after femoral cardiac catheterization. An expanding mass at the groin indicates a hematoma or arterial pseudoaneurysm. A cold, pale foot with delayed capillary refill indicates acute arterial occlusion. Both the expanding groin mass and the cold, pale foot require immediate intervention to prevent severe hemorrhage or limb ischemia.",
  }),
  setValue({
    id: "gemini_jun05_a_matrix_cardiac_cath_18",
    path: ["rationale", "correct", "zh"],
    before: "股动脉心脏介入术后，正常的周围灌注（双侧足背动脉搏动相等，r1）和轻微的腹股沟不适属于预期表现。腹股沟处出现扩大的包块表明发生了血肿或动脉假性动脉瘤。右脚发冷、苍白且毛细血管再充盈延迟表明发生了急性动脉阻塞。腹股沟处扩大的包块和发冷、苍白的右脚均需要立即干预，以防止严重出血或肢体缺血。",
    after: "股动脉心脏介入术后，正常的周围灌注（双侧足背动脉搏动相等）和轻微的腹股沟不适属于预期表现。腹股沟处出现扩大的包块表明发生了血肿或动脉假性动脉瘤。右脚发冷、苍白且毛细血管再充盈延迟表明发生了急性动脉阻塞。腹股沟处扩大的包块和发冷、苍白的右脚均需要立即干预，以防止严重出血或肢体缺血。",
  }),
  // U110
  setValue({
    id: "trad_batchC_13",
    path: ["rationale", "correct", "en"],
    before: "For infants and toddlers, the assessment should proceed from least invasive to most invasive. Auscultating while the infant is quiet (this option) is prioritized because crying will make heart and lung sounds difficult to hear. Invasive or distressing procedures, such as checking the Moro reflex and inspecting the throat with a tongue blade, should be done last.",
    after: "For infants and toddlers, the assessment should proceed from least invasive to most invasive. Auscultating while the infant is quiet is prioritized because crying will make heart and lung sounds difficult to hear. Invasive or distressing procedures, such as checking the Moro reflex and inspecting the throat with a tongue blade, should be done last.",
  }),
  setValue({
    id: "trad_batchC_13",
    path: ["rationale", "correct", "zh"],
    before: "对于婴儿和幼儿，评估应从侵入性最小到侵入性最大的顺序进行。在婴儿安静时听诊（该选项）是优先考虑的，因为哭闹会使心肺音难以听清。侵入性或令人痛苦的操作，如检查莫罗反射和用压舌板检查喉咙，应最后进行。",
    after: "对于婴儿和幼儿，评估应从侵入性最小到侵入性最大的顺序进行。在婴儿安静时听诊是优先考虑的，因为哭闹会使心肺音难以听清。侵入性或令人痛苦的操作，如检查莫罗反射和用压舌板检查喉咙，应最后进行。",
  }),
];

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) runPatch(ops);
