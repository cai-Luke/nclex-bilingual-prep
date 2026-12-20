// MAINT-2026-12-20-FB01-W11-S15-MECH r2 · Workasaurus return on #185
// Preconditions from ea77704e677e335d85bf88aba7e40c480c3d92b1 after the r1 GPT patch.
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gpt_deepen_2026_06_22_esc_02",
    path: ["rationale", "byChoice", { refId: "p8" }, "en"],
    before: "The name of the assigned transporter does not bear on the allergy-related risk or the escalation status, so it is not a priority parameter.",
    after: "The name of the assigned transporter does not address the allergy risk or the unresolved safety concern, so it is not a priority fact to communicate.",
    note: "s15 Q2 M4 r2. Align EN feedback with the facts to report up the chain.",
  }),
  setValue({
    id: "gpt_deepen_2026_06_22_esc_02",
    path: ["rationale", "byChoice", { refId: "p8" }, "zh"],
    before: "被安排转运人员的姓名与过敏相关风险或升级状态无关，因此不是需要优先监测的参数。",
    after: "被安排转运人员的姓名与过敏风险或尚未解决的安全隐患无关，因此不是应优先上报的事实。",
    note: "s15 Q2 M4 r2. Align ZH feedback with the facts to report up the chain.",
  }),
]);
