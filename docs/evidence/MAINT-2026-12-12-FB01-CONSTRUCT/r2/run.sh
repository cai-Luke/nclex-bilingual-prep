D=file:///home/user/nclex-bilingual-prep/dist/index.html
r() { node rc.mjs $D "$@" 2>&1 | grep -v "^ "; }
BOW1="Disseminated intravascular coagulation||Notify the provider and activate the facility bleeding/DIC protocol||Institute bleeding precautions and prepare ordered blood component support||Platelet count, PT/aPTT, fibrinogen, and D-dimer trends||New oozing, bruising, hematuria, melena, or neurologic change"
LABELS="$BOW1" r /tmp/rc/r2 gpt_deepen_2026_06_23_bow_02
LABELS="${BOW1/Disseminated intravascular coagulation/Heparin-induced thrombocytopenia}" r /tmp/rc/r2neg gpt_deepen_2026_06_23_bow_02
KEY="Premature Ventricular Contraction" r /tmp/rc/r2 ekg_b4_mc_01 "may be hidden in the preceding T wave" "它可能隐藏在前一个 T 波中"
KEY="Premature Atrial Contraction" r /tmp/rc/r2neg ekg_b4_mc_01
KEY="The client is responding to treatment" r /tmp/rc/r2 vit_gpt_2026_07_02_t02_004 "problems persist or recur" "持续存在或再次出现"
KEY="The client is not responding" r /tmp/rc/r2neg vit_gpt_2026_07_02_t02_004
R1="Move the frame forward about one step while holding it with both hands, then step into it with the weaker leg first."; R2="Hold the aid on the stronger (unaffected) side."; R3="Keep a 2-3 finger width gap between the axilla and the top of the aid."; R4="Elbows should be flexed 15-30 degrees when holding the handgrips."
LABELS="$R1 — Walker||$R2 — Cane||$R3 — Crutches||$R4 — Walker||$R4 — Crutches||$R4 — Cane" r /tmp/rc/r2 gemini_p7_09 "step into it with the weaker leg first" "先迈患侧腿走进框架内" "steps into"
LABELS="$R1 — Walker||$R1 — Cane||$R2 — Cane||$R3 — Crutches||$R4 — Walker||$R4 — Crutches||$R4 — Cane" r /tmp/rc/r2neg gemini_p7_09
KEY="labeled as hung at 0130 yesterday||Capillary glucose is 328||connected to wall suction" r /tmp/rc/r2 gpt_deepen_2026_06_23_bcc_02
KEY="labeled as hung at 0130 yesterday||Capillary glucose is 328||Head of bed is elevated" r /tmp/rc/r2neg gpt_deepen_2026_06_23_bcc_02
FILL="4||bright red" r /tmp/rc/r2 gpt_gap_jun12_fib_drain_monitoring_01 "unit's postoperative protocol for stable clients" "病区针对病情稳定患者的术后流程" "allowed by the unit protocol"
FILL="2||bright red" r /tmp/rc/r2neg gpt_gap_jun12_fib_drain_monitoring_01
FILL="every 4 hours||bright red" r /tmp/rc/r2txt gpt_gap_jun12_fib_drain_monitoring_01
P1='"I didn'"'"'t get the promotion because my boss is jealous of my skills."'; P2="After being criticized by a supervisor at work, a client goes home and yells at the family dog."; P3="A client recently diagnosed with cancer discusses survival statistics and treatment protocols in detail but changes the subject whenever asked how they feel about the diagnosis."
LABELS="$P1 — Rationalization||$P2 — Displacement||$P3 — Intellectualization" r /tmp/rc/r2 gen_psi_batch2_06
LABELS="$P1 — Rationalization||$P2 — Intellectualization||$P3 — Displacement" r /tmp/rc/r2neg gen_psi_batch2_06
SUBMITONLY=1 r /tmp/rc/r2neg gpt_canonical_or_incident_report_fall_059
KEY="Increased heart rate.||Cool, clammy skin.||Narrowing pulse pressure." r /tmp/rc/r2 trad_batchD_08
KEY="Increased heart rate.||Cool, clammy skin.||Increased urine output." r /tmp/rc/r2neg trad_batchD_08
KEY="Soft cheeses made with unpasteurized milk." r /tmp/rc/r2 trad_batchC_09 "made with pasteurized milk" "用经过巴氏杀菌的牛奶制成的硬质奶酪"
KEY="Hard cheeses such as cheddar" r /tmp/rc/r2neg trad_batchC_09
BOW2="Malignant bowel obstruction||Administer the prescribed hyoscine butylbromide and ordered antiemetic regimen||Review reversible or mechanical contributors and use goal-concordant nonpharmacologic comfort measures||Vomiting frequency, abdominal distention, and colicky pain||Comfort, sedation, mouth dryness, and hydration burden"
LABELS="$BOW2" r /tmp/rc/r2 gpt_format15_palliative_malignant_bowel_obstruction_bowtie
LABELS="${BOW2/Administer the prescribed hyoscine butylbromide and ordered antiemetic regimen/Begin prescribed octreotide immediately before a trial of hyoscine butylbromide}" r /tmp/rc/r2neg gpt_format15_palliative_malignant_bowel_obstruction_bowtie
PART=cs_copd_01_q2 LABELS="pH 7.31 — Respiratory Acidosis||PaCO2 58 mmHg — Respiratory Acidosis||HCO3 28 mEq/L — Metabolic Compensation" r /tmp/rc/r2 cs_copd_01
PART=cs_copd_01_q2 LABELS="pH 7.31 — Respiratory Acidosis||PaCO2 58 mmHg — Respiratory Acidosis||HCO3 28 mEq/L — Respiratory Acidosis" r /tmp/rc/r2neg cs_copd_01
