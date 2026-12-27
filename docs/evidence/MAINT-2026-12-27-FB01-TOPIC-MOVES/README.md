# MAINT-2026-12-27-FB01-TOPIC-MOVES

Topic moves from Luke's #20 housekeeping approval (2026-12-27): "topic moves go to the closest existing topic; add a new topic only where nothing fits (seizure drugs, eye)". Metadata only: no stem, option, key, rationale or scoring change. Base `604054b50c32ad17529adc5f7d6183faaca1160a`. Census regenerated.

**Two new STRICT topics** (commit 1, `src/topics.ts` and `TOPIC-VOCABULARY-DECISIONS.md`): **Eye & Sensory Disorders** (Physiological Adaptation) and **Anticonvulsant & Neurological Medications** (Pharmacological and Parenteral Therapies). Nothing else changes in the vocabulary.

**48 records** (commit 2). The list was built from every topic_mismatch finding in the FB01 counted runs plus the topic rows in the dispositions, W10 docket E, held queue B3/B4, s23 T1, s24 D6, s26/s27 docket 15 and s30 T7, then filtered to records whose label is still wrong at base. Category moves happen where no topic in the current category fits.

| Record | Bank | New category / topic | Finding |
|---|---|---|---|
| trad_batchD_20 | gemini | Physiological Adaptation / **Electrolyte Imbalances** | s11 #6: fluid volume excess assessment, no procedure |
| gemini_p7_03 | gemini | Physiological Adaptation / **Electrolyte Imbalances** | s31 Q61: FVD/FVE assessment, no procedure |
| gen_psi_batch2_08 | gemini | Management of Care / **Legal & Ethical Principles** | s11 #8: suspected child abuse, mandated reporting (not suicide/crisis) |
| ~~sa_arthritis_matrix_01~~ | hard-cases | r2: **deferred**, base Physiological Adaptation / Cardiovascular Disorders kept (owner taxonomy decision) | s03: RA vs OA features filed under Cardiovascular; Astra r1: Mobility does not fit, the right home is Musculoskeletal Disorders, which does not exist |
| gemini_p4_02 | gemini | Physiological Adaptation / **Renal & Gastrointestinal Disorders** | s03: prerenal AKI causes |
| trad_pa_25 | gemini | Reduction of Risk Potential / **Procedural Complications & Dialysis** | s29 Q20 / queue B3: compartment syndrome after casting; matches the two other compartment-syndrome items |
| ekg_b4_mc_05 | visual | Pharmacological and Parenteral Therapies / **Cardiovascular & Endocrine Medications** | s13: antiarrhythmic choice, no calculation |
| ekg_b1_mc_05 | visual | Pharmacological and Parenteral Therapies / **Cardiovascular & Endocrine Medications** | s04: beta-blocker overdose antidote, no calculation |
| ekg_b5_mc_02 | visual | Pharmacological and Parenteral Therapies / **Cardiovascular & Endocrine Medications** | s23 T1: digoxin toxicity, no calculation |
| ekg_b2_mc_08 | visual | Pharmacological and Parenteral Therapies / **Cardiovascular & Endocrine Medications** | s30 Q34: rate-control drugs, not anticoagulation |
| gpt_gap_2026_06_10_b_or_wheelchair_transfer_03 | gpt | Basic Care and Comfort / **Mobility & Immobility** | s04: wheelchair transfer filed under Sleep & Rest |
| mar_lispro_meal_delayed_02 | mar | Pharmacological and Parenteral Therapies / **Medication Safety & Admin** | W10 E / s14 #12: meal-timing safety, no calculation |
| mar_opioid_benzodiazepine_due_05 | mar | Pharmacological and Parenteral Therapies / **Medication Safety & Admin** | s30: oversedation hold, no calculation |
| gpt_gap_2026_06_12_nonmcq_balanced_matrix_opioid_sedation_05 | gpt | Pharmacological and Parenteral Therapies / **Medication Safety & Admin** | s31 Q12: post-opioid reassessment, no calculation |
| gpt_u3_labtrend_2026_06_09_mc_creatinine_gentamicin_03 | lab | Pharmacological and Parenteral Therapies / **Medication Safety & Admin** | s11 #7: hold gentamicin for creatinine trend, no calculation |
| gpt_canonical_fib_oxygen_tank_duration_055 | gpt | r2: Physiological Adaptation / **Respiratory & Infectious Disorders** (r1: PPT / Dosage Calculations) | W10 E / s14 #13: E-cylinder supply duration filed under Palliative; Astra r1 keeps equipment supply in respiratory care |
| claude_a_mc_oxygen_device_08 | claude | Physiological Adaptation / **Respiratory & Infectious Disorders** | W10 E / s14 #14: Venturi selection in COPD filed under Palliative (Claude-authored item: metadata only) |
| dev_pca_lockout_max_demands_01 | device | Pharmacological and Parenteral Therapies / **Dosage Calculations** | s24 D6: PCA demand-dose calculation filed under Laboratory & Diagnostic Tests |
| gemini_jun05_a_cloze_glaucoma_48 | gemini | Physiological Adaptation / **Eye & Sensory Disorders** | s17 M5: glaucoma filed under Renal & GI (new eye topic) |
| gpt_format11a_acute_primary_angle_closure | gpt | Physiological Adaptation / **Eye & Sensory Disorders** | consistency with the new eye topic |
| gpt_format11b_retinal_detachment_emergency_cues | gpt | Physiological Adaptation / **Eye & Sensory Disorders** | consistency with the new eye topic |
| trad_ppt_10 | gemini | Pharmacological and Parenteral Therapies / **Anticonvulsant & Neurological Medications** | s20 Q10 / queue B4: phenytoin filed under CV & Endocrine Medications (new topic) |
| gemini_d5_03 | gemini | Management of Care / **Discharge Planning & Handoff** | s09: case management and readmissions, not legal/ethical |
| gemini_b10_09 | gemini | Management of Care / **Discharge Planning & Handoff** | s09: discharge coordination |
| gemini_d5_10 | gemini | Management of Care / **Discharge Planning & Handoff** | s25: heart-failure discharge planning |
| gemini_jun05_a_sata_joint_protection_49 | gemini | Health Promotion and Maintenance / **Chronic Disease Management & Lifestyle** | s09: RA joint-protection teaching filed under Reproductive & Endocrine |
| ekg_b1_sata_03 | visual | Physiological Adaptation / **Cardiovascular Disorders** | s09: bradycardia filed under Renal & GI |
| ekg_b1_mc_06 | visual | Physiological Adaptation / **Cardiovascular Disorders** | s23 T1: sinus tachycardia causes filed under Renal & GI |
| ekg_b5_sata_08 | visual | Physiological Adaptation / **Cardiovascular Disorders** | s30 T7 Q15: cardiac tamponade filed under Endocrine & Neurological |
| ekg_b5_mc_03 | visual | Physiological Adaptation / **Cardiovascular Disorders** | s10: TCA overdose QRS/QT, not an electrolyte disorder |
| sata_fall_risk_interventions_005 | gpt | Safety and Infection Prevention and Control / **Patient & Environment Safety** | s10: fall prevention filed under Standard Precautions & Hygiene |
| gemini_p8_10 | gemini | Safety and Infection Prevention and Control / **PPE & Sterile Technique** | s10: sterile catheter insertion filed under Prioritization & Delegation |
| claude_a_mc_addisonian_crisis_18 | claude | Physiological Adaptation / **Endocrine & Neurological Disorders** | s12c: adrenal crisis filed under Renal & GI (Claude-authored item: metadata only) |
| claude_rg02_ahtr_immediate_actions_01 | claude | Reduction of Risk Potential / **Transfusion & Blood Products** | s12c: transfusion-reaction actions filed under Prioritization & Delegation (Claude-authored item: metadata only) |
| gemini_c7_10 | gemini | Pharmacological and Parenteral Therapies / **Psychotropic Medications** | s12c: lithium interaction |
| gemini_c7_04 | gemini | Pharmacological and Parenteral Therapies / **Psychotropic Medications** | s23 T1: lithium toxicity |
| gpt_u6_matrix_cloze_2026_06_09_cloze_myasthenic_crisis_17 | gpt | Physiological Adaptation / **Endocrine & Neurological Disorders** | s10: myasthenic crisis filed under Renal & GI |
| ~~claude_a_sata_cultural_eol_38~~ | claude | r2: **no move**, base Psychosocial Integrity / Therapeutic Communication kept | s26 Q60: Astra r1: the tested skill is respectful communication and cultural autonomy |
| gemini_c2_02 | gemini | r2: Psychosocial Integrity (base, kept) / **Therapeutic Communication** (r1: BCC / Palliative) | s22 Q37: filed under Suicide & Crisis; Astra r1: family rituals, presence and privacy |
| gemini_b7_04 | gemini | Physiological Adaptation / **Renal & Gastrointestinal Disorders** | s26 Q49 / docket 15: appendicitis landmark, no lab or test (closest existing topic; no new assessment topic) |
| gemini_jun05_a_matrix_appendicitis_45 | gemini | Physiological Adaptation / **Renal & Gastrointestinal Disorders** | s28 Q46: appendicitis assessment signs, no lab or test |
| gemini_d4_10 | gemini | Physiological Adaptation / **Electrolyte Imbalances** | s26 Q35 / docket 15: refeeding electrolyte changes (Astra M15 category move) |
| gemini_d7_06 | gemini | Safety and Infection Prevention and Control / **Standard Precautions & Hygiene** | s26 Q27: neutropenic infection prevention, no transmission-based precaution |
| gemini_jun05_b_or_trach_24 | gemini | Physiological Adaptation / **Respiratory & Infectious Disorders** | s27 Q26 / docket 15: tracheostomy suctioning filed under Elimination & Comfort |
| gemini_p7_06 | gemini | Physiological Adaptation / **Endocrine & Neurological Disorders** | s30 T7 Q51: HHS labelled DKA, which is also a distractor |
| trad_batchC_01 | gemini | Health Promotion and Maintenance / **Pediatric & Adolescent Health** | s25: infant immunizations filed under Adult Health |
| trad_batchC_14 | gemini | Basic Care and Comfort / **Nutritional & Fluid Support** | s23 T1: religious dietary laws filed under Mental Health Disorders |
| trad_batchD_07 | gemini | Basic Care and Comfort / **Skin & Wound Care** | s30 T7 Q1: diabetic foot care filed under Elimination & Comfort |

