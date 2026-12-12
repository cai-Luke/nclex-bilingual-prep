import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "vit_07",
    path: ["rationale", "byChoice", {"refId": "D"}],
    before: {"refId": "D", "en": "Hypovolemic shock presents with compensatory tachycardia.", "zh": "低血容量休克表现为代偿性心动过速。"},
    after: {"refId": "D", "en": "Hypovolemic shock usually presents with compensatory tachycardia, although heart rate does not always rise.", "zh": "低血容量休克通常表现为代偿性心动过速，但心率并不总是升高。"},
    note: "MAINT-2026-12-12-FB01-MAINT r2 vit_07 (Sol): tachycardia in hemorrhage is typical, not obligatory.",
  }),
  setValue({
    id: "vit_07",
    path: ["testTakingStrategy"],
    before: {"en": "Shock with hypotension usually brings a fast heart rate. Hypotension with bradycardia after a cervical spinal cord injury points to neurogenic shock, but in trauma, hemorrhage must still be ruled out because both can occur together.", "zh": "伴低血压的休克通常会出现心率加快。颈髓损伤后出现低血压伴心动过缓，提示神经源性休克；但在创伤中仍须排除出血，因为两者可能同时存在。"},
    after: {"en": "Shock with hypotension usually brings a fast heart rate. Hypotension with bradycardia after a cervical spinal cord injury points to neurogenic shock, but in trauma, hemorrhage must still be ruled out because both can occur together and bleeding does not always raise the heart rate.", "zh": "伴低血压的休克通常会出现心率加快。颈髓损伤后出现低血压伴心动过缓，提示神经源性休克；但在创伤中仍须排除出血，因为两者可能同时存在，而且出血并不总会使心率加快。"},
    note: "MAINT-2026-12-12-FB01-MAINT r2",
  }),
]);
