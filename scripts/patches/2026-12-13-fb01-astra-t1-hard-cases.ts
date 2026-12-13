import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "sa_parkland_01",
    path: ["testTakingStrategy"],
    before: {"en": "Don't forget to divide by 2 for the first 8-hour requirement.", "zh": "别忘了将前 8 小时的需求量除以 2。"},
    after: {"en": "Calculate the 24-hour total first, then divide it by 2 to get the volume for the first 8 hours.", "zh": "先计算24小时总量，再除以2，得到前8小时的输液量。"},
    note: "MAINT-2026-12-13-FB01-ASTRA-T1: Astra s28/038: strategy read as halving the 8-hour amount; key 4,200 mL unchanged",
  }),
]);