## Deliberately left alone
- gpt_format15_splenic_sequestration_bowtie (Cardiovascular): no hematology topic; Cardiovascular is the closest existing.
- trad_batchC_18 grief stage (Therapeutic Communication): grief belongs in Psychosocial Integrity, and no closer topic exists there.
- Flags already fixed by earlier PRs (about 25 records) are not touched.

## For the reviewer
- Category moves (17): please check each fits its new client-need category.
- Choices with real alternatives: sa_arthritis_matrix_01 (Mobility & Immobility, since there is no musculoskeletal topic), oxygen-cylinder calculation (Dosage Calculations), religious dietary laws (Nutritional & Fluid Support), child-abuse reporting (Legal & Ethical).
- Four Claude-authored records (claude_a_mc_oxygen_device_08, claude_a_mc_addisonian_crisis_18, claude_rg02_ahtr_immediate_actions_01, claude_a_sata_cultural_eol_38) get metadata-only moves; the non-Claude review of this PR covers them.
- gemini_d7_06 also has content changes in #240; the two PRs touch different fields.

## Evidence
- `field-delta-check.txt` / `field-delta.json`: only category/topic leaves change; `history-check.txt` all PASS (**r1 claim withdrawn:** the r1 output stopped at record 40 on an exception; see r2); topic tests and census:check pass; local full gate GATE_RC=0.

