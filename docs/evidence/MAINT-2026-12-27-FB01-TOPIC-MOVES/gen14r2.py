# r2 (Astra Pro #253 RETURN at a4dfecd): arthritis move deferred (owner taxonomy decision), cultural_eol_38 keeps base values,
# gemini_c2_02 -> PSI / Therapeutic Communication, oxygen-tank duration -> PA / Respiratory & Infectious Disorders.
import sys,os
sys.path.insert(0,'/tmp/w20'); from lib import *
os.chdir('/tmp/w35/wt14')
g=Gen()
PA='Physiological Adaptation'; PPT='Pharmacological and Parenteral Therapies'; RRP='Reduction of Risk Potential'; BCC='Basic Care and Comfort'; MOC='Management of Care'; SAF='Safety and Infection Prevention and Control'; HPM='Health Promotion and Maintenance'; PSI='Psychosocial Integrity'
M=[# id, category, topic, why/source
('trad_batchD_20',PA,'Electrolyte Imbalances','s11 #6: fluid volume excess assessment, no procedure'),
('gemini_p7_03',PA,'Electrolyte Imbalances','s31 Q61: FVD/FVE assessment, no procedure'),
('gen_psi_batch2_08',MOC,'Legal & Ethical Principles','s11 #8: suspected child abuse, mandated reporting (not suicide/crisis)'),
('gemini_p4_02',PA,'Renal & Gastrointestinal Disorders','s03: prerenal AKI causes'),
('trad_pa_25',RRP,'Procedural Complications & Dialysis','s29 Q20 / queue B3: compartment syndrome after casting; matches the two other compartment-syndrome items'),
('ekg_b4_mc_05',PPT,'Cardiovascular & Endocrine Medications','s13: antiarrhythmic choice, no calculation'),
('ekg_b1_mc_05',PPT,'Cardiovascular & Endocrine Medications','s04: beta-blocker overdose antidote, no calculation'),
('ekg_b5_mc_02',PPT,'Cardiovascular & Endocrine Medications','s23 T1: digoxin toxicity, no calculation'),
('ekg_b2_mc_08',PPT,'Cardiovascular & Endocrine Medications','s30 Q34: rate-control drugs, not anticoagulation'),
('gpt_gap_2026_06_10_b_or_wheelchair_transfer_03',BCC,'Mobility & Immobility','s04: wheelchair transfer filed under Sleep & Rest'),
('mar_lispro_meal_delayed_02',PPT,'Medication Safety & Admin','W10 E / s14 #12: meal-timing safety, no calculation'),
('mar_opioid_benzodiazepine_due_05',PPT,'Medication Safety & Admin','s30: oversedation hold, no calculation'),
('gpt_gap_2026_06_12_nonmcq_balanced_matrix_opioid_sedation_05',PPT,'Medication Safety & Admin','s31 Q12: post-opioid reassessment, no calculation'),
('gpt_u3_labtrend_2026_06_09_mc_creatinine_gentamicin_03',PPT,'Medication Safety & Admin','s11 #7: hold gentamicin for creatinine trend, no calculation'),
('gpt_canonical_fib_oxygen_tank_duration_055',PA,'Respiratory & Infectious Disorders','W10 E / s14 #13: E-cylinder supply duration filed under Palliative; Astra #253 r2 routes it to respiratory care, keeping the medication-calculation boundary'),
('claude_a_mc_oxygen_device_08',PA,'Respiratory & Infectious Disorders','W10 E / s14 #14: Venturi selection in COPD filed under Palliative (Claude-authored item: metadata only)'),
('dev_pca_lockout_max_demands_01',PPT,'Dosage Calculations','s24 D6: PCA demand-dose calculation filed under Laboratory & Diagnostic Tests'),
('gemini_jun05_a_cloze_glaucoma_48',PA,'Eye & Sensory Disorders','s17 M5: glaucoma filed under Renal & GI (new eye topic)'),
('gpt_format11a_acute_primary_angle_closure',PA,'Eye & Sensory Disorders','consistency with the new eye topic'),
('gpt_format11b_retinal_detachment_emergency_cues',PA,'Eye & Sensory Disorders','consistency with the new eye topic'),
('trad_ppt_10',PPT,'Anticonvulsant & Neurological Medications','s20 Q10 / queue B4: phenytoin filed under CV & Endocrine Medications (new topic)'),
('gemini_d5_03',MOC,'Discharge Planning & Handoff','s09: case management and readmissions, not legal/ethical'),
('gemini_b10_09',MOC,'Discharge Planning & Handoff','s09: discharge coordination'),
('gemini_d5_10',MOC,'Discharge Planning & Handoff','s25: heart-failure discharge planning'),
('gemini_jun05_a_sata_joint_protection_49',HPM,'Chronic Disease Management & Lifestyle','s09: RA joint-protection teaching filed under Reproductive & Endocrine'),
('ekg_b1_sata_03',PA,'Cardiovascular Disorders','s09: bradycardia filed under Renal & GI'),
('ekg_b1_mc_06',PA,'Cardiovascular Disorders','s23 T1: sinus tachycardia causes filed under Renal & GI'),
('ekg_b5_sata_08',PA,'Cardiovascular Disorders','s30 T7 Q15: cardiac tamponade filed under Endocrine & Neurological'),
('ekg_b5_mc_03',PA,'Cardiovascular Disorders','s10: TCA overdose QRS/QT, not an electrolyte disorder'),
('sata_fall_risk_interventions_005',SAF,'Patient & Environment Safety','s10: fall prevention filed under Standard Precautions & Hygiene'),
('gemini_p8_10',SAF,'PPE & Sterile Technique','s10: sterile catheter insertion filed under Prioritization & Delegation'),
('claude_a_mc_addisonian_crisis_18',PA,'Endocrine & Neurological Disorders','s12c: adrenal crisis filed under Renal & GI (Claude-authored item: metadata only)'),
('claude_rg02_ahtr_immediate_actions_01',RRP,'Transfusion & Blood Products','s12c: transfusion-reaction actions filed under Prioritization & Delegation (Claude-authored item: metadata only)'),
('gemini_c7_10',PPT,'Psychotropic Medications','s12c: lithium interaction'),
('gemini_c7_04',PPT,'Psychotropic Medications','s23 T1: lithium toxicity'),
('gpt_u6_matrix_cloze_2026_06_09_cloze_myasthenic_crisis_17',PA,'Endocrine & Neurological Disorders','s10: myasthenic crisis filed under Renal & GI'),
('gemini_c2_02',PSI,'Therapeutic Communication','s22 Q37: cultural end-of-life care filed under Suicide & Crisis; Astra #253 r2 keeps the category and tests respectful communication'),
('gemini_b7_04',PA,'Renal & Gastrointestinal Disorders','s26 Q49 / docket 15: appendicitis landmark, no lab or test (closest existing topic; no new assessment topic)'),
('gemini_jun05_a_matrix_appendicitis_45',PA,'Renal & Gastrointestinal Disorders','s28 Q46: appendicitis assessment signs, no lab or test'),
('gemini_d4_10',PA,'Electrolyte Imbalances','s26 Q35 / docket 15: refeeding electrolyte changes (Astra M15 category move)'),
('gemini_d7_06',SAF,'Standard Precautions & Hygiene','s26 Q27: neutropenic infection prevention, no transmission-based precaution'),
('gemini_jun05_b_or_trach_24',PA,'Respiratory & Infectious Disorders','s27 Q26 / docket 15: tracheostomy suctioning filed under Elimination & Comfort'),
('gemini_p7_06',PA,'Endocrine & Neurological Disorders','s30 T7 Q51: HHS labelled DKA, which is also a distractor'),
('trad_batchC_01',HPM,'Pediatric & Adolescent Health','s25: infant immunizations filed under Adult Health'),
('trad_batchC_14',BCC,'Nutritional & Fluid Support','s23 T1: religious dietary laws filed under Mental Health Disorders'),
('trad_batchD_07',BCC,'Skin & Wound Care','s30 T7 Q1: diabetic foot care filed under Elimination & Comfort'),
]
import glob,json
where={}
for f in glob.glob('banks/*-canonical.json'):
  for q in json.load(open(f))['questions']: where[q['id']]=f.split('/')[1][:-15]
N='Topic move under Luke\'s #20 housekeeping approval (2026-12-27: closest existing topic; new topic only where nothing fits). Finding: {w}.'
for i,c,t,w in M:
  b=where[i]; q=load(b)[i]
  if q['category']!=c: g.full(b,i,['category'],c,N.format(w=w)+' Category move.')
  g.full(b,i,['topic'],t,N.format(w=w))
for x in g.write('MAINT-2026-12-27-FB01-TOPIC-MOVES','2026-12-27-fb01-topic-moves','topic moves (#20)','604054b50c32ad17529adc5f7d6183faaca1160a'): print(x)
json.dump([dict(id=i,bank=where[i],category=c,topic=t,why=w) for i,c,t,w in M],open('/tmp/w35/moves14.json','w'),indent=1)
