// MAINT-2026-12-24-FB01-W18-S21-SCOPE · fb01-w18-claude-s21 Pro-adjudicated prerequisite/scope repairs (burn-canonical)
// Preconditions from f8c984ce1b428954b8f8800c1be004d8efb3e56d
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "burn_mc_resuscitation_threshold_02",
    path: ["stem", "en"],
    before: "A facility protocol states that adults with deep partial- or full-thickness burns involving 20% TBSA or more should have formal IV burn-fluid resuscitation initiated while urine output and perfusion are monitored. Based on the shaded burn diagram, which action matches the protocol?",
    after: "A facility protocol states that adults with deep partial- or full-thickness burns involving 20% TBSA or more should have formal IV burn-fluid resuscitation initiated while urine output and perfusion are monitored. An adult has deep partial-thickness burns over all shaded areas and no other burns. Based on the shaded burn diagram, which action matches the protocol?",
    note: "s21 Q30 REPAIR (Workasaurus s21 independent adjudication 2026-12-23 (sha 6ad8bad2), B2): the map carries no depth, so the local depth criterion could not be applied; depth now stated in the stem (area still read from the map). Key A unchanged.",
  }),
  setValue({
    id: "burn_mc_resuscitation_threshold_02",
    path: ["stem", "zh"],
    before: "某机构方案规定：成人深二度或三度烧伤面积达到或超过20% TBSA时，应开始正式的静脉烧伤补液复苏，并监测尿量和灌注。根据阴影烧伤示意图，哪项措施符合该方案？",
    after: "某机构方案规定：成人深二度或三度烧伤面积达到或超过20% TBSA时，应开始正式的静脉烧伤补液复苏，并监测尿量和灌注。患者为成人，图中所有阴影区域均为深二度烧伤，其他部位无烧伤。根据阴影烧伤示意图，哪项措施符合该方案？",
    note: "s21 Q30 REPAIR (Workasaurus s21 independent adjudication 2026-12-23 (sha 6ad8bad2), B2): the map carries no depth, so the local depth criterion could not be applied; depth now stated in the stem (area still read from the map). Key A unchanged.",
  }),
  setValue({
    id: "burn_mc_resuscitation_threshold_02",
    path: ["rationale", "correct", "en"],
    before: "The shaded regions are the anterior trunk (18%) and anterior left leg (9%), for a total of 27% TBSA. This meets the stated protocol threshold of 20% TBSA or more, so formal IV burn-fluid resuscitation with monitoring is appropriate.",
    after: "All shaded burns meet the stated depth criterion. The anterior trunk (18%) and anterior left leg (9%) total 27% TBSA, above the 20% threshold. Start IV burn resuscitation and monitor urine output and perfusion.",
    note: "s21 Q30 REPAIR (Workasaurus s21 independent adjudication 2026-12-23 (sha 6ad8bad2), B2): the map carries no depth, so the local depth criterion could not be applied; depth now stated in the stem (area still read from the map). Key A unchanged.",
  }),
  setValue({
    id: "burn_mc_resuscitation_threshold_02",
    path: ["rationale", "correct", "zh"],
    before: "阴影区域为躯干前侧（18%）和左下肢前侧（9%），合计27% TBSA。该数值达到题干所述20% TBSA或以上的方案阈值，因此应进行正式静脉烧伤补液复苏并监测。",
    after: "所有阴影区域均符合题述深度条件。躯干前侧（18%）与左下肢前侧（9%）合计占总体表面积的 27%，超过 20% 的界值。应启动静脉烧伤补液复苏，并监测尿量和灌注。",
    note: "s21 Q30 REPAIR (Workasaurus s21 independent adjudication 2026-12-23 (sha 6ad8bad2), B2): the map carries no depth, so the local depth criterion could not be applied; depth now stated in the stem (area still read from the map). Key A unchanged.",
  }),
  setValue({
    id: "burn_mc_resuscitation_threshold_02",
    path: ["rationale", "byChoice", {"refId": "A"}, "en"],
    before: "This follows the stated protocol because the diagram totals 27% TBSA.",
    after: "All shaded burns meet the stated depth criterion. The anterior trunk (18%) and anterior left leg (9%) total 27% TBSA, above the 20% threshold. Start IV burn resuscitation and monitor urine output and perfusion.",
    note: "s21 Q30 REPAIR (Workasaurus s21 independent adjudication 2026-12-23 (sha 6ad8bad2), B2): the map carries no depth, so the local depth criterion could not be applied; depth now stated in the stem (area still read from the map). Key A unchanged.",
  }),
  setValue({
    id: "burn_mc_resuscitation_threshold_02",
    path: ["rationale", "byChoice", {"refId": "A"}, "zh"],
    before: "这符合题干方案，因为图示合计为27% TBSA。",
    after: "所有阴影区域均符合题述深度条件。躯干前侧（18%）与左下肢前侧（9%）合计占总体表面积的 27%，超过 20% 的界值。应启动静脉烧伤补液复苏，并监测尿量和灌注。",
    note: "s21 Q30 REPAIR (Workasaurus s21 independent adjudication 2026-12-23 (sha 6ad8bad2), B2): the map carries no depth, so the local depth criterion could not be applied; depth now stated in the stem (area still read from the map). Key A unchanged.",
  }),
]);
