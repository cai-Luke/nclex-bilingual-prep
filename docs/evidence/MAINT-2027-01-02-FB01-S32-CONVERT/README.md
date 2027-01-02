# MAINT-2027-01-02-FB01-S32-CONVERT

Luke approved these four format changes on 2027-01-01 (picks C2, C3 and C6 in `S32-RECONCILIATION-AND-OWNER-DECISIONS-2026-12-27.md`, from Astra Pro's adjudication of shard 32). Base `dec70ef94b18f5476906d748c10d38c18931ae64`. Producer: Claude.

| Question | Pick | Format | Key and maximum |
|---|---|---|---|
| gpt_deepen_2026_06_22_b_pharm_03, digoxin hold (Q4) | C2 | ordering to multiple choice | A, max 1 (was 1) |
| gpt_deepen_2026_06_22_b_moc1_07, DNR before surgery (Q53) | C2 | ordering to select-all | A, B, D, E, max 4 (was 1) |
| gemini_jun05_a_or_trach_suction_51, trach suctioning (Q9) | C3 | ordering to safe/unsafe table | r1, r4, r6 safe; r2, r3, r5 unsafe; max 6 (was 1) |
| gemini_gap_bt_delegation_01, delegation (Q63) | C6 | bowtie to task-by-role table | r2, r6 UAP; r3, r4 LPN; r1, r5 RN; max 6 (was 5) |

## Who wrote what
- **Astra text, carried into this draft.** It needs a reviewer from outside that family (Neon):
  - Digoxin: both stems.
  - DNR: both stems (plus "Select all that apply."). The Chinese feedback for E repeats one sentence of the source stem.
  - Trach suctioning: the scenario, rationale.correct, strategy and glossary entry. The Chinese row r1 and the feedback for r1 and r4 reuse short Astra sentences.
  - Delegation: rationale.correct, strategy, two glossary definitions and the admission-assessment feedback (r1). The Chinese row r2 reuses an Astra phrase.
- **New Claude wording:** all options and feedback for digoxin and DNR, with their rationales and strategies; the other suction rows, columns and feedback; the question sentences on both tables; the delegation scenario, rows, columns and the feedback for r2 to r6.

## Review so far
- **r1, head `7ecc6ad`: RETURN** (Workasaurus, `Project-Shrimp-PR269-271-272-273-Independent-Review-dec70ef.md`). Keys, maxima, digoxin, DNR and suctioning passed. Three corrections were required.
- **r2, this head:**
  1. The delegation scenario now states who holds which authority: the UAP is authorized for routine point-of-care testing and has no medication privileges, and the LPN is qualified for ordinary medication and established teaching duties. Feedback r2 and r4 explain why that role is the minimum. Rows, columns, key and maximum are unchanged. This wording is Claude's and needs a fresh check.
  2. The Astra passages are listed above. **Cross-family review is still pending.** Neon takes it after the case finder run is sealed.
  3. The account of saved work below now separates current and older saves.

## Saved work
- **Submitted answers** keep their stored score and maximum. Nothing is regraded. They are shown as changed.
- **In-progress sets with a fingerprint** (every set the current app creates) open the recovery screen.
- **Older in-progress sets without a fingerprint** behave differently by question. Digoxin and DNR recover, because an old answer ID no longer exists. Trach suctioning and delegation reopen as a blank table with a warning, and Submit stays off until it is answered. Older submitted answers without detail show the preserved outcome, such as 1/1 or 5/5. This is how the existing fallback works, and this change does not alter it. The r1 reviewer demonstrated it in a browser.

## For the reviewer
- **Digoxin:** options A, B and C all withhold the dose. Please confirm A is the single best answer and that D is clearly wrong under the stated order.
- **DNR:** the old "chart, wristband and documents match" action was dropped, because select-all allows at most six options and its timing relative to handoff was the disputed point. G asks the client to revoke the order; F states automatic suspension. Please confirm both are clearly wrong.
- **Trach suctioning:** the row about suctioning to resistance is unsafe here because the stem gives a premeasured depth. Astra notes that deep suction is reserved for ineffective shallow suction.
- **Delegation:** the question asks for the "least advanced role who can safely complete" each task, and the stem now states each role's authority. Please confirm that each row has one minimum role, that the stem does not simply hand over the answers, and that reinforcing RN-provided teaching is fairly keyed to the LPN.
- The maxima rise because partial credit now applies.

## Evidence
- `field-delta-check.txt` / `field-delta.json`: exactly these four records; record order unchanged.
- `history-check.txt`: ALL PASS as owner-approved conversions. Stored scores are kept and never regraded, completed entries are classed "changed", fingerprinted in-progress sets open the recovery screen, and each new key scores full marks.
- Census regenerated. Local Promotion Gate steps, strict `validate-bank`, `test:grading` and `test:glossary-match` all passed.
