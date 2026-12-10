import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "cs_stemi_vfib_04",
    path: ["caseStudy", "questions", {"id": "cs_stemi_vfib_04_part_4"}, "testTakingStrategy"],
    before: {"en": "An ECG rhythm does not guarantee a pulse (PEA). A sudden, sustained jump in exhaled CO2 (PETCO2) suggests blood is again moving from the tissues to the lungs, which happens when the heart is pumping; confirm with a pulse and blood pressure check.", "zh": "心电图节律不能保证有脉搏 (PEA)。呼出 CO2 (PETCO2) 突然且持续地跃升提示血液再次从组织流向肺部，这在心脏泵血时才会发生；应通过检查脉搏和血压确认。"},
    after: {"en": "An ECG rhythm does not guarantee a pulse (PEA). A sudden, sustained jump in exhaled CO2 (PETCO2) suggests blood is again moving from the tissues to the lungs, a sign that circulation may have returned; confirm with a pulse and blood pressure check.", "zh": "心电图节律不能保证有脉搏 (PEA)。呼出 CO2 (PETCO2) 突然且持续地跃升提示血液再次从组织流向肺部，提示循环可能已恢复；应通过检查脉搏和血压确认。"},
    note: "MAINT-2026-12-10-CSB4A r3 (GPT R1): EN/ZH strategy no longer implies the PETCO2 rise happens only when the heart is pumping.",
  }),
  setValue({
    id: "cs_ngn_001_anorexia",
    path: ["caseStudy", "questions", {"id": "q1_4"}, "rationale", "correct"],
    before: {"en": "Safe refeeding requires gradual calories, cardiac and electrolyte monitoring, and close fluid-balance assessment. This client's plan also needs thiamine before and during early refeeding and replacement of the low potassium, phosphorus and magnesium as ordered; those are provider orders (with dietitian input), and the nurse confirms they are in place.", "zh": "安全再摄食需要逐步增加热量、进行心电和电解质监测，并密切评估液体平衡。该患者的方案还需要在再摄食前及早期补充维生素B1（硫胺素），并按医嘱补充偏低的钾、磷和镁；这些为医生医嘱（参考营养师意见），护士需确认已落实。"},
    after: {"en": "Safe refeeding requires gradual calories, cardiac and electrolyte monitoring, and close fluid-balance assessment. This client's plan also needs thiamine before and during early refeeding and replacement of the low potassium, phosphorus and magnesium as prescribed; the nurse confirms these orders are in place.", "zh": "安全再摄食需要逐步增加热量、进行心电和电解质监测，并密切评估液体平衡。该患者的方案还需要在再摄食前及早期补充维生素B1（硫胺素），并按医嘱补充偏低的钾、磷和镁；护士需确认这些医嘱已落实。"},
    note: "MAINT-2026-12-10-CSB4A r3 (GPT R2): prescribing-role attribution removed; prescribed supplementation and nurse verification retained.",
  }),
]);
