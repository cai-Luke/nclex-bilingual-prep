# Case-study stage gating, revision 2: case review and remaining work (2026-12-08)

Producer: Claude. Independent reviewer: GPT (whole-case re-review of all 40 kept cases, 215 parts, at `d1ef991`; full review held by Luke as `Project-Shrimp-PR-112-113-Re-review-2026-12-08.md`).

## Rule used in this revision

Before Submit a learner can move between parts, and each part shows every stage up to its own gate. So the whole prefix up to the case's highest gate is reachable while any part is open. The producer kept a change only where no stage it makes reachable, or reachable earlier in part order, was judged to narrate a part's answer. Where a stage carries both needed data and an answer, the later part was capped below it when its own stem or options already carry the data; otherwise the case was reverted and listed as authoring work.

## Acceptance

All 40 cases received independent whole-case exposure and answerability review. The retained gate changes introduce no identified material narrated-answer regression or missing-input regression; incidental cues and earlier presentation of inherited cues are explicitly recorded below.

Result: 115 parts in 40 cases change (field `answerableAfterStageId` only). The other 33 first-pass cases end unchanged from `6ec18ed`: 31 are reverted (listed below), and in two (lithium, neutropenic fever) the only changed part was reverted.

## Recorded qualifications

| Case | Qualification |
|---|---|
| `cs_sepsis_shock_01` | producer-identified judgment point accepted with the limit recorded in the note. Producer note: stage_1600 is labs and vitals after a 500 mL bolus; it supplies 'confirmed septic shock' for P2 and the initial labs for P3. The 500 mL bolus is a weak cue toward fluids-first in P2's order; reviewer to confirm |
| `gemini_gap_case_hypertension_lifestyle_02` | the newly reachable follow-up says the client adheres to dietary sodium restriction, which supports one component of P1's DASH key; reachable from P1 only by navigating back before Submit. R3 U067 (rationale/translation repair) is still pending on this case; this PR changes only its P4 gate.  |
| `gpt_2026_06_19_case_ici_pneumonitis_01` | newly reachable stage_2 lists oxygen, methylprednisolone, q2h pulse oximetry and pulmonology in P5's keyed sequence, in both languages. Accepted as a low-severity presentation cue (unnumbered order list the parts need); a neutral presentation of the list is later content work. Lowering P5 alone would not help because P3 already shows stage_2.  |
| `gpt_case_aki_2026_06_16_case_prerenal_aki_hyperkalemia_01` | producer-identified judgment point accepted with the limit recorded in the note. Producer note: stage1 says metformin and lisinopril are held and ibuprofen unaddressed; P2 ('At Stage 1') asks what to do with that, so it is the item's data, but 'continue holding' options lean on it; reviewer to confirm |
| `opus1_case_tha_discharge_lep_01` | previously reachable stage material now appears earlier in forward order.  |
| `opus2_case_code_status_01` | stage_1 material that was already reachable now appears earlier in forward order.  |
| `opus3_iv_potassium_safety_case_01` | stage1's telemetry and repeat-lab orders now appear earlier and partly support later choices.  |

## Kept cases

