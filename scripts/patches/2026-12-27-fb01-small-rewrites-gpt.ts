// MAINT-2026-12-27-FB01-SMALL-REWRITES · small rewrites with reviewer wording (docket 11, 14) (gpt-canonical)
// Preconditions from 604054b50c32ad17529adc5f7d6183faaca1160a
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gpt_gap_2026_06_10_fib_smart_goal_09",
    path: ["stem"],
    before: {"en": "A client with a chronic illness says, \"I want to be healthier.\" The nurse and client revise the goal to: \"I will walk for 10 minutes after breakfast on Monday, Wednesday, and Friday for the next 2 weeks.\" This is an example of a _____ goal.", "zh": "一名慢性病患者说：“我想更健康。”护士和患者把目标改为：“接下来2周，我将在周一、周三和周五早餐后步行10分钟。”这是一个_____目标的例子。"},
    after: {"en": "A client with a chronic illness says, \"I want to be healthier.\" The nurse and client revise the goal to: \"I will walk for 10 minutes after breakfast on Monday, Wednesday, and Friday for the next 2 weeks.\" Which five-letter English acronym describes the goal-setting framework illustrated by this revised goal? Enter the acronym.", "zh": "一名慢性病患者说：“我想更健康。”护士和患者把目标改为：“接下来2周，我将在周一、周三和周五早餐后步行10分钟。”这个修订后的目标体现了哪一种目标设定框架？请填写由五个英文字母组成的英文缩写。"},
    note: "Astra Pro S26 adjudication (2026-12-25) C7 prompt, exact text; owner docket v4 item 14; Luke approved #20 bundle 2026-12-27. Acceptable list unchanged.",
  }),
  setValue({
    id: "gpt_gap_2026_06_10_fib_smart_goal_09",
    path: ["blanks", {"id": "b1"}, "prompt"],
    before: {"en": "goal type", "zh": "目标类型"},
    after: {"en": "Goal-setting acronym", "zh": "目标设定框架的英文缩写"},
    note: "Astra Pro S26 adjudication (2026-12-25) C7 blank prompt, exact text; owner docket v4 item 14; Luke approved #20 bundle 2026-12-27.",
  }),
]);
