# Parked R3 repairs and Mobitz recovery

Base `b1e3279cc6a687272a833698f220e7a0bae3c18d`, the PR #124 merge. The parked-bank branch is `codex/r3-parked-repairs`. The separate renderer branch is `codex/r3-mobitz-recovery`, PR [#125](https://github.com/cai-Luke/nclex-bilingual-prep/pull/125). The primary checkout and unrelated worktrees were left in place. Project history publication is deferred to the merge seat.

**Ownership.** Codex owns the complete U103 and U104 repairs, including their PR #112 stage-exposure defects. Claude’s broader case-authoring round excludes both. Codex led case and translation production, with Codex workers producing the reference, clinical wording, and Mobitz recovery batches. Claude is the requested independent reviewer of the finished candidates. All review is pending unless the ledger records the review of the exact candidate.

| Unit | Exact item ID | Current disposition |
| --- | --- | --- |
| U092 | `cap_08` | Clinical wording candidate. Explain comparative support for hyperventilation and remove unsupported PE exclusion. |
| U093 | `gemini_backfill_dc_wellness_07` | Reference candidate. Remove numbered cloze references from both rationale locales. |
| U094 | `gemini_c10_02` | Reference candidate. Remove the creatinine row ID in both locales. |
| U095 | `gemini_d9_03` | Clinical wording candidate. Correct SVR units in the matrix and strategy. |
| U096 | `gemini_gapfill_case_2026_06_10_case_imm_01` | Translation candidate. Restore the shared decision-making qualifier and align the HPV age limits. |
| U097 | `gemini_jun05_a_matrix_asthma_exacerbation_07` | Reference candidate. Remove the silent-chest row ID in both locales. |
| U098 | `gemini_jun05_a_matrix_cardiac_cath_18` | Reference candidate. Remove the pedal-pulse row ID and retain the earlier repair. |
| U099 | `gemini_jun05_a_matrix_pancreatitis_16` | `needs-human-clinical-review`. Reference deletion staged separately. Row r1 and its explanations teach an unsupported clinical inference. See proposed disposition and history effects in the reference notes. |
| U100 | `gemini_jun05_a_mc_ect_prep_42` | Clinical wording candidate. Verify the anesthesia fasting and medication plan for the individual client. |
| U101 | `gpt_2026_07_03_2114_t1_03_urine_output_fib` | Clinical wording candidate. Group the weight and time denominator in both explanations. |
| U102 | `gpt_case_gap_2026_06_11_case_post_stroke_outpatient_rehab_09` | Clinical wording candidate. Identify the home rehab setting in the bilingual case title. |
| U103 | `gpt_case_nurse_provider_conflict_01` | Whole-case candidate. Correct unsupported staple wording and separate decision history from the pre-submit client record. |
| U104 | `gpt_case_warfarin_mvr_2026_06_11_01` | Whole-case candidate. Align the activated PTT label and retain the orders and findings needed before Submit. |
| U105 | `gpt_deepen_2026_06_22_b_pharm_07` | Clinical wording candidate. Match the local protocol’s inclusive hemoglobin threshold. |
| U106 | `gpt_pharm_easy_medium_2026_06_21_a_bowtie_insulin_hypoglycemia_06` | Translation and clinical wording candidate. Both locales state oral carbohydrate and safe swallowing. |
| U107 | `gpt_pph_2026_06_16_case_01_bowtie` | Clinical wording candidate. Frame source control alongside resuscitation and explain the contraindication. |
| U108 | `gpt_r1_regen_case_celiac_01` | Clinical wording candidate. Explain that the rash nearly resolved. Inherited P6 chart cue is recorded for separate case authoring. |
| U109 | `gpt_stroke_2026_06_16_case_acute_ischemic_stroke_warfarin_01_bowtie` | Clinical wording candidate. Restore the exact asymmetric pupil assessment in both locales. |
| U110 | `trad_batchC_13` | Reference candidate. Remove the deictic rationale reference and preserve the earlier bilingual repair. |
| U054 | `ekg_b3_mc_05` | Separate Mobitz recovery plus bounded stem, caption and rationale candidate. Independent renderer and clinical review and Luke’s build-bound file-protocol observation are pending. |

[Reference notes and U099 disposition](REFERENCE-REVIEW.md) · [Clinical wording, field manifest and sources](../r3-parked-repairs/CLINICAL-REVIEW.md) · [Whole-case exposure and sources](CASE-REVIEW.md)

U096 producer check compared both rationale locales against CDC’s shared clinical decision-making recommendation for appropriately selected, inadequately vaccinated adults aged 27–45 and licensing through age 45. U106 producer check used ADA’s hospital recommendation for 15 g fast-acting carbohydrate where the client can swallow and is not NPO. The stem already identifies an alert client whose meal is delayed. [CDC ACIP](https://www.cdc.gov/acip/evidence-to-recommendations/HPV-adults-etr.html) · [ADA hospital diabetes care](https://diabetesjournals.org/care/article/49/Supplement_1/S339/163925/16-Diabetes-Care-in-the-Hospital-Standards-of-Care)

## Verification and decisions

All bundled banks validated, the aggregate audit passed with advisory warnings, and the case completeness, stage references, schema-bank, structured-measurements, review-memory and TypeScript checks passed. Census check was clean without regeneration. Exact-head browser, build and CI receipts accompany the pull request. The proposed patches retain all IDs, expected answers and scoring rules. Case text, selected stem/choice changes and exhibit changes may trigger saved-content compatibility checks. Stored outcomes remain historical under the same IDs. Rationale-only changes preserve the answer-surface fingerprint.

The U099 next decision is whether to replace the unsupported scored observation in place after clinical review, or retire the item and replace it if that construct cannot be supported. Claude should re-derive the bank changes from the linked sources with precise bilingual quotes and check the entire reachable pre-submit surface of U103 and U104. Luke retains merge and publication authority.
