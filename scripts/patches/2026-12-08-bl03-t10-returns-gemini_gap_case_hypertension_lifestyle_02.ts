/**
 * BL-03 (R3 T10 return-1) U067: gemini_gap_case_hypertension_lifestyle_02 (banks/gemini-canonical.json).
 * Reuses the round-1 rationale/correct/en op from commit f165034
 * (2026-12-04-r3k-gemini_gap_case_hypertension_lifestyle_02.ts, Claude-authored, checked by a Codex
 * checker in R3-R T10) unchanged. Built from main (ab89009, after PR 112); answerableAfterStageId untouched.
 * Chinese 重度屏气 (heavy breath-holding) is replaced by 剧烈用力 (heavy straining generally) in the
 * case-level rationale, the keyed P3 dropdown option, and the three P3 sibling fields that carry the same
 * mistranslation of the same English phrase.
 * Producer: Claude Code (Opus 5.5) Team A producer subagent. Reviewer: pending Team B (Codex).
 * P15 declarative field-path setValue ops; before values read from origin/main ab89009.
 */
import { pathToFileURL } from "node:url";
import { runPatch, setValue, type PatchOp } from "../patch-raw";

const ID = "gemini_gap_case_hypertension_lifestyle_02";

export const ops: PatchOp[] = [
  setValue({
    id: ID,
    path: ["rationale","correct","en"],
    before: "This case study reviews stage 1 hypertension management, focusing on DASH diet mechanism of action, dietary food choices, cardiovascular exercise guidelines (150 min limit and isometric contraindication), and clinical follow-up evaluation.",
    after: "This case study reviews stage 1 hypertension management, focusing on DASH diet mechanism of action, dietary food choices, cardiovascular exercise guidelines (at least 150 minutes per week and avoiding heavy straining), and clinical follow-up evaluation.",
  }),
  setValue({
    id: ID,
    path: ["rationale","correct","zh"],
    before: "该案例研究审查了1期高血压的管理，重点关注DASH饮食的作用机制、膳食食物选择、心血管运动指南（150分钟限制和等长运动禁忌证）以及临床随访评估。",
    after: "该案例研究审查了1期高血压的管理，重点关注DASH饮食的作用机制、膳食食物选择、心血管运动指南（每周至少150分钟，避免剧烈用力）以及临床随访评估。",
  }),
  setValue({
    id: ID,
    path: ["caseStudy","questions",2,"dropdowns",1,"options",1,"zh"],
    before: "重度屏气或瓦氏呼吸式举重（除非经医生批准）",
    after: "剧烈用力或瓦氏呼吸式举重（除非经医生批准）",
  }),
  setValue({
    id: ID,
    path: ["caseStudy","questions",2,"rationale","correct","zh"],
    before: "AHA 指南建议每周至少进行 150 分钟的中等强度有氧运动（如快步走）。重度屏气或在极端阻力下举重（特别是涉及瓦萨瓦动作，会导致憋气/屏气）会引发血压突然且危险地剧烈上升，除非得到医生的批准，否则应予以避免。等张有氧步行和伸展运动是安全的，值得鼓励。",
    after: "AHA 指南建议每周至少进行 150 分钟的中等强度有氧运动（如快步走）。剧烈用力或在极端阻力下举重（特别是涉及瓦萨瓦动作，会导致憋气/屏气）会引发血压突然且危险地剧烈上升，除非得到医生的批准，否则应予以避免。等张有氧步行和伸展运动是安全的，值得鼓励。",
  }),
  setValue({
    id: ID,
    path: ["caseStudy","questions",2,"rationale","byChoice",1,"zh"],
    before: "重度屏气和瓦氏呼吸式举重会导致胸腔内压和血压极端短暂升高，在没有获得医生批准的情况下极具风险。",
    after: "剧烈用力和瓦氏呼吸式举重会导致胸腔内压和血压极端短暂升高，在没有获得医生批准的情况下极具风险。",
  }),
  setValue({
    id: ID,
    path: ["caseStudy","questions",2,"testTakingStrategy","zh"],
    before: "回忆心血管运动指南（150分钟/周）。确定重度屏气或憋气举重会引起危险的压力反应（瓦氏动作），在未获得医生批准的情况下是不安全的，而等张有氧运动（步行）是安全的。",
    after: "回忆心血管运动指南（150分钟/周）。确定剧烈用力或憋气举重会引起危险的压力反应（瓦氏动作），在未获得医生批准的情况下是不安全的，而等张有氧运动（步行）是安全的。",
  }),
];

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) runPatch(ops);
