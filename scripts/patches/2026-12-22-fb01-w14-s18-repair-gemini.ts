// MAINT-2026-12-22-FB01-W14-S18-REPAIR · fb01-w14-gagent-s18 adjudicated repairs (gemini-canonical)
// Preconditions from 5dbc9665017f1e91bd8543fe0ec841d14b7beecf
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gemini_ppt_ngn_2026_06_22_q3",
    path: ["clozeStem", "en"],
    before: "The client is most at risk for lithium toxicity if they experience {{1}} because a low sodium level causes the kidneys to {{2}}.",
    after: "The client is most at risk for lithium toxicity if they experience {{1}}. Under those conditions, the kidneys are more likely to {{2}}.",
    note: "s18 Q18 REPAIR (Workasaurus adjudication 2026-12-22): fixed text after blank 1 cued sodium depletion; absolute \"tubules cannot distinguish\" claim replaced (lithium label; PMID 3138131). Keys o1/o1 unchanged.",
  }),
  setValue({
    id: "gemini_ppt_ngn_2026_06_22_q3",
    path: ["clozeStem", "zh"],
    before: "如果患者发生 {{1}}，其发生锂中毒的风险最高，因为低钠水平会导致肾脏 {{2}}。",
    after: "如果患者出现 {{1}}，锂中毒的风险最高。在这些情况下，肾脏更可能 {{2}}。",
    note: "s18 Q18 REPAIR (Workasaurus adjudication 2026-12-22): fixed text after blank 1 cued sodium depletion; absolute \"tubules cannot distinguish\" claim replaced (lithium label; PMID 3138131). Keys o1/o1 unchanged.",
  }),
  setValue({
    id: "gemini_ppt_ngn_2026_06_22_q3",
    path: ["rationale", "byChoice", {"refId": "2"}, "en"],
    before: "The kidneys conserve lithium when sodium is low because the renal tubules cannot distinguish between the two cations.",
    after: "Volume or sodium depletion can reduce renal lithium clearance and increase lithium retention.",
    note: "s18 Q18 REPAIR (Workasaurus adjudication 2026-12-22): fixed text after blank 1 cued sodium depletion; absolute \"tubules cannot distinguish\" claim replaced (lithium label; PMID 3138131). Keys o1/o1 unchanged.",
  }),
  setValue({
    id: "gemini_ppt_ngn_2026_06_22_q3",
    path: ["rationale", "byChoice", {"refId": "2"}, "zh"],
    before: "当钠偏低时，肾脏会滞留锂，因为肾小管无法区分这两种阳离子。",
    after: "容量或钠耗竭可降低肾脏对锂的清除率并增加锂的滞留。",
    note: "s18 Q18 REPAIR (Workasaurus adjudication 2026-12-22): fixed text after blank 1 cued sodium depletion; absolute \"tubules cannot distinguish\" claim replaced (lithium label; PMID 3138131). Keys o1/o1 unchanged.",
  }),
  setValue({
    id: "gemini_ppt_ngn_2026_06_22_q3",
    path: ["testTakingStrategy", "en"],
    before: "Understand the reciprocal relationship between sodium and lithium in the kidneys. Low sodium equals high lithium retention.",
    after: "Link fluid and sodium status to lithium clearance: volume or sodium depletion lowers clearance and raises lithium levels.",
    note: "s18 Q18 REPAIR (Workasaurus adjudication 2026-12-22): fixed text after blank 1 cued sodium depletion; absolute \"tubules cannot distinguish\" claim replaced (lithium label; PMID 3138131). Keys o1/o1 unchanged.",
  }),
  setValue({
    id: "gemini_ppt_ngn_2026_06_22_q3",
    path: ["testTakingStrategy", "zh"],
    before: "理解肾脏中钠和锂的相互关系。低钠等于高锂滞留。",
    after: "把液体和钠状态与锂清除联系起来：容量或钠耗竭会降低清除率并升高锂浓度。",
    note: "s18 Q18 REPAIR (Workasaurus adjudication 2026-12-22): fixed text after blank 1 cued sodium depletion; absolute \"tubules cannot distinguish\" claim replaced (lithium label; PMID 3138131). Keys o1/o1 unchanged.",
  }),
]);
