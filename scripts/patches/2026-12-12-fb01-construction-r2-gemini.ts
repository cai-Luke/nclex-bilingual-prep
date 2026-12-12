import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gemini_p7_09",
    path: ["matrix", "rows", {"id": "r1"}],
    before: {"id": "r1", "en": "Advance the aid 6-10 inches, then step with the affected leg.", "zh": "将助行器向前推进 6-10 英寸，然后用受影响的腿迈步。"},
    after: {"id": "r1", "en": "Move the frame forward about one step while holding it with both hands, then step into it with the weaker leg first.", "zh": "双手扶住框架向前移动约一步，然后先迈患侧腿走进框架内。"},
    note: "MAINT-2026-12-12-FB01-CONSTRUCT r2 p7_09 r1 (Sol + GPT): '6-10 inches then step with the affected leg' also fits a cane, which mattered once the stem said to select every aid. The row now describes the walker frame only. Key r1 = walker unchanged.",
  }),
  setValue({
    id: "gemini_p7_09",
    path: ["rationale", "correct"],
    before: {"en": "Canes are held on the stronger side. Walkers are moved forward before stepping. Crutches must have space under the axilla to avoid nerve damage. All handgrips require 15-30 degree elbow flexion for proper height.", "zh": "手杖应握在健侧。助行架在迈步前向前移动。拐杖腋下必须留有空间以避免神经损伤。所有助行器的手柄都需要肘部弯曲 15-30 度以确保高度合适。"},
    after: {"en": "Canes are held on the stronger side. A walker is the only aid with a frame that the client moves forward and steps into. Crutches must have space under the axilla to avoid nerve damage. All handgrips require 15-30 degree elbow flexion for proper height.", "zh": "手杖应握在健侧。助行架是唯一需要向前移动框架、再走进框架内的助行器。拐杖腋下必须留有空间以避免神经损伤。所有助行器的手柄都需要肘部弯曲 15-30 度以确保高度合适。"},
    note: "MAINT-2026-12-12-FB01-CONSTRUCT r2",
  }),
  setValue({
    id: "trad_batchC_09",
    path: ["options"],
    before: [{"id": "C", "en": "Deli turkey reheated until steaming hot.", "zh": "重新加热至热气腾腾的熟食火鸡肉。"}, {"id": "D", "en": "Soft cheeses made with unpasteurized milk.", "zh": "用未经过巴氏杀菌的牛奶制成的软奶酪。"}, {"id": "A", "en": "Pasteurized milk.", "zh": "经过巴氏杀菌的牛奶。"}, {"id": "B", "en": "Hard cheeses like cheddar.", "zh": "硬质奶酪，如切达干酪。"}],
    after: [{"id": "C", "en": "Deli turkey reheated until steaming hot.", "zh": "重新加热至热气腾腾的熟食火鸡肉。"}, {"id": "D", "en": "Soft cheeses made with unpasteurized milk.", "zh": "用未经过巴氏杀菌的牛奶制成的软奶酪。"}, {"id": "A", "en": "Pasteurized milk.", "zh": "经过巴氏杀菌的牛奶。"}, {"id": "B", "en": "Hard cheeses such as cheddar made with pasteurized milk.", "zh": "用经过巴氏杀菌的牛奶制成的硬质奶酪，如切达干酪。"}],
    note: "MAINT-2026-12-12-FB01-CONSTRUCT r2 trad_batchC_09 (Sol): CDC lists hard cheeses as safer when made with pasteurized milk; the distractor now says so.",
  }),
  setValue({
    id: "trad_batchC_09",
    path: ["rationale", "byChoice", {"refId": "B"}],
    before: {"refId": "B", "en": "Hard cheeses are generally safe.", "zh": "硬质奶酪通常是安全的。"},
    after: {"refId": "B", "en": "CDC lists hard cheeses made with pasteurized milk as a safer choice during pregnancy.", "zh": "CDC 将用经过巴氏杀菌的牛奶制成的硬质奶酪列为孕期较安全的选择。"},
    note: "MAINT-2026-12-12-FB01-CONSTRUCT r2",
  }),
]);
