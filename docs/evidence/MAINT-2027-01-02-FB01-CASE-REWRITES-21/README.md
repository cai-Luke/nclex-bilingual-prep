# MAINT-2027-01-02-FB01-CASE-REWRITES-21

These are the 21 case studies that Astra Pro's review of 36 cases (`Project-Shrimp-Case-Review-e5fc810.md`, SHA-256 `a5f972256a8c7c7e51c1f513483eeba57d3a4c70dedbf18913409afa7a0d52f6`) put on HOLD for new writing. The other 15 merged as PR #267. Base: `dec70ef94b18f5476906d748c10d38c18931ae64`.

**Producer:** Claude wrote the English and Chinese, except the postpartum hemorrhage case, where most strings are Astra Pro's A10/X5 wording applied exactly. Some wording in A7/X3 and M2/X12 also follows the review's proposals. **The reviewer must be independent of both authors.** Claude cannot review this, and Astra should not review A7, A10/X5/X14 or M2/X12/X13.

## The problem and the method
Every part of a case is open before **Submit all parts**, so a title, summary, chart note or later question could answer an earlier part. Each case was read as the learner can reach it: title, baseline charts, stages up to the largest gate, and every part. Text that disclosed an answer was removed or moved into a premise that no part tests. Parts that only repeated the chart were given a new question with the same key.

**All keys, points, IDs, item types, gates, pictures and option order are unchanged.** When a frozen key was arguable, the wording was changed until the key was the only defensible answer. Ordering parts now have steps that depend on each other. Overlapping table columns are now exclusive.

## The two scoring holds
- **M1 (consent ordering):** the old steps could be done in either order. P3 is now a separate task, teaching an incentive spirometer through an interpreter, where A→B→C→D→E is forced. The key is unchanged.
- **M2/X13 (rehab table):** row r2 earns both pressure injury and bowel/bladder. The row now says the leaked urine leaves the skin damp, so the evidence for both columns is visible. The key and points are unchanged.

## What changed in each case
| Item | Case | Main changes |
|---|---|---|
| A15 | case_preeclampsia_magnesium_01 | P2 asks when and why magnesium is given. P4 is a forced sequence after toxicity. |
| A7, X3 | cs_adhf_pulm_edema_01 | Neutral title and stem. P2 is a forced oxygen, IV, drug, reassess chain. |
| A8 | gpt_case_pe_2026_06_16_case_pulmonary_embolism_01 | Neutral title. P2 columns are exclusive. P3 asks about a low first aPTT. Preoperative BP changed from 138/82 to 130/80 (see below). |
| A10, X5, X14 | gpt_pph_2026_06_16_case_01 | Astra's wording, plus P5 rebuilt as "better than before" or "no clear improvement". |
| A11 | gpt_stroke_2026_06_16_case_acute_ischemic_stroke_warfarin_01 | Diagnosis and completed decisions removed. P3 asks about CT angiography. |
| A12 | gpt_case_gbs_respiratory_compromise_01 | Diagnosis removed from text. Action thresholds are now in the orders. P4 uses nurse statements. |
| A14, M1 | opus5_case_consent_interpreter_01 | P2 starts with an interpreter available. P3 is the new spirometer task. |
| A17 | gpt_case_hipaa_disclosure_breach_01 | Neutral title and policy. P2 uses examples from other units. |
| A18 | opus26_case_refeeding_syndrome_01 | Completed actions removed from charts. P3 depends on the strip. P6 needs two panels compared. |
| A20 | opus24_case_elder_neglect_med_mismanagement_01 | Neutral title. Verdicts removed from charts and columns. |
| A21 | opus1_case_discharge_med_rec_anticoag_01 | P2 to P5 no longer answer each other. P4 is a forced check, teach, teach-back chain. |
| B1 | gpt_case_premium_next_case_occupational_exposure_vaccine_04 | Policy no longer lists the steps. P1 is a forced chain. |
| B2, X6 | gpt_case_neutropenic_fever_nadir_01 | Workup removed from charts. P3 is a forced chain. P6 is home teaching. |
| P2, X8 | opus_icit_case_01 | Diagnosis and responses removed from charts. P5 asks how to handle an unfamiliar 1 g dose. |
| P3, X9 | opus_case_se_01 | Neutral title. P6 asks for a mL/kg/hr comparison. |
| P4 | gpt_gap_2026_06_12_nonmcq_balanced_b_case_peds_dehydration_03 | Oral rehydration is the premise. P4 is a forced home sequence. |
| P6, X10 | gpt_gap_2026_06_12_nonmcq_balanced_case_copd_home_oxygen_01 | P1 rows stand alone. P3 depends on equipment arriving. |
| P7, X11 | gpt_case_major_burn_inhalation_fluid_creep_01 | Burn size and rate changes removed from charts. P3 uses a second client with the same numeric answers. |
| S3 | gpt_case_unsafe_assignment_01 | P3 states timed facts and asks for the remaining problem. |
| A6, A6b | gpt_2026_06_19_case_ici_pneumonitis_01 | Orders listed without rank or diagnosis. P5 is the forced steps of giving the dose. |
| M2, X12, X13 | gpt_case_premium_next_case_rehab_pressure_bowel_02 | r2 states damp skin. P2 is a forced transfer chain. |

