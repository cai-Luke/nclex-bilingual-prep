import { runPatch, replaceText, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "vit_gpt_2026_07_02_t02_006",
    path: ["topic"],
    before: "Perioperative Care",
    after: "Transfusion & Blood Products",
    note: "MAINT-2026-12-13-FB01-S07: s07 #3: medical GI bleed with PRBC response, not perioperative",
  }),
  replaceText({
    id: "vit_gpt_2026_07_02_t02_006",
    path: ["matrix", "rows", {"id": "r2"}, "zh"],
    before: "趋势显示 transfusion reaction",
    after: "趋势显示发生了输血反应",
    note: "MAINT-2026-12-13-FB01-S07: s07 #4: untranslated term",
  }),
  setValue({
    id: "mc_transfusion_reaction_first_019",
    path: ["rationale", "byChoice", {"refId": "C"}],
    before: {"refId": "C", "en": "Blood tubing should not be flushed with dextrose; normal saline is used to keep IV access if prescribed.", "zh": "输血管路不应用葡萄糖冲洗；如需保持静脉通路，应使用生理盐水。"},
    after: {"refId": "C", "en": "Do not flush the blood tubing; that would push more of the blood into the client, and dextrose is never used with blood. After stopping the transfusion, disconnect the blood tubing and keep the IV access open with normal saline through new tubing.", "zh": "不应冲洗输血管路，这会把更多血液推入患者体内，而且输血时绝不能使用葡萄糖溶液。停止输血后，应断开输血管路，并用新的输液管路以生理盐水维持静脉通路。"},
    note: "MAINT-2026-12-13-FB01-S07: s07 #6: feedback omitted disconnecting the blood tubing and using new tubing for saline",
  }),
  setValue({
    id: "mc_transfusion_reaction_first_019",
    path: ["rationale", "correct"],
    before: {"en": "These findings suggest an acute transfusion reaction. The first action is to stop the transfusion to prevent more incompatible blood from entering.", "zh": "这些表现提示急性输血反应。首要行动是停止输血，防止更多不相容血液进入体内。"},
    after: {"en": "These findings suggest an acute transfusion reaction. The first action is to stop the transfusion to prevent more incompatible blood from entering. The nurse then disconnects the blood tubing, keeps the IV access open with normal saline through new tubing, and notifies the provider and blood bank.", "zh": "这些表现提示急性输血反应。首要行动是停止输血，防止更多不相容血液进入体内。随后护士应断开输血管路，用新的输液管路以生理盐水维持静脉通路，并通知医护提供者和血库。"},
    note: "MAINT-2026-12-13-FB01-S07: s07 #6: feedback omitted disconnecting the blood tubing and using new tubing for saline",
  }),
]);
