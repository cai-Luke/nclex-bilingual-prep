# MAINT-2026-12-25-FB01-S26-SAFETY: evidence

Base is main `1b6bef19c346fb70b35d770e7f41b85a3682b3b8`. Review range `1b6bef19..HEAD`.

- **`history-check.txt`**: ALL PASS. Exhaustive old-vs-new scoring: Q12 32/32 matrix sets, Q57 256/256, Q5 4/4, Q16 31/31 highlight subsets, Q48 450/450 bowtie sets. Q1 has 15 FIB probes; 15, "15 min", "15 minutes", "15 分钟", 15.0 and 15.00 score 1, while 15.01, 14.99, "15 hours", 15x, 16, 14, 0, "abc" and blank score 0. Only Q1's fingerprint changes (stem), so its saved attempts are kept and classed "changed"; the other five keep their fingerprints.
- Captures:
  - **Q12** `cap-gpt_u6_…potassium_shift_insulin_15.png`: r1 and r5 feedback, rationale and strategy in EN and ZH.
  - **Q57** `cap-gap_50_sic_03.png`: the new strategy.
  - **Q1** `cap-gpt_deepen_2026_06_22_b_pharm_05.png`: full marks with 15; the new stem has no protocol interval ("The unit hypoglycemia protocol states" is absent).
  - **Q5** `cap-gemini_d2_digoxin_02.png`: B feedback; "at the lower limit of normal" is absent.
  - **Q16** `cap-…apixaban_bleeding_rec_07.png`: s3 feedback; "Chronic NSAID" is absent.
  - **Q48** `cap-gpt_deepen_2026_06_22_b_moc1_01.png`: c_rrt_postop_bleeding and p_dressing_bleeding feedback; "load-bearing" is absent.

Captures come from a production build (`vite build`, Preview Lab, live answer) of `1b6bef1` plus the bank diffs of all four s26 drafts (safety, construct, language, topics). No record is touched by two drafts except Q58 (language edits its C feedback ZH; topics edits its topic), so each captured record matches this branch. Each capture is after a keyed submit with every 需要中文 reveal opened. The history check is the scoring evidence.
