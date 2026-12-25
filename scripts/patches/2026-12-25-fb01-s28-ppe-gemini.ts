// MAINT-2026-12-25-FB01-S28-PPE · s28 PPE family (Q5, Q33; Q40 held) (gemini-canonical)
// Preconditions from 198e93660f3923b4b0f3a4cf2cbce8edfb36a1cc
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "trad_batchB_18",
    path: ["stem"],
    before: {"en": "A nurse has completed care for a client in isolation. What is the correct sequence for removing (doffing) personal protective equipment (PPE)?", "zh": "护士已经完成了对一名隔离患者的护理。脱掉（doffing）个人防护装备 (PPE) 的正确顺序是什么？"},
    after: {"en": "A nurse has completed isolation care. Using CDC PPE removal Example 1, in which order should the nurse remove these items?", "zh": "护士已完成隔离护理。根据 CDC 个人防护用品脱卸示例一，护士应按什么顺序脱下以下用品？"},
    note: "s28 Q33, Astra Pro independent adjudication 2026-12-25 (RETURN): bounded repair; key, IDs and order unchanged.",
  }),
  setValue({
    id: "trad_batchB_18",
    path: ["rationale", "byChoice", {"refId": "A"}],
    before: {"refId": "A", "en": "Goggles and masks should follow gloves and gowns in the sequence.", "zh": "在该顺序中，护目镜和口罩应排在手套和隔离衣之后。"},
    after: {"refId": "A", "en": "In this sequence, gloves are removed before goggles. The gown follows the goggles, and the mask comes off last.", "zh": "在此流程中，先脱手套，再取下护目镜，随后脱去隔离衣，最后取下口罩。"},
    note: "s28 Q33, Astra Pro independent adjudication 2026-12-25 (RETURN): bounded repair; key, IDs and order unchanged.",
  }),
  setValue({
    id: "trad_batchB_18",
    path: ["rationale", "correct"],
    before: {"en": "The CDC recommended sequence for doffing is: Gloves, Goggles (or face shield), Gown, Mask (or respirator). This sequence moves from the most contaminated items to the least contaminated. An alternative is removing gown and gloves together.", "zh": "CDC 建议的脱卸顺序是：手套、护目镜（或面罩）、隔离衣、口罩（或呼吸防护罩）。该顺序从污染最严重的物品移向污染最轻的物品。另一种方法是同时脱掉隔离衣和手套。"},
    after: {"en": "CDC Example 1 removes gloves, goggles or face shield, gown, then mask. Perform hand hygiene after removal and whenever hands become contaminated during the process. CDC also describes a method that removes gown and gloves together.", "zh": "CDC 示例一的脱卸顺序为手套、护目镜或面屏、隔离衣，最后是口罩。全部脱卸后应进行手卫生，过程中双手受到污染时也应立即清洁。CDC 还介绍了同时脱去隔离衣和手套的方法。"},
    note: "s28 Q33, Astra Pro independent adjudication 2026-12-25 (RETURN): bounded repair; key, IDs and order unchanged.",
  }),
  setValue({
    id: "trad_batchB_18",
    path: ["testTakingStrategy"],
    before: {"en": "Think: Alphabetical order for doffing (G-G-G-M): Gloves, Goggles, Gown, Mask.", "zh": "思考：脱卸按字母顺序 (G-G-G-M)：手套 (Gloves)、护目镜 (Goggles)、隔离衣 (Gown)、口罩 (Mask)。"},
    after: {"en": "Apply the removal method the question names. In CDC Example 1, gloves come off first because they are the most contaminated, and the mask comes off last. Other approved methods, such as removing gown and gloves together, use a different order.", "zh": "按题目指定的脱卸方法作答。在 CDC 示例一中，手套污染最重，最先脱下，口罩最后取下。其他获认可的方法（如同时脱去隔离衣和手套）顺序不同。"},
    note: "s28 Q33, Astra Pro independent adjudication 2026-12-25 (RETURN): bounded repair; key, IDs and order unchanged.",
  }),
]);
