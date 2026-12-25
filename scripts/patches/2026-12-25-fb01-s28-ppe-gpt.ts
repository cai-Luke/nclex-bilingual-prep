// MAINT-2026-12-25-FB01-S28-PPE · s28 PPE family (Q5, Q33; Q40 held) (gpt-canonical)
// Preconditions from 198e93660f3923b4b0f3a4cf2cbce8edfb36a1cc
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gpt_fresh_2026_06_22_sic_04",
    path: ["stem"],
    before: {"en": "A nurse wore gloves, gown, face shield, and mask for a procedure with splash risk. Arrange the PPE removal steps in the correct sequence using the unit's posted doffing sequence.", "zh": "护士在有液体飞溅风险的操作中佩戴了手套、隔离衣、面屏和口罩。请根据科室张贴的脱卸流程，将 PPE 脱卸步骤按正确顺序排列。"},
    after: {"en": "A nurse wore gloves, a gown, a face shield and a mask for a procedure with splash risk. The unit removes gloves and gown separately and requires hand hygiene immediately after gown removal, before removing face protection. Arrange the listed actions in order.", "zh": "护士在有液体飞溅风险的操作中穿戴了手套、隔离衣、面屏和口罩。该科室规定手套与隔离衣分别脱卸，并在脱去隔离衣后、取下面部防护用品前立即进行手卫生。请按顺序排列以下操作。"},
    note: "s28 Q5, Astra Pro independent adjudication 2026-12-25 (RETURN): bounded repair; key, IDs and order unchanged.",
  }),
  setValue({
    id: "gpt_fresh_2026_06_22_sic_04",
    path: ["options", {"id": "A"}],
    before: {"id": "A", "en": "Remove gloves without touching bare skin.", "zh": "脱下手套，避免接触裸露皮肤。"},
    after: {"id": "A", "en": "Remove gloves without allowing their contaminated outer surfaces to touch bare skin.", "zh": "脱下手套，避免受污染的手套外表面接触裸露皮肤。"},
    note: "s28 Q5, Astra Pro independent adjudication 2026-12-25 (RETURN): bounded repair; key, IDs and order unchanged.",
  }),
  setValue({
    id: "gpt_fresh_2026_06_22_sic_04",
    path: ["rationale", "correct"],
    before: {"en": "The posted sequence removes heavily contaminated gloves and gown, cleans hands, removes face and respiratory protection by clean handling points, and ends with hand hygiene.", "zh": "张贴流程要求先脱去污染较重的手套和隔离衣，清洁双手，再通过清洁接触点取下面部和呼吸防护用品，并以手卫生结束。"},
    after: {"en": "Under this unit's protocol, remove gloves and gown, clean the hands, remove the face shield and mask by their handling points, and perform hand hygiene again. Other approved protocols may use a different sequence.", "zh": "按本科室流程，先脱下手套和隔离衣，进行手卫生，再通过指定接触点取下面屏和口罩，最后再次进行手卫生。其他获认可的流程可能采用不同的顺序。"},
    note: "s28 Q5, Astra Pro independent adjudication 2026-12-25 (RETURN): bounded repair; key, IDs and order unchanged.",
  }),
]);
