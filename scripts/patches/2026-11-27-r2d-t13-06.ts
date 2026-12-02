import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gpt_pharm_easy_medium_2026_06_21_b_matrix_patient_teaching_safety_10",
    path: ["matrix", "rows", 0, "zh"],
    before: "“服用 apixaban 时，如果出现红色尿液或黑便，我会联系医师。”",
    after: "“服用阿哌沙班期间，如果出现红色尿液或黑便，我会联系医师。”",
  }),
  setValue({
    id: "gpt_pharm_easy_medium_2026_06_21_b_matrix_patient_teaching_safety_10",
    path: ["matrix", "rows", 1, "zh"],
    before: "“如果流鼻血，我应自行跳过几剂 apixaban，不用告诉任何人。”",
    after: "“如果流鼻血，我就应该停服几次阿哌沙班，不用告诉任何人。”",
  }),
  setValue({
    id: "gpt_pharm_easy_medium_2026_06_21_b_matrix_patient_teaching_safety_10",
    path: ["matrix", "rows", 3, "zh"],
    before: "“睡前可将酒精和 oxycodone 一起用，这样睡得更好。”",
    after: "“睡前服用羟考酮时，我可以喝点酒，这样能睡得更好。”",
  }),
]);