| Case | Parts changed | Producer note |
|---|---:|---|
| `claude_cs_jun06_chest_tube_rrp_01` | 1 | 1330 note repeats P3's stem; no key |
| `cs_sepsis_shock_01` | 2 | **[judgment]** stage_1600 is labs and vitals after a 500 mL bolus; it supplies 'confirmed septic shock' for P2 and the initial labs for P3. The 500 mL bolus is a weak cue toward fluids-first in P2's order; reviewer to confirm |
| `gemini_gap_case_chronic_hf_05` | 1 | telehealth note is the data P1 interprets without interpreting it; no P3/P4 key |
| `gemini_gap_case_hypertension_lifestyle_02` (R3 U067 pending) | 1 | follow-up note is data the matrix classifies; no interpretation given |
| `gemini_gap_case_palliative_care_03` | 1 | no stage becomes reachable, or reachable earlier in part order, than before; only parts already behind an exposed stage moved |
| `gemini_gap_case_pediatric_diabetes_03` | 1 | framing note; no keyed content |
| `gemini_gap_case_postpartum_depression_04` | 1 | safety interview is client statements only; no keyed nursing action |
| `gpt_2026_06_16_case_postpartum_preeclampsia_severe_01` | 2 | stage3 states magnesium continuing after the loading dose and nifedipine for BP control (cues P4/P5 keys), never reachable before; P6 rows carry the 1:30 PM values, so cap at stage2 |
| `gpt_2026_06_19_case_ici_pneumonitis_01` | 5 | stage_3 states oncology will re-evaluate treatment after recovery (P4 key), never reachable before; P6 rows carry the values, so cap at stage_2. stage_2's order list is the data P3-P5 prioritise |
| `gpt_case_acute_hemolytic_transfusion_reaction_01` | 6 | stage_2 title/body ('after transfusion stopped and saline bolus started', blood bank requests the unit with tubing) give P4 keys; stage_3 ICU transfer gives P5 key. P5 stem and P6 rows carry their data, so cap at stage_1 |
| `gpt_case_aki_2026_06_16_case_prerenal_aki_hyperkalemia_01` | 2 | **[partial-cue]** stage1 says metformin and lisinopril are held and ibuprofen unaddressed; P2 ('At Stage 1') asks what to do with that, so it is the item's data, but 'continue holding' options lean on it; reviewer to confirm |
| `gpt_case_caregiver_role_strain_dementia_01` | 4 | stage_3 says the nurse coordinated social work and contacted the provider (P2 key), never reachable before; P6 rows carry the follow-up findings, so cap at stage_2 |
| `gpt_case_clozapine_toxicity_01` | 1 | stage_2 is assessment and lab data; its neutropenic-precautions line is already in P5's stem; no P5 key |
| `gpt_case_gap_2026_06_11_case_tls_01` | 5 | stage3 opens 'After IV calcium gluconate, insulin with dextrose, and initiation of dialysis', P3's ordered key, never reachable before. P5 rows carry the stage 3 values, so cap at stage2 |
| `gpt_case_hipaa_disclosure_breach_01` | 4 | stage_2/stage_3 narrate the charge-nurse escalation and the formal breach investigation of Casey's access (P3/P5 keys), never reachable before; P6 options carry the findings, so cap at stage_1 |
| `gpt_case_lateral_incivility_01` | 3 | stage_3 narrates Marcus's interventions (P3-P5 territory), never reachable before; P6 options carry the findings, so cap at the pre-PR maximum |
| `gpt_case_nine_month_well_child_safety_01` | 3 | stage_1/stage_2 are observation and disclosure data; no P3/P5 action is narrated |
| `gpt_case_opioid_recovery_relapse_risk_01` | 1 | stage_1 shown at P1 instead of P2; its content is data P1 highlights, and P2+ already saw it |
| `gpt_case_premium_2026_06_10_case01_preventive_screening` | 1 | follow-up gives the FIT result P3 needs; states no follow-up instruction |
| `gpt_case_premium_2026_06_10_case02_caregiver_burden` | 1 | no stage becomes reachable, or reachable earlier in part order, than before; only parts already behind an exposed stage moved |
| `gpt_case_premium_2026_06_10_case03_chronic_self_management` | 1 | no stage becomes reachable, or reachable earlier in part order, than before; only parts already behind an exposed stage moved |
| `gpt_case_premium_2026_06_10_case04_pressure_injury_rehab` | 3 | no stage becomes reachable, or reachable earlier in part order, than before; only parts already behind an exposed stage moved |
| `gpt_case_pressure_injury_prevention_mobility_01` | 3 | stage_1 interventions were already visible from P3 (their own parts) and do not key P2's interpretation; stage_3 was already reachable via P5 |
| `gpt_case_svc_syndrome_01` | 6 | stage_3 narrates the escalation, oxygen increase, HOB 45 and the left-lower-extremity IV (P4/P5 keys), never reachable before; P6 rows carry the stage 3 values, so cap at stage_2 |
| `gpt_case_taco_vs_trali_01` | 4 | stage_3 narrates stop transfusion, NS KVO with new tubing, high Fowler's, oxygen, provider, furosemide (P4/P5 keys), never reachable before. P6 options carry the findings, so cap at stage_2 |
| `gpt_gap_2026_06_12_nonmcq_balanced_b_case_wound_teachback_04` | 3 | no stage becomes reachable, or reachable earlier in part order, than before; only parts already behind an exposed stage moved |
| `gpt_gap_2026_06_12_nonmcq_balanced_case_delirium_family_04` | 3 | stage_3 says the nurse reviews 'glasses and hearing aids, sleep routine' (cues P4 keys, never reachable before); P5 stem states teaching is complete, so cap at stage_2 |
| `gpt_gap_2026_06_12_nonmcq_balanced_case_post_fall_ltc_02` | 4 | stage_3_review lists topics under review and the family's restraint question; no strategy is endorsed |
| `gpt_gap_2026_06_12_nonmcq_balanced_case_pressure_injury_nutrition_03` | 4 | stage_2 'Heel protectors and moisture barrier are stocked' cues P4 (and P3) keys; P4/P5 stems carry their data, so cap at stage_1 |
| `opus12_case_inpatient_suicide_risk_01` | 4 | stage3 says the psychiatrist continues 1:1 observation (P2 key), never reachable before; P5/P6 stems and rows carry the stage 3 facts, so cap at stage2 |
| `opus1_case_tha_discharge_lep_01` | 2 | pod1 narrative 'documents the need for a certified Mandarin interpreter' cues a P3 SATA key; P3 stem already lists every barrier, so P3 stays baseline. P4/P5 keep pod2/pod1; pod2 disclosure of P3 actions was already reachable via P6 |
| `opus20_case_cdiff_01` | 6 | stage_3 says 'moisture barrier cream was applied at Stage 2' (P4 key) and the daughter's correct PPE (P3 key); never reachable before. P5/P6 stems carry their data, so cap at stage_2; stage_3 stays unrevealed |
| `opus22_case_postpartum_intrusive_thoughts_01` | 3 | stage_1_intake is assessment data and the mother's question; states no nurse response keyed by P1/P2/P4 |
| `opus2_case_code_status_01` | 3 | stage_1/stage_2 newly shown earlier do not state P2-P4 keys; stage_1's P1 disclosure was already reachable via P5 before |
| `opus3_iv_potassium_safety_case_01` | 2 | stage1 is the order and labs the parts act on; no action narrated |
| `opus4_case_postop_sbar_01` | 4 | stage_2 lists what the nurse organizes for the SBAR call (P3 key), newly reachable from P4; P4-P6 stems carry the 1200 facts, so cap at stage_1 |
| `opus_case_warfarin_bridge_01` | 6 | stage_2 narrates the provider discontinuing ibuprofen and continuing the enoxaparin bridge (P1/P2 keys); stage_3 states successful injection demo (P3 cue). Stems of P3-P6 carry their situations, so cap the case at stage_1 |
| `opus_icit_case_01` | 2 | stage_3 lists troponin/liver-enzyme q6-12h and glucose q4-6h monitoring and permanent ICI discontinuation (P4/P5 keys), never reachable before; P6 rows carry the values, so cap at stage_2 |
| `opus_scc_case_01` | 3 | per GPT review: stage_3 narrative calls motor and sensory findings improved, classifying P6 rows. P6 returns to its pre-PR stage_2 |
| `opus_tpn_case_mucositis_01` | 3 | stage_3 narrates PICC removal and new access, vancomycin, insulin drip with reduced TPN rate, and analgesia before rinses (P2/P3/P4 keys), never reachable before; P5 rows carry the values, so cap at stage_2 |

