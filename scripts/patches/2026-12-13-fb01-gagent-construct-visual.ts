import { runPatch, replaceText } from "../patch-raw";

runPatch([
  replaceText({
    id: "ekg_b1_mc_10",
    path: ["visual", "caption", "en"],
    before: "Sinus tachycardia on cardiac monitor post-albuterol",
    after: "Cardiac monitor strip after albuterol",
    note: "MAINT-2026-12-13-FB01-GAGENT-CONSTRUCT: s06 #14: caption named the rhythm",
  }),
  replaceText({
    id: "ekg_b1_mc_10",
    path: ["visual", "caption", "zh"],
    before: "使用沙丁胺醇后监护仪上的窦性心动过速",
    after: "使用沙丁胺醇后的心电监护节律条",
    note: "MAINT-2026-12-13-FB01-GAGENT-CONSTRUCT: s06 #14",
  }),
]);
