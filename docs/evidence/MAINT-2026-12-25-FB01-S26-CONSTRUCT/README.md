# MAINT-2026-12-25-FB01-S26-CONSTRUCT: evidence

Base is main `1b6bef19c346fb70b35d770e7f41b85a3682b3b8`. Review range `1b6bef19..HEAD`.

- **`history-check.txt`**: ALL PASS. Exhaustive old-vs-new scoring: Q44 255/255 highlight subsets, Q45 27/27 dropdown sets, Q61 4/4, Q46 31/31. All four fingerprints change (stem, segment, option or dropdown text), so saved attempts are kept and classed "changed" and in-progress resumes go to recovery.
- Captures:
  - **Q44** `cap-gpt_balance6a_…fetal_monitoring_15.png`: 5/5 with the keyed segments. It shows the NICE stem in EN/ZH, the new q15_s_prepare and q15_s_auto, the new feedback and the rationale; "if the abnormality persists" is absent.
  - **Q45** `cap-gpt_u6_…febrile_neutropenia_10.png`: full marks. It shows the new frame and options; "if it does not delay treatment" and "protective/neutropenic precautions" are absent.
  - **Q61** `cap-mc_colonoscopy_screening_009.png`: option A "Wait until age 60" and its feedback; "home pregnancy test" is absent.
  - **Q46** `cap-gemini_d2_insulin_04.png`: the widened stem in EN and ZH.

Captures come from a production build (`vite build`, Preview Lab, live answer) of `1b6bef1` plus the bank diffs of all four s26 drafts (safety, construct, language, topics). No record is touched by two drafts except Q58 (language edits its C feedback ZH; topics edits its topic), so each captured record matches this branch. Each capture is after a keyed submit with every 需要中文 reveal opened. The history check is the scoring evidence.
