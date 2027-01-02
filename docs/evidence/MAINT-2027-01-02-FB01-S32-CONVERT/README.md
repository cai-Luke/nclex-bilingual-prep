# MAINT-2027-01-02-FB01-S32-CONVERT

Luke approved these four format changes on 2027-01-01 (picks C2, C3 and C6 in `S32-RECONCILIATION-AND-OWNER-DECISIONS-2026-12-27.md`, from Astra Pro's adjudication of shard 32). Base `dec70ef94b18f5476906d748c10d38c18931ae64`. Producer: Claude.

| Question | Pick | Format | Key and maximum |
|---|---|---|---|
| gpt_deepen_2026_06_22_b_pharm_03, digoxin hold (Q4) | C2 | ordering to multiple choice | A, max 1 (was 1) |
| gpt_deepen_2026_06_22_b_moc1_07, DNR before surgery (Q53) | C2 | ordering to select-all | A, B, D, E, max 4 (was 1) |
| gemini_jun05_a_or_trach_suction_51, trach suctioning (Q9) | C3 | ordering to safe/unsafe table | r1, r4, r6 safe; r2, r3, r5 unsafe; max 6 (was 1) |
| gemini_gap_bt_delegation_01, delegation (Q63) | C6 | bowtie to task-by-role table | r2, r6 UAP; r3, r4 LPN; r1, r5 RN; max 6 (was 5) |

## Who wrote what
- **Reviewer's exact text (Astra):** both gpt stems (the DNR stem plus "Select all that apply."), the trach scenario, rationale.correct, strategy and glossary entry, the delegation scenario, rationale.correct, strategy, two glossary definitions, and the delegation feedback for the admission assessment, fingerstick and oral medication rows.
- **New Claude wording, needs clinical and bilingual review:** all options and feedback for digoxin and DNR, their rationales and strategies; all suction rows, columns and row feedback; the question sentences on both tables; the delegation rows, columns and the other three feedback entries.

## For the reviewer
- **Digoxin:** options A, B and C all withhold the dose. Please confirm A is the single best answer and that D is clearly wrong under the stated order.
- **DNR:** the old "chart, wristband and documents match" action was dropped, because select-all allows at most six options and its timing relative to handoff was the disputed point. G asks the client to revoke the order; F states automatic suspension. Please confirm both are clearly wrong.
- **Trach suctioning:** the row about suctioning to resistance is unsafe here because the stem gives a premeasured depth. Astra notes that deep suction is reserved for ineffective shallow suction.
- **Delegation:** the question asks for the "least advanced role who can safely complete" each task, and the stem says law and policy permit the routine tasks. Please confirm that reinforcing RN-provided teaching is fairly keyed to the LPN.
- The maxima rise because partial credit now applies.

## Evidence
- `field-delta-check.txt` / `field-delta.json`: exactly these four records; record order unchanged.
- `history-check.txt`: ALL PASS as owner-approved conversions. Stored scores are kept and never regraded, completed entries are classed "changed", in-progress sets open the recovery screen, and each new key scores full marks.
- Census regenerated. Local Promotion Gate steps, strict `validate-bank`, `test:grading` and `test:glossary-match` all passed.
