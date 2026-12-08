/**
 * BL-03 (R3 T10 return-1) U066: gemini_d2_insulin_04 (banks/gemini-canonical.json).
 * Builds on the round-1 rationale/correct ops from commit f165034 (2026-12-04-r3k-gemini_d2_insulin_04.ts,
 * Claude-authored, checked by a Codex checker in R3-R T10): keeps the separate comfort explanation and
 * replaces the universal 28-day period with the product-label dependency. Room-temperature storage, up to
 * 86 °F (30 °C), is a condition; only the duration is limited. Humalog U-100 vial: 28 days total; Humulin N
 * vial: 31 days total; both count unopened room-temperature time. Same defect fixed in the keyed option C
 * (options/1) and byChoice/2 (C); stray space in 注射 会导致 removed.
 * Producer: Claude Code (Opus 5.5) Team A producer subagent. Reviewer: pending Team B (Codex).
 * P15 declarative field-path setValue ops; before values read from origin/main ab89009.
 */
import { pathToFileURL } from "node:url";
import { runPatch, setValue, type PatchOp } from "../patch-raw";

const ID = "gemini_d2_insulin_04";

export const ops: PatchOp[] = [
  setValue({
    id: ID,
    path: ["options",1,"en"],
    before: "Once I open a vial, I can keep it at room temperature for up to 28 days.",
    after: "How long I can keep an opened vial at room temperature depends on the insulin.",
  }),
  setValue({
    id: ID,
    path: ["options",1,"zh"],
    before: "药瓶一旦开封，我可以在室温下保存最多 28 天。",
    after: "开封的药瓶我能在室温下保存多久，取决于是哪种胰岛素。",
  }),
  setValue({
    id: ID,
    path: ["rationale","correct","en"],
    before: "Correct practices include refrigerating unopened insulin, keeping opened vials at room temperature for about a month to reduce injection site irritation, carrying glucose sources for hypoglycemia, and adjusting for exercise. Rotating injection sites within one anatomical area is necessary, but injecting into the 'same spot' every day causes lipodystrophy.",
    after: "Correct practices include refrigerating unopened insulin, carrying glucose sources for hypoglycemia, and adjusting for exercise. An opened vial may be kept at a room temperature of up to 86 °F (30 °C), which also makes the injection more comfortable; if it is, it must be used within the period on its product label, and that period differs by product. For example, a Humalog U-100 vial can be used for 28 days in total at room temperature: a vial that stayed refrigerated until it was opened has the full 28 days, and any days it spent at room temperature before opening count toward that total. A Humulin N vial allows 31 days in total at room temperature, which likewise counts any room-temperature time before opening. Rotating injection sites within one anatomical area is necessary, but injecting into the 'same spot' every day causes lipodystrophy.",
  }),
  setValue({
    id: ID,
    path: ["rationale","correct","zh"],
    before: "正确的做法包括：冷藏未开封的胰岛素；已开封的药瓶可在室温下保存约一个月以减少注射部位刺激；随身携带葡萄糖源以备低血糖；以及根据运动情况进行调整。在同一个解剖区域内轮换注射部位是必要的，但每天在“同一个点”注射 会导致脂肪营养不良。",
    after: "正确的做法包括：冷藏未开封的胰岛素；随身携带葡萄糖源以备低血糖；以及根据运动情况进行调整。已开封的药瓶可以在不超过86 °F (30 °C)的室温下保存，室温胰岛素注射时也更舒适；如果在室温下保存，必须在其产品标签规定的期限内用完，而该期限因产品而异。例如，Humalog U-100药瓶在室温下总共可使用28天：开封前一直冷藏的药瓶开封后有完整的28天，开封前在室温下放置的天数也计入这28天。Humulin N药瓶在室温下总共可使用31天，同样计入开封前在室温下放置的时间。在同一个解剖区域内轮换注射部位是必要的，但每天在“同一个点”注射会导致脂肪营养不良。",
  }),
  setValue({
    id: ID,
    path: ["rationale","byChoice",2,"en"],
    before: "Opened vials are generally stable at room temperature for 28-30 days, depending on the manufacturer.",
    after: "An opened vial may be kept at a room temperature of up to 86 °F (30 °C), but the number of days it can be used depends on its product label. For example, a Humalog U-100 vial can be used for 28 days in total at room temperature and a Humulin N vial for 31 days in total; for both, any time at room temperature before opening counts toward the total.",
  }),
  setValue({
    id: ID,
    path: ["rationale","byChoice",2,"zh"],
    before: "根据生产商的不同，开封后的药瓶通常在室温下可稳定保存 28-30 天。",
    after: "已开封的药瓶可以在不超过86 °F (30 °C)的室温下保存，但可使用的天数取决于其产品标签。例如，Humalog U-100药瓶在室温下总共可使用28天，Humulin N药瓶总共可使用31天；两者都要计入开封前在室温下放置的时间。",
  }),
];

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) runPatch(ops);
