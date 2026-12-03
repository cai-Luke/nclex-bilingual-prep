/**
 * R3-R tranche T05 (class B, B-2R rules; OPUS_PRODUCES): gemini_jun05_a_sata_gerd_lifestyle_44 (banks/gemini-canonical.json questions[42]).
 * R3F-0182: residual stored-ID letter E in both rationales rewritten as the option's content (P4).
 * Declared surface: rationale.correct.{en,zh}. Key, options and every other field unchanged.
 * Generated from DECLARED-SURFACE.json sha256 0502196802af12328a5225a4703637efe3f94681a27299affb456b7cd96d21b3.
 * Base item hash (json2) 5c9c2507c2dc5bcf92ca446ca5769e8d9520eff00d439c2de762429aa9bd9647. Candidate only; integration belongs to a later INT-R3 order.
 */
import { pathToFileURL } from "node:url";
import { runPatch, setValue, type PatchOp } from "../patch-raw";

const ID = "gemini_jun05_a_sata_gerd_lifestyle_44";

export const ops: PatchOp[] = [
  setValue({ id: ID, path: ["rationale","correct","en"],
    before: "GERD lifestyle modifications focus on preventing acid reflux. This includes remaining upright after eating (avoiding lying down for at least 2 hours after meals, making E incorrect), not eating near bedtime, elevating the head of the bed to let gravity keep acid down, eating small meals to avoid gastric distention, and avoiding foods that relax the lower esophageal sphincter (LES) such as caffeine, chocolate, and peppermint.",
    after: "GERD lifestyle modifications focus on preventing acid reflux. This includes remaining upright after eating (avoiding lying down for at least 2 hours after meals, so lying down to rest after a large meal is incorrect), not eating near bedtime, elevating the head of the bed to let gravity keep acid down, eating small meals to avoid gastric distention, and avoiding foods that relax the lower esophageal sphincter (LES) such as caffeine, chocolate, and peppermint.",
    note: "R3F-0182: letter E -> option content (P4)." }),
  setValue({ id: ID, path: ["rationale","correct","zh"],
    before: "GERD 的生活方式调整侧重于预防酸反流。这包括在进食后保持直立（饭后至少2小时内避免躺下，故E错误）、临睡前不吃东西、抬高床头利用重力阻止酸上升、少食多餐以避免胃部过度充盈，以及避免食用降低食管下括约肌（LES）张力的食物，如咖啡因、巧克力和薄荷。",
    after: "GERD 的生活方式调整侧重于预防酸反流。这包括在进食后保持直立（饭后至少2小时内避免躺下，故饱餐后躺下休息是错误的）、临睡前不吃东西、抬高床头利用重力阻止酸上升、少食多餐以避免胃部过度充盈，以及避免食用降低食管下括约肌（LES）张力的食物，如咖啡因、巧克力和薄荷。",
    note: "R3F-0182: letter E -> option content, from the option's zh (P4)." }),
];

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) runPatch(ops);