## Reverted: needs authoring (remaining work)

In each, the stage a part needs also narrates a part's answer (often the nurse's own response). The fix is to split or rewrite those stages so the data and the response are separate; gating alone can't do it. These cases keep their `6ec18ed` gating.

| Case | Leak notes |
|---|---|
| `case_preeclampsia_magnesium_01` | P2: priority after admission data; stage_orders lists seizure precautions and magnesium (the key). Kept baseline |
| `case_sepsis_pneumonia_01` | P2: initial sepsis actions; stage_0815 lists the orders received (sepsis response activated, cultures, antibiotics, bolus), which keys the order. Kept baseline |
| `gpt_2026_06_13_case_delirium_uti_01` | P1: Stage 1 data, but stage 1 lists the nursing actions that key P2 (dim lights, calm voice, lowest bed); rows carry the cues / P2: stage 1 states the keyed actions / P3: Stage 2 anchor, but stage 2 contains the facility pre/post-dose checklist (the key) |
| `gpt_case_client_advocacy_refusal_01` | P1: Stage 1 highlight, but stage 1 says the nurse confirms the son's authority applies only if capacity is lost, which keys P2 / P2: stage 1 states the key |
| `gpt_case_infection_control_clustered_care_01` | P1: 'Stage 1: Classify each student behavior', but stage 1 shows the nurse stopping the student and directing hand hygiene/disinfection, which cues the breach rows (sibling P3 was already at stage 1) / P4: 'Stage 3' charge-nurse question, but stage 3 shows the stethoscope clean-up (cues the key) and states the no-trips AIIR rule that keys P5 |
| `gpt_case_mass_casualty_start_triage_01` | P1: 'Using the Stage 1 triage-point findings', but stage 1 narrates the sorting outcomes (A not resuscitated, C into the trauma bay first, B/F to waiting), which keys P1 and P3 / P3: stage 1 says C enters the trauma bay first while D is decontaminated (the key) / P4: 'During Stage 2', but stage 2 lists the actions taken (the key), and stage 1 lists the decontamination steps that key P5 |
| `gpt_case_nurse_provider_conflict_01` | P4: 'Stage 2', but stage 2 narrates the nurse withholding, escalating and documenting (the key) |
| `gpt_case_opus23_nat_toddler_01` | P2: Stage 1 imaging, but stage 1 has the ED physician calling the pattern highly concerning for NAT, which keys the matrix; rows carry the imaging / P5: 'At Stage 3', but stage 3 states the 2-week skeletal survey and CPS documentation requests (keys) |
| `gpt_case_opus5_cdi_immunocompromised_01` (also R3 U080) | P5: needs the stage 1 assessment, but stage 1 also has 'Provider orders after SBAR', which states the keyed actions (precautions, hold loperamide, specimen). Same for P1 and P2. Kept baseline; the fix is splitting stage 1 / P6: stage 3 discharge plan says 'no repeat C. difficile test if symptoms remain resolved' (the key); kept baseline |
| `gpt_case_unsafe_assignment_01` (also R3 U081) | P3: follows the stage 2 events, but stage 2 ends with the call to the supervisor, which keys P3/P4; stem carries the trigger / P6: 'At 2200' is stage 3, but stage 3 states the factual documentation and incident report (the key) |
| `gpt_case_unsafe_premature_discharge_01` (also R3 U082) | P3: attending's pushback is a stage 2 event, but stage 2 narrates the nurse's advocacy (keys P3 and P5); no change |
| `gpt_case_warfarin_mvr_2026_06_11_01` | P1: stage 1 states warfarin held and provider notified (the key) / P5: belongs to stage_3_1200, but that stage lists the nursing actions for vitamin K/PCC (the key); gated at stage_3_0645 |
| `gpt_gap_2026_06_12_nonmcq_balanced_b_case_peds_dehydration_03` | P3: 'Stage 2 describes vomiting after sports drink', but stage 2 says the nurse prepares ORS and a 5-mL syringe (the key); stem carries the trigger |
| `gpt_gap_2026_06_12_nonmcq_balanced_case_copd_home_oxygen_01` | P4: 'During Stage 3 teach-back', but stage 3 notes the oxygen-in-use signage return demo, which cues the keyed statement |
| `gpt_opus21_case_colostomy_lep_discharge_01` | P1: stage 1 says the nurse requests a qualified interpreter (the key) / P3: Stage 2 anchor, but stage 2 says the WOC nurse supports a gradual first look (the key) / P4: Stage 2 anchor, but stage 2 lists the three warning signs that key the escalation rows / P5: Stage 3 anchor, but stage 3 says the nurse confirms the home glucometer and target range (the key) |
| `opus1_case_discharge_med_rec_anticoag_01` | P3: resident's uncertainty is stage_2 content, but that stage narrates the nurse holding prescriptions and requesting pharmacist review (the key). Note: this case's first stage is titled 'Stage 2'; 'Stage 1' parts are baseline and stay so / P5: 'During Stage 3 teaching', but stage_3 quotes the nurse's explanation (the key) |
| `opus24_case_elder_neglect_med_mismanagement_01` | P3: home-visit part; stage_1 'Home visit actions' states the escalation and mandatory-report keys / P5: Stage 3 anchor, but stage_3 states metformin stays held until renal function is reassessed (the key); stem carries the eGFR |
| `opus27_case_ipv_prenatal_care_01` | P5: Stage 3 anchor, but stage 3 says the nurse asks the safe contact method and gives a discreet card (keyed options). Stage 2 also says the disclosure was documented in her own words, which partly cues one keyed option |
| `opus2_case_postop_opioid_respiratory_depression_01` (also R3 U086) | P3: 'At 0838', but stage_0838 says RRT activated and provider notified (the key) / P5: 'At 0855', but stage_0855 notes naloxone may wear off before morphine (the key) |
| `opus5_case_consent_interpreter_01` (also R3 U087) | P4: 'At Stage 2', but stage 2 says the nurse tells the resident consent must be repeated (the key) / P5: 'At Stage 3', but stage 3 states the interpreter ID was documented and the nurse witnessed after confirming understanding (the key) |
| `opus_case_se_01` | P3: 'Review the Clinical Course for Stage 1', but stage 1 narrates the nurse's infusion monitoring (the key) / P4: 'Review the Clinical Course for Stage 2', but stage 2 narrates RSI and intubation, which cues 'compromised airway' / P5: 'Review the Clinical Course for Stage 3', but stage 3 reports ongoing electrographic seizures on EEG (the key) / P6: 'Review the Clinical Course for Stage 3', but stage 3 says IV fluids are titrated toward 300 mL/hr (the key) |
| `opus_vanco_case_01` (also R3 U089) | P1: stage_1 'response after intervention' exhibit states the key actions / P2: stage_1 states 'documented as an infusion-related adverse drug reaction' (the key) / P5: Stage 3 anchor, but stage_3's 0815 provider response (hold vancomycin) cues the classification; stem/rows carry the stage 3 data / P6: Stage 3 anchor, but stage_3 says 'hold lisinopril' (the key) |

