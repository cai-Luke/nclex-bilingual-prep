import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "cs_stemi_vfib_04",
    path: ["testTakingStrategy"],
    before: {"en": "In cardiac arrest scenarios, prioritize actions that directly restore perfusion. For V-Fib, electricity (defibrillation) is the cure, and CPR buys time. Medications are secondary. Always look for objective signs of perfusion (like PETCO2 or a palpable pulse) to confirm ROSC, not just a rhythm on the screen.", "zh": "在心脏骤停场景中，优先考虑直接恢复灌注的操作。对于室颤，电击（除颤）是治愈方法，而 CPR 争取时间。药物是次要的。始终寻找灌注的客观体征（如 PETCO2 或可触及的脉搏）来确认 ROSC，而不仅仅是屏幕上的节律。"},
    after: {"en": "In cardiac arrest scenarios, prioritize actions that directly restore perfusion. For V-Fib, electricity (defibrillation) is the cure, and CPR buys time. Medications are secondary. Watch for objective signs of returning perfusion, not just a rhythm on the screen: an abrupt rise in PETCO2 is an early sign, and ROSC is confirmed with a palpable pulse and blood pressure.", "zh": "在心脏骤停场景中，优先考虑直接恢复灌注的操作。对于室颤，电击（除颤）是治愈方法，而 CPR 争取时间。药物是次要的。应观察灌注恢复的客观体征，而不仅仅是屏幕上的节律：PETCO2 突然升高是早期征象，ROSC 需通过可触及的脉搏和血压来确认。"},
    note: "MAINT-2026-12-10-CSB4A r2 (Neon R141-01): parent strategy said PETCO2 'confirms' ROSC, contradicting P4.",
  }),
  setValue({
    id: "cs_ngn_001_anorexia",
    path: ["caseStudy", "questions", {"id": "q1_4"}, "rationale", "correct"],
    before: {"en": "Safe refeeding requires gradual calories, cardiac and electrolyte monitoring, and close fluid-balance assessment. This client's plan also needs thiamine before and during early refeeding and replacement of the low potassium, phosphorus and magnesium as ordered; those orders come from the provider and dietitian, and the nurse confirms they are in place.", "zh": "安全再摄食需要逐步增加热量、进行心电和电解质监测，并密切评估液体平衡。该患者的方案还需要在再摄食前及早期补充维生素B1（硫胺素），并按医嘱补充偏低的钾、磷和镁；这些医嘱由医生和营养师开立，护士需确认已落实。"},
    after: {"en": "Safe refeeding requires gradual calories, cardiac and electrolyte monitoring, and close fluid-balance assessment. This client's plan also needs thiamine before and during early refeeding and replacement of the low potassium, phosphorus and magnesium as ordered; those are provider orders (with dietitian input), and the nurse confirms they are in place.", "zh": "安全再摄食需要逐步增加热量、进行心电和电解质监测，并密切评估液体平衡。该患者的方案还需要在再摄食前及早期补充维生素B1（硫胺素），并按医嘱补充偏低的钾、磷和镁；这些为医生医嘱（参考营养师意见），护士需确认已落实。"},
    note: "MAINT-2026-12-10-CSB4A r2 (Neon note): replacement and thiamine are medical orders.",
  }),
]);
