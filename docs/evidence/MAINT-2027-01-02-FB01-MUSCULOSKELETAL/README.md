# MAINT-2027-01-02-FB01-MUSCULOSKELETAL

Luke approved a Musculoskeletal topic for the arthritis question on 2027-01-01. It was deferred from `MAINT-2026-12-27-FB01-TOPIC-MOVES`, because moving it to an existing topic did not fit. Base `dec70ef94b18f5476906d748c10d38c18931ae64`. Producer: Claude. Metadata and vocabulary only.

- New STRICT topic **Musculoskeletal Disorders** under Physiological Adaptation, in `src/topics.ts` and `TOPIC-VOCABULARY-DECISIONS.md`. `docs/topic-vocabulary.md` was re-exported.
- `sa_arthritis_matrix_01` (hard-cases, rheumatoid arthritis versus osteoarthritis) moves from Cardiovascular Disorders to Musculoskeletal Disorders. Its category, text, key and score are unchanged, and its fingerprint is the same.
- Census regenerated.

## For the reviewer
- Please confirm that the topic name and its category fit, and that no other question was moved.
- Not moved, and not proposed here: `trad_pa_15` (fat embolism after a femur fracture, now Cardiovascular Disorders) and `trad_pa_25` (compartment syndrome, now Procedural Complications & Dialysis). Either could be considered later.

## Evidence
- `field-delta-check.txt`: one record, one leaf (`topic`). `history-check.txt`: ALL PASS, fingerprint unchanged.
- Local Promotion Gate steps, strict `validate-bank`, `test:grading` and `test:glossary-match` all passed.