## r2 (Astra Pro RETURN at a4dfecd; CI-fix head 50601e4)
Reviewer's four record dispositions, applied by regenerating every patch from base with `gen14r2.py` (the r1 list minus two records, two destinations changed):
- **sa_arthritis_matrix_01**: move removed; base values kept. The `hard-cases` patch is gone. This is an open owner decision: a third strict topic (Musculoskeletal Disorders) or accept Mobility. Neither is done here.
- **gpt_canonical_fib_oxygen_tank_duration_055**: Physiological Adaptation / Respiratory & Infectious Disorders (r1 was PPT / Dosage Calculations). Blank b1, value 210, tolerance 1, unit and both acceptable strings unchanged.
- **claude_a_sata_cultural_eol_38**: no move; base Psychosocial Integrity / Therapeutic Communication kept. Key A,C,D,F unchanged.
- **gemini_c2_02**: base category Psychosocial Integrity kept; topic Therapeutic Communication. Key A,B,D unchanged.
- Result: **46 records, 60 leaves** (46 topic, 14 category), as the reviewer projected. 44 accepted moves unchanged. Patches: claude 5, device 2, gemini 34, gpt 8, lab 1, mar 2, visual 8 ops.
- `docs/topic-vocabulary.md` (regenerated at 50601e4 and again here): SHA-256 e88899916da1424efe7c6ec77e00db79667ca64c004f0012624ea675ebe17f2e, the reviewer's expected digest.
- `BANK-CENSUS.md` / `census.json` regenerated for the 46-record scope.
- **History evidence corrected.** The r1 README said history-check passed, but the r1 output stopped at record 40 on an exception. That claim is withdrawn. The r2 checker (`history-check.ts`) scores every probe with an exception guard, compares base and head, and keeps going. Result: **all 46 records reached, ALL PASS, 607 PASS lines.** It reports **2 inherited exceptions**: `gemini_b7_04` blank b1 with "0" or "123" throws `Cannot read properties of null (reading 'value')` at base and at head identically (text blank with `numeric: null`). This PR does not cause it and does not fix it. The grader repair is separate maintenance.
- FIB evidence: the partial probe is now an actual miss just outside tolerance (208.99 for the oxygen item, which scores 0/1). Exhaustive probes cover both tolerance boundaries (209, 211) and both misses (208.99, 211.01). FIB records also get direct checks of blank IDs, acceptable strings and numeric config.
- Gates: every Promotion Gate workflow step (including the vocabulary export comparison) run locally, plus tsc, strict validate-bank on all banks and 8 extra suites.
