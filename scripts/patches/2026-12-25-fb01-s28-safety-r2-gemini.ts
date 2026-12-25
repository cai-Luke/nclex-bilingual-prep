// MAINT-2026-12-25-FB01-S28-SAFETY (R2) · s28 safety R2 (Q52, Q15, Q12 strategy) (gemini-canonical)
// Preconditions from d4e4b170b0ff701931dc4d4b5c62bae538f26aa7
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gap_50_bcc_08",
    path: ["stem"],
    before: {"en": "A nurse is planning comfort interventions. Classify each of the following heat or cold therapy applications as Appropriate or Inappropriate.", "zh": "护士正在计划舒适护理干预。将以下每项热敷或冷敷疗法的应用分类为“合适”或“不合适”。"},
    after: {"en": "A nurse is planning comfort interventions. Classify each of the following actions related to heat or cold therapy as Appropriate or Inappropriate.", "zh": "护士正在计划舒适护理干预。请将以下与冷热敷疗法相关的各项措施分类为“合适”或“不合适”。"},
    note: "s28 safety R2 (Workasaurus PR219 review 2026-12-25, sha e7983354…): narrow return; key, IDs and order unchanged.",
  }),
  setValue({
    id: "gap_50_bcc_08",
    path: ["matrix", "rows", {"id": "r1"}],
    before: {"id": "r1", "en": "After stopping the infusion and assessing a client's IV infiltration site, checking the infusate and facility protocol before choosing a dry warm or cold pack.", "zh": "停止输液并评估患者的静脉输液渗出部位后，先核对所输液体及本机构的处理规程，再决定使用干式温敷包或冷敷包。"},
    after: {"id": "r1", "en": "After stopping the infusion and assessing the IV infiltration site, check the infusate and facility protocol before deciding whether a dry warm or cold pack is indicated.", "zh": "停止输液并评估静脉输液渗出部位后，先核对所输液体及本机构的处理规程，再判断是否需要使用干式温敷包或冷敷包。"},
    note: "s28 safety R2 (Workasaurus PR219 review 2026-12-25, sha e7983354…): narrow return; key, IDs and order unchanged.",
  }),
  setValue({
    id: "gemini_d3_08",
    path: ["options", {"id": "C"}],
    before: {"id": "C", "en": "Apple juice thickened to a honey-thick consistency.", "zh": "增稠至蜂蜜样稠度的苹果汁。"},
    after: {"id": "C", "en": "Apple juice prepared and checked to the prescribed honey-thick consistency.", "zh": "已按医嘱调制并确认达到蜂蜜样稠度的苹果汁。"},
    note: "s28 safety R2 (Workasaurus PR219 review 2026-12-25, sha e7983354…): narrow return; key, IDs and order unchanged.",
  }),
  setValue({
    id: "gemini_d3_08",
    path: ["rationale", "correct"],
    before: {"en": "Clients prescribed thickened liquids need a consistency that slows the flow of liquid so the swallow can be triggered safely. Juice thickened to honey-thick consistency matches the prescription. Adding thickener alone does not guarantee the required thickness, so check the consistency and follow the client's individualized swallowing plan.", "zh": "被开具稠化液体的患者需要能减慢液体流速的稠度，以便安全地启动吞咽。增稠至蜂蜜样稠度的果汁符合医嘱。仅加入增稠剂并不能保证达到所需稠度，因此应核实稠度，并遵循患者个体化的吞咽护理计划。"},
    after: {"en": "Apple juice that has been checked to meet the prescribed liquid consistency is the best option here. Adding thickener alone does not establish the required thickness. Follow the individualized swallowing plan; thickened liquids do not eliminate aspiration risk.", "zh": "经核实符合医嘱规定液体稠度的苹果汁是本题最佳选项。仅加入增稠剂并不能保证达到所需稠度。应遵循个体化吞咽护理计划；稠化液体并不能消除误吸风险。"},
    note: "s28 safety R2 (Workasaurus PR219 review 2026-12-25, sha e7983354…): narrow return; key, IDs and order unchanged.",
  }),
  setValue({
    id: "gemini_d3_08",
    path: ["rationale", "byChoice", {"refId": "C"}],
    before: {"refId": "C", "en": "Apple juice thickened to honey-thick consistency meets the prescribed liquid consistency.", "zh": "增稠至蜂蜜样稠度的苹果汁符合医嘱规定的液体稠度。"},
    after: {"refId": "C", "en": "Apple juice checked to meet the prescribed honey-thick consistency follows the liquid order.", "zh": "经核实达到医嘱规定蜂蜜样稠度的苹果汁符合液体医嘱。"},
    note: "s28 safety R2 (Workasaurus PR219 review 2026-12-25, sha e7983354…): narrow return; key, IDs and order unchanged.",
  }),
  setValue({
    id: "gemini_d3_08",
    path: ["rationale", "byChoice", {"refId": "B"}],
    before: {"refId": "B", "en": "The soup combines thin liquid with solid pieces, and its consistency has not been established as suitable for this client's prescribed diet.", "zh": "这种汤含有稀薄液体和固体小块，尚未确认其质地符合该患者的饮食医嘱。"},
    after: {"refId": "B", "en": "The soup combines liquid and solid pieces, and its consistency has not been established as suitable for this client's prescribed diet.", "zh": "这种汤含有液体和固体小块，尚未确认其质地符合该患者的饮食医嘱。"},
    note: "s28 safety R2 (Workasaurus PR219 review 2026-12-25, sha e7983354…): narrow return; key, IDs and order unchanged.",
  }),
  setValue({
    id: "gemini_sic_ngn_2026_06_21_q7",
    path: ["testTakingStrategy", "en"],
    before: "Check each action against restraint rules: less restrictive measures must be judged ineffective, the order comes before application (or immediately after in an emergency), straps go on the bed frame rather than side rails with a quick-release tie, and monitoring follows the stated policy.",
    after: "Check each action against restraint rules: less restrictive measures must be judged ineffective, the order comes before application (or immediately after in an emergency), straps go on the bed frame rather than side rails with a quick-release tie or fastener, and monitoring follows the stated policy.",
    note: "s28 safety R2 (Workasaurus PR219 review 2026-12-25, sha e7983354…): narrow return; key, IDs and order unchanged.",
  }),
  setValue({
    id: "gemini_sic_ngn_2026_06_21_q7",
    path: ["testTakingStrategy", "zh"],
    before: "逐项对照约束规则：须判定限制性较小的措施无效；应在实施约束前取得医嘱（紧急情况下实施后立即取得）；约束带固定在床架而非床栏上并使用活结；监测须遵循题干给出的规定。",
    after: "逐项对照约束规则：须判定限制性较小的措施无效；应在实施约束前取得医嘱（紧急情况下实施后立即取得）；约束带固定在床架而非床栏上并使用活结或快速释放扣；监测须遵循题干给出的规定。",
    note: "s28 safety R2 (Workasaurus PR219 review 2026-12-25, sha e7983354…): narrow return; key, IDs and order unchanged.",
  }),
]);
