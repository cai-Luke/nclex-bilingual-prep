# MAINT-2026-12-25-FB01-S28-TEACHING: evidence

Base: #218 head `198e93660f3923b4b0f3a4cf2cbce8edfb36a1cc`. Review range: `198e9366..HEAD`; earlier commits belong to #218.

- **`history-check.txt`**: `history-check.ts 198e9366 …` on all 4 records. Result: ALL PASS.
  - Q37 (`gemini_d4_09`): 4 MC response sets. Fingerprint unchanged, because only rationale and feedback changed.
  - Q35 (`gen_psi_batch2_10`): 4 MC response sets. Fingerprint changed, because option C's text changed.
  - Q53 (`…mammography_screening_06`): canonical and partial checks. Fingerprint changed, because the stem and the b2 prompt changed.
  - Q58 (`gpt_format8c_ici_colitis_escalation`): 255 highlight response sets. Fingerprint changed, because the stem and s0 changed.
- **`cap-<id>.png`**: Preview Lab screenshots, each taken after a keyed submit, with ZH revealed. They show the new text in EN and ZH and the absence of the removed claims:
  - Q37: "weeks to months" is gone.
  - Q35: "to prevent extreme anxiety" is gone.
  - Q58: "telephone" is gone.
  - Q53: the USPSTF stem, the b2 prompt and the b1 explanation are shown.
  - These screenshots are not evidence of scores. The history check is what shows that scoring is unchanged.
