import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gpt_pharm_easy_medium_2026_06_21_a_mc_allergy_hold_12",
    path: ["options", 0, "zh"],
    before: "缓慢给予 cefazolin，并观察恶心。",
    after: "缓慢给予头孢唑林，并观察患者是否出现恶心。",
  }),
  setValue({
    id: "gpt_pharm_easy_medium_2026_06_21_a_mc_allergy_hold_12",
    path: ["options", 2, "zh"],
    before: "先给 diphenhydramine，再按医嘱给予 cefazolin。",
    after: "先给予苯海拉明，再按医嘱给予头孢唑林。",
  }),
  setValue({
    id: "gpt_pharm_easy_medium_2026_06_21_a_mc_allergy_hold_12",
    path: ["options", 3, "zh"],
    before: "暂停 cefazolin，并通知医师/药师澄清。",
    after: "暂缓给予头孢唑林，并通知医师或药师核实医嘱。",
  }),
  setValue({
    id: "gpt_pharm_easy_medium_2026_06_21_a_mc_allergy_hold_12",
    path: ["stem", "zh"],
    before: "给药记录显示现在给予 cefazolin 2 g IV。给药前，患者说：“上次我接受 cefazolin 时，嘴唇肿了，而且呼吸困难。”护士最佳行动是什么？",
    after: "给药记录显示，现在应静脉给予头孢唑林 2 g。给药前患者说：“上次我用头孢唑林时，嘴唇肿了起来，还出现了呼吸困难。”护士应如何处理最为恰当？",
  }),
]);
