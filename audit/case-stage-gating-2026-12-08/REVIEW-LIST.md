# Case-study stage gating: parts for independent review (2026-12-08)

Producer: Claude. 214 parts re-gated across 4 canonical banks; only `answerableAfterStageId` changed. The parts below are the ones where the gate isn't clear-cut. Clear-cut parts (stem names its stage, stage doesn't reveal the key) are not listed; their per-part reasons are in `audit/case-stage-gating-2026-12-08/plan.json`.

A reviewer should check, for each part: does the learner see the data the stem relies on, and does any revealed stage state this part's answer? Partial cueing counts.

## judgment (2)

Gating choice changes what the part tests clinically.

| Case | Part | Gate | Status | Note |
|---|---|---|---|---|
| `cs_sepsis_shock_01` | P2 | baseline → stage_1600 | changed | 'provider has confirmed septic shock' rests on the 1600 update (MAP 61 after bolus), which was never shown |
| `gemini_gap_case_pyloric_stenosis_01` | P2 | baseline → baseline | kept | matrix asks expected vs unexpected values given in rows; showing the real labs (pH 7.51) would cue the pH 7.25 row. Kept baseline |

## content-conflict (1)

Part content contradicts the stage data, so it can't be gated cleanly; kept at baseline. Needs a content fix.

| Case | Part | Gate | Status | Note |
|---|---|---|---|---|
| `gpt_case_opioid_recovery_relapse_risk_01` | P6 | baseline → baseline | kept | 'Classify each Stage 3 finding', but the rows are hypothetical reassessments and some contradict stage 3 (row: 'contacted his sponsor'; stage 3: 'has not called his sponsor'). Kept baseline; needs an authoring look |

## pre-existing-leak (1)

A leak that existed before this change, from another part's gate.

| Case | Part | Gate | Status | Note |
|---|---|---|---|---|
| `gpt_2026_06_16_case_postpartum_preeclampsia_severe_01` | P5 | baseline → baseline | kept | no change. P5 (11:40 AM actions) is keyed by stage 2's order list, and P3 (already gated at stage 2 before this PR) shows stage 2 first. Authoring fix needed, not a gating fix |

## partial-cue (5)

The gated stage partly cues the key. Accepted as the lesser harm; please confirm.

| Case | Part | Gate | Status | Note |
|---|---|---|---|---|
| `gpt_case_gap_2026_06_11_case_tls_01` | P2 | stage1 → stage2 | changed | 'using the Stage 1 and Stage 2 data'; stage 2 mentions emergency hyperkalemia protocol orders, which the stem asks the learner to use anyway |
| `gpt_gap_2026_06_12_nonmcq_balanced_case_post_fall_ltc_02` | P5 | baseline → stage_3_review | changed | 'Stage 3 includes an interdisciplinary fall-risk review'; the review lists topics that line up with the appropriate strategies |
| `gpt_gap_2026_06_12_nonmcq_balanced_case_pressure_injury_nutrition_03` | P4 | baseline → stage_2_plan | changed | 'Stage 2 notes'; stage 2 says heel protectors, moisture barrier and a dietitian consult are available |
| `opus_agvd_case_agvhd_01` | P3 | baseline → stage_2 | changed | Stage 2 anchor; stage 2 lists a fluid bolus order, which hints at the hypovolemia key (sibling P5 is already gated here) |
| `opus_tpn_case_mucositis_01` | P2 | baseline → stage_1 | changed | 'At Stage 1'; stage 1 says the nurse re-contacts the provider about the glucose trend. Sibling P1 already shows stage 1 first |

## leak-limited (58)

Stem anchors to a stage whose exhibits also narrate this part's key, so the part is gated one stage earlier (or kept at baseline). The learner sees less of the situation than the stem implies. Real fix is splitting those stages (authoring work).

