// MAINT-2026-12-24-FB01-W18-S21-CUES · fb01-w18-claude-s21 Pro-adjudicated cue repairs with exact text (gpt-canonical)
// Preconditions from f8c984ce1b428954b8f8800c1be004d8efb3e56d
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gpt_format9c_delayed_hemolytic_reaction",
    path: ["clozeStem", "en"],
    before: "The overall pattern is most consistent with {{1}}. The new DAT and alloantibody with biochemical hemolysis indicate {{2}}. The absence of hemoglobinuria is {{3}}.",
    after: "The overall pattern is most consistent with {{1}}. The new DAT and alloantibody with biochemical hemolysis indicate {{2}}. The absence of hemoglobinuria at the time of transfusion is {{3}}.",
    note: "s21 Q16 REPAIR (Workasaurus s21 independent adjudication 2026-12-23 (sha 6ad8bad2), C10): blank 3 named and explained the diagnosis; 2/o1 repeated \"delayed\". Keys o1/o1/o1 unchanged.",
  }),
  setValue({
    id: "gpt_format9c_delayed_hemolytic_reaction",
    path: ["clozeStem", "zh"],
    before: "整体模式最符合{{1}}。新出现 DAT 阳性和同种抗体并伴生化溶血，提示{{2}}。无血红蛋白尿{{3}}。",
    after: "整体模式最符合{{1}}。新出现 DAT 阳性和同种抗体并伴生化溶血，提示{{2}}。输血当时未出现血红蛋白尿，{{3}}。",
    note: "s21 Q16 REPAIR (Workasaurus s21 independent adjudication 2026-12-23 (sha 6ad8bad2), C10): blank 3 named and explained the diagnosis; 2/o1 repeated \"delayed\". Keys o1/o1/o1 unchanged.",
  }),
  setValue({
    id: "gpt_format9c_delayed_hemolytic_reaction",
    path: ["dropdowns", {"id": "2"}, "options", {"id": "o1"}, "en"],
    before: "delayed immune destruction of transfused RBCs",
    after: "immune destruction of transfused RBCs",
    note: "s21 Q16 REPAIR (Workasaurus s21 independent adjudication 2026-12-23 (sha 6ad8bad2), C10): blank 3 named and explained the diagnosis; 2/o1 repeated \"delayed\". Keys o1/o1/o1 unchanged.",
  }),
  setValue({
    id: "gpt_format9c_delayed_hemolytic_reaction",
    path: ["dropdowns", {"id": "2"}, "options", {"id": "o1"}, "zh"],
    before: "输注红细胞的迟发免疫性破坏",
    after: "输注红细胞遭免疫性破坏",
    note: "s21 Q16 REPAIR (Workasaurus s21 independent adjudication 2026-12-23 (sha 6ad8bad2), C10): blank 3 named and explained the diagnosis; 2/o1 repeated \"delayed\". Keys o1/o1/o1 unchanged.",
  }),
  setValue({
    id: "gpt_format9c_delayed_hemolytic_reaction",
    path: ["dropdowns", {"id": "3"}, "options", {"id": "o1"}, "en"],
    before: "compatible with the diagnosis because hemoglobinemia and hemoglobinuria are uncommon in delayed reactions",
    after: "compatible with the later findings",
    note: "s21 Q16 REPAIR (Workasaurus s21 independent adjudication 2026-12-23 (sha 6ad8bad2), C10): blank 3 named and explained the diagnosis; 2/o1 repeated \"delayed\". Keys o1/o1/o1 unchanged.",
  }),
  setValue({
    id: "gpt_format9c_delayed_hemolytic_reaction",
    path: ["dropdowns", {"id": "3"}, "options", {"id": "o1"}, "zh"],
    before: "仍与诊断相容，因为迟发反应中血红蛋白血症和血红蛋白尿并不常见",
    after: "这与后续表现相符",
    note: "s21 Q16 REPAIR (Workasaurus s21 independent adjudication 2026-12-23 (sha 6ad8bad2), C10): blank 3 named and explained the diagnosis; 2/o1 repeated \"delayed\". Keys o1/o1/o1 unchanged.",
  }),
  setValue({
    id: "gpt_format9c_delayed_hemolytic_reaction",
    path: ["dropdowns", {"id": "3"}, "options", {"id": "o2"}, "en"],
    before: "sufficient to exclude a delayed hemolytic reaction",
    after: "enough to rule out immune hemolysis",
    note: "s21 Q16 REPAIR (Workasaurus s21 independent adjudication 2026-12-23 (sha 6ad8bad2), C10): blank 3 named and explained the diagnosis; 2/o1 repeated \"delayed\". Keys o1/o1/o1 unchanged.",
  }),
  setValue({
    id: "gpt_format9c_delayed_hemolytic_reaction",
    path: ["dropdowns", {"id": "3"}, "options", {"id": "o2"}, "zh"],
    before: "足以排除迟发性溶血反应",
    after: "这足以排除免疫性溶血",
    note: "s21 Q16 REPAIR (Workasaurus s21 independent adjudication 2026-12-23 (sha 6ad8bad2), C10): blank 3 named and explained the diagnosis; 2/o1 repeated \"delayed\". Keys o1/o1/o1 unchanged.",
  }),
]);