## Clinical points to check
Links are to pages read on 2027-01-02 unless marked.
- **Pulmonary embolism.** A systolic drop of 40 mmHg or more for over 15 minutes is also unstable ([ACC summary of ESC 2019](https://www.acc.org/latest-in-cardiology/articles/2020/07/10/08/44/2019-esc-guidelines-for-the-diagnosis-and-management-of-acute-pe)). The old baseline of 138 with a reading of 98 met that, which contradicted key r6. The baseline is now 130.
- **Fosphenytoin.** At most 150 mg PE/min, with ECG, blood pressure and breathing monitored during the infusion and for about 10 to 20 minutes after ([label](https://www.drugs.com/pro/fosphenytoin.html)).
- **Methylprednisolone.** Arrhythmia and cardiac arrest are reported after more than 0.5 g in under 10 minutes ([label](https://labeling.pfizer.com/ShowLabeling.aspx?id=14369)).
- **Rhabdomyolysis.** Target urine output of 1 to 3 mL/kg/hr ([AAST consensus](https://tsaco.bmj.com/node/138234)).
- **Stroke.** Vascular imaging should not wait for creatinine ([summary of the 2026 guideline](https://www.emdocs.net/2026-guideline-update-early-management-of-acute-ischemic-stroke)). This is a secondary source.
- **Fever at home.** Call immediately at 100.4 °F (38 °C) and tell emergency staff about chemotherapy ([CDC](https://www.cdc.gov/cancer-preventing-infections/patients/fever.html)). The case's inpatient order uses a different rule on purpose, and the feedback explains why.
- **Oral rehydration.** 5 mL every 5 minutes, increasing as tolerated, with extra for each stool. Sports drinks should not be used ([Merck Manual](https://www.merckmanuals.com/professional/pediatrics/dehydration-and-fluid-therapy-in-children/oral-rehydration-therapy)). The 10-minute pause after vomiting is not on that page, so please confirm it.
- **Needlestick.** Wash, report, seek care immediately ([NIOSH](https://www.cdc.gov/niosh/healthcare/risk-factors/bloodborne-infectious-diseases.html)).
- **Not opened this time:** the FDA metformin notice (the site refused the request). Please confirm P5 of the elder case against it.
- **Guillain-Barré.** IVIG 0.4 g/kg for 5 days. The guideline recommends against oral corticosteroids and weakly against IV corticosteroids (abstract via PubMed, [doi:10.1111/ene.16073](https://doi.org/10.1111/ene.16073)). The FVC 20 mL/kg and MIP 30 cmH2O thresholds are written as this client's orders and were not checked against a source.

## Checks
- **Scope** (`field-delta-check.txt`): 21 records and 1,152 language strings changed. Nothing else changed.
- **Scoring history** (`history-check.txt`): all pass. Every tested response scores the same before and after.
- **Browser** (`browser/`): local production build, Clanker mode, every part opened, Chinese always shown, at 1363 px and 390 px. All 21 cases opened, 381 of 387 new pre-submission strings were shown in both languages at both widths, with no page errors and no sideways overflow. The six "missing" entries are updates in stages that no part can reach before submission. Feedback text shown after submission was checked in the data only.
- **Repo gate:** every Promotion Gate step passes locally, plus tsc and strict `validate-bank` on the three banks. `census:check` shows no drift.

## Files
Patches: `scripts/patches/2027-01-02-fb01-case-rewrites-21-{hard-cases,gpt,claude}.ts`, 580 operations with full before and after text. `gen.py` is the generator, kept for reference.