| Case | Part | Gate | Status | Note |
|---|---|---|---|---|
| `case_preeclampsia_magnesium_01` | P2 | baseline → baseline | kept | priority after admission data; stage_orders lists seizure precautions and magnesium (the key). Kept baseline |
| `case_sepsis_pneumonia_01` | P2 | baseline → baseline | kept | initial sepsis actions; stage_0815 lists the orders received (sepsis response activated, cultures, antibiotics, bolus), which keys the order. Kept baseline |
| `gpt_2026_06_13_case_delirium_uti_01` | P1 | baseline → baseline | kept | Stage 1 data, but stage 1 lists the nursing actions that key P2 (dim lights, calm voice, lowest bed); rows carry the cues |
| `gpt_2026_06_13_case_delirium_uti_01` | P2 | baseline → baseline | kept | stage 1 states the keyed actions |
| `gpt_2026_06_13_case_delirium_uti_01` | P3 | baseline → stage_0_4_hr | changed | Stage 2 anchor, but stage 2 contains the facility pre/post-dose checklist (the key) |
| `gpt_case_client_advocacy_refusal_01` | P1 | baseline → baseline | kept | Stage 1 highlight, but stage 1 says the nurse confirms the son's authority applies only if capacity is lost, which keys P2 |
| `gpt_case_client_advocacy_refusal_01` | P2 | baseline → baseline | kept | stage 1 states the key |
| `gpt_case_infection_control_clustered_care_01` | P1 | baseline → baseline | kept | 'Stage 1: Classify each student behavior', but stage 1 shows the nurse stopping the student and directing hand hygiene/disinfection, which cues the breach rows (sibling P3 was already at stage 1) |
| `gpt_case_infection_control_clustered_care_01` | P4 | baseline → stage_2 | changed | 'Stage 3' charge-nurse question, but stage 3 shows the stethoscope clean-up (cues the key) and states the no-trips AIIR rule that keys P5 |
| `gpt_case_mass_casualty_start_triage_01` | P1 | baseline → baseline | kept | 'Using the Stage 1 triage-point findings', but stage 1 narrates the sorting outcomes (A not resuscitated, C into the trauma bay first, B/F to waiting), which keys P1 and P3 |
| `gpt_case_mass_casualty_start_triage_01` | P3 | baseline → baseline | kept | stage 1 says C enters the trauma bay first while D is decontaminated (the key) |
| `gpt_case_mass_casualty_start_triage_01` | P4 | baseline → baseline | kept | 'During Stage 2', but stage 2 lists the actions taken (the key), and stage 1 lists the decontamination steps that key P5 |
| `gpt_case_neutropenic_fever_nadir_01` | P1 | baseline → baseline | kept | Stage 1 highlight; stage 1 narrates cultures 15 min before antibiotics within one hour, which keys P2 |
| `gpt_case_neutropenic_fever_nadir_01` | P2 | baseline → baseline | kept | stage 1 states the culture-before-antibiotic timing (the key) |
| `gpt_case_neutropenic_fever_nadir_01` | P3 | baseline → stage_1 | changed | 'At Stage 2', but stage 2 narrates the nurse's priority actions (the key) |
| `gpt_case_nurse_provider_conflict_01` | P4 | baseline → stage_1 | changed | 'Stage 2', but stage 2 narrates the nurse withholding, escalating and documenting (the key) |
| `gpt_case_opus23_nat_toddler_01` | P2 | baseline → baseline | kept | Stage 1 imaging, but stage 1 has the ED physician calling the pattern highly concerning for NAT, which keys the matrix; rows carry the imaging |
| `gpt_case_opus23_nat_toddler_01` | P5 | baseline → stage_2_3_hr | changed | 'At Stage 3', but stage 3 states the 2-week skeletal survey and CPS documentation requests (keys) |
| `gpt_case_opus5_cdi_immunocompromised_01` | P5 | baseline → baseline | kept | needs the stage 1 assessment, but stage 1 also has 'Provider orders after SBAR', which states the keyed actions (precautions, hold loperamide, specimen). Same for P1 and P2. Kept baseline; the fix is splitting stage 1 |
| `gpt_case_opus5_cdi_immunocompromised_01` | P6 | baseline → baseline | kept | stage 3 discharge plan says 'no repeat C. difficile test if symptoms remain resolved' (the key); kept baseline |
| `gpt_case_unsafe_assignment_01` | P3 | baseline → stage_1 | changed | follows the stage 2 events, but stage 2 ends with the call to the supervisor, which keys P3/P4; stem carries the trigger |
| `gpt_case_unsafe_assignment_01` | P6 | baseline → stage_2 | changed | 'At 2200' is stage 3, but stage 3 states the factual documentation and incident report (the key) |
| `gpt_case_unsafe_premature_discharge_01` | P3 | baseline → baseline | kept | attending's pushback is a stage 2 event, but stage 2 narrates the nurse's advocacy (keys P3 and P5); no change |
| `gpt_case_warfarin_mvr_2026_06_11_01` | P1 | baseline → baseline | kept | stage 1 states warfarin held and provider notified (the key) |
| `gpt_case_warfarin_mvr_2026_06_11_01` | P5 | baseline → stage_3_0645 | changed | belongs to stage_3_1200, but that stage lists the nursing actions for vitamin K/PCC (the key); gated at stage_3_0645 |
| `gpt_gap_2026_06_12_nonmcq_balanced_b_case_interpreter_consent_02` | P5 | baseline → stage_2_discharge | changed | 'After Stage 3 teaching', but stage 3 quotes the correct teach-back (no driving, alcohol, sedatives), which keys the statements |
| `gpt_gap_2026_06_12_nonmcq_balanced_b_case_peds_dehydration_03` | P3 | baseline → baseline | kept | 'Stage 2 describes vomiting after sports drink', but stage 2 says the nurse prepares ORS and a 5-mL syringe (the key); stem carries the trigger |
| `gpt_gap_2026_06_12_nonmcq_balanced_b_case_wound_teachback_04` | P4 | baseline → stage_2_teachback | changed | Stage 3 measurement is in the stem; stage 3 also lists the re-teaching steps that key P5, so neither P4 nor P5 opens it |
| `gpt_gap_2026_06_12_nonmcq_balanced_b_case_wound_teachback_04` | P5 | baseline → stage_2_teachback | changed | 'during the Stage 3 home visit', but stage 3 lists the re-teaching actions (the key) |
| `gpt_gap_2026_06_12_nonmcq_balanced_case_copd_home_oxygen_01` | P4 | baseline → stage_2_teaching | changed | 'During Stage 3 teach-back', but stage 3 notes the oxygen-in-use signage return demo, which cues the keyed statement |
| `gpt_opus21_case_colostomy_lep_discharge_01` | P1 | baseline → baseline | kept | stage 1 says the nurse requests a qualified interpreter (the key) |
| `gpt_opus21_case_colostomy_lep_discharge_01` | P3 | baseline → stage_0700_0900 | changed | Stage 2 anchor, but stage 2 says the WOC nurse supports a gradual first look (the key) |
| `gpt_opus21_case_colostomy_lep_discharge_01` | P4 | baseline → stage_0700_0900 | changed | Stage 2 anchor, but stage 2 lists the three warning signs that key the escalation rows |
| `gpt_opus21_case_colostomy_lep_discharge_01` | P5 | baseline → stage_1000_1200 | changed | Stage 3 anchor, but stage 3 says the nurse confirms the home glucometer and target range (the key) |
| `opus1_case_discharge_med_rec_anticoag_01` | P3 | baseline → baseline | kept | resident's uncertainty is stage_2 content, but that stage narrates the nurse holding prescriptions and requesting pharmacist review (the key). Note: this case's first stage is titled 'Stage 2'; 'Stage 1' parts are baseline and stay so |
| `opus1_case_discharge_med_rec_anticoag_01` | P5 | baseline → stage_2_clarification | changed | 'During Stage 3 teaching', but stage_3 quotes the nurse's explanation (the key) |
| `opus1_case_tha_discharge_lep_01` | P2 | baseline → baseline | kept | stage_pod1 says the nurse documents failed teach-back and the need for a certified interpreter (the key) |
| `opus24_case_elder_neglect_med_mismanagement_01` | P3 | baseline → baseline | kept | home-visit part; stage_1 'Home visit actions' states the escalation and mandatory-report keys |
| `opus24_case_elder_neglect_med_mismanagement_01` | P5 | baseline → stage_2_ed_initial | changed | Stage 3 anchor, but stage_3 states metformin stays held until renal function is reassessed (the key); stem carries the eGFR |
| `opus27_case_ipv_prenatal_care_01` | P5 | baseline → stage2_safety_discussion | changed | Stage 3 anchor, but stage 3 says the nurse asks the safe contact method and gives a discreet card (keyed options). Stage 2 also says the disclosure was documented in her own words, which partly cues one keyed option |
| `opus2_case_code_status_01` | P1 | baseline → baseline | kept | stage_1 states the nurse documents verbatim statements and capacity (the key); keep baseline |
| `opus2_case_code_status_01` | P4 | baseline → stage_2 | changed | 1100 anchor, but stage_3 shows the DNAR/DNI outcome; gate at stage_2 and let the stem carry the RRT trigger |
| `opus2_case_postop_opioid_respiratory_depression_01` | P3 | baseline → stage_0830 | changed | 'At 0838', but stage_0838 says RRT activated and provider notified (the key) |
| `opus2_case_postop_opioid_respiratory_depression_01` | P5 | baseline → stage_0838 | changed | 'At 0855', but stage_0855 notes naloxone may wear off before morphine (the key) |
| `opus3_iv_potassium_safety_case_01` | P5 | baseline → baseline | kept | needs the revised plan, but stage 2 lists pump, double-check and site checks (the key). No change |
| `opus4_case_postop_sbar_01` | P6 | baseline → stage_2_1115_1200 | changed | 'Stage 3', but stage 3 narrates the consent verification and SBAR handoff that key the rows |
| `opus5_case_consent_interpreter_01` | P4 | baseline → stage_1_consent_concern | changed | 'At Stage 2', but stage 2 says the nurse tells the resident consent must be repeated (the key) |
| `opus5_case_consent_interpreter_01` | P5 | baseline → stage_2_hold_interpreter | changed | 'At Stage 3', but stage 3 states the interpreter ID was documented and the nurse witnessed after confirming understanding (the key) |
| `opus_agvd_case_agvhd_01` | P1 | baseline → baseline | kept | stage_1 states the team diagnoses aGVHD of skin, GI tract and liver (the key) |
| `opus_agvd_case_agvhd_01` | P4 | baseline → stage_1 | changed | Stage 2 anchor, but stage 2 says the tacrolimus rate is reduced for the high trough (the key) |
| `opus_case_se_01` | P3 | baseline → baseline | kept | 'Review the Clinical Course for Stage 1', but stage 1 narrates the nurse's infusion monitoring (the key) |
| `opus_case_se_01` | P4 | baseline → stage_1 | changed | 'Review the Clinical Course for Stage 2', but stage 2 narrates RSI and intubation, which cues 'compromised airway' |
| `opus_case_se_01` | P5 | baseline → stage_2 | changed | 'Review the Clinical Course for Stage 3', but stage 3 reports ongoing electrographic seizures on EEG (the key) |
| `opus_case_se_01` | P6 | baseline → stage_2 | changed | 'Review the Clinical Course for Stage 3', but stage 3 says IV fluids are titrated toward 300 mL/hr (the key) |
| `opus_vanco_case_01` | P1 | baseline → baseline | kept | stage_1 'response after intervention' exhibit states the key actions |
| `opus_vanco_case_01` | P2 | baseline → baseline | kept | stage_1 states 'documented as an infusion-related adverse drug reaction' (the key) |
| `opus_vanco_case_01` | P5 | baseline → stage_2_trough_monitoring | changed | Stage 3 anchor, but stage_3's 0815 provider response (hold vancomycin) cues the classification; stem/rows carry the stage 3 data |
| `opus_vanco_case_01` | P6 | baseline → stage_2_trough_monitoring | changed | Stage 3 anchor, but stage_3 says 'hold lisinopril' (the key) |
## dead-stage (4)

Stages no part reveals, before or after this repair. Learners never see them. Left as is; an author could add a part or drop the stage.

| Case | Note |
|---|---|
| `gemini_gap_case_disaster_triage_05` | stage 'Arrival of First Responders' is not needed by any part (no transport-priority part); left unrevealed |
| `gpt_case_gap_2026_06_11_case_aki_02` | 'After emergency treatment' stage is not needed by any part; left unrevealed |
| `gpt_case_gap_2026_06_11_case_adrenal_crisis_04` | 'After treatment' stage is not needed by any part; left unrevealed |
| `claude_cs_jun06_cdiff_sic_01` | 'New orders' stage not needed by any part (P1 asks which precautions; stage says 'appropriate' only); left unrevealed |
