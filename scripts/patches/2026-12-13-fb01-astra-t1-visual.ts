import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "ekg_b4_mc_04",
    path: ["rationale", "byChoice", {"refId": "C"}, "zh"],
    before: "正确。无脉性室房速是一种可除颤的心脏骤停心律，需要立即进行非同步电除颤。",
    after: "正确。无脉性室速是一种可除颤的心脏骤停心律，需要立即进行非同步电除颤。",
    note: "MAINT-2026-12-13-FB01-ASTRA-T1: Astra s32/046: garbled 室房速 for 室速",
  }),
  setValue({
    id: "ekg_b4_mc_04",
    path: ["testTakingStrategy", "zh"],
    before: "认识到“无反应”和“无法触及颈动脉搏动”意味着心脏骤停。该心律是室房速，这使其成为无脉性室房速（一种可除颤的心律）。对于可除颤的心脏骤停（室颤/无脉性室速），首要治疗是立即非同步电击（除颤）。排除药物和同步的选项。",
    after: "认识到“无反应”和“无法触及颈动脉搏动”意味着心脏骤停。该心律是室速，这使其成为无脉性室速（一种可除颤的心律）。对于可除颤的心脏骤停（室颤/无脉性室速），首要治疗是立即非同步电击（除颤）。排除药物和同步的选项。",
    note: "MAINT-2026-12-13-FB01-ASTRA-T1: Astra s32/046: garbled 室房速 for 室速",
  }),
]);
