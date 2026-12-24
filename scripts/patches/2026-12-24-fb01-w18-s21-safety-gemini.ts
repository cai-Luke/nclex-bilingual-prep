// MAINT-2026-12-24-FB01-W18-S21-SAFETY · fb01-w18-claude-s21 Pro-adjudicated priority safety repairs (gemini-canonical)
// Preconditions from f8c984ce1b428954b8f8800c1be004d8efb3e56d
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "easy_burns_01",
    path: ["rationale", "correct", "en"],
    before: "In any trauma or emergency situation, including severe burns, the ABCs (Airway, Breathing, Circulation) are the priority. Inhalation injury is a major cause of death in burn victims, making airway assessment the absolute first step.",
    after: "Of these actions, assess airway patency first. Inhalation injury and progressive swelling can threaten the airway after a severe burn.",
    note: "s21 Q39 REPAIR (Workasaurus s21 independent adjudication 2026-12-23 (sha 6ad8bad2), A10): \"airway is always the first priority\" overgeneralized beyond the case. Key D unchanged.",
  }),
  setValue({
    id: "easy_burns_01",
    path: ["rationale", "correct", "zh"],
    before: "在任何创伤或紧急情况下，包括严重烧伤，ABC（气道、呼吸、循环）都是优先事项。吸入性损伤是烧伤患者死亡的主要原因，因此气道评估绝对是第一步。",
    after: "在所列措施中，应先评估气道是否通畅。严重烧伤后，吸入性损伤和进行性水肿可能危及气道。",
    note: "s21 Q39 REPAIR (Workasaurus s21 independent adjudication 2026-12-23 (sha 6ad8bad2), A10): \"airway is always the first priority\" overgeneralized beyond the case. Key D unchanged.",
  }),
  setValue({
    id: "easy_burns_01",
    path: ["rationale", "byChoice", {"refId": "D"}, "en"],
    before: "Airway is always the first priority.",
    after: "Of these actions, assess airway patency first. Inhalation injury and progressive swelling can threaten the airway after a severe burn.",
    note: "s21 Q39 REPAIR (Workasaurus s21 independent adjudication 2026-12-23 (sha 6ad8bad2), A10): \"airway is always the first priority\" overgeneralized beyond the case. Key D unchanged.",
  }),
  setValue({
    id: "easy_burns_01",
    path: ["rationale", "byChoice", {"refId": "D"}, "zh"],
    before: "气道永远是第一优先事项。",
    after: "在所列措施中，应先评估气道是否通畅。严重烧伤后，吸入性损伤和进行性水肿可能危及气道。",
    note: "s21 Q39 REPAIR (Workasaurus s21 independent adjudication 2026-12-23 (sha 6ad8bad2), A10): \"airway is always the first priority\" overgeneralized beyond the case. Key D unchanged.",
  }),
  setValue({
    id: "easy_burns_01",
    path: ["testTakingStrategy", "en"],
    before: "Always apply the ABCs first for emergency questions.",
    after: "Identify the immediate threat in the scenario and apply the appropriate emergency sequence.",
    note: "s21 Q39 REPAIR (Workasaurus s21 independent adjudication 2026-12-23 (sha 6ad8bad2), A10): \"airway is always the first priority\" overgeneralized beyond the case. Key D unchanged.",
  }),
  setValue({
    id: "easy_burns_01",
    path: ["testTakingStrategy", "zh"],
    before: "处理急救问题时，始终首先应用ABC原则。",
    after: "先识别情境中最紧迫的生命威胁，再按相应的急救流程处理。",
    note: "s21 Q39 REPAIR (Workasaurus s21 independent adjudication 2026-12-23 (sha 6ad8bad2), A10): \"airway is always the first priority\" overgeneralized beyond the case. Key D unchanged.",
  }),
]);
