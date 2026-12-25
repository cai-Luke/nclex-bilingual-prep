// MAINT-2026-12-25-FB01-S30-TEXT · s30 P1/safety and language (lanes B+C) (visual-canonical)
// Preconditions from e4161aa1f53e1b941f1b6d40e34176ca25047b7d
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "ekg_b5_sata_08",
    path: ["glossary", 0, "defZh"],
    before: "大量心包积液使心包腔内压力急剧升高，压迫心脏限制其舒张和充盈的危重状态",
    after: "心包内压力升高使心脏舒张期充盈受限、心排血量下降的危重状态。积液迅速增加时，即使积液量不大也可能发生。",
    note: "s30 Q15, Astra Pro S30 independent adjudication (ASTRA-PRO-S30-INDEPENDENT-ADJUDICATION-2026-12-25.md, sha 1c52cc7a…) REPAIR: exact EN/ZH; key, IDs and order unchanged.",
  }),
  setValue({
    id: "ekg_b5_sata_08",
    path: ["rationale", "byChoice", {"refId": "C"}, "en"],
    before: "Correct. Hypotension with narrow pulse pressure is part of Beck's Triad, caused by severely decreased stroke volume and cardiac output.",
    after: "Hypotension is part of Beck’s triad. As stroke volume falls, pulse pressure may narrow.",
    note: "s30 Q15, Astra Pro S30 independent adjudication (ASTRA-PRO-S30-INDEPENDENT-ADJUDICATION-2026-12-25.md, sha 1c52cc7a…) REPAIR: exact EN/ZH; key, IDs and order unchanged.",
  }),
  setValue({
    id: "ekg_b5_sata_08",
    path: ["rationale", "byChoice", {"refId": "C"}, "zh"],
    before: "正确。低血压伴脉压变窄是贝克三联征的一部分，由心搏出量和心输出量严重减少引起。",
    after: "低血压是贝克三联征之一。每搏量下降时，脉压可能变窄。",
    note: "s30 Q15, Astra Pro S30 independent adjudication (ASTRA-PRO-S30-INDEPENDENT-ADJUDICATION-2026-12-25.md, sha 1c52cc7a…) REPAIR: exact EN/ZH; key, IDs and order unchanged.",
  }),
]);
