// MAINT-2026-12-25-FB01-S28-PPE (R2) · s28 PPE R2 (Q5 A feedback) (gpt-canonical)
// Preconditions from 991b43597e73d2cca35fe2e9093b1fced8ea3059
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gpt_fresh_2026_06_22_sic_04",
    path: ["rationale", "byChoice", {"refId": "A"}],
    before: {"refId": "A", "en": "Gloves are likely contaminated and should be removed without contacting bare skin.", "zh": "手套很可能已被污染，脱下时应避免接触裸露皮肤。"},
    after: {"refId": "A", "en": "Avoid touching the contaminated outside of the gloves with bare skin. When removing the second glove, slide ungloved fingers under its cuff and peel it off inside out.", "zh": "避免裸露皮肤接触手套受污染的外表面。脱下第二只手套时，用未戴手套的手指从腕部伸入手套袖口内侧，将手套由内向外翻卷脱下。"},
    note: "s28 PPE R2 (Workasaurus PR222 review 2026-12-25, sha a82a8239…): Q5 A feedback only; key, IDs and order unchanged.",
  }),
]);
