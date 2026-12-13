import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "mc_transfusion_reaction_first_019",
    path: ["rationale", "correct"],
    before: {"en": "These findings suggest an acute transfusion reaction. The first action is to stop the transfusion to prevent more incompatible blood from entering. The nurse then disconnects the blood tubing, keeps the IV access open with normal saline through new tubing, and notifies the provider and blood bank.", "zh": "这些表现提示急性输血反应。首要行动是停止输血，防止更多不相容血液进入体内。随后护士应断开输血管路，用新的输液管路以生理盐水维持静脉通路，并通知医护提供者和血库。"},
    after: {"en": "These findings suggest an acute transfusion reaction. The first action is to stop the transfusion so no more of the implicated unit enters. The nurse then disconnects the blood tubing, keeps the IV access open with normal saline through new tubing, and notifies the provider and blood bank so the cause can be investigated.", "zh": "这些表现提示可能发生了急性输血反应。首要行动是停止输血，避免所涉血液单位继续输入体内。随后护士应断开输血管路，用新的输液管路以生理盐水维持静脉通路，并通知医护提供者和血库，以便查明原因。"},
    note: "MAINT-2026-12-13-FB01-S07 r2: Workasaurus #163 return: symptoms establish suspicion, not the cause; stop exposure to the implicated unit (Lifeblood, management of suspected reactions)",
  }),
  setValue({
    id: "mc_transfusion_reaction_first_019",
    path: ["rationale", "byChoice", {"refId": "D"}],
    before: {"refId": "D", "en": "Stopping the transfusion removes the source of the reaction.", "zh": "停止输血可去除反应来源。"},
    after: {"refId": "D", "en": "Stopping the transfusion halts further exposure to the implicated unit while the suspected reaction is evaluated.", "zh": "停止输血可避免继续输入所涉血液单位，同时对疑似输血反应进行评估。"},
    note: "MAINT-2026-12-13-FB01-S07 r2: Workasaurus #163 return: symptoms establish suspicion, not the cause; stop exposure to the implicated unit (Lifeblood, management of suspected reactions)",
  }),
]);
