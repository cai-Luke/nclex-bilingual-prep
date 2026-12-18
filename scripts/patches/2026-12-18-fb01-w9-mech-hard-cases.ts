// MAINT-2026-12-18-FB01-W9-MECH · preconditions from 8d2f0ba7ee3de7c17ca7274add3f7325f4e0962a
// Claude-triaged mechanical fixes from Clanker runs fb01-w9-gagent-s13 and fb01-w9-gptdot-s04. No key changes.
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "sa_blood_transfusion_01",
    path: ["options", 2, "zh"],
    before: "用 Y 型输血器和生理盐水插入血袋",
    after: "使用连接生理盐水的 Y 型输血器插入血袋",
    note: "s04 ZH: saline is connected to the Y-set, not inserted into the bag.",
  }),
]);
