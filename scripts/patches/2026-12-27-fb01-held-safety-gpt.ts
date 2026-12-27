// MAINT-2026-12-27-FB01-HELD-SAFETY · held-item owner dispositions, batch 1 (safety, Astra wording) (gpt-canonical)
// Preconditions from 604054b50c32ad17529adc5f7d6183faaca1160a
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gpt_gap_jun12_fib_thoracentesis_assessment_01",
    path: ["stem", "en"],
    before: "After assisting with a thoracentesis for pleural effusion, the nurse auscultates breath sounds on the affected side and monitors oxygen saturation to detect the primary early complication of _____. When required, a post-procedure chest radiograph should be obtained _____.",
    after: "After thoracentesis for a pleural effusion, a client develops sudden shortness of breath and a drop in oxygen saturation. Breath sounds are markedly diminished on the procedure side, and percussion there is hyperresonant. Which complication should the nurse suspect first?",
    note: "s25 Q47, Astra Pro S25 independent adjudication (Project-Shrimp-S25-Independent-Adjudication-2462b2e.md, sha 4083bc91…) K3 option (a), one blank; approved by Luke 2026-12-26 (held-item #7). Exact EN/ZH.",
  }),
  setValue({
    id: "gpt_gap_jun12_fib_thoracentesis_assessment_01",
    path: ["stem", "zh"],
    before: "协助胸腔穿刺抽液后，护士在患侧听诊呼吸音并监测血氧饱和度，以早期发现主要并发症 _____。如需术后胸片，应 _____ 获取。",
    after: "患者因胸腔积液接受胸腔穿刺抽液后，突然出现呼吸困难，血氧饱和度下降。穿刺侧呼吸音明显减弱，叩诊呈过清音。护士应首先怀疑哪种并发症？",
    note: "s25 Q47, Astra Pro S25 independent adjudication (Project-Shrimp-S25-Independent-Adjudication-2462b2e.md, sha 4083bc91…) K3 option (a), one blank; approved by Luke 2026-12-26 (held-item #7). Exact EN/ZH.",
  }),
  setValue({
    id: "gpt_gap_jun12_fib_thoracentesis_assessment_01",
    path: ["rationale", "correct", "en"],
    before: "Pneumothorax is a key early complication after thoracentesis and is assessed by respiratory status, breath sounds, and oxygenation. A chest radiograph is obtained as ordered or per facility protocol, commonly within 1–4 hours when required, rather than being assumed mandatory after every uncomplicated thoracentesis.",
    after: "Pneumothorax is air in the pleural space. Assess breathing and summon urgent help for acute deterioration. A routine chest radiograph is unnecessary after a straightforward aspiration in an asymptomatic patient. Consider imaging for persistent symptoms, a complicated procedure or repeated attempts.",
    note: "s25 Q47, Astra Pro S25 independent adjudication (Project-Shrimp-S25-Independent-Adjudication-2462b2e.md, sha 4083bc91…) K3 option (a), one blank; approved by Luke 2026-12-26 (held-item #7). Exact EN/ZH.",
  }),
  setValue({
    id: "gpt_gap_jun12_fib_thoracentesis_assessment_01",
    path: ["rationale", "correct", "zh"],
    before: "气胸是胸腔穿刺后重要的早期并发症，应通过呼吸状况、呼吸音和氧合情况评估。胸片应按医嘱或机构流程获取，需要时通常在 1–4 小时内完成，而不是所有无并发症穿刺后都必然需要。",
    after: "气胸是指胸膜腔内积气。患者病情急剧恶化时，应立即评估呼吸并呼叫紧急支援。若穿刺顺利且患者无症状，通常无需常规拍摄胸片。若症状持续、操作过程复杂或需多次尝试穿刺，应考虑影像学检查。",
    note: "s25 Q47, Astra Pro S25 independent adjudication (Project-Shrimp-S25-Independent-Adjudication-2462b2e.md, sha 4083bc91…) K3 option (a), one blank; approved by Luke 2026-12-26 (held-item #7). Exact EN/ZH.",
  }),
  setValue({
    id: "gpt_gap_jun12_fib_thoracentesis_assessment_01",
    path: ["testTakingStrategy", "en"],
    before: "After procedures involving the pleural space, prioritize respiratory cues and avoid making protocol-dependent imaging sound universal.",
    after: "Compare respiratory findings before and after the procedure. Escalate a sudden change immediately.",
    note: "s25 Q47, Astra Pro S25 independent adjudication (Project-Shrimp-S25-Independent-Adjudication-2462b2e.md, sha 4083bc91…) K3 option (a), one blank; approved by Luke 2026-12-26 (held-item #7). Exact EN/ZH.",
  }),
  setValue({
    id: "gpt_gap_jun12_fib_thoracentesis_assessment_01",
    path: ["testTakingStrategy", "zh"],
    before: "胸膜腔相关操作后优先关注呼吸线索；对于依赖流程的影像检查，不要把它表述为普遍强制。",
    after: "对比操作前后的呼吸评估结果。若突然出现异常，应立即报告并寻求支援。",
    note: "s25 Q47, Astra Pro S25 independent adjudication (Project-Shrimp-S25-Independent-Adjudication-2462b2e.md, sha 4083bc91…) K3 option (a), one blank; approved by Luke 2026-12-26 (held-item #7). Exact EN/ZH.",
  }),
  setValue({
    id: "gpt_gap_jun12_fib_thoracentesis_assessment_01",
    path: ["blanks"],
    before: [{"id": "b1", "prompt": {"en": "Primary early complication", "zh": "主要早期并发症"}, "acceptable": ["pneumothorax", "气胸"]}, {"id": "b2", "prompt": {"en": "Chest radiograph timing", "zh": "胸片时间"}, "acceptable": ["as ordered or per facility protocol, commonly within 1-4 hours when required", "as ordered or per facility protocol, commonly within 1–4 hours when required", "as ordered, commonly within 1-4 hours when required", "per facility protocol, commonly within 1-4 hours when required", "within 1-4 hours when ordered", "1-4 hours when required", "1–4 hours when required"]}],
    after: [{"id": "b1", "prompt": {"en": "Enter the medical term only, without a side or subtype.", "zh": "请只填写并发症的医学名称，无需注明侧别或亚型。"}, "acceptable": ["pneumothorax", "气胸"]}],
    note: "s25 Q47, Astra Pro S25 independent adjudication (Project-Shrimp-S25-Independent-Adjudication-2462b2e.md, sha 4083bc91…) K3 option (a), one blank; approved by Luke 2026-12-26 (held-item #7). Exact EN/ZH. Sets blanks[b1].prompt and removes blanks[b2] (max 2 -> 1); b1 ID and acceptable strings unchanged.",
  }),
  setValue({
    id: "gpt_gap_jun12_fib_thoracentesis_assessment_01",
    path: ["rationale", "byChoice"],
    before: [{"refId": "b1", "en": "Pneumothorax can cause decreased breath sounds and oxygen desaturation on the affected side after pleural-space needle entry.", "zh": "胸膜腔穿刺后气胸可能导致患侧呼吸音减弱和血氧下降。"}, {"refId": "b2", "en": "The timing is protocol- and indication-dependent; commonly used windows when required are within 1–4 hours, not an absolute universal rule.", "zh": "胸片时间取决于流程和适应证；需要时常见时间窗为 1–4 小时内，并非绝对普遍规则。"}],
    after: [{"refId": "b1", "en": "New unilateral reduction in breath sounds and hyperresonance suggest pleural air. Oxygen saturation may fall.", "zh": "新出现的单侧呼吸音明显减弱和叩诊过清音提示胸膜腔积气，血氧饱和度可能下降。"}],
    note: "s25 Q47, Astra Pro S25 independent adjudication (Project-Shrimp-S25-Independent-Adjudication-2462b2e.md, sha 4083bc91…) K3 option (a), one blank; approved by Luke 2026-12-26 (held-item #7). Exact EN/ZH. Removes rationale.byChoice[b2].",
  }),
]);
