// MAINT-2026-12-27-FB01-HELD-ORDER-REST · held-item owner dispositions, batch 4d (ordering family: s26 Q8, s30 Q50/Q25, s25 Q18, s28 Q40) (gemini-canonical)
// Preconditions from 604054b50c32ad17529adc5f7d6183faaca1160a
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gen_bcc_batch1_9",
    path: ["itemType"],
    before: "ordered_response",
    after: "select_all",
    note: "Held-item #14 (ordering family), approved by Luke 2026-12-27; Astra Pro S25 K1 (owner-only redesign; \"a readiness matrix would preserve that intent better\"): ordered_response -> select_all readiness check.",
  }),
  setValue({
    id: "gen_bcc_batch1_9",
    path: ["stem"],
    before: {"en": "A nurse is preparing to transfer a client with left-sided weakness from the bed to a wheelchair. Arrange the steps in the correct order for a safe transfer.", "zh": "护士正准备将一名左侧肢体无力的患者从床上转移到轮椅上。请按正确顺序排列安全转移的步骤。"},
    after: {"en": "A nurse is preparing to transfer a client with left-sided weakness from the bed to a wheelchair using a gait belt. Before helping the client stand, which conditions should the nurse confirm? Select all that apply.", "zh": "护士准备使用移位腰带将一名左侧肢体无力的患者从床上转移到轮椅上。在协助患者站立之前，护士应确认哪些条件？选择所有适用项。"},
    note: "Held-item #14 (ordering family), approved by Luke 2026-12-27; Astra Pro S25 K1 (owner-only redesign; \"a readiness matrix would preserve that intent better\"): new stem. Other text is NEW WORDING by Claude; needs non-Claude review.",
  }),
  setValue({
    id: "gen_bcc_batch1_9",
    path: ["options"],
    before: [{"id": "A", "en": "Position the wheelchair on the client's right (stronger) side.", "zh": "将轮椅放在患者的右侧（健侧）。"}, {"id": "E", "en": "Ensure the client is wearing non-skid footwear.", "zh": "确保患者穿着防滑鞋。"}, {"id": "D", "en": "Apply a gait belt and assist the client to stand and pivot toward the chair.", "zh": "系好移位腰带，协助患者站立并向椅子方向转动身体。"}, {"id": "B", "en": "Help the client sit on the edge of the bed and dangle their feet.", "zh": "帮助患者坐在床边，双脚悬空。"}, {"id": "C", "en": "Securely lock the wheels of both the bed and the wheelchair.", "zh": "锁紧床和轮椅的轮子。"}],
    after: [{"id": "E", "en": "The client is wearing non-skid footwear", "zh": "患者已穿好防滑鞋"}, {"id": "F", "en": "The wheelchair footrests are down so the client can step onto them", "zh": "轮椅脚踏板已放下，方便患者踩上去"}, {"id": "C", "en": "The bed wheels are locked", "zh": "床轮已锁好"}, {"id": "B", "en": "The client is sitting at the edge of the bed, steady and not dizzy", "zh": "患者坐在床沿，坐姿平稳且无头晕"}, {"id": "G", "en": "The wheelchair is on the client's left (weaker) side so the weaker leg leads", "zh": "轮椅放在患者左侧（患侧），以便患侧腿先移动"}, {"id": "A", "en": "The wheelchair is on the client's right (stronger) side with its brakes locked", "zh": "轮椅放在患者右侧（健侧），并已锁好刹车"}],
    note: "Held-item #14 (ordering family), approved by Luke 2026-12-27; Astra Pro S25 K1 (owner-only redesign; \"a readiness matrix would preserve that intent better\"): IDs A, B, C, E keep their meaning as completed conditions (A now includes the wheelchair brakes per Astra); D (stand and pivot) removed; F and G new distractors. Other text is NEW WORDING by Claude; needs non-Claude review.",
  }),
  setValue({
    id: "gen_bcc_batch1_9",
    path: ["correct"],
    before: ["C", "E", "A", "B", "D"],
    after: ["A", "B", "C", "E"],
    note: "Held-item #14 (ordering family), approved by Luke 2026-12-27; Astra Pro S25 K1 (owner-only redesign; \"a readiness matrix would preserve that intent better\"): key A,B,C,E.",
  }),
  setValue({
    id: "gen_bcc_batch1_9",
    path: ["rationale"],
    before: {"correct": {"en": "Safety is the priority. Locking wheels and providing non-skid footwear come first. The wheelchair should be on the stronger side. Then the client sits up and is transferred using a gait belt.", "zh": "安全是首要任务。首先是锁紧轮子 和提供防滑鞋。轮椅应放在健侧。然后患者坐起，并使用移位腰带进行转移。"}, "byChoice": [{"refId": "A", "en": "The wheelchair should be positioned on the client's stronger side to provide a stable target during the pivot.", "zh": "轮椅应放在患者的健侧，以便在转动过程中提供一个稳定的目标。"}, {"refId": "B", "en": "Helping the client sit and dangle allows them to adjust to an upright position and check for orthostatic hypotension.", "zh": "帮助患者坐起并悬空双腿，可以让他们适应直立姿势并检查是否有体位性低血压。"}, {"refId": "C", "en": "Locking the wheels of both the bed and wheelchair is the first safety step to prevent equipment movement.", "zh": "锁紧床和轮椅的轮子是首要安全步骤，以防止设备移动。"}, {"refId": "D", "en": "The final step is the actual transfer using a gait belt for assistance and safety.", "zh": "最后一步是使用移位腰带进行实际转移，以保证协助和安全。"}, {"refId": "E", "en": "Non-skid footwear must be on before the client attempts to stand or move.", "zh": "在患者尝试站立或移动之前，必须穿好防滑鞋。"}]},
    after: {"correct": {"en": "Before the client stands, the setup must be safe: the bed locked, the wheelchair on the stronger right side with its brakes locked, non-skid footwear on, and the client sitting steadily at the edge of the bed without dizziness. These can be completed in more than one order. Footrests are moved out of the way so the client cannot trip or step on them, and the chair goes on the stronger side so the client pivots on the stronger leg.", "zh": "在患者站立之前，准备工作必须安全：床已锁好，轮椅放在健侧（右侧）并锁好刹车，患者已穿防滑鞋，且坐在床沿时平稳、无头晕。这些准备可以按不同顺序完成。脚踏板应移开，以免患者绊倒或踩上去；轮椅放在健侧，使患者以健侧腿为支点转身。"}, "byChoice": [{"refId": "A", "en": "A chair on the stronger side with locked brakes lets the client pivot on the stronger leg onto a stable seat.", "zh": "轮椅放在健侧并锁好刹车，患者可以健侧腿为支点转身坐到稳定的座位上。"}, {"refId": "B", "en": "Checking sitting balance and dizziness first shows whether it is safe to stand.", "zh": "先评估坐位平衡和有无头晕，可判断站立是否安全。"}, {"refId": "C", "en": "A locked bed will not roll as the client pushes up to stand.", "zh": "床已锁好，患者撑起站立时床不会滑动。"}, {"refId": "E", "en": "Non-skid footwear prevents slipping during the stand and pivot.", "zh": "防滑鞋可防止站立和转身时滑倒。"}, {"refId": "F", "en": "Footrests should be moved out of the way; stepping onto them can tip the chair or cause a fall.", "zh": "脚踏板应移开；踩在上面可能使轮椅倾翻或导致跌倒。"}, {"refId": "G", "en": "The chair belongs on the stronger side; pivoting toward the weaker side increases fall risk.", "zh": "轮椅应放在健侧；向患侧转身会增加跌倒风险。"}]},
    note: "Held-item #14 (ordering family), approved by Luke 2026-12-27; Astra Pro S25 K1 (owner-only redesign; \"a readiness matrix would preserve that intent better\"). Other text is NEW WORDING by Claude; needs non-Claude review.",
  }),
  setValue({
    id: "gen_bcc_batch1_9",
    path: ["testTakingStrategy"],
    before: {"en": "Always prioritize environmental safety (locking wheels) before moving the client.", "zh": "在移动患者之前，始终优先考虑环境安全（如锁紧轮子）。"},
    after: {"en": "For a bed-to-chair transfer, check the setup before the client stands: locked surfaces, the chair on the stronger side, safe footwear and a steady, symptom-free client.", "zh": "进行床到轮椅转移时，应在患者站立前检查准备工作：床和轮椅已锁定、轮椅在健侧、鞋子安全，且患者平稳无不适。"},
    note: "Held-item #14 (ordering family), approved by Luke 2026-12-27; Astra Pro S25 K1 (owner-only redesign; \"a readiness matrix would preserve that intent better\"). Other text is NEW WORDING by Claude; needs non-Claude review.",
  }),
]);
