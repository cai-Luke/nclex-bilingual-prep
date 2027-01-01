# MAINT-2027-01-01-FB01-CASE-GIVEAWAYS

In case studies every part is open before **Submit all parts**, so one part's wording, a title, the summary or a reachable chart update could give away another part's answer. FB01 found 36 such cases (first case shard c5 plus a scan of all 145 cases). Astra Pro reviewed all 36 at `e5fc810` (`Project-Shrimp-Case-Review-e5fc810.md`, SHA-256 `a5f972256a8c7c7e51c1f513483eeba57d3a4c70dedbf18913409afa7a0d52f6`) and routed **15 cases to one draft PR** and **21 to later authoring**. This PR implements exactly the 15-case draft set. Base `e5fc81050cdf690a89e79a9e4fb4ce6b7b75d856` (main and live when prepared).

All replacement text is the reviewer's. Claude applied it mechanically and wrote no clinical wording. The single exception is listed below.

## What changed
| Items | Case | Bank |
|---|---|---|
| A1 | case_dka_01 | hard-cases |
| A2 | cs_ngn_006_tbi | hard-cases |
| A3, A3b, X1 | cs_ngn_002_disaster | hard-cases |
| A4, C2, X2 | gemini_gap_case_palliative_care_03 | gemini |
| A5 | gpt_case_svc_syndrome_01 | gpt |
| A9, X4 | gpt_case_variceal_hemorrhage_cirrhosis_2026_06_16_01 | hard-cases |
| A13 | gemini_gapfill_case_2026_06_10_case_sleep_05 | gemini |
| A16 | cs_ngn_008_peds | hard-cases |
| A19 | gpt_case_lateral_incivility_01 | gpt |
| B3, X7 | gemini_gap_case_pediatric_croup_02 | gemini |
| P1 | gpt_case_client_advocacy_refusal_01 | gpt |
| P5 | gpt_case_gap_2026_06_11_case_preventive_screening_navigation_06 | gpt |
| S1, S2 | gpt_case_overdue_preventive_screening_01 | gpt |
| S4 | gpt_case_premium_2026_06_10_case05_health_literacy_adherence | gpt |
| C1 | opus22_case_postpartum_intrusive_thoughts_01 | claude (GPT-skeleton `opus*`) |

95 paired paths, 189 strings (A2 option C keeps its English; only the Chinese changes).

**One deviation from the reviewer's text.** Palliative P1 option D feedback (`caseStudy.questions[0].rationale.byChoice[2].en`): "is not the first choice for" became "is not the preferred initial treatment for". The Promotion Gate's `audit:references` check treats "first choice" as a positional reference ("first option/answer/choice") and fails the gate. The Chinese (不首选) is unchanged. Please confirm the meaning is the same.

## What did not change
Keys, acceptable answers, tolerances, point maxima, option/row/column/stage IDs and order, gates (`answerableAfterStageId`), item types, visuals, record order, renderer and navigation. No held case, rekey, topic or title outside the draft set was touched.

## Checks (all at the branch head)
- **Pins.** Before applying, every one of the 95 "before" texts quoted in the review was matched against the bank on current main (`resolve.py`; ellipses and line-break marks handled): 95/95 match, no selector mismatches, no duplicates.
- **Scope** (`field-delta-check.txt`): 15 records, 189 leaves, all `en`/`zh` strings; every other property of the 15 cases identical to base; no other record changed; ID order unchanged.
- **History** (`history-check.txt`): ALL PASS. Keys, types and complete-set scores unchanged; fingerprints change, so saved attempts keep their stored scores and in-progress resumes go to recovery.
- **Give-away rescan** (`post-edit-scan.txt`): the same word-matching scan as the packet, on the 15 cases. 38 hits cleared (37 word, 1 table-row), 12 new (single common words or case facts such as "PEG placement" and "cirrhosis"), 56 remain. The remaining ones are mostly assessment data that highlight/SATA parts ask the learner to find, or links the review kept on purpose. Reviewer, please look at: advocacy P5 key (tell the physician she again declined) vs the new P3 stem ("has declined PEG placement and a further GI consultation"); variceal P3 key vs the summary's "known varices / portal hypertension" (the review keeps this as a clinical premise).
- **Browser** (`browser/`; script `bwalk.mjs`): local production build of this head, Clanker mode, all six case shards that contain the 15 cases, every part of each edited case opened:
  - desktop 1363 px, Chinese always: 65/65 new pre-submit strings shown in EN and ZH, none of the old ones, 0 page errors, 0 dialogs;
  - phone 390 px, Chinese off: 65/65 EN;
  - phone 390 px, Chinese on tap (every reveal opened): 65/65 EN and ZH.
  - Hosted (live `e5fc810`, not redeployed) at 1363 px, Chinese always: old text shown (64/64 changed EN, 65 ZH), which confirms the before state. Hosted evidence for the new text needs a deploy, which this PR does not do.
  - Not browser-checked: post-submit feedback and rationale text (30 of the 95 paths). Those are checked in the data above only.
  - The one "old ZH still visible" flag (croup column 禁用) is a false positive: the old string is two characters, under the checker's 4-character minimum.
- **Gate:** every Promotion Gate step run locally plus tsc, strict validate-bank on all banks and 8 extra suites: all pass (`audit` GATE PASSED with the usual advisory warnings; `census:check` up to date).

## For the reviewer
- Chinese quotation marks: in P1 part 5 and the P5 nurse-call exhibit, the reviewer's ZH uses ‘ ’ where the rest of these cases use “ ”. Applied exactly as written. Say if you want them normalized.
- Held (not implemented, reviewer's per-case route): A6/A6b, A7+X3, A8, A10+X5+X14, A11, A12, A14+M1, A15, A17, A18, A20, A21, B1, B2+X6, P2+X8, P3+X9, P4, P6+X10, P7+X11, S3, M2+X12+X13. The four ACCEPT AS IS items (P2, P3, P6, P7) are in held cases and need no change.

## Files
- Patches: `scripts/patches/2027-01-01-fb01-case-giveaways-{hard-cases,gpt,gemini,claude}.ts` (95 setValue ops, each with the full before/after object).
- `parse.py` (extracts the review's Replace blocks), `resolve.py` (pin check), `gen.py` (patch generator), `review-ops.json` (the 95 ops as applied).
