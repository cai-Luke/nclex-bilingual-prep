// MAINT-2026-12-27-FB01-CUE-STEMS · cue-rule stems (s30 Q26/Q31/Q38) and lung screening USPSTF (gemini-canonical)
// Preconditions from 604054b50c32ad17529adc5f7d6183faaca1160a
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gemini_jun05_b_fib_fluid_03",
    path: ["stem"],
    before: {"en": "During an 8-hour shift, a client with acute kidney injury has the following intake and output: IV normal saline at 75 mL/hr for 8 hours, 200 mL of oral water with medications, and 150 mL of urine output. Calculate the client's fluid balance in mL (express as a positive number).", "zh": "在8小时的班次内，一名急性肾损伤患者的入量和出量如下：静脉滴注生理盐水 75 mL/小时共8小时，随药口服水 200 mL，尿量 150 mL。计算患者的液体平衡量（以毫升为单位，用正数表示）。"},
    after: {"en": "During an 8-hour shift, a client with acute kidney injury receives IV normal saline at 75 mL/hr for 8 hours and drinks 200 mL of water with medications. Urine output is 150 mL. What is the client’s net fluid balance in mL for this shift?", "zh": "一名急性肾损伤患者在 8 小时班次内以 75 mL/hr 静脉滴注生理盐水共 8 小时，服药时饮水 200 mL，尿量为 150 mL。该班次内患者的液体净平衡量是多少 mL？"},
    note: "s30 Q26: Held item #16 (cue rule: a stem may give numbers the learner cannot know, not the tested actions or their order), Luke 2026-12-27; docket v4 T8 / Astra Pro S30 adjudication lane K, via S30-FIELD-MANIFEST-e4161aa.json. Exact EN/ZH.",
  }),
  setValue({
    id: "gap_50_ppt_02",
    path: ["stem"],
    before: {"en": "A nurse retrieves and prepares a client's oral medication in the medication room, then takes it to the client's bedside to administer it. Place the nurse's actions in order.", "zh": "护士在药物准备室取出并准备一名患者的口服药物，然后将药物带到患者床边给药。请按顺序排列护士的行动。"},
    after: {"en": "The unit uses a three-check process for oral medications prepared in the medication room and given at the bedside. Place the listed nursing actions in order.", "zh": "本病区对在配药室准备、在床旁给予的口服药实行三次核对。请将所列护理操作按顺序排列。"},
    note: "s30 Q31: Held item #16 (cue rule: a stem may give numbers the learner cannot know, not the tested actions or their order), Luke 2026-12-27; docket v4 T8 / Astra Pro S30 adjudication lane K, via S30-FIELD-MANIFEST-e4161aa.json. Exact EN/ZH.",
  }),
]);
