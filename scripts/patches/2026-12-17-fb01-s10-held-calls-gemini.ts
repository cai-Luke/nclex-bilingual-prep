// MAINT-2026-12-17-FB01-S10 · preconditions from 3e7b1e8e911fdc6d4e2c9112cf49bc6703ecf394
// Workasaurus independent adjudication 2026-12-17 03:20 UTC: re-key gap_50_mc_11 to ESI 2.
import { replaceText, runPatch, setValue } from "../patch-raw";

const id = "gap_50_mc_11";

runPatch([
  replaceText({
    id,
    path: ["stem", "en"],
    before:
      "accompanied by diaphoresis and shortness of breath. The triage nurse should assign the client an Emergency Severity Index (ESI) triage level of level ____.",
    after:
      "accompanied by diaphoresis and shortness of breath. At triage, the client is alert and does not require an immediate lifesaving intervention. The triage nurse should assign the client an Emergency Severity Index (ESI) triage level of ____.",
    note: "Reviewer: make the ESI A/B boundary explicit; remove the repeated 'level'.",
  }),
  replaceText({
    id,
    path: ["stem", "zh"],
    before: "伴有大汗和呼吸急促而被送往急诊科。分诊护士应将",
    after: "伴有大汗和呼吸急促而被送往急诊科。分诊时患者神志清醒，无需立即实施挽救生命的干预。分诊护士应将",
    note: "Reviewer-supplied ZH boundary sentence.",
  }),
  setValue({
    id,
    path: ["blanks", 0, "acceptable"],
    before: ["1", "level 1", "one"],
    after: ["2", "level 2", "two"],
    note: "Re-key to ESI 2; no historical 1 accepted.",
  }),
  setValue({
    id,
    path: ["blanks", 0, "numeric", "value"],
    before: 1,
    after: 2,
    note: "Numeric target 2, tolerance 0 unchanged.",
  }),
  setValue({
    id,
    path: ["rationale", "correct", "en"],
    before:
      "According to the Emergency Severity Index (ESI) triage algorithm, a client with an unstable life-threatening condition (such as suspected myocardial infarction with severe cardiopulmonary compromise) requires immediate life-saving intervention and is classified as ESI Level 1.",
    after:
      "Suspected acute coronary syndrome (ACS) is high risk and warrants prompt assessment (ESI 2); ESI 1 requires immediate lifesaving intervention.",
    note: "Reviewer wording (ENA ESI v5, decision points A/B); ACS spelled out once.",
  }),
  setValue({
    id,
    path: ["rationale", "correct", "zh"],
    before:
      "根据急诊严重指数 (ESI) 分诊算法，患有不稳定的危及生命病症（例如疑似心肌梗死伴有严重心肺受累）需要立即进行生命救治干预的患者，被归类为 ESI 1级。",
    after: "疑似急性冠状动脉综合征属于高危情况，应迅速评估（ESI 2 级）；需要立即实施挽救生命干预时才分为 ESI 1 级。",
    note: "Reviewer-supplied ZH.",
  }),
]);
