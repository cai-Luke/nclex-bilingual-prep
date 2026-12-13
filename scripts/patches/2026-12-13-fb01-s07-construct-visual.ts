import { runPatch, replaceText, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "ekg_b2_mc_05",
    path: ["visual"],
    before: {"kind": "rhythm_strip", "rhythm": "svt", "rateBpm": 190, "durationSec": 6, "seed": 205, "calibrationPulse": true, "caption": {"en": "SVT monitor strip prior to drug delivery", "zh": "给药前监护仪上的SVT条图"}},
    after: undefined,
    note: "MAINT-2026-12-13-FB01-S07-CONSTRUCT: s07 #11: the strip is not needed to answer an adenosine technique question; decorative visual removed",
  }),
  replaceText({
    id: "ekg_b4_mc_03",
    path: ["stem", "en"],
    before: " The rhythm is highly regular at 160 beats per minute, the QRS complexes are wide and uniform (0.16 seconds), and there are no discernible P waves.",
    after: "",
    note: "MAINT-2026-12-13-FB01-S07-CONSTRUCT: s07 #12: stem described every VT feature, so the strip was not needed",
  }),
  replaceText({
    id: "ekg_b4_mc_03",
    path: ["stem", "zh"],
    before: "该心律高度规整，心率为每分钟160次，QRS波群宽大且形态一致（0.16秒），并且没有可辨认的P波。",
    after: "",
    note: "MAINT-2026-12-13-FB01-S07-CONSTRUCT: s07 #12: stem described every VT feature, so the strip was not needed",
  }),
  replaceText({
    id: "ekg_b4_mc_03",
    path: ["rationale", "byChoice", {"refId": "D"}, "en"],
    before: "whereas this rhythm is described as highly regular",
    after: "whereas this strip is regular",
    note: "MAINT-2026-12-13-FB01-S07-CONSTRUCT: s07 #12: stem described every VT feature, so the strip was not needed",
  }),
  replaceText({
    id: "ekg_b4_mc_03",
    path: ["rationale", "byChoice", {"refId": "D"}, "zh"],
    before: "而此心律被描述为高度规整",
    after: "而此条图中的心律规整",
    note: "MAINT-2026-12-13-FB01-S07-CONSTRUCT: s07 #12: stem described every VT feature, so the strip was not needed",
  }),
]);
