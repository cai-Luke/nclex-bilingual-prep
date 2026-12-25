# MAINT-2026-12-25-FB01-S26-LANGUAGE: evidence

Base is main `1b6bef19c346fb70b35d770e7f41b85a3682b3b8`. Review range `1b6bef19..HEAD`.

- **`history-check.txt`**: ALL PASS. Exhaustive old-vs-new scoring on all 8 records: Q3 300 bowtie sets, Q41 14 FIB probes (0.9, "0.9 mg/dL", 0.90, 0.85 and 0.95 score 1; 0.84, 0.96, 1.9, "0.9 hours", 0.9x and junk score 0), Q9 9, Q22 63, Q36 4, Q47 4, Q50 4, Q58 63. Fingerprints change for Q3, Q41, Q47 and Q50.
- Captures, each after a keyed submit: Q3 (new a1 token and c3 feedback; "load-bearing" and "Stop the ignition step" are absent), Q41 (full marks, new stem), Q9, Q22, Q36, Q47 (new ZH stem), Q50 (new ZH stem and option) and Q58 (new C feedback ZH).

Captures come from a production build (`vite build`, Preview Lab, live answer) of `1b6bef1` plus the bank diffs of all four s26 drafts (safety, construct, language, topics). No record is touched by two drafts except Q58 (language edits its C feedback ZH; topics edits its topic), so each captured record matches this branch. Each capture is after a keyed submit with every 需要中文 reveal opened. The history check is the scoring evidence.