## Reverted in this revision for exposure

| Case | Why |
|---|---|
| `cs_thyroid_storm_main` | 1200 note lists propranolol, PTU, Lugol's in P2's keyed order, newly reachable from P4; P4 options carry the labs, so the case reverts |
| `gemini_gap_case_lead_poisoning_01` | stage_lead_education says the plan focuses on 'environmental control in the home' (P2 key), newly reachable from P3; the stage adds no data, so the case reverts |
| `gpt_case_premium_2026_06_10_case05_health_literacy_adherence` | follow-up call quotes the picture schedule, waking routine, refill gap and nephew permission (P3/P4 keys), newly reachable from P5; reverts |
| `gpt_gap_2026_06_12_nonmcq_balanced_b_case_opioid_safety_01` | stage_3 opens 'after stimulation, oxygen 2 L/min, and provider notification' (P2/P3 keys), newly reachable from P4; P4/P5 stems carry their facts, so the case reverts |

## R3 backlog mapping

Mapping from the independent re-review, checked against the local R3 records and `ROLLING-QUEUE.json`. The rolling queue has no exact-ID overlap with the 40 kept cases or their parts.

| R3 unit | Case | Treatment here |
|---|---|---|
| U039 | `gpt_stroke_2026_06_16_case_acute_ischemic_stroke_warfarin_01` | reverted for R3 overlap |
| U040 | `opus26_case_refeeding_syndrome_01` | reverted for R3 overlap |
| U041 | `opus_agvd_case_agvhd_01` | reverted for R3 overlap |
| U067 | `gemini_gap_case_hypertension_lifestyle_02` | retained; P4 gate only, rationale/translation repair still pending in R3 |
| U080 | `gpt_case_opus5_cdi_immunocompromised_01` | reverted (needs authoring) |
| U081 | `gpt_case_unsafe_assignment_01` | reverted (needs authoring) |
| U082 | `gpt_case_unsafe_premature_discharge_01` | reverted (needs authoring) |
| U086 | `opus2_case_postop_opioid_respiratory_depression_01` | reverted (needs authoring) |
| U087 | `opus5_case_consent_interpreter_01` | reverted (needs authoring) |
| U089 | `opus_vanco_case_01` | reverted (needs authoring) |

Not R3 items (topic matches only); reverted earlier and not re-added in this PR:

- `gpt_case_refeeding_syndrome_tpn_01`
- `gpt_gap_2026_06_12_nonmcq_balanced_b_case_interpreter_consent_02`

## Pre-existing, not changed here

- `opus2_case_code_status_01`: stage_1 states P1's key; it was already reachable from P5 before this PR.
- `gpt_2026_06_19_case_ici_pneumonitis_01`: P3's stem names P2's answer (immune-related pneumonitis).
- `gpt_2026_06_16_case_postpartum_preeclampsia_severe_01`: P3 was already gated at stage2, which cues P5.
- `gpt_case_opioid_recovery_relapse_risk_01` P6: rows contradict stage 3 (content conflict); P6 stays baseline.
- `gemini_gap_case_pyloric_stenosis_01` P2: kept baseline because the real labs would cue a row.
