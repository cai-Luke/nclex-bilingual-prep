import { runPatch, replaceText, setValue } from "../patch-raw";

runPatch([
  replaceText({
    id: "opus_case_lithium_toxicity_bowtie",
    path: ["rationale", "correct", "en"],
    before: "Emergent hemodialysis is required due to minimal clearance with IV fluids and progressive neurotoxicity.",
    after: "Emergent hemodialysis is indicated because she is obtunded with severe neurotoxicity (myoclonus, fasciculations) and impaired eGFR; extracorporeal treatment is recommended for decreased consciousness regardless of the lithium level. IV fluids are supportive and are not a trial that must fail first.",
    note: "MAINT-2026-12-14-FB01-S08 r2: Workasaurus r2: anchor dialysis in documented obtundation (EXTRIP); hydration is supportive, not a gate",
  }),
  replaceText({
    id: "opus_case_lithium_toxicity_bowtie",
    path: ["rationale", "correct", "zh"],
    before: "由于静脉补液清除极小以及进行性神经毒性，需要进行紧急血液透析。",
    after: "由于患者意识迟钝并有严重神经毒性（肌阵挛、肌束颤动）且eGFR受损，应进行紧急血液透析；无论锂浓度多少，意识水平下降即是体外清除的指征。静脉补液是支持性措施，并非必须先失败的试验。",
    note: "MAINT-2026-12-14-FB01-S08 r2: Workasaurus r2: anchor dialysis in documented obtundation (EXTRIP); hydration is supportive, not a gate",
  }),
  replaceText({
    id: "opus_case_lithium_toxicity_bowtie",
    path: ["rationale", "byChoice", {"refId": "cond1"}, "en"],
    before: "The supratherapeutic lithium level, progressive neurotoxicity, impaired eGFR,",
    after: "The supratherapeutic lithium level, severe neurotoxicity (obtundation, myoclonus, fasciculations), impaired eGFR,",
    note: "MAINT-2026-12-14-FB01-S08 r2: Workasaurus r2: anchor dialysis in documented obtundation (EXTRIP); hydration is supportive, not a gate",
  }),
  replaceText({
    id: "opus_case_lithium_toxicity_bowtie",
    path: ["rationale", "byChoice", {"refId": "cond1"}, "zh"],
    before: "超治疗水平的锂浓度、进行性神经毒性、eGFR受损，",
    after: "超治疗水平的锂浓度、严重神经毒性（意识迟钝、肌阵挛、肌束颤动）、eGFR受损，",
    note: "MAINT-2026-12-14-FB01-S08 r2: Workasaurus r2: anchor dialysis in documented obtundation (EXTRIP); hydration is supportive, not a gate",
  }),
  replaceText({
    id: "opus_case_lithium_toxicity_bowtie",
    path: ["rationale", "byChoice", {"refId": "act1"}, "en"],
    before: "Correct. Dialysis is the definitive treatment for severe lithium neurotoxicity unresponsive to IV hydration with impaired renal function.",
    after: "Correct. Hemodialysis is recommended for lithium toxicity with decreased consciousness, regardless of the lithium level, and impaired eGFR adds to the indication. It does not wait for IV fluids to fail.",
    note: "MAINT-2026-12-14-FB01-S08 r2: Workasaurus r2: anchor dialysis in documented obtundation (EXTRIP); hydration is supportive, not a gate",
  }),
  replaceText({
    id: "opus_case_lithium_toxicity_bowtie",
    path: ["rationale", "byChoice", {"refId": "act1"}, "zh"],
    before: "正确。透析是治疗对静脉补液无反应且肾功能受损的严重锂神经毒性的最终疗法。",
    after: "正确。锂中毒伴意识水平下降时，无论锂浓度多少，均建议进行血液透析；eGFR受损进一步支持这一指征。透析不必等待静脉补液失败。",
    note: "MAINT-2026-12-14-FB01-S08 r2: Workasaurus r2: anchor dialysis in documented obtundation (EXTRIP); hydration is supportive, not a gate",
  }),
  replaceText({
    id: "opus_case_lithium_toxicity_bowtie",
    path: ["rationale", "byChoice", {"refId": "act3"}, "en"],
    before: "Incorrect. Aggressive IV hydration has lowered the lithium level only minimally; the kidneys cannot clear it fast enough, and delaying dialysis risks irreversible injury.",
    after: "Incorrect. IV fluids are supportive, not a substitute for dialysis: her obtundation is itself an indication for emergent extracorporeal removal, and delaying it risks irreversible neurologic injury.",
    note: "MAINT-2026-12-14-FB01-S08 r2: Workasaurus r2: anchor dialysis in documented obtundation (EXTRIP); hydration is supportive, not a gate",
  }),
  replaceText({
    id: "opus_case_lithium_toxicity_bowtie",
    path: ["rationale", "byChoice", {"refId": "act3"}, "zh"],
    before: "错误。积极的静脉补液仅使锂浓度微降；肾脏无法足够快地清除它，延迟透析有不可逆损伤的风险。",
    after: "错误。静脉补液是支持性措施，不能替代透析：患者意识迟钝本身就是紧急体外清除的指征，延迟透析有不可逆神经损伤的风险。",
    note: "MAINT-2026-12-14-FB01-S08 r2: Workasaurus r2: anchor dialysis in documented obtundation (EXTRIP); hydration is supportive, not a gate",
  }),
  setValue({
    id: "opus_case_lithium_toxicity_bowtie",
    path: ["testTakingStrategy", "en"],
    before: "In severe lithium toxicity, the presence of progressive neurotoxicity demands extracorporeal removal, as the kidneys alone cannot compensate fast enough.",
    after: "In lithium toxicity, decreased consciousness or other severe neurotoxicity is an indication for extracorporeal removal regardless of the level; hydration is supportive, not a trial that must fail first.",
    note: "MAINT-2026-12-14-FB01-S08 r2: Workasaurus r2: anchor dialysis in documented obtundation (EXTRIP); hydration is supportive, not a gate",
  }),
  setValue({
    id: "opus_case_lithium_toxicity_bowtie",
    path: ["testTakingStrategy", "zh"],
    before: "在严重的锂中毒中，进行性神经毒性的出现需要体外清除，因为单靠肾脏无法足够快地代偿。",
    after: "在锂中毒中，意识水平下降或其他严重神经毒性是体外清除的指征，无论锂浓度多少；补液是支持性措施，并非必须先失败的试验。",
    note: "MAINT-2026-12-14-FB01-S08 r2: Workasaurus r2: anchor dialysis in documented obtundation (EXTRIP); hydration is supportive, not a gate",
  }),
]);
