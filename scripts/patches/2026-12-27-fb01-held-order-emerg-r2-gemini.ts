// MAINT-2026-12-27-FB01-HELD-ORDER-EMERG r2 · Astra Pro #243 RETURN (gemini-canonical)
// Preconditions from 3a3d436
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gemini_jun05_a_or_chest_tube_disconnection_13",
    path: ["rationale", "correct"],
    before: {"en": "Submerging the open end of the patient-side tube below the surface of sterile water creates a temporary water seal: air and fluid can leave the pleural space, but outside air cannot be drawn in, which protects against a recurrent or tension pneumothorax. Use the depth the procedure specifies (often about 2 cm below the surface). At the same time, the nurse promptly assesses breathing and breath sounds, makes sure the provider is notified, and restores a sealed drainage system as soon as possible. Prolonged clamping is avoided.", "zh": "将患者侧引流管的开放端浸入无菌水液面以下可形成临时水封：空气和液体可以排出胸膜腔，但外界空气无法被吸入，从而防止气胸复发或张力性气胸。浸入深度按流程规定（通常约在液面下 2 cm）。与此同时，护士应及时评估呼吸和呼吸音，确保已通知医生，并尽快恢复密闭引流系统。应避免长时间夹闭引流管。"},
    after: {"en": "Immerse the open end of the patient-side chest tube in sterile water to the depth specified by the unit’s emergency procedure. Keep the tube opening submerged and the container vented. The temporary water seal allows air and fluid to drain while keeping outside air out of the pleural space. Too little immersion can compromise the seal. Excessive depth can impede air escape. While a team member prepares the replacement system, promptly assess breathing and breath sounds and ensure the provider is notified. Restore closed drainage as soon as possible. Avoid prolonged clamping because trapping air from an ongoing leak can cause a tension pneumothorax.", "zh": "按本科室应急流程规定的深度，将患者侧胸腔引流管的开放端浸入无菌水中。保持管口在液面下，并确保容器排气通畅。临时水封可让胸膜腔内的气体和液体排出，同时阻止外界空气进入胸膜腔。浸入过浅可能使水封失效，过深则可能阻碍排气。在团队成员准备新引流系统的同时，及时评估患者的呼吸情况和呼吸音，并确保已通知医生。尽快恢复密闭引流。应避免长时间夹闭引流管。若持续漏入胸膜腔的气体无法排出，可能引起张力性气胸。"},
    note: "Astra Pro #243 RETURN at 3a3d436: rationale.correct exact (no \"often about 2 cm\" target; functional depth limits).",
  }),
]);
