import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "vit_07",
    path: ["testTakingStrategy"],
    before: {"en": "Any type of shock involves low blood pressure. If the heart rate is ALSO low, it is neurogenic shock.", "zh": "任何类型的休克都涉及低血压。如果心率也很低，那就是神经源性休克。"},
    after: {"en": "Shock with hypotension usually brings a fast heart rate. Hypotension with bradycardia after a cervical spinal cord injury points to neurogenic shock, but in trauma, hemorrhage must still be ruled out because both can occur together.", "zh": "伴低血压的休克通常会出现心率加快。颈髓损伤后出现低血压伴心动过缓，提示神经源性休克；但在创伤中仍须排除出血，因为两者可能同时存在。"},
    note: "MAINT-2026-12-12-FB01-MAINT vit_07 strategy: 'if HR also low, it is neurogenic shock' was an absolute; in trauma, hemorrhage must still be excluded (ATLS).",
  }),
  setValue({
    id: "vit_07",
    path: ["rationale", "byChoice", {"refId": "C"}],
    before: {"refId": "C", "en": "Neurogenic shock is unique among shock states because it presents with bradycardia rather than tachycardia.", "zh": "神经源性休克在休克状态中是独一无二的，因为它表现为心动过缓而不是心动过速。"},
    after: {"refId": "C", "en": "Neurogenic shock differs from other shock states because it typically presents with bradycardia rather than tachycardia.", "zh": "神经源性休克与其他休克不同，通常表现为心动过缓而不是心动过速。"},
    note: "MAINT-2026-12-12-FB01-MAINT",
  }),
]);
